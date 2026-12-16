// Audio manager for background music, transition whoosh SFX, and built-in Web Speech voice guidance
import { ASSETS } from '../data/assetManifest';
import { Language } from '../types';

const BASE_MUSIC_VOLUME = 0.24;
const DUCKED_MUSIC_VOLUME = 0.08;

class AudioManager {
  private bgMusic: HTMLAudioElement | null = null;
  private whooshSfx: HTMLAudioElement | null = null;
  private speechTimer: number | null = null;
  private gestureHookAttached = false;
  private pendingSpeech: { text: string; lang: Language } | null = null;
  private speechStateListeners = new Set<(speaking: boolean) => void>();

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
    }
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
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!voices || voices.length === 0) return null;

    if (lang === 'ar') {
      return (
        voices.find(v => v.lang.toLowerCase().startsWith('ar-eg')) ||
        voices.find(v => v.lang.toLowerCase().startsWith('ar')) ||
        null
      );
    }
    return (
      voices.find(v => v.lang.toLowerCase().startsWith('en-us')) ||
      voices.find(v => v.lang.toLowerCase().startsWith('en')) ||
      null
    );
  }

  public speak(text: string, lang: Language) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (this.isVoiceMuted || !text.trim()) return;

    this.stopSpeech();

    this.speechTimer = window.setTimeout(() => {
      try {
        const synth = window.speechSynthesis;
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang === 'ar' ? 'ar-EG' : 'en-US';
        utterance.rate = lang === 'ar' ? 0.95 : 0.98;
        utterance.pitch = 1.0;

        const chosenVoice = this.pickVoice(lang);
        if (chosenVoice) {
          utterance.voice = chosenVoice;
        }

        let started = false;
        utterance.onstart = () => {
          started = true;
          this.pendingSpeech = null;
          this.setSpeakingState(true);
        };
        utterance.onend = () => {
          this.setSpeakingState(false);
        };
        utterance.onerror = () => {
          this.setSpeakingState(false);
          if (!started && !this.isVoiceMuted) {
            this.pendingSpeech = { text, lang };
            this.attachFirstGestureUnlock();
          }
        };

        this.pendingSpeech = { text, lang };
        synth.speak(utterance);

        // If browser blocked pre-gesture speech without throwing, arm first-gesture unlock
        window.setTimeout(() => {
          if (!started && !synth.speaking && !this.isVoiceMuted) {
            this.attachFirstGestureUnlock();
          }
        }, 250);
      } catch {
        this.setSpeakingState(false);
      }
    }, 120);
  }

  public stopSpeech() {
    if (this.speechTimer !== null) {
      window.clearTimeout(this.speechTimer);
      this.speechTimer = null;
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
