// Pure Web Audio API romantic ambient wedding harp & warm pad engine
// Single shared AudioContext, zero external URLs -> zero 403/CORS issues

class AmbientMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private timerId: number | null = null;
  private chimeTimerId: number | null = null;
  private stepIndex = 0;
  private running = false;

  // Romantic Dmaj9 -> Gmaj7 -> Bm9 -> A6 gentle arpeggio sequence (Hz)
  private readonly chords: number[][] = [
    [293.66, 440.0, 554.37, 659.25, 739.99, 659.25], // Dmaj9
    [196.0, 293.66, 493.88, 587.33, 739.99, 587.33], // Gmaj7
    [246.94, 369.99, 440.0, 587.33, 659.25, 587.33], // Bm9
    [220.0, 329.63, 440.0, 554.37, 659.25, 554.37], // A6
  ];

  private ensureContext(): AudioContext | null {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(1.0, this.ctx.currentTime);

      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = "lowpass";
      this.filter.frequency.setValueAtTime(2400, this.ctx.currentTime);

      this.filter.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  private playPluck(
    freq: number,
    volume: number,
    duration: number,
    delaySec = 0
  ) {
    if (!this.ctx || !this.filter) return;
    const start = this.ctx.currentTime + delaySec;

    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();
    const overtoneGain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, start);

    overtone.type = "triangle";
    overtone.frequency.setValueAtTime(freq * 2, start);
    overtoneGain.gain.setValueAtTime(0.16, start);

    noteGain.gain.setValueAtTime(0.0001, start);
    noteGain.gain.linearRampToValueAtTime(volume, start + 0.035);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(noteGain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(noteGain);
    noteGain.connect(this.filter);

    osc.start(start);
    overtone.start(start);
    osc.stop(start + duration + 0.05);
    overtone.stop(start + duration + 0.05);
  }

  private tick = () => {
    if (!this.running || !this.ctx) return;

    const chordIdx = Math.floor(this.stepIndex / 6) % this.chords.length;
    const noteIdx = this.stepIndex % 6;
    const chord = this.chords[chordIdx];

    if (noteIdx === 0) {
      this.playPluck(chord[0] * 0.5, 0.14, 3.8);
    }
    this.playPluck(chord[noteIdx], 0.11, 2.4);

    this.stepIndex++;
    this.timerId = window.setTimeout(this.tick, 600);
  };

  public start(withOpeningChime = false): boolean {
    try {
      const ctx = this.ensureContext();
      if (!ctx || !this.masterGain) return false;

      if (this.timerId !== null) {
        window.clearTimeout(this.timerId);
        this.timerId = null;
      }
      if (this.chimeTimerId !== null) {
        window.clearTimeout(this.chimeTimerId);
        this.chimeTimerId = null;
      }

      this.running = true;

      const beginPlayback = () => {
        if (!this.running || !this.ctx || !this.masterGain) return;
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(
          Math.max(0.01, this.masterGain.gain.value),
          now
        );
        this.masterGain.gain.linearRampToValueAtTime(1.0, now + 0.25);

        if (withOpeningChime) {
          const chimeNotes = [587.33, 739.99, 880.0, 1108.73, 1318.51];
          chimeNotes.forEach((freq, idx) => {
            this.playPluck(freq, 0.12, 1.8, idx * 0.085);
          });
          this.chimeTimerId = window.setTimeout(() => {
            this.tick();
          }, 680);
        } else {
          this.tick();
        }
      };

      if (ctx.state === "suspended") {
        void ctx.resume().then(beginPlayback).catch(() => {});
      } else {
        beginPlayback();
      }

      return true;
    } catch {
      return false;
    }
  }

  public stop() {
    this.running = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.chimeTimerId !== null) {
      window.clearTimeout(this.chimeTimerId);
      this.chimeTimerId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.2);
    }
  }
}

export const ambientMusic = new AmbientMusicEngine();
