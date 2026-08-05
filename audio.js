const AudioEngine = {
  ctx: null,
  masterGain: null,
  musicGain: null,
  sfxGain: null,
  musicOsc: null,
  musicInterval: null,
  enabled: true,

  init() {
    if (this.ctx) return;
    this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    this.masterGain = this.ctx.createGain();
    this.masterGain.connect(this.ctx.destination);
    this.musicGain = this.ctx.createGain();
    this.musicGain.connect(this.masterGain);
    this.sfxGain = this.ctx.createGain();
    this.sfxGain.connect(this.masterGain);
    this.updateVolumes();
  },

  updateVolumes() {
    const s = Storage.getSettings();
    if (this.musicGain) this.musicGain.gain.value = s.music ? 0.15 : 0;
    if (this.sfxGain) this.sfxGain.gain.value = s.sound ? 0.4 : 0;
  },

  playTone(freq, type, duration, delay = 0, vol = 1) {
    if (!this.ctx) this.init();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);
    gain.gain.setValueAtTime(vol, this.ctx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + delay + duration);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(this.ctx.currentTime + delay);
    osc.stop(this.ctx.currentTime + delay + duration);
  },

  playCorrect() {
    this.playTone(523, 'sine', 0.1, 0, 0.5);
    this.playTone(659, 'sine', 0.1, 0.1, 0.5);
    this.playTone(784, 'sine', 0.2, 0.2, 0.5);
  },

  playWrong() {
    this.playTone(200, 'sawtooth', 0.3, 0, 0.3);
    this.playTone(150, 'sawtooth', 0.4, 0.2, 0.3);
  },

  playVictory() {
    [523, 659, 784, 1047].forEach((f, i) => this.playTone(f, 'sine', 0.3, i * 0.15, 0.4));
  },

  playGameOver() {
    [400, 350, 300, 200].forEach((f, i) => this.playTone(f, 'triangle', 0.4, i * 0.2, 0.3));
  },

  playClick() {
    this.playTone(800, 'sine', 0.05, 0, 0.2);
  },

  playFlip() {
    this.playTone(600, 'sine', 0.08, 0, 0.15);
  },

  playLevelUp() {
    [440, 554, 659, 880].forEach((f, i) => this.playTone(f, 'sine', 0.2, i * 0.1, 0.3));
  },

  startMusic() {
    if (!this.ctx) this.init();
    if (this.musicInterval) return;
    const notes = [261.63, 329.63, 392, 523.25, 392, 329.63];
    let i = 0;
    this.musicInterval = setInterval(() => {
      if (Storage.getSettings().music) {
        this.playTone(notes[i % notes.length], 'sine', 0.4, 0, 0.08);
      }
      i++;
    }, 800);
  },

  stopMusic() {
    if (this.musicInterval) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
  }
};
