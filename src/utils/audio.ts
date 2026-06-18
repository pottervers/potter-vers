/**
 * Web Audio Utility for generating organic magical sound effects synthetically
 * without external audio file dependencies.
 */

class MagicAudioSynthesizer {
  private ctx: AudioContext | null = null;

  private initContext() {
    if (!this.ctx) {
      // @ts-ignore
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  /**
   * Play a magical glittering wind chime effect (for Lumos, Alohomora)
   */
  playChime(difficulty: string = 'Easy') {
    try {
      this.initContext();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const count = difficulty === 'Easy' ? 4 : difficulty === 'Medium' ? 6 : 9;

      for (let i = 0; i < count; i++) {
        const time = now + i * 0.12;
        const freq = 800 + i * 250 + Math.random() * 100;
        
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, time);
        
        gain.gain.setValueAtTime(0, time);
        gain.gain.linearRampToValueAtTime(0.15, time + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.4);
        
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        
        osc.start(time);
        osc.stop(time + 0.45);
      }
    } catch (e) {
      console.warn('Audio synthesizing failed:', e);
    }
  }

  /**
   * Play a deep physical magical woosh/zap force (for Expelliarmus, Sectumsempra, Protego)
   */
  playZap() {
    try {
      this.initContext();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      
      const osc = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(120, now);
      osc.frequency.exponentialRampToValueAtTime(600, now + 0.25);
      osc.frequency.exponentialRampToValueAtTime(50, now + 0.6);

      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(240, now);
      osc2.frequency.exponentialRampToValueAtTime(900, now + 0.15);
      osc2.frequency.setValueAtTime(80, now + 0.4);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1000, now);
      filter.frequency.exponentialRampToValueAtTime(200, now + 0.5);

      gain.gain.setValueAtTime(0.18, now);
      gain.gain.linearRampToValueAtTime(0.25, now + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);

      osc.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.7);
      osc2.start(now);
      osc2.stop(now + 0.7);
    } catch (e) {
      console.warn('Audio synthesizing failed:', e);
    }
  }

  /**
   * Play an intense cosmic drone or long rising magical charge (for Expecto Patronum)
   */
  playPatronum() {
    try {
      this.initContext();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;

      // 1. Gentle celestial rising frequencies
      const totalDuration = 1.8;
      
      // Base hum
      const masterGain = this.ctx.createGain();
      masterGain.gain.setValueAtTime(0, now);
      masterGain.gain.linearRampToValueAtTime(0.2, now + 0.3);
      masterGain.gain.exponentialRampToValueAtTime(0.0001, now + totalDuration);
      masterGain.connect(this.ctx.destination);

      const oscSub = this.ctx.createOscillator();
      oscSub.type = 'sine';
      oscSub.frequency.setValueAtTime(90, now);
      oscSub.frequency.linearRampToValueAtTime(180, now + totalDuration);
      oscSub.connect(masterGain);
      oscSub.start(now);
      oscSub.stop(now + totalDuration);

      // Rising spark bells
      for (let i = 0; i < 8; i++) {
        const toneTime = now + i * 0.18;
        const oscBell = this.ctx.createOscillator();
        const bellGain = this.ctx.createGain();
        
        oscBell.type = 'triangle';
        oscBell.frequency.setValueAtTime(500 + i * 180, toneTime);
        
        bellGain.gain.setValueAtTime(0, toneTime);
        bellGain.gain.linearRampToValueAtTime(0.12, toneTime + 0.05);
        bellGain.gain.exponentialRampToValueAtTime(0.0001, toneTime + 0.6);
        
        oscBell.connect(bellGain);
        bellGain.connect(this.ctx.destination);
        
        oscBell.start(toneTime);
        oscBell.stop(toneTime + 0.65);
      }
    } catch (e) {
      console.warn('Audio synthesizing failed:', e);
    }
  }

  /**
   * Speak pronunciation using Web Speech Synthesis if available
   */
  speakSpell(text: string) {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel(); // Stop anything playing
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.pitch = 0.9 + Math.random() * 0.2; // slight Wizard variance
      utterance.rate = 0.85; // stately, mysterious pace
      // Try to find a nice English/British or elegant sounding voice
      const voices = window.speechSynthesis.getVoices();
      const englishVoice = voices.find(v => v.lang.includes('GB') || v.lang.includes('UK') || v.name.includes('Google UK'));
      if (englishVoice) {
        utterance.voice = englishVoice;
      }
      window.speechSynthesis.speak(utterance);
    }
  }
}

export const magicAudio = new MagicAudioSynthesizer();
