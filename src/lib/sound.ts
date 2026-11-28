// Procedural Web Audio API horror sound effects (bat wing flaps, web snap, thunder rumble, carnival organ drone)
// Runs 100% locally in the browser with zero external audio assets or API calls.

class HorrorSoundEngine {
  private ctx: AudioContext | null = null;
  private enabled: boolean = true;
  private droneNodes: { osc1: OscillatorNode; osc2: OscillatorNode; gain: GainNode } | null = null;

  public setEnabled(val: boolean) {
    this.enabled = val;
    if (!val) {
      this.stopCarnivalDrone();
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  private ensureContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  /**
   * Synthesizes a realistic swarm of leathery bat wing flaps rising from bottom to top,
   * layered with a dark carnival sub-bass whoosh.
   */
  public playBatSwarm(intensity: 'subtle' | 'balanced' | 'full' = 'balanced') {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const flapCount = intensity === 'subtle' ? 4 : intensity === 'full' ? 11 : 7;
    const masterGain = ctx.createGain();
    const volumeScale = intensity === 'subtle' ? 0.14 : intensity === 'full' ? 0.34 : 0.24;
    masterGain.gain.setValueAtTime(volumeScale, now);
    masterGain.connect(ctx.destination);

    const sampleRate = ctx.sampleRate;
    const noiseLength = Math.floor(sampleRate * 1.4);
    const noiseBuffer = ctx.createBuffer(1, noiseLength, sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseLength; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sampleRate * 0.9));
    }

    for (let i = 0; i < flapCount; i++) {
      const startTime = now + i * 0.085 + Math.random() * 0.035;
      const flapDuration = 0.14 + Math.random() * 0.05;

      const src = ctx.createBufferSource();
      src.buffer = noiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      const baseFreq = 260 + i * 32 + Math.random() * 90;
      filter.frequency.setValueAtTime(baseFreq * 0.7, startTime);
      filter.frequency.exponentialRampToValueAtTime(baseFreq * 1.65, startTime + flapDuration * 0.45);
      filter.frequency.exponentialRampToValueAtTime(baseFreq * 0.55, startTime + flapDuration);
      filter.Q.value = 2.4;

      const flapGain = ctx.createGain();
      flapGain.gain.setValueAtTime(0.001, startTime);
      flapGain.gain.exponentialRampToValueAtTime(0.85, startTime + flapDuration * 0.35);
      flapGain.gain.exponentialRampToValueAtTime(0.001, startTime + flapDuration);

      if (typeof ctx.createStereoPanner === 'function') {
        const panner = ctx.createStereoPanner();
        panner.pan.setValueAtTime((Math.random() * 2 - 1) * 0.85, startTime);
        src.connect(filter);
        filter.connect(flapGain);
        flapGain.connect(panner);
        panner.connect(masterGain);
      } else {
        src.connect(filter);
        filter.connect(flapGain);
        flapGain.connect(masterGain);
      }

      src.start(startTime);
      src.stop(startTime + flapDuration + 0.02);
    }

    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(68, now);
    osc.frequency.exponentialRampToValueAtTime(118, now + 0.75);

    const oscGain = ctx.createGain();
    oscGain.gain.setValueAtTime(0.001, now);
    oscGain.gain.linearRampToValueAtTime(0.28, now + 0.25);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);

    osc.connect(oscGain);
    oscGain.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.95);
  }

  /**
   * Subtle eerie silk pluck & resonant snap when throwing a glowing spiderweb on click
   */
  public playWebSnap() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(580, now);
    osc.frequency.exponentialRampToValueAtTime(195, now + 0.16);

    const harmonic = ctx.createOscillator();
    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(890, now);
    harmonic.frequency.exponentialRampToValueAtTime(310, now + 0.12);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.075, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    osc.connect(gain);
    harmonic.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 0.19);
    harmonic.stop(now + 0.19);
  }

  /**
   * Distant low thunder rumble accompanying storm cloud lightning flashes
   */
  public playDistantThunder() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const sampleRate = ctx.sampleRate;
    const len = Math.floor(sampleRate * 2.2);
    const buffer = ctx.createBuffer(1, len, sampleRate);
    const ch = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sampleRate * 0.85));
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(140, now);
    lp.frequency.exponentialRampToValueAtTime(55, now + 2.0);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.18);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 2.15);

    src.connect(lp);
    lp.connect(gain);
    gain.connect(ctx.destination);

    src.start(now);
    src.stop(now + 2.2);
  }

  /**
   * Optional eerie low carnival organ drone
   */
  public startCarnivalDrone() {
    const ctx = this.ensureContext();
    if (!ctx || this.droneNodes) return;

    const now = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    osc1.type = 'sawtooth';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(55, now); // Low A1
    osc2.frequency.setValueAtTime(82.41, now); // E2 fifth

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(190, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.032, now + 1.5);

    osc1.connect(lp);
    osc2.connect(lp);
    lp.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    this.droneNodes = { osc1, osc2, gain };
  }

  public stopCarnivalDrone() {
    if (!this.droneNodes || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      this.droneNodes.gain.gain.setTargetAtTime(0.0001, now, 0.25);
      const nodes = this.droneNodes;
      this.droneNodes = null;
      setTimeout(() => {
        try {
          nodes.osc1.stop();
          nodes.osc2.stop();
        } catch {}
      }, 600);
    } catch {
      this.droneNodes = null;
    }
  }
}

export const horrorSound = new HorrorSoundEngine();
