// Audio manager for sound effects (whoosh)
import { ASSETS } from '../data/assetManifest';

class AudioManager {
  private whooshSfx: HTMLAudioElement | null = null;
  public isSfxMuted: boolean = false;

  constructor() {
    if (typeof window !== 'undefined') {
      this.whooshSfx = new Audio(ASSETS.audio.whooshSfx);
      this.whooshSfx.volume = 0.6;
    }
  }

  public playWhoosh() {
    if (this.isSfxMuted || !this.whooshSfx) return;
    try {
      this.whooshSfx.currentTime = 0;
      this.whooshSfx.play().catch(() => {});
    } catch {}
  }
}

export const audioManager = new AudioManager();
