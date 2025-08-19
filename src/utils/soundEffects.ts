// Sound effect utilities for the EmotiBot app
export class SoundManager {
  private static instance: SoundManager;
  private audioContext: AudioContext | null = null;
  private sounds: { [key: string]: AudioBuffer } = {};

  private constructor() {
    // Initialize audio context on first user interaction
    this.initAudioContext();
  }

  static getInstance(): SoundManager {
    if (!SoundManager.instance) {
      SoundManager.instance = new SoundManager();
    }
    return SoundManager.instance;
  }

  private initAudioContext() {
    try {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    } catch (error) {
      console.warn('Web Audio API not supported');
    }
  }

  // Generate synthetic sounds for emotions
  private createTone(frequency: number, duration: number, type: OscillatorType = 'sine'): AudioBuffer | null {
    if (!this.audioContext) return null;

    const sampleRate = this.audioContext.sampleRate;
    const buffer = this.audioContext.createBuffer(1, duration * sampleRate, sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < data.length; i++) {
      const t = i / sampleRate;
      let value = 0;
      
      switch (type) {
        case 'sine':
          value = Math.sin(2 * Math.PI * frequency * t);
          break;
        case 'square':
          value = Math.sin(2 * Math.PI * frequency * t) > 0 ? 1 : -1;
          break;
        case 'triangle':
          value = (2 / Math.PI) * Math.asin(Math.sin(2 * Math.PI * frequency * t));
          break;
      }
      
      // Apply envelope for smoother sound
      const envelope = Math.exp(-t * 3);
      data[i] = value * envelope * 0.3;
    }

    return buffer;
  }

  // Create emotion-specific sounds
  private generateEmotionSounds() {
    if (!this.audioContext) return;

    // Happy sound - ascending notes
    const happyBuffer = this.audioContext.createBuffer(1, 0.8 * this.audioContext.sampleRate, this.audioContext.sampleRate);
    const happyData = happyBuffer.getChannelData(0);
    const happyFreqs = [523, 659, 784]; // C, E, G major chord
    
    for (let i = 0; i < happyData.length; i++) {
      const t = i / this.audioContext.sampleRate;
      let value = 0;
      happyFreqs.forEach((freq, index) => {
        const delay = index * 0.1;
        if (t > delay) {
          value += Math.sin(2 * Math.PI * freq * (t - delay)) * Math.exp(-(t - delay) * 4);
        }
      });
      happyData[i] = value * 0.2;
    }
    this.sounds.happy = happyBuffer;

    // Sad sound - descending low notes
    const sadBuffer = this.createTone(220, 1.2, 'sine'); // Low A
    if (sadBuffer) this.sounds.sad = sadBuffer;

    // Angry sound - harsh, dissonant
    const angryBuffer = this.audioContext.createBuffer(1, 0.6 * this.audioContext.sampleRate, this.audioContext.sampleRate);
    const angryData = angryBuffer.getChannelData(0);
    
    for (let i = 0; i < angryData.length; i++) {
      const t = i / this.audioContext.sampleRate;
      const value = Math.sin(2 * Math.PI * 150 * t) + 0.5 * Math.sin(2 * Math.PI * 200 * t);
      const envelope = Math.exp(-t * 2);
      angryData[i] = value * envelope * 0.15;
    }
    this.sounds.angry = angryBuffer;

    // Success sound
    const successBuffer = this.audioContext.createBuffer(1, 1.0 * this.audioContext.sampleRate, this.audioContext.sampleRate);
    const successData = successBuffer.getChannelData(0);
    const successFreqs = [523, 659, 784, 1047]; // C major scale up
    
    for (let i = 0; i < successData.length; i++) {
      const t = i / this.audioContext.sampleRate;
      let value = 0;
      successFreqs.forEach((freq, index) => {
        const delay = index * 0.15;
        if (t > delay && t < delay + 0.3) {
          value += Math.sin(2 * Math.PI * freq * (t - delay)) * Math.exp(-(t - delay) * 3);
        }
      });
      successData[i] = value * 0.25;
    }
    this.sounds.success = successBuffer;

    // Click sound
    const clickBuffer = this.createTone(800, 0.1, 'square');
    if (clickBuffer) this.sounds.click = clickBuffer;
  }

  async playSound(soundName: string) {
    if (!this.audioContext || this.audioContext.state === 'suspended') {
      try {
        await this.audioContext?.resume();
      } catch (error) {
        console.warn('Could not resume audio context');
        return;
      }
    }

    if (!this.sounds[soundName]) {
      this.generateEmotionSounds();
    }

    const buffer = this.sounds[soundName];
    if (!buffer || !this.audioContext) return;

    const source = this.audioContext.createBufferSource();
    const gainNode = this.audioContext.createGain();
    
    source.buffer = buffer;
    source.connect(gainNode);
    gainNode.connect(this.audioContext.destination);
    
    gainNode.gain.setValueAtTime(0.5, this.audioContext.currentTime);
    source.start();
  }

  // Enable audio on first user interaction
  async enableAudio() {
    if (this.audioContext?.state === 'suspended') {
      await this.audioContext.resume();
    }
    this.generateEmotionSounds();
  }
}

export const soundManager = SoundManager.getInstance();