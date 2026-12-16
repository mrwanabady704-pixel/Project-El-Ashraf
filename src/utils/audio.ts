// Audio manager for background music, transition whoosh SFX, and natural queued built-in voice guidance
import { ASSETS } from '../data/assetManifest';
import { Language } from '../types';

const BASE_MUSIC_VOLUME = 0.24;
const DUCKED_MUSIC_VOLUME = 0.08;
const VOICE_PREFS_KEY = 'el_ashraf_voice_prefs';
const SENTENCE_PAUSE_MS = 320;
const BASE_SPEECH_PITCH = 0.97;

export interface VoicePreferences {
  rate: number;
  voiceUriAr: string;
  voiceUriEn: string;
}

const DEFAULT_VOICE_PREFS: VoicePreferences = {
  rate: 0.92,
  voiceUriAr: '',
  voiceUriEn: ''
};

function loadVoicePrefs(): VoicePreferences {
  if (typeof window === 'undefined') return { ...DEFAULT_VOICE_PREFS };
  try {
    const raw = localStorage.getItem(VOICE_PREFS_KEY);
    if (!raw) return { ...DEFAULT_VOICE_PREFS };
    const parsed = JSON.parse(raw);
    const rate = typeof parsed.rate === 'number' && parsed.rate >= 0.7 && parsed.rate <= 1.25
      ? parsed.rate
      : DEFAULT_VOICE_PREFS.rate;
    return {
      rate,
      voiceUriAr: typeof parsed.voiceUriAr === 'string' ? parsed.voiceUriAr : '',
      voiceUriEn: typeof parsed.voiceUriEn === 'string' ? parsed.voiceUriEn : ''
    };
  } catch {
    return { ...DEFAULT_VOICE_PREFS };
  }
}

function scoreVoice(voice: SpeechSynthesisVoice, lang: Language): number {
  const name = voice.name.toLowerCase();
  const code = voice.lang.toLowerCase();
  let score = 0;

  if (lang === 'ar') {
    if (code === 'ar-eg') score += 45;
    else if (code === 'ar-sa') score += 35;
    else if (code.startsWith('ar')) score += 25;
    else return -1000;
  } else {
    if (code === 'en-gb' || code === 'en-us') score += 40;
    else if (code.startsWith('en')) score += 25;
    else return -1000;
  }

  if (name.includes('natural') || name.includes('neural')) score += 80;
  if (name.includes('online')) score += 40;
  if (name.includes('google')) score += 35;
  if (name.includes('microsoft')) score += 30;
  if (name.includes('enhanced') || name.includes('premium') || name.includes('siri')) score += 45;

  // Prefer warm, clear Arabic & English voices when available on desktop/mobile OS
  if (/(shakir|tarik|maged|salma|hoda|layla|mariam|daniel|arthur|ryan|guy|samantha|ava)/.test(name)) {
    score += 25;
  }
  if (name.includes('espeak')) score -= 60;
  if (!voice.localService) score += 10;

  return score;
}

function normalizeArabicForSpeech(text: string): string {
  return text
    .replace(/([\d٠-٩]+)\s*هـ\.?(?=$|[\s،؛.!?؟/])/g, '$1 هِجْرِيّاً')
    .replace(/([\d٠-٩]+)\s*ه\.?(?=$|[\s،؛.!?؟/])/g, '$1 هِجْرِيّاً')
    .replace(/([\d٠-٩]+)\s*م\.?(?=$|[\s،؛.!?؟/])/g, '$1 مِيلادِيّاً')
    .replace(/هِجْرِيّاً\s*\/\s*/g, 'هِجْرِيّاً، المُوافِق ')
    .replace(/\s*\/\s*/g, '، ');
}

function segmentIntoSentences(text: string): string[] {
  const normalized = text
    .replace(/\s+/g, ' ')
    .replace(/[()[\]]/g, ' ')
    .trim();

  if (!normalized) return [];

  // Split on strong sentence endings while keeping Arabic/English punctuation intact
  const rawSentences = normalized
    .split(/(?<=[.!?؟])\s+/)
    .map(s => s.trim())
    .filter(Boolean);

  // Sub-split overly long clauses (>155 chars) on Arabic/English semicolons or commas for breathing cadence
  const chunks: string[] = [];
  for (const sentence of rawSentences) {
    if (sentence.length <= 155) {
      chunks.push(sentence);
      continue;
    }
    const subParts = sentence.split(/(?<=[،,;؛])\s+/);
    let buffer = '';
    for (const part of subParts) {
      if (!buffer) {
        buffer = part;
      } else if ((buffer + ' ' + part).length <= 135) {
        buffer += ' ' + part;
      } else {
        chunks.push(buffer);
        buffer = part;
      }
    }
    if (buffer) chunks.push(buffer);
  }

  return chunks;
}

