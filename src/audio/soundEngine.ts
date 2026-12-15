import { WorldId } from '../types/game';

type SoundCue = 'click' | 'insight' | 'step' | 'contradiction' | 'unlock' | 'error';

class ProceduralSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private ambientGain: GainNode | null = null;
  private activeOscillators: OscillatorNode[] = [];
  private activeInterval: number | null = null;
  private currentWorld: WorldId = 'crossroads';
  private enabled = true;
  private volume = 0.35;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.enabled ? this.volume : 0;
      this.masterGain.connect(this.ctx.destination);

      this.ambientGain = this.ctx.createGain();
      this.ambientGain.gain.value = 0.18;
      this.ambientGain.connect(this.masterGain);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setSettings(enabled: boolean, volume: number) {
    this.enabled = enabled;
    this.volume = Math.max(0, Math.min(1, volume));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.enabled ? this.volume : 0,
        this.ctx.currentTime,
        0.08
      );
    }
    if (!this.enabled) {
      this.stopAmbient();
    } else if (this.ctx) {
      this.playWorldAmbience(this.currentWorld);
    }
  }

  public stopAmbient() {
    if (this.activeInterval !== null) {
      window.clearInterval(this.activeInterval);
      this.activeInterval = null;
    }
    for (const osc of this.activeOscillators) {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // ignore stopped oscillator
      }
    }
    this.activeOscillators = [];
  }

  public playWorldAmbience(world: WorldId) {
    this.currentWorld = world;
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.ambientGain) return;

    this.stopAmbient();

    const profiles: Record<WorldId, { freqs: number[]; type: OscillatorType; pulseMs: number; shimmer: number }> = {
      crossroads: { freqs: [110, 164.81, 220], type: 'sine', pulseMs: 4800, shimmer: 329.63 },
      mirror: { freqs: [146.83, 220, 293.66], type: 'sine', pulseMs: 3600, shimmer: 440 },
      library: { freqs: [130.81, 196, 261.63], type: 'triangle', pulseMs: 5200, shimmer: 392 },
      society: { freqs: [98, 146.83, 185], type: 'triangle', pulseMs: 2800, shimmer: 246.94 },
      mindlab: { freqs: [174.61, 261.63, 349.23], type: 'sine', pulseMs: 2400, shimmer: 523.25 },
      void: { freqs: [65.41, 98, 130.81], type: 'sine', pulseMs: 6000, shimmer: 293.66 },
      machine: { freqs: [110, 165, 247.5], type: 'sawtooth', pulseMs: 1800, shimmer: 440 },
      creation: { freqs: [110, 164.81, 246.94, 329.63], type: 'sine', pulseMs: 4200, shimmer: 493.88 },
    };

    const profile = profiles[world];
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = world === 'machine' ? 420 : world === 'void' ? 280 : 540;
    filter.connect(this.ambientGain);

    for (const freq of profile.freqs) {
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = profile.type;
      osc.frequency.value = freq;
      oscGain.gain.value = world === 'machine' ? 0.04 : 0.09;
      osc.connect(oscGain);
      oscGain.connect(filter);
      osc.start();
      this.activeOscillators.push(osc);
    }

    // Subtle periodic world motif tone
    this.activeInterval = window.setInterval(() => {
      if (!this.enabled || !this.ctx || !this.masterGain) return;
      if (this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime;
      const tone = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      tone.type = world === 'machine' ? 'square' : 'sine';
      tone.frequency.setValueAtTime(profile.shimmer, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(world === 'machine' ? 0.015 : 0.03, now + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);
      tone.connect(gain);
      gain.connect(this.masterGain);
      tone.start(now);
      tone.stop(now + 1.7);
    }, profile.pulseMs);
  }

  public playCue(cue: SoundCue) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const playTone = (freq: number, delay: number, duration: number, type: OscillatorType = 'sine', peak = 0.12) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + delay);
      gain.gain.setValueAtTime(0.0001, now + delay);
      gain.gain.exponentialRampToValueAtTime(peak, now + delay + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + duration);
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(now + delay);
      osc.stop(now + delay + duration + 0.05);
    };

    switch (cue) {
      case 'click':
        playTone(440, 0, 0.08, 'sine', 0.07);
        break;
      case 'step':
        playTone(523.25, 0, 0.14, 'sine', 0.09);
        playTone(659.25, 0.07, 0.18, 'sine', 0.08);
        break;
      case 'insight':
        playTone(392, 0, 0.25, 'sine', 0.1);
        playTone(587.33, 0.09, 0.35, 'sine', 0.1);
        playTone(783.99, 0.18, 0.5, 'sine', 0.08);
        break;
      case 'unlock':
        playTone(293.66, 0, 0.25, 'triangle', 0.1);
        playTone(440, 0.1, 0.3, 'triangle', 0.1);
        playTone(659.25, 0.2, 0.55, 'sine', 0.12);
        break;
      case 'contradiction':
        playTone(311.13, 0, 0.28, 'triangle', 0.09);
        playTone(293.66, 0.15, 0.35, 'triangle', 0.09);
        break;
      case 'error':
        playTone(185, 0, 0.18, 'sawtooth', 0.06);
        break;
    }
  }
}

export const soundEngine = new ProceduralSoundEngine();
