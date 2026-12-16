// Persistent dual-channel audio manager for looping background music + landmark narration
import { ASSETS } from '../data/assetManifest';

const BASE_MUSIC_VOLUME = 0.25;
const DUCKED_MUSIC_VOLUME = 0.06;
const NARRATION_VOLUME = 1.0;

export interface NarrationState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  hasAudio: boolean;
  needsTapToPlay: boolean;
}

type NarrationListener = (state: NarrationState) => void;

class AudioManager {
  private bgMusic: HTMLAudioElement | null = null;
  private narration: HTMLAudioElement | null = null;
  private gestureHookAttached = false;
  private shouldPlayMusic = false;
  private pendingNarrationPlay = false;
  private narrationEnabled = true;
  private activeNarrationUrl: string | undefined = undefined;
  private targetMusicVolume = BASE_MUSIC_VOLUME;
  private volumeAnimFrame: number | null = null;
  private listeners = new Set<NarrationListener>();

  public isMusicMuted = false;

  constructor() {
    if (typeof window !== 'undefined') {
      const music = new Audio(ASSETS.audio.bgMusic);
      music.loop = true;
      music.preload = 'auto';
      music.volume = BASE_MUSIC_VOLUME;

      music.addEventListener('ended', () => {
        if (this.shouldPlayMusic && !this.isMusicMuted) {
          music.currentTime = 0;
          music.play().catch(() => {
            this.attachGestureUnlock();
          });
        }
      });

      document.addEventListener('visibilitychange', () => {
        if (
          document.visibilityState === 'visible' &&
          this.shouldPlayMusic &&
          !this.isMusicMuted &&
          music.paused
        ) {
          music.play().catch(() => {
            this.attachGestureUnlock();
          });
        }
      });

      this.bgMusic = music;

      const narr = new Audio();
      narr.preload = 'auto';
      narr.volume = NARRATION_VOLUME;

      narr.addEventListener('play', () => {
        this.pendingNarrationPlay = false;
        this.syncMusicDucking();
        this.emitNarrationState();
      });

      narr.addEventListener('pause', () => {
        this.syncMusicDucking();
        this.emitNarrationState();
      });

      narr.addEventListener('ended', () => {
        this.pendingNarrationPlay = false;
        this.syncMusicDucking();
        this.emitNarrationState();
      });

      narr.addEventListener('timeupdate', () => {
        this.emitNarrationState();
      });

      narr.addEventListener('loadedmetadata', () => {
        this.emitNarrationState();
      });

      this.narration = narr;
    }
  }

  public getNarrationState(): NarrationState {
    const narr = this.narration;
    const isPlaying = Boolean(narr && !narr.paused && !narr.ended && this.narrationEnabled);
    return {
      isPlaying,
      currentTime: narr?.currentTime ?? 0,
      duration: Number.isFinite(narr?.duration) ? (narr?.duration ?? 0) : 0,
      hasAudio: Boolean(this.activeNarrationUrl),
      needsTapToPlay: this.pendingNarrationPlay && this.narrationEnabled && !isPlaying,
    };
  }

