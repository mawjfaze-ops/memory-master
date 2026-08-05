const UI = {
  screens: {}, currentScreen: null, lang: 'en', isRTL: false,

  init() {
    this.screens = {
      menu: document.getElementById('screen-menu'),
      game: document.getElementById('screen-game'),
      levelSelect: document.getElementById('screen-levels'),
      settings: document.getElementById('screen-settings'),
      achievements: document.getElementById('screen-achievements'),
      pause: document.getElementById('screen-pause'),
      gameOver: document.getElementById('screen-gameover'),
      victory: document.getElementById('screen-victory')
    };
    this.updateLanguage();
    this.bindEvents();
    this.renderAchievements();
    this.renderLevelSelect();
    this.updateMenuButtons();
    this.checkInstallPrompt();
  },

  updateLanguage() {
    const s = Storage.getSettings();
    this.lang = s.language;
    this.isRTL = this.lang === 'ar';
    document.documentElement.lang = this.lang;
    document.documentElement.dir = this.isRTL ? 'rtl' : 'ltr';
    this.translatePage();
  },

  translatePage() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
    });
  },

  showScreen(name) {
    Object.values(this.screens).forEach(s => s?.classList.add('hidden'));
    if (this.screens[name]) {
      this.screens[name].classList.remove('hidden');
      this.currentScreen = name;
    }
    if (name === 'menu') AudioEngine.startMusic();
    else if (name === 'game') AudioEngine.stopMusic();
  },

  bindEvents() {
    document.getElementById('btn-play')?.addEventListener('click', () => {
      AudioEngine.playClick();
      const save = Storage.get();
      Game.startLevel(save.currentLevel || 1);
    });

    document.getElementById('btn-continue')?.addEventListener('click', () => {
      AudioEngine.playClick();
      const save = Storage.get();
      Game.startLevel(save.currentLevel || 1);
    });

    document.getElementById('btn-levels')?.addEventListener('click', () => {
      AudioEngine.playClick();
      this.renderLevelSelect();
      this.showScreen('levelSelect');
    });

    document.getElementById('btn-settings')?.addEventListener('click', () => {
      AudioEngine.playClick();
      this.loadSettings();
      this.showScreen('settings');
    });

    document.getElementById('btn-achievements')?.addEventListener('click', () => {
      AudioEngine.playClick();
      this.renderAchievements();
      this.showScreen('achievements');
    });

    document.getElementById('btn-pause')?.addEventListener('click', () => {
      AudioEngine.playClick();
      Game.pause();
    });

    document.getElementById('btn-resume')?.addEventListener('click', () => {
      AudioEngine.playClick();
      Game.resume();
    });

    document.getElementById('btn-restart')?.addEventListener('click', () => {
      AudioEngine.playClick();
      Game.restart();
    });

    document.getElementById('btn-quit')?.addEventListener('click', () => {
      AudioEngine.playClick();
      Game.quit();
    });

    document.getElementById('btn-settings-back')?.addEventListener('click', () => {
      AudioEngine.playClick();
      this.saveSettings();
      this.showScreen('menu');
    });

    document.getElementById('btn-achievements-back')?.addEventListener('click', () => {
      AudioEngine.playClick();
      this.showScreen('menu');
    });

    document.getElementById('btn-levels-back')?.addEventListener('click', () => {
      AudioEngine.playClick();
      this.showScreen('menu');
    });

    document.getElementById('btn-gameover-retry')?.addEventListener('click', () => {
      AudioEngine.playClick();
      Game.restart();
    });

    document.getElementById('btn-gameover-menu')?.addEventListener('click', () => {
      AudioEngine.playClick();
      this.showScreen('menu');
    });

    document.getElementById('btn-victory-next')?.addEventListener('click', () => {
      AudioEngine.playClick();
      Game.nextLevel();
    });

    document.getElementById('btn-victory-menu')?.addEventListener('click', () => {
      AudioEngine.playClick();
      this.showScreen('menu');
    });

    document.getElementById('btn-reset')?.addEventListener('click', () => {
      AudioEngine.playClick();
      if (confirm(t('confirmReset'))) {
        Storage.reset();
        this.updateMenuButtons();
        this.renderLevelSelect();
        this.renderAchievements();
      }
    });

    document.getElementById('btn-install')?.addEventListener('click', () => {
      AudioEngine.playClick();
      this.installApp();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (this.currentScreen === 'game') Game.pause();
        else if (this.currentScreen === 'pause') Game.resume();
      }
    });

    // Swipe detection
    let touchStartY = 0;
    document.addEventListener('touchstart', e => touchStartY = e.touches[0].clientY);
    document.addEventListener('touchend', e => {
      const diff = touchStartY - e.changedTouches[0].clientY;
      if (Math.abs(diff) > 100 && this.currentScreen === 'game') {
        if (diff > 0) Game.pause();
      }
    });
  },

  updateMenuButtons() {
    const save = Storage.get();
    const continueBtn = document.getElementById('btn-continue');
    if (continueBtn) {
      continueBtn.style.display = save.currentLevel > 1 ? 'inline-flex' : 'none';
    }
    document.getElementById('best-score-display').textContent = (save.totalScore || 0).toLocaleString();
  },

  renderLevelSelect() {
    const grid = document.getElementById('level-grid');
    if (!grid) return;
    const save = Storage.get();
    grid.innerHTML = '';

    LEVELS.forEach(level => {
      const unlocked = level.id <= save.unlockedLevel;
      const stars = save.stars[level.id] || 0;
      const card = document.createElement('div');
      card.className = `level-card ${unlocked ? '' : 'locked'}`;
      card.innerHTML = `
        <div class="level-number">${level.id}</div>
        <div class="level-name">${level.name[this.lang]}</div>
        <div class="level-stars">${'★'.repeat(stars)}${'☆'.repeat(3-stars)}</div>
        ${unlocked ? '' : '<div class="lock-icon">🔒</div>'}
      `;
      if (unlocked) {
        card.addEventListener('click', () => {
          AudioEngine.playClick();
          Game.startLevel(level.id);
        });
      }
      grid.appendChild(card);
    });
  },

  renderAchievements() {
    const list = document.getElementById('achievements-list');
    if (!list) return;
    const save = Storage.get();
    list.innerHTML = '';

    ACHIEVEMENTS.forEach(ach => {
      const earned = save.achievements.includes(ach.id);
      const item = document.createElement('div');
      item.className = `achievement-item ${earned ? 'earned' : 'locked'}`;
      item.innerHTML = `
        <div class="achievement-icon">${earned ? '🏆' : '🔒'}</div>
        <div class="achievement-info">
          <div class="achievement-name">${ach.name[this.lang]}</div>
          <div class="achievement-desc">${ach.desc[this.lang]}</div>
        </div>
      `;
      list.appendChild(item);
    });
  },

  loadSettings() {
    const s = Storage.getSettings();
    document.getElementById('setting-music').checked = s.music;
    document.getElementById('setting-sound').checked = s.sound;
    document.getElementById('setting-language').value = s.language;
    document.getElementById('setting-size').value = s.objectSize;
    document.getElementById('setting-brightness').value = s.brightness;
    document.getElementById('setting-colorblind').checked = s.colorBlind;
    document.getElementById('brightness-value').textContent = s.brightness + '%';
  },

  saveSettings() {
    const settings = {
      music: document.getElementById('setting-music').checked,
      sound: document.getElementById('setting-sound').checked,
      language: document.getElementById('setting-language').value,
      objectSize: document.getElementById('setting-size').value,
      brightness: parseInt(document.getElementById('setting-brightness').value),
      colorBlind: document.getElementById('setting-colorblind').checked
    };
    Storage.saveSettings(settings);
    this.updateLanguage();
    AudioEngine.updateVolumes();
    document.body.style.filter = `brightness(${settings.brightness}%)`;
    if (settings.colorBlind) document.body.classList.add('color-blind');
    else document.body.classList.remove('color-blind');
  },

  updateHUD(data) {
    document.getElementById('hud-level').textContent = `${t('level')} ${data.level}`;
    document.getElementById('hud-score').textContent = data.score;
    document.getElementById('hud-lives').textContent = '❤️'.repeat(data.lives);
    document.getElementById('hud-stars').textContent = '⭐'.repeat(data.stars);
    document.getElementById('hud-timer').textContent = data.timer;
  },

  showGameOver(score, level) {
    document.getElementById('gameover-score').textContent = score;
    document.getElementById('gameover-level').textContent = `${t('level')} ${level}`;
    this.showScreen('gameOver');
    AudioEngine.playGameOver();
    Particles.createConfetti(window.innerWidth / 2, window.innerHeight / 2, 30);
  },

  showVictory(score, level, stars) {
    document.getElementById('victory-score').textContent = score;
    document.getElementById('victory-level').textContent = `${t('level')} ${level}`;
    document.getElementById('victory-stars').textContent = '⭐'.repeat(stars);
    this.showScreen('victory');
    AudioEngine.playVictory();
    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        Particles.createFireworks(
          Math.random() * window.innerWidth,
          Math.random() * window.innerHeight * 0.5
        );
      }, i * 300);
    }
    Particles.createConfetti();
  },

  checkInstallPrompt() {
    const btn = document.getElementById('btn-install');
    if (!btn) return;
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      window.deferredPrompt = e;
      btn.style.display = 'inline-flex';
    });
    if (window.matchMedia('(display-mode: standalone)').matches) {
      btn.style.display = 'none';
    }
  },

  async installApp() {
    if (window.deferredPrompt) {
      window.deferredPrompt.prompt();
      await window.deferredPrompt.userChoice;
      window.deferredPrompt = null;
      document.getElementById('btn-install').style.display = 'none';
    }
  }
};
