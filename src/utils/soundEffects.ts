class SoundManager {
  private ctx: AudioContext | null = null;
  private muted = false;

  private ensureCtx(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(val: boolean): void {
    this.muted = val;
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    if (!this.muted) {
      this.playClickTing();
    }
    return this.muted;
  }

  /** Crisp cheerful "ting!" when selecting an answer */
  public playClickTing(): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, now);
    osc.frequency.exponentialRampToValueAtTime(1320, now + 0.08);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.18, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.19);
  }

  /** Funny comical siren when anti-cheat violation triggers */
  public playAlertSiren(): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    for (let i = 0; i < 3; i++) {
      const start = now + i * 0.22;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, start);
      osc.frequency.linearRampToValueAtTime(860, start + 0.1);
      osc.frequency.linearRampToValueAtTime(480, start + 0.2);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.24, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.21);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.22);
    }
  }

  /** Comical sad trombone ("wah-wah-waaah") when score < 78 or disqualified */
  public playSadTrombone(): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    const notes = [
      { freq: 311.13, start: 0, dur: 0.28 },
      { freq: 293.66, start: 0.3, dur: 0.28 },
      { freq: 277.18, start: 0.6, dur: 0.28 },
      { freq: 261.63, start: 0.9, dur: 0.72, slideTo: 220 },
    ];

    notes.forEach((n) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(n.freq, now + n.start);
      if (n.slideTo) {
        osc.frequency.linearRampToValueAtTime(n.slideTo, now + n.start + n.dur);
      }

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(900, now + n.start);

      gain.gain.setValueAtTime(0.001, now + n.start);
      gain.gain.linearRampToValueAtTime(0.14, now + n.start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + n.start + n.dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + n.start);
      osc.stop(now + n.start + n.dur + 0.02);
    });
  }

  /** Upbeat victory fanfare when score >= 78 */
  public playVictoryFanfare(): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    const melody = [
      { freq: 523.25, start: 0, dur: 0.14 },
      { freq: 659.25, start: 0.14, dur: 0.14 },
      { freq: 783.99, start: 0.28, dur: 0.14 },
      { freq: 1046.5, start: 0.44, dur: 0.42 },
      { freq: 783.99, start: 0.68, dur: 0.14 },
      { freq: 1046.5, start: 0.84, dur: 0.55 },
    ];

    melody.forEach((m) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(m.freq, now + m.start);

      gain.gain.setValueAtTime(0.001, now + m.start);
      gain.gain.linearRampToValueAtTime(0.2, now + m.start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + m.start + m.dur);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + m.start);
      osc.stop(now + m.start + m.dur + 0.02);
    });
  }
}

export const soundFX = new SoundManager();