  public subscribeNarration(listener: NarrationListener): () => void {
    this.listeners.add(listener);
    listener(this.getNarrationState());
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emitNarrationState() {
    const state = this.getNarrationState();
    this.listeners.forEach(fn => fn(state));
  }

  private syncMusicDucking() {
    if (!this.bgMusic) return;
    const isNarrating = Boolean(
      this.narration && !this.narration.paused && !this.narration.ended && this.narrationEnabled
    );
    const desired = isNarrating ? DUCKED_MUSIC_VOLUME : BASE_MUSIC_VOLUME;
    if (Math.abs(this.targetMusicVolume - desired) < 0.005) {
      this.bgMusic.volume = desired;
      return;
    }
    this.animateMusicVolumeTo(desired);
  }

  private animateMusicVolumeTo(desired: number) {
    this.targetMusicVolume = desired;
    if (typeof window === 'undefined' || !this.bgMusic) return;

    if (this.volumeAnimFrame !== null) {
      cancelAnimationFrame(this.volumeAnimFrame);
      this.volumeAnimFrame = null;
    }

    const startVol = this.bgMusic.volume;
    const delta = desired - startVol;
    if (Math.abs(delta) < 0.005) {
      this.bgMusic.volume = desired;
      return;
    }

    const durationMs = 260;
    const startTime = performance.now();

    const step = (now: number) => {
      if (!this.bgMusic) return;
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      this.bgMusic.volume = Math.max(0, Math.min(1, startVol + delta * eased));
      if (t < 1) {
        this.volumeAnimFrame = requestAnimationFrame(step);
      } else {
        this.bgMusic.volume = desired;
        this.volumeAnimFrame = null;
      }
    };

    this.volumeAnimFrame = requestAnimationFrame(step);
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
    let stillBlocked = false;

    if (this.bgMusic && this.shouldPlayMusic && !this.isMusicMuted && this.bgMusic.paused) {
      this.syncMusicDucking();
      this.bgMusic.play().catch(() => {
        stillBlocked = true;
      });
    }

    if (
      this.narration &&
      this.pendingNarrationPlay &&
      this.narrationEnabled &&
      this.activeNarrationUrl &&
      this.narration.paused
    ) {
      this.narration.volume = NARRATION_VOLUME;
      this.narration
        .play()
        .then(() => {
          this.pendingNarrationPlay = false;
          this.syncMusicDucking();
          this.emitNarrationState();
        })
        .catch(() => {
          stillBlocked = true;
        });
    }

    if (!stillBlocked) {
      this.detachGestureUnlock();
    }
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
    this.shouldPlayMusic = true;
    if (!this.bgMusic || this.isMusicMuted) return;

    this.syncMusicDucking();
    if (!this.bgMusic.paused) {
      return;
    }

    this.bgMusic
      .play()
      .then(() => {
        if (!this.pendingNarrationPlay) {
          this.detachGestureUnlock();
        }
      })
      .catch(() => {
        this.attachGestureUnlock();
      });
  }

  public ensurePlaying() {
    if (this.bgMusic && this.shouldPlayMusic && !this.isMusicMuted && this.bgMusic.paused) {
      this.syncMusicDucking();
      this.bgMusic
        .play()
        .then(() => {
          if (!this.pendingNarrationPlay) {
            this.detachGestureUnlock();
          }
        })
        .catch(() => {
          this.attachGestureUnlock();
        });
    }

    if (
      this.narration &&
      this.pendingNarrationPlay &&
      this.narrationEnabled &&
      this.activeNarrationUrl &&
      this.narration.paused
    ) {
      this.narration
        .play()
        .then(() => {
          this.pendingNarrationPlay = false;
          this.syncMusicDucking();
          this.emitNarrationState();
        })
        .catch(() => {
          this.attachGestureUnlock();
        });
    }
  }

  public toggleMusicMute(): boolean {
    this.isMusicMuted = !this.isMusicMuted;
    if (!this.bgMusic) return this.isMusicMuted;

    if (this.isMusicMuted) {
      this.bgMusic.pause();
    } else {
      this.shouldPlayMusic = true;
      this.syncMusicDucking();
      this.bgMusic.play().catch(() => {
        this.attachGestureUnlock();
      });
    }
    return this.isMusicMuted;
  }

  /**
   * Synchronizes the active landmark narration recording.
   * - Pauses and resets when switching to a new landmark URL.
   * - Pauses immediately and restores normal music volume when `enabled` is false (e.g. English mode).
   */
  public syncLandmarkNarration(url: string | undefined, enabled: boolean) {
    const narr = this.narration;
    const prevUrl = this.activeNarrationUrl;
    const prevEnabled = this.narrationEnabled;

    this.narrationEnabled = enabled;
    this.activeNarrationUrl = url;

    if (!narr) return;

    if (!enabled || !url) {
      this.pendingNarrationPlay = false;
      if (!narr.paused) {
        narr.pause();
      }
      if (url && prevUrl !== url) {
        narr.src = url;
        narr.currentTime = 0;
        narr.load();
      }
      this.syncMusicDucking();
      this.emitNarrationState();
      return;
    }

    const isNewTrack = prevUrl !== url;
    if (isNewTrack) {
      narr.pause();
      narr.src = url;
      narr.currentTime = 0;
      narr.load();
    } else if (prevEnabled && !narr.paused) {
      // Same track already actively playing; do not restart
      return;
    } else if (prevEnabled && narr.ended) {
      // Same track already finished; wait for explicit replay or stop switch
      return;
    }

    this.pendingNarrationPlay = true;
    narr.volume = NARRATION_VOLUME;
    narr
      .play()
      .then(() => {
        this.pendingNarrationPlay = false;
        this.syncMusicDucking();
        this.emitNarrationState();
      })
      .catch(() => {
        this.attachGestureUnlock();
        this.syncMusicDucking();
        this.emitNarrationState();
      });
  }

  public toggleNarration() {
    const narr = this.narration;
    if (!narr || !this.activeNarrationUrl || !this.narrationEnabled) return;

    if (!narr.paused && !narr.ended) {
      this.pendingNarrationPlay = false;
      narr.pause();
      this.syncMusicDucking();
      this.emitNarrationState();
      return;
    }

    if (narr.ended) {
      narr.currentTime = 0;
    }

    this.pendingNarrationPlay = true;
    narr
      .play()
      .then(() => {
        this.pendingNarrationPlay = false;
        this.syncMusicDucking();
        this.emitNarrationState();
      })
      .catch(() => {
        this.attachGestureUnlock();
        this.emitNarrationState();
      });
  }

  public replayNarration() {
    const narr = this.narration;
    if (!narr || !this.activeNarrationUrl || !this.narrationEnabled) return;

    narr.pause();
    narr.currentTime = 0;
    this.pendingNarrationPlay = true;
    narr
      .play()
      .then(() => {
        this.pendingNarrationPlay = false;
        this.syncMusicDucking();
        this.emitNarrationState();
      })
      .catch(() => {
        this.attachGestureUnlock();
        this.emitNarrationState();
      });
  }
}

export const audioManager = new AudioManager();
