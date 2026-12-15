// Audio manager for background music and whoosh sound effects

class AudioManager {
  private bgMusic: HTMLAudioElement | null = null;
  private whooshSfx: HTMLAudioElement | null = null;
  public isMusicPlaying: boolean = false;
  public isSfxMuted: boolean = false;

  constructor() {
    if (typeof window !== 'undefined') {
      this.bgMusic = new Audio('/public/assets/aistudio/Spider-Man_3__The__Game_Soundtrack_-_The_City_5_MP3_320K__38969fa4.mp3');
      this.bgMusic.loop = true;
      this.bgMusic.volume = 0.35;

      this.whooshSfx = new Audio('/public/assets/aistudio/Whoosh_Sound_Effect_HD___Fast_Transition_Sound___No_Copyright___MP3_320K__953fc50d.mp3');
      this.whooshSfx.volume = 0.6;
    }
  }

  public toggleMusic(): boolean {
    if (!this.bgMusic) return false;
    if (this.isMusicPlaying) {
      this.bgMusic.pause();
      this.isMusicPlaying = false;
    } else {
      this.bgMusic.play().then(() => {
        this.isMusicPlaying = true;
      }).catch(err => {
        console.warn('Audio play blocked or error:', err);
      });
    }
    return this.isMusicPlaying;
  }

  public playWhoosh() {
    if (this.isSfxMuted || !this.whooshSfx) return;
    try {
      this.whooshSfx.currentTime = 0;
      this.whooshSfx.play().catch(() => {});
    } catch {}
  }

  public speak(text: string, lang: 'en' | 'ar') {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang === 'ar' ? 'ar-EG' : 'en-US';
      utterance.rate = 0.95;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    } catch (err) {
      console.warn('Speech synthesis error:', err);
    }
  }

  public stopSpeech() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }
}

export const audioManager = new AudioManager();
