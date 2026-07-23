"use client";

// Simple synthesizer using Web Audio API for fast, zero-dependency sound effects

class SoundEngine {
  private ctx: AudioContext | null = null;

  private init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playCorrect() {
    try {
      this.init();
      if (!this.ctx) return;

      const t = this.ctx.currentTime;
      
      // Duolingo correct: bright, ascending two-note chime (E5 -> G5 or similar)
      const osc1 = this.ctx.createOscillator();
      const gain1 = this.ctx.createGain();
      osc1.type = 'sine';
      
      // First note
      osc1.frequency.setValueAtTime(659.25, t); // E5
      // Quick jump to second note
      osc1.frequency.setValueAtTime(783.99, t + 0.1); // G5
      
      gain1.gain.setValueAtTime(0, t);
      gain1.gain.linearRampToValueAtTime(0.3, t + 0.02);
      gain1.gain.linearRampToValueAtTime(0.1, t + 0.1);
      gain1.gain.linearRampToValueAtTime(0.3, t + 0.12);
      gain1.gain.exponentialRampToValueAtTime(0.01, t + 0.4);
      
      osc1.connect(gain1);
      gain1.connect(this.ctx.destination);
      
      osc1.start(t);
      osc1.stop(t + 0.4);

    } catch (e) {
      console.warn("Audio not supported or blocked");
    }
  }

  playIncorrect() {
    try {
      this.init();
      if (!this.ctx) return;

      const t = this.ctx.currentTime;
      
      // Duolingo incorrect: dull, descending "dun-dun"
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      
      osc.frequency.setValueAtTime(300, t);
      osc.frequency.setValueAtTime(200, t + 0.15);
      
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(0.3, t + 0.02);
      gain.gain.linearRampToValueAtTime(0.1, t + 0.15);
      gain.gain.linearRampToValueAtTime(0.3, t + 0.17);
      gain.gain.exponentialRampToValueAtTime(0.01, t + 0.4);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start(t);
      osc.stop(t + 0.4);

    } catch (e) {
      console.warn("Audio not supported or blocked");
    }
  }

  playFanfare() {
    try {
      this.init();
      if (!this.ctx) return;

      const t = this.ctx.currentTime;
      
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc1.type = 'square';
      osc2.type = 'sawtooth';
      
      // Fanfare: C5 -> E5 -> G5 -> C6
      osc1.frequency.setValueAtTime(523.25, t);
      osc1.frequency.setValueAtTime(659.25, t + 0.15);
      osc1.frequency.setValueAtTime(783.99, t + 0.3);
      osc1.frequency.setValueAtTime(1046.50, t + 0.45);

      osc2.frequency.setValueAtTime(523.25, t);
      osc2.frequency.setValueAtTime(659.25, t + 0.15);
      osc2.frequency.setValueAtTime(783.99, t + 0.3);
      osc2.frequency.setValueAtTime(1046.50, t + 0.45);
      
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(0.2, t + 0.05);
      gain.gain.setValueAtTime(0.2, t + 0.45);
      gain.gain.exponentialRampToValueAtTime(0.01, t + 0.8);
      
      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc1.start(t);
      osc2.start(t);
      osc1.stop(t + 0.8);
      osc2.stop(t + 0.8);

    } catch (e) {
      console.warn("Audio not supported or blocked");
    }
  }
}

// Singleton
export const sounds = typeof window !== 'undefined' ? new SoundEngine() : null;