class AudioManager {
  private bgMusic: HTMLAudioElement | null = null;
  private whooshSfx: HTMLAudioElement | null = null;
  private speechTimer: number | null = null;
  private pauseTimer: number | null = null;
  private gestureHookAttached = false;
  private pendingSpeech: { text: string; lang: Language } | null = null;
  private speechGeneration = 0;
  private speechStateListeners = new Set<(speaking: boolean) => void>();
  private voicesListeners = new Set<() => void>();
  private voicePrefs: VoicePreferences = loadVoicePrefs();

  public isMusicMuted: boolean = false;
  public isVoiceMuted: boolean = false;
  public isSfxMuted: boolean = false;
  public isSpeaking: boolean = false;

  constructor() {
    if (typeof window !== 'undefined') {
      this.bgMusic = new Audio(ASSETS.audio.bgMusic);
      this.bgMusic.loop = true;
      this.bgMusic.volume = BASE_MUSIC_VOLUME;

      this.whooshSfx = new Audio(ASSETS.audio.whooshSfx);
      this.whooshSfx.volume = 0.55;

      if ('speechSynthesis' in window) {
        window.speechSynthesis.onvoiceschanged = () => {
          this.voicesListeners.forEach(fn => fn());
        };
      }
    }
  }

  public getVoicePrefs(): VoicePreferences {
    return { ...this.voicePrefs };
  }

