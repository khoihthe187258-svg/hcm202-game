"use client";

type NodeCtx = AudioContext & { webkitAudioContext?: typeof AudioContext };

class AudioManager {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private musicNodes: (OscillatorNode | AudioBufferSourceNode)[] = [];
  private muted = false;
  private musicStarted = false;
  private listeners = new Set<() => void>();

  init() {
    if (typeof window === "undefined") return;
    if (this.ctx) return;
    try {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      this.ctx = new Ctor() as NodeCtx;
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 1;
      this.masterGain.connect(this.ctx.destination);
    } catch {
      this.ctx = null;
    }
  }

  async resume() {
    this.init();
    if (this.ctx?.state === "suspended") {
      try {
        await this.ctx.resume();
      } catch {}
    }
  }

  setMuted(m: boolean) {
    this.muted = m;
    if (this.masterGain) {
      this.masterGain.gain.value = m ? 0 : 1;
    }
    this.listeners.forEach((fn) => fn());
  }

  isMuted() {
    return this.muted;
  }

  subscribe(fn: () => void) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = "sine",
    volume = 0.15,
    startOffset = 0
  ) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    const start = this.ctx.currentTime + startOffset;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    osc.connect(gain).connect(this.masterGain);
    osc.start(start);
    osc.stop(start + duration + 0.05);
  }

  click() {
    this.init();
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(1200, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(600, this.ctx.currentTime + 0.05);
    gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);
    osc.connect(gain).connect(this.masterGain);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.1);
  }

  correct() {
    this.init();
    // C5 - E5 - G5 ascending
    [523.25, 659.25, 783.99].forEach((f, i) => {
      this.playTone(f, 0.3, "triangle", 0.15, i * 0.08);
    });
  }

  incorrect() {
    this.init();
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(300, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(100, this.ctx.currentTime + 0.4);
    gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.4);
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 800;
    osc.connect(filter).connect(gain).connect(this.masterGain);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.45);
  }

  achievement() {
    this.init();
    // C - E - G - C fanfare
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.playTone(f, 0.45, "triangle", 0.17, i * 0.1);
    });
    // Gold shimmer layer
    [1567.98, 2093].forEach((f, i) => {
      this.playTone(f, 0.8, "sine", 0.05, 0.4 + i * 0.05);
    });
  }

  explosion() {
    this.init();
    if (!this.ctx || !this.masterGain) return;
    const bufferSize = Math.floor(this.ctx.sampleRate * 0.6);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const t = i / bufferSize;
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 1.5);
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.4, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.6);
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2000, this.ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(200, this.ctx.currentTime + 0.6);
    noise.connect(filter).connect(gain).connect(this.masterGain);
    noise.start();
    // Low rumble
    const rumble = this.ctx.createOscillator();
    rumble.type = "sine";
    rumble.frequency.setValueAtTime(80, this.ctx.currentTime);
    rumble.frequency.exponentialRampToValueAtTime(30, this.ctx.currentTime + 0.5);
    const rGain = this.ctx.createGain();
    rGain.gain.setValueAtTime(0.3, this.ctx.currentTime);
    rGain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.5);
    rumble.connect(rGain).connect(this.masterGain);
    rumble.start();
    rumble.stop(this.ctx.currentTime + 0.55);
  }

  victory() {
    this.init();
    // Longer fanfare: C - E - G - C - E - G - C
    const notes = [
      { f: 523.25, d: 0.25 },
      { f: 659.25, d: 0.25 },
      { f: 783.99, d: 0.25 },
      { f: 1046.5, d: 0.4 },
      { f: 783.99, d: 0.2 },
      { f: 1046.5, d: 0.6 },
    ];
    let offset = 0;
    notes.forEach(({ f, d }) => {
      this.playTone(f, d + 0.2, "triangle", 0.18, offset);
      this.playTone(f * 2, d + 0.3, "sine", 0.05, offset);
      offset += d;
    });
  }

  pickup() {
    this.init();
    // Short ascending arp
    [659.25, 880, 1174.66].forEach((f, i) => {
      this.playTone(f, 0.15, "triangle", 0.12, i * 0.04);
    });
  }

  startAmbientMusic() {
    this.init();
    if (!this.ctx || !this.masterGain || this.musicStarted) return;
    this.musicStarted = true;

    const music = this.ctx.createGain();
    music.gain.value = 0.08;
    music.connect(this.masterGain);
    this.musicGain = music;

    // Ambient drone: C minor pentatonic with slow LFO
    const baseNotes = [130.81, 155.56, 196.0, 233.08]; // C3, Eb3, G3, Bb3
    baseNotes.forEach((freq, i) => {
      const osc = this.ctx!.createOscillator();
      osc.type = "sine";
      osc.frequency.value = freq;

      const vib = this.ctx!.createOscillator();
      vib.frequency.value = 0.1 + i * 0.05;
      const vibGain = this.ctx!.createGain();
      vibGain.gain.value = 1.5;
      vib.connect(vibGain).connect(osc.frequency);

      const noteGain = this.ctx!.createGain();
      noteGain.gain.value = 0.25;

      // Slow amplitude LFO
      const lfo = this.ctx!.createOscillator();
      lfo.frequency.value = 0.05 + i * 0.02;
      const lfoGain = this.ctx!.createGain();
      lfoGain.gain.value = 0.15;
      lfo.connect(lfoGain).connect(noteGain.gain);

      osc.connect(noteGain).connect(music);
      osc.start();
      vib.start();
      lfo.start();
      this.musicNodes.push(osc, vib, lfo);
    });

    // High shimmer layer
    const shimmerOsc = this.ctx.createOscillator();
    shimmerOsc.type = "sine";
    shimmerOsc.frequency.value = 1046.5; // C6
    const shimmerGain = this.ctx.createGain();
    shimmerGain.gain.value = 0.02;
    const shimmerLfo = this.ctx.createOscillator();
    shimmerLfo.frequency.value = 0.07;
    const shimmerLfoGain = this.ctx.createGain();
    shimmerLfoGain.gain.value = 0.02;
    shimmerLfo.connect(shimmerLfoGain).connect(shimmerGain.gain);
    shimmerOsc.connect(shimmerGain).connect(music);
    shimmerOsc.start();
    shimmerLfo.start();
    this.musicNodes.push(shimmerOsc, shimmerLfo);
  }

  stopAmbientMusic() {
    if (!this.ctx) return;
    this.musicNodes.forEach((node) => {
      try {
        if ("stop" in node) node.stop();
      } catch {}
    });
    this.musicNodes = [];
    this.musicGain?.disconnect();
    this.musicGain = null;
    this.musicStarted = false;
  }
}

export const audio = new AudioManager();
