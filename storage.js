const Storage = {
  key: 'memory_master_save',

  get() {
    try {
      return JSON.parse(localStorage.getItem(this.key)) || this.default();
    } catch {
      return this.default();
    }
  },

  default() {
    return {
      currentLevel: 1,
      unlockedLevel: 1,
      stars: {},
      bestScores: {},
      achievements: [],
      settings: {
        music: true,
        sound: true,
        language: 'en',
        objectSize: 'auto',
        brightness: 100,
        colorBlind: false
      },
      totalScore: 0
    };
  },

  set(data) {
    localStorage.setItem(this.key, JSON.stringify(data));
  },

  update(updates) {
    const data = this.get();
    this.set({ ...data, ...updates });
  },

  reset() {
    localStorage.removeItem(this.key);
  },

  getSettings() {
    return this.get().settings;
  },

  saveSettings(settings) {
    const data = this.get();
    data.settings = { ...data.settings, ...settings };
    this.set(data);
  }
};

if (typeof module !== 'undefined') module.exports = Storage;
