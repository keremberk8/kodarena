// Procedural Web Audio API sound synthesizer — zero external audio files needed!

class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;

  public setEnabled(val: boolean) {
    this.enabled = val;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.14,
    delay = 0,
    freqEnd?: number
  ) {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (freqEnd !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public click() {
    this.playTone(620, 0.055, 'triangle', 0.07, 0, 480);
  }

  public correct() {
    this.playTone(523.25, 0.12, 'triangle', 0.15, 0);
    this.playTone(659.25, 0.12, 'triangle', 0.15, 0.08);
    this.playTone(783.99, 0.22, 'sine', 0.16, 0.16);
  }

  public wrong() {
    this.playTone(230, 0.16, 'sawtooth', 0.11, 0, 165);
    this.playTone(170, 0.22, 'sawtooth', 0.11, 0.12, 110);
  }

  public laser() {
    this.playTone(1200, 0.14, 'sawtooth', 0.12, 0, 220);
    this.playTone(880, 0.1, 'square', 0.07, 0.03, 180);
  }

  public explode() {
    const ctx = this.getContext();
    if (!ctx) return;
    // White noise burst + sub bass drop
    const bufferSize = ctx.sampleRate * 0.28;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.28));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(900, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(90, ctx.currentTime + 0.26);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.22, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.27);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();
    this.playTone(120, 0.25, 'sine', 0.2, 0, 38);
  }

  public levelUp() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      this.playTone(n, 0.18, 'triangle', 0.16, i * 0.09);
    });
  }

  public powerup() {
    this.playTone(360, 0.28, 'sine', 0.14, 0, 1180);
    this.playTone(540, 0.24, 'triangle', 0.1, 0.06, 1420);
  }

  public step() {
    this.playTone(440, 0.05, 'sine', 0.06, 0, 520);
  }

  public tick() {
    this.playTone(880, 0.04, 'square', 0.05);
  }

  public emp() {
    this.playTone(720, 0.45, 'sine', 0.16, 0, 95);
    this.playTone(320, 0.4, 'triangle', 0.12, 0.05, 60);
  }
}

export const sound = new SoundEngine();
