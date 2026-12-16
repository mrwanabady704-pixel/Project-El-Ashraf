// Persistent audio manager for background music playback and mute toggle
import { ASSETS } from '../data/assetManifest';

const BASE_MUSIC_VOLUME = 0.25;

class AudioManager {
  private bgMusic: HTMLAudioElement | null = null;
  private gestureHookAttached = false;
  private shouldPlay = false;
  public isMusicMuted = false;

  constructor() {
    if (typeof window !== 'undefined') {
      const audio = new Audio(ASSETS.audio.bgMusic);
      audio.loop = true;
      audio.preload = 'auto';
      audio.volume = BASE_MUSIC_VOLUME;

      // Safety fallback if a browser ends a track instead of looping cleanly
      audio.addEventListener('ended', () => {
        if (this.shouldPlay && !this.isMusicMuted) {
          audio.currentTime = 0;
          audio.play().catch(() => {
            this.attachGestureUnlock();
          });
        }
      });

      // Resume gracefully when returning to the active browser tab
      document.addEventListener('visibilitychange', () => {
        if (
          document.visibilityState === 'visible' &&
          this.shouldPlay &&
          !this.isMusicMuted &&
          audio.paused
        ) {
          audio.play().catch(() => {
            this.attachGestureUnlock();
          });
        }
      });

      this.bgMusic = audio;
    }
  }

  private detachGestureUnlock = () => {
    if (!this.gestureHookAttached || typeof window === 'undefined') return;
    window.removeEventListener('pointerdown', this.handleGestureUnlock);
    window.removeEventListener('touchstart', this.handleGestureUnlock);
    window.removeEventListener('click', this.handleGestureUnlock);
    window.removeEventListener('keydown', this.handleGestureUnlock);
    this.gestureHookAttached = false;
  };

  private handleGestureUnlock = () => {
    if (!this.bgMusic || !this.shouldPlay || this.isMusicMuted) {
      this.detachGestureUnlock();
      return;
    }

    if (!this.bgMusic.paused) {
      this.detachGestureUnlock();
      return;
    }

    this.bgMusic.volume = BASE_MUSIC_VOLUME;
    this.bgMusic
      .play()
      .then(() => {
        this.detachGestureUnlock();
      })
      .catch(() => {
        // Keep listeners attached until a valid user activation unlocks audio
      });
  };

  private attachGestureUnlock() {
    if (this.gestureHookAttached || typeof window === 'undefined') return;
    this.gestureHookAttached = true;

    window.addEventListener('pointerdown', this.handleGestureUnlock, { passive: true });
    window.addEventListener('touchstart', this.handleGestureUnlock, { passive: true });
    window.addEventListener('click', this.handleGestureUnlock, { passive: true });
    window.addEventListener('keydown', this.handleGestureUnlock, { passive: true });
  }

  public startMusic() {
    this.shouldPlay = true;
    if (!this.bgMusic || this.isMusicMuted) return;

    this.bgMusic.volume = BASE_MUSIC_VOLUME;
    if (!this.bgMusic.paused) {
      this.detachGestureUnlock();
      return;
    }

    this.bgMusic
      .play()
      .then(() => {
        this.detachGestureUnlock();
      })
      .catch(() => {
        this.attachGestureUnlock();
      });
  }

  public ensurePlaying() {
    if (!this.bgMusic || !this.shouldPlay || this.isMusicMuted) return;
    if (this.bgMusic.paused) {
      this.bgMusic.volume = BASE_MUSIC_VOLUME;
      this.bgMusic
        .play()
        .then(() => {
          this.detachGestureUnlock();
        })
        .catch(() => {
          this.attachGestureUnlock();
        });
    }
  }

  public stopMusic() {
    this.shouldPlay = false;
    this.detachGestureUnlock();
    if (!this.bgMusic) return;
    try {
      this.bgMusic.pause();
    } catch {}
  }

  public toggleMusicMute(): boolean {
    this.isMusicMuted = !this.isMusicMuted;
    if (!this.bgMusic) return this.isMusicMuted;

    if (this.isMusicMuted) {
      this.detachGestureUnlock();
      this.bgMusic.pause();
    } else {
      this.shouldPlay = true;
      this.bgMusic.volume = BASE_MUSIC_VOLUME;
      this.bgMusic
        .play()
        .then(() => {
          this.detachGestureUnlock();
        })
        .catch(() => {
          this.attachGestureUnlock();
        });
    }
    return this.isMusicMuted;
  }
}

export const audioManager = new AudioManager();
