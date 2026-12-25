// Peaceful Instrumental Background Music Player
// Uses the user-uploaded instrumental WAV track (no vocals, no lyrics)

const INSTRUMENTAL_TRACK_URL =
  '/assets/aistudio/Background_Music_Prompts__Instrumental_Only_-_No_Voice__Smar_29daadbf.wav';

class BackgroundMusicPlayer {
  private audio: HTMLAudioElement | null = null;
  private chimeCtx: AudioContext | null = null;
  private isMuted = false;

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (!this.audio) {
      const el = new Audio(INSTRUMENTAL_TRACK_URL);
      el.loop = true;
      el.preload = 'auto';
      el.volume = 0.45;
      el.muted = this.isMuted;
      this.audio = el;
    }
    return this.audio;
  }

  public async start(): Promise<boolean> {
    const el = this.ensureAudio();
    if (!el) return false;
    el.muted = this.isMuted;
    try {
      await el.play();
      return true;
    } catch {
      return false;
    }
  }

  public pause(): void {
    if (this.audio) {
      this.audio.pause();
    }
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (this.audio) {
      this.audio.muted = muted;
    }
  }

  public playGentleTapChime(): void {
    if (this.isMuted || typeof window === 'undefined') return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      if (!this.chimeCtx) {
        this.chimeCtx = new AudioCtx();
      }
      if (this.chimeCtx.state === 'suspended') {
        void this.chimeCtx.resume();
      }
      const now = this.chimeCtx.currentTime;
      const osc = this.chimeCtx.createOscillator();
      const env = this.chimeCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(784, now);
      env.gain.setValueAtTime(0.0001, now);
      env.gain.exponentialRampToValueAtTime(0.08, now + 0.015);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      osc.connect(env);
      env.connect(this.chimeCtx.destination);
      osc.start(now);
      osc.stop(now + 0.24);
    } catch {
      // ignore if audio context unavailable
    }
  }

  public dispose(): void {
    if (this.audio) {
      this.audio.pause();
      this.audio.src = '';
      this.audio = null;
    }
    if (this.chimeCtx) {
      void this.chimeCtx.close();
      this.chimeCtx = null;
    }
  }
}

export const morningChimePlayer = new BackgroundMusicPlayer();
