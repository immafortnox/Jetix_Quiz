export class JetixAudioEngine {
  private ctx: AudioContext | null = null;
  public enabled = true;
  private mutedBySystem = false;

  public init(): void {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended' && !this.mutedBySystem) {
      this.ctx.resume().catch(() => {});
    }
  }

  public setSystemMute(mute: boolean): void {
    this.mutedBySystem = mute;
    if (!this.ctx) return;
    if (mute && this.ctx.state === 'running') {
      this.ctx.suspend().catch(() => {});
    } else if (!mute && this.enabled && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  private playTone(
    freq: number,
    type: OscillatorType,
    duration: number,
    delay = 0,
    gainVal = 0.095
  ): void {
    if (!this.enabled || this.mutedBySystem) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(gainVal, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    } catch {
      // Ignore Web Audio restrictions prior to user gesture
    }
  }

  public click(): void {
    this.playTone(540, 'triangle', 0.05, 0, 0.08);
  }

  public correct(streak = 1): void {
    const semitones = Math.min(6, Math.max(0, streak - 1));
    const factor = Math.pow(2, semitones / 12);
    this.playTone(523.25 * factor, 'square', 0.08, 0, 0.07);
    this.playTone(659.25 * factor, 'square', 0.08, 0.06, 0.07);
    this.playTone(783.99 * factor, 'square', 0.1, 0.12, 0.08);
    this.playTone(1046.5 * factor, 'triangle', 0.18, 0.19, 0.095);
  }

  public speedBonus(): void {
    this.playTone(1318.5, 'sine', 0.08, 0.11, 0.065);
    this.playTone(1567.98, 'triangle', 0.13, 0.17, 0.075);
  }

  public wrong(): void {
    this.playTone(235, 'sawtooth', 0.12, 0, 0.085);
    this.playTone(170, 'sawtooth', 0.22, 0.1, 0.095);
  }

  public tick(urgent = false): void {
    this.playTone(urgent ? 980 : 760, 'square', 0.038, 0, urgent ? 0.05 : 0.032);
  }

  public shieldOn(): void {
    this.playTone(392, 'triangle', 0.075, 0, 0.085);
    this.playTone(587.33, 'triangle', 0.09, 0.055, 0.085);
    this.playTone(783.99, 'sine', 0.15, 0.12, 0.095);
  }

  public shieldBlock(): void {
    this.playTone(466.16, 'triangle', 0.085, 0, 0.095);
    this.playTone(311.13, 'square', 0.11, 0.065, 0.065);
    this.playTone(622.25, 'sine', 0.13, 0.13, 0.08);
  }

  public fiftyFifty(): void {
    this.playTone(680, 'triangle', 0.055, 0, 0.075);
    this.playTone(460, 'triangle', 0.075, 0.065, 0.075);
  }

  public skip(): void {
    this.playTone(440, 'sine', 0.065, 0, 0.065);
    this.playTone(660, 'sine', 0.085, 0.055, 0.065);
  }

  public achievement(): void {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.playTone(f, 'triangle', 0.13, i * 0.06, 0.085);
    });
  }

  public newRecord(): void {
    [440, 554.37, 659.25, 880, 1108.73].forEach((f, i) => {
      this.playTone(f, 'triangle', 0.16, i * 0.075, 0.1);
    });
  }

  public fanfare(): void {
    [440, 554.37, 659.25, 880].forEach((f, i) => {
      this.playTone(f, 'triangle', 0.16, i * 0.085, 0.1);
    });
  }
}

export const sfx = new JetixAudioEngine();