  private persistVoicePrefs() {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(VOICE_PREFS_KEY, JSON.stringify(this.voicePrefs));
    } catch {}
  }

  public setVoiceRate(rate: number) {
    const clamped = Math.min(1.15, Math.max(0.75, Math.round(rate * 100) / 100));
    this.voicePrefs.rate = clamped;
    this.persistVoicePrefs();
  }

  public setPreferredVoice(lang: Language, voiceURI: string) {
    if (lang === 'ar') {
      this.voicePrefs.voiceUriAr = voiceURI;
    } else {
      this.voicePrefs.voiceUriEn = voiceURI;
    }
    this.persistVoicePrefs();
  }

  public getAvailableVoices(lang: Language): SpeechSynthesisVoice[] {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
    const prefix = lang === 'ar' ? 'ar' : 'en';
    return window.speechSynthesis
      .getVoices()
      .filter(v => v.lang.toLowerCase().startsWith(prefix))
      .sort((a, b) => scoreVoice(b, lang) - scoreVoice(a, lang));
  }

  public subscribeVoices(listener: () => void): () => void {
    this.voicesListeners.add(listener);
    return () => {
      this.voicesListeners.delete(listener);
    };
  }

  public subscribeSpeechState(listener: (speaking: boolean) => void): () => void {
    this.speechStateListeners.add(listener);
    return () => {
      this.speechStateListeners.delete(listener);
    };
  }

  private setSpeakingState(speaking: boolean) {
    this.isSpeaking = speaking;
    if (this.bgMusic && !this.isMusicMuted) {
      this.bgMusic.volume = speaking ? DUCKED_MUSIC_VOLUME : BASE_MUSIC_VOLUME;
    }
    this.speechStateListeners.forEach(fn => fn(speaking));
  }

  private attachFirstGestureUnlock() {
    if (this.gestureHookAttached || typeof window === 'undefined') return;
    this.gestureHookAttached = true;

    const unlock = () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
      this.gestureHookAttached = false;

      if (this.bgMusic && !this.isMusicMuted && this.bgMusic.paused) {
        this.bgMusic.play().catch(() => {});
      }
      if (this.pendingSpeech && !this.isVoiceMuted && !this.isSpeaking) {
        const { text, lang } = this.pendingSpeech;
        this.pendingSpeech = null;
        this.speak(text, lang);
      }
    };

    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
  }

  public startMusic() {
    if (!this.bgMusic || this.isMusicMuted) return;
    this.bgMusic.volume = this.isSpeaking ? DUCKED_MUSIC_VOLUME : BASE_MUSIC_VOLUME;
    if (!this.bgMusic.paused) return;

    this.bgMusic.play().catch(() => {
      this.attachFirstGestureUnlock();
    });
  }

  public stopMusic() {
    if (!this.bgMusic) return;
    try {
      this.bgMusic.pause();
    } catch {}
  }

  public toggleMusicMute(): boolean {
    this.isMusicMuted = !this.isMusicMuted;
    if (!this.bgMusic) return this.isMusicMuted;

    if (this.isMusicMuted) {
      this.bgMusic.pause();
    } else {
      this.bgMusic.volume = this.isSpeaking ? DUCKED_MUSIC_VOLUME : BASE_MUSIC_VOLUME;
      this.bgMusic.play().catch(() => {
        this.attachFirstGestureUnlock();
      });
    }
    return this.isMusicMuted;
  }

  public toggleVoiceMute(): boolean {
    this.isVoiceMuted = !this.isVoiceMuted;
    if (this.isVoiceMuted) {
      this.pendingSpeech = null;
      this.stopSpeech();
    }
    return this.isVoiceMuted;
  }

  public playWhoosh() {
    if (this.isSfxMuted || !this.whooshSfx) return;
    try {
      this.whooshSfx.currentTime = 0;
      this.whooshSfx.play().catch(() => {});
    } catch {}
  }

  private pickVoice(lang: Language): SpeechSynthesisVoice | null {
    const candidates = this.getAvailableVoices(lang);
    if (candidates.length === 0) return null;

    const preferredUri = lang === 'ar' ? this.voicePrefs.voiceUriAr : this.voicePrefs.voiceUriEn;
    if (preferredUri) {
      const match = candidates.find(v => v.voiceURI === preferredUri);
      if (match) return match;
    }

    return candidates[0];
  }

  public speak(text: string, lang: Language) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (this.isVoiceMuted || !text.trim()) return;

    this.stopSpeech();
    const generation = ++this.speechGeneration;
    const preparedText = lang === 'ar' ? normalizeArabicForSpeech(text) : text;
    const sentences = segmentIntoSentences(preparedText);
    if (sentences.length === 0) return;

    this.speechTimer = window.setTimeout(() => {
      if (generation !== this.speechGeneration || this.isVoiceMuted) return;

      const synth = window.speechSynthesis;
      const chosenVoice = this.pickVoice(lang);
      const speechRate = this.voicePrefs.rate;
      let startedAny = false;

      const speakSentenceAt = (index: number) => {
        if (generation !== this.speechGeneration || this.isVoiceMuted) return;
        if (index >= sentences.length) {
          this.setSpeakingState(false);
          return;
        }

        try {
          const utterance = new SpeechSynthesisUtterance(sentences[index]);
          utterance.lang = chosenVoice?.lang || (lang === 'ar' ? 'ar-EG' : 'en-US');
          utterance.rate = speechRate;
          utterance.pitch = BASE_SPEECH_PITCH;

          if (chosenVoice) {
            utterance.voice = chosenVoice;
          }

          utterance.onstart = () => {
            if (generation !== this.speechGeneration) return;
            startedAny = true;
            this.pendingSpeech = null;
            this.setSpeakingState(true);
          };

          utterance.onend = () => {
            if (generation !== this.speechGeneration || this.isVoiceMuted) return;
            if (index + 1 >= sentences.length) {
              this.setSpeakingState(false);
              return;
            }
            this.pauseTimer = window.setTimeout(() => {
              speakSentenceAt(index + 1);
            }, SENTENCE_PAUSE_MS);
          };

          utterance.onerror = () => {
            if (generation !== this.speechGeneration) return;
            this.setSpeakingState(false);
            if (!startedAny && !this.isVoiceMuted) {
              this.pendingSpeech = { text, lang };
              this.attachFirstGestureUnlock();
            }
          };

          if (index === 0) {
            this.pendingSpeech = { text, lang };
          }
          synth.speak(utterance);

          if (index === 0) {
            window.setTimeout(() => {
              if (generation === this.speechGeneration && !startedAny && !synth.speaking && !this.isVoiceMuted) {
                this.attachFirstGestureUnlock();
              }
            }, 260);
          }
        } catch {
          this.setSpeakingState(false);
        }
      };

      speakSentenceAt(0);
    }, 120);
  }

  public stopSpeech() {
    this.speechGeneration++;
    if (this.speechTimer !== null) {
      window.clearTimeout(this.speechTimer);
      this.speechTimer = null;
    }
    if (this.pauseTimer !== null) {
      window.clearTimeout(this.pauseTimer);
      this.pauseTimer = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {}
    }
    this.setSpeakingState(false);
  }
}

export const audioManager = new AudioManager();
