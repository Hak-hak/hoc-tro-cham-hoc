// Lightweight Web Audio API sound effects & cozy chill lo-fi study loop

class SoundManager {
  private ctx: AudioContext | null = null;
  private sfxEnabled = true;
  private musicEnabled = false;
  private musicTimer: number | null = null;
  private musicGain: GainNode | null = null;
  private chordStep = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setSfxEnabled(enabled: boolean) {
    this.sfxEnabled = enabled;
  }

  public isSfxEnabled() {
    return this.sfxEnabled;
  }

  public isMusicEnabled() {
    return this.musicEnabled;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.12,
    delay = 0,
    slideTo?: number
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  public playClick() {
    if (!this.sfxEnabled) return;
    this.playTone(540, 0.065, 'triangle', 0.08, 0, 680);
  }

  public playSoftPop() {
    if (!this.sfxEnabled) return;
    this.playTone(420, 0.08, 'sine', 0.09, 0, 590);
  }

  public playCorrect() {
    if (!this.sfxEnabled) return;
    this.playTone(523.25, 0.18, 'triangle', 0.12, 0);
    this.playTone(659.25, 0.18, 'triangle', 0.12, 0.085);
    this.playTone(783.99, 0.22, 'triangle', 0.13, 0.17);
    this.playTone(1046.5, 0.38, 'sine', 0.11, 0.26);
  }

  public playWrong() {
    if (!this.sfxEnabled) return;
    this.playTone(392.0, 0.18, 'sine', 0.1, 0, 355);
    this.playTone(329.63, 0.28, 'sine', 0.09, 0.15, 293.66);
  }

  public playRemedialClear() {
    if (!this.sfxEnabled) return;
    const notes = [587.33, 739.99, 880.0, 1174.66];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.26, 'triangle', 0.11, idx * 0.09);
    });
  }

  public playFanfare() {
    if (!this.sfxEnabled) return;
    const melody: Array<[number, number, number]> = [
      [523.25, 0, 0.16],
      [659.25, 0.11, 0.16],
      [783.99, 0.22, 0.18],
      [1046.5, 0.36, 0.34],
      [880.0, 0.56, 0.16],
      [1046.5, 0.72, 0.55],
    ];
    melody.forEach(([freq, delay, dur]) => {
      this.playTone(freq, dur, 'triangle', 0.12, delay);
      this.playTone(freq * 2, dur * 0.7, 'sine', 0.035, delay + 0.01);
    });
  }

  public startMusic() {
    if (this.musicEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.musicEnabled = true;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.linearRampToValueAtTime(0.055, ctx.currentTime + 0.9);
    master.connect(ctx.destination);
    this.musicGain = master;

    const chords: number[][] = [
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63, 329.63],
      [196.0, 246.94, 293.66, 329.63],
    ];
    const sparkle = [523.25, 587.33, 659.25, 783.99, 880.0];

    const triggerBar = () => {
      if (!this.musicEnabled || !this.ctx || !this.musicGain) return;
      const now = this.ctx.currentTime;
      const chord = chords[this.chordStep % chords.length];

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(860, now);
      filter.connect(this.musicGain);

      chord.forEach((freq, i) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const noteGain = this.ctx.createGain();
        osc.type = i === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.04);

        noteGain.gain.setValueAtTime(0.0001, now + i * 0.04);
        noteGain.gain.linearRampToValueAtTime(i === 0 ? 0.34 : 0.2, now + i * 0.04 + 0.35);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.05);

        osc.connect(noteGain);
        noteGain.connect(filter);
        osc.start(now + i * 0.04);
        osc.stop(now + 3.15);
      });

      const picks = [
        sparkle[(this.chordStep * 2) % sparkle.length],
        sparkle[(this.chordStep * 2 + 2) % sparkle.length],
        sparkle[(this.chordStep + 4) % sparkle.length],
      ];
      picks.forEach((freq, idx) => {
        if (!this.ctx || !this.musicGain) return;
        const t = now + 0.72 + idx * 0.72;
        const bell = this.ctx.createOscillator();
        const bellGain = this.ctx.createGain();
        bell.type = 'sine';
        bell.frequency.setValueAtTime(freq, t);

        bellGain.gain.setValueAtTime(0.0001, t);
        bellGain.gain.linearRampToValueAtTime(0.16, t + 0.03);
        bellGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);

        bell.connect(bellGain);
        bellGain.connect(this.musicGain);
        bell.start(t);
        bell.stop(t + 0.95);
      });

      this.chordStep += 1;
    };

    triggerBar();
    this.musicTimer = window.setInterval(triggerBar, 2900);
  }

  public stopMusic() {
    this.musicEnabled = false;
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
    if (this.musicGain && this.ctx) {
      const now = this.ctx.currentTime;
      try {
        this.musicGain.gain.cancelScheduledValues(now);
        this.musicGain.gain.setValueAtTime(Math.max(this.musicGain.gain.value, 0.0001), now);
        this.musicGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      } catch {
        // Ignore ramp errors
      }
      this.musicGain = null;
    }
  }

  public toggleMusic(): boolean {
    if (this.musicEnabled) {
      this.stopMusic();
    } else {
      this.startMusic();
    }
    return this.musicEnabled;
  }
}

export const sound = new SoundManager();
