/**
 * Sound Effects Manager
 * Handles all game audio for Phantom Phisher
 */

export class SoundManager {
  private enabled: boolean = true;
  private audioContext: AudioContext | null = null;

  constructor() {
    // Initialize Web Audio API
    if (typeof window !== 'undefined' && 'AudioContext' in window) {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }

  /**
   * Enable/disable sound effects
   */
  setEnabled(enabled: boolean) {
    this.enabled = enabled;
    if (typeof window !== 'undefined') {
      localStorage.setItem('soundEnabled', enabled.toString());
    }
  }

  isEnabled(): boolean {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('soundEnabled');
      return stored !== null ? stored === 'true' : this.enabled;
    }
    return this.enabled;
  }

  /**
   * Play a synthesized tone
   */
  private playTone(frequency: number, duration: number, volume: number = 0.3) {
    if (!this.enabled || !this.audioContext) return;

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(volume, this.audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);

    oscillator.start(this.audioContext.currentTime);
    oscillator.stop(this.audioContext.currentTime + duration);
  }

  /**
   * Spooky ghost sound (descending tone)
   */
  playGhostSound() {
    if (!this.enabled || !this.audioContext) return;

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(600, this.audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(200, this.audioContext.currentTime + 0.5);

    gainNode.gain.setValueAtTime(0.2, this.audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.5);

    oscillator.start(this.audioContext.currentTime);
    oscillator.stop(this.audioContext.currentTime + 0.5);
  }

  /**
   * Correct answer sound (happy chime)
   */
  playCorrectSound() {
    if (!this.enabled || !this.audioContext) return;

    // Play ascending notes
    const notes = [523.25, 659.25, 783.99]; // C, E, G
    notes.forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 0.15, 0.2), i * 100);
    });
  }

  /**
   * Wrong answer sound (descending tone)
   */
  playWrongSound() {
    if (!this.enabled || !this.audioContext) return;

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.type = 'sawtooth';
    oscillator.frequency.setValueAtTime(300, this.audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(150, this.audioContext.currentTime + 0.3);

    gainNode.gain.setValueAtTime(0.15, this.audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.3);

    oscillator.start(this.audioContext.currentTime);
    oscillator.stop(this.audioContext.currentTime + 0.3);
  }

  /**
   * Warning sound for phishing detection
   */
  playWarningSound() {
    if (!this.enabled || !this.audioContext) return;

    // Alternating high-low alarm
    this.playTone(800, 0.15, 0.25);
    setTimeout(() => this.playTone(600, 0.15, 0.25), 150);
  }

  /**
   * Achievement unlock sound
   */
  playAchievementSound() {
    if (!this.enabled || !this.audioContext) return;

    // Triumphant fanfare
    const melody = [
      { freq: 523.25, time: 0 },    // C
      { freq: 659.25, time: 150 },  // E
      { freq: 783.99, time: 300 },  // G
      { freq: 1046.50, time: 450 }, // C (high)
    ];

    melody.forEach(({ freq, time }) => {
      setTimeout(() => this.playTone(freq, 0.2, 0.2), time);
    });
  }

  /**
   * Hover/click UI sound (subtle)
   */
  playClickSound() {
    if (!this.enabled) return;
    this.playTone(800, 0.05, 0.1);
  }

  /**
   * Page transition whoosh
   */
  playWhooshSound() {
    if (!this.enabled || !this.audioContext) return;

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.type = 'sawtooth';
    oscillator.frequency.setValueAtTime(200, this.audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(50, this.audioContext.currentTime + 0.2);

    gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.2);

    oscillator.start(this.audioContext.currentTime);
    oscillator.stop(this.audioContext.currentTime + 0.2);
  }

  /**
   * Spooky ambient background (optional loop)
   */
  playAmbientLoop() {
    if (!this.enabled || !this.audioContext) return;

    // Low frequency rumble
    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.type = 'sine';
    oscillator.frequency.value = 55; // A1 note
    gainNode.gain.value = 0.05;

    // Would need to be managed differently for looping
    // This is just a demo
  }
}

// Singleton instance
export const soundManager = new SoundManager();
