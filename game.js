const Game = {
  currentLevel: null, levelData: null, state: 'idle',
  score: 0, lives: 3, stars: 0, timer: 0, timerInterval: null,
  memorizeTime: 0, recallItems: [], playerInput: [],
  round: 1, maxRounds: 1, startTime: 0,

  startLevel(levelId) {
    const level = LEVELS.find(l => l.id === levelId);
    if (!level) return;

    this.currentLevel = level;
    this.score = 0;
    this.lives = level.lives;
    this.stars = 0;
    this.round = 1;
    this.maxRounds = level.rounds || 1;
    this.state = 'memorize';
    this.playerInput = [];

    Storage.update({ currentLevel: levelId });
    UI.showScreen('game');
    UI.updateHUD({ level: levelId, score: 0, lives: this.lives, stars: 0, timer: level.memorizeTime / 1000 });

    setTimeout(() => this.startRound(), 500);
  },

  startRound() {
    this.levelData = this.generateLevelData();
    this.state = 'memorize';
    this.playerInput = [];
    this.memorizeTime = this.currentLevel.memorizeTime;
    this.startTime = Date.now();

    this.renderBoard('memorize');
    this.startTimer(this.memorizeTime / 1000, () => this.startRecall());
    AudioEngine.playLevelUp();
  },

  generateLevelData() {
    const lvl = this.currentLevel;
    const [rows, cols] = lvl.grid;
    const total = rows * cols;

    switch(lvl.type) {
      case 'color':
      case 'position': {
        const count = lvl.count || Math.min(3 + Math.floor(lvl.id / 3), total - 1);
        const indices = this.shuffle([...Array(total).keys()]).slice(0, count);
        const colors = lvl.colors || ['#FF006E','#FB5607','#FFBE0B','#8338EC'];
        return indices.map(i => ({
          index: i,
          color: colors[Math.floor(Math.random() * colors.length)],
          value: null
        }));
      }

      case 'number': {
        const indices = this.shuffle([...Array(total).keys()]).slice(0, 4);
        return indices.map(i => ({
          index: i,
          value: Math.floor(Math.random() * (lvl.range[1] - lvl.range[0] + 1)) + lvl.range[0],
          color: null
        }));
      }

      case 'emoji': {
        const count = Math.min(4 + lvl.id, total);
        const indices = this.shuffle([...Array(total).keys()]).slice(0, count);
        const emojis = this.shuffle([...lvl.emojis]).slice(0, count);
        return indices.map((i, idx) => ({
          index: i,
          emoji: emojis[idx],
          color: null
        }));
      }

      case 'sequence-emoji': {
        const len = lvl.sequenceLength || 4;
        const seq = [];
        for (let i = 0; i < len; i++) {
          seq.push(lvl.emojis[Math.floor(Math.random() * lvl.emojis.length)]);
        }
        return { sequence: seq, currentIndex: 0 };
      }

      case 'sequence-number': {
        const len = lvl.sequenceLength || 5;
        const seq = [];
        for (let i = 0; i < len; i++) {
          seq.push(Math.floor(Math.random() * (lvl.range[1] - lvl.range[0] + 1)) + lvl.range[0]);
        }
        return { sequence: seq, currentIndex: 0 };
      }

      case 'symbol': {
        const count = Math.min(5, total);
        const indices = this.shuffle([...Array(total).keys()]).slice(0, count);
        const syms = this.shuffle([...lvl.symbols]).slice(0, count);
        return indices.map((i, idx) => ({
          index: i,
          symbol: syms[idx],
          color: null
        }));
      }

      case 'shape': {
        const count = Math.min(5, total);
        const indices = this.shuffle([...Array(total).keys()]).slice(0, count);
        const shapes = this.shuffle([...lvl.shapes]).slice(0, count);
        return indices.map((i, idx) => ({
          index: i,
          shape: shapes[idx],
          color: null
        }));
      }

      case 'mixed-color-number': {
        const count = Math.min(4, total);
        const indices = this.shuffle([...Array(total).keys()]).slice(0, count);
        const colors = lvl.colors;
        return indices.map(i => ({
          index: i,
          color: colors[Math.floor(Math.random() * colors.length)],
          value: Math.floor(Math.random() * (lvl.range[1] - lvl.range[0] + 1)) + lvl.range[0]
        }));
      }

      case 'mixed-emoji-position': {
        const count = lvl.count || 5;
        const indices = this.shuffle([...Array(total).keys()]).slice(0, count);
        const emojis = this.shuffle([...lvl.emojis]).slice(0, count);
        return indices.map((i, idx) => ({
          index: i,
          emoji: emojis[idx],
          targetIndex: i
        }));
      }

      case 'mixed-symbol-color': {
        const count = Math.min(6, total);
        const indices = this.shuffle([...Array(total).keys()]).slice(0, count);
        const symbols = this.shuffle([...lvl.symbols]).slice(0, count);
        const colors = lvl.colors;
        return indices.map((i, idx) => ({
          index: i,
          symbol: symbols[idx],
          color: colors[Math.floor(Math.random() * colors.length)]
        }));
      }

      case 'mixed-random': {
        const types = ['color', 'number', 'emoji', 'symbol'];
        const type = types[Math.floor(Math.random() * types.length)];
        const subLvl = { ...lvl, type, colors: ['#FF006E','#FB5607','#FFBE0B','#8338EC'], 
                         emojis: ['🐶','🐱','🐭','🐹'], symbols: ['★','♦','♠','♣'], 
                         range: [1, 9], shapes: ['circle','square','triangle'] };
        this.currentLevel = subLvl;
        return this.generateLevelData();
      }

      case 'speed': {
        const count = lvl.count || 5;
        const indices = this.shuffle([...Array(total).keys()]).slice(0, count);
        const colors = lvl.colors;
        return indices.map(i => ({
          index: i,
          color: colors[Math.floor(Math.random() * colors.length)]
        }));
      }

      case 'ultimate': {
        const count = lvl.count || 8;
        const indices = this.shuffle([...Array(total).keys()]).slice(0, count);
        const types = ['color', 'emoji', 'symbol', 'shape'];
        return indices.map(i => {
          const type = types[Math.floor(Math.random() * types.length)];
          const data = { index: i, type };
          if (type === 'color') data.color = lvl.colors[Math.floor(Math.random() * lvl.colors.length)];
          if (type === 'emoji') data.emoji = lvl.emojis[Math.floor(Math.random() * lvl.emojis.length)];
          if (type === 'symbol') data.symbol = lvl.symbols[Math.floor(Math.random() * lvl.symbols.length)];
          if (type === 'shape') data.shape = lvl.shapes[Math.floor(Math.random() * lvl.shapes.length)];
          return data;
        });
      }

      default: return [];
    }
  },

  renderBoard(phase) {
    const board = document.getElementById('game-board');
    if (!board) return;
    const lvl = this.currentLevel;
    const [rows, cols] = lvl.grid;
    const size = this.getObjectSize();

    board.innerHTML = '';
    board.style.gridTemplateColumns = `repeat(${cols}, ${size}px)`;
    board.style.gridTemplateRows = `repeat(${rows}, ${size}px)`;

    const total = rows * cols;

    if (lvl.type === 'sequence-emoji' || lvl.type === 'sequence-number') {
      // Sequence display
      const seqContainer = document.createElement('div');
      seqContainer.className = 'sequence-display';
      if (phase === 'memorize') {
        this.showSequence(seqContainer);
      } else {
        this.renderSequenceInput(seqContainer);
      }
      board.appendChild(seqContainer);
      return;
    }

    for (let i = 0; i < total; i++) {
      const cell = document.createElement('div');
      cell.className = 'game-cell';
      cell.dataset.index = i;
      cell.style.width = size + 'px';
      cell.style.height = size + 'px';

      const item = this.levelData.find(d => d.index === i);

      if (phase === 'memorize' && item) {
        this.fillCell(cell, item);
        cell.classList.add('reveal');
      } else if (phase === 'recall') {
        cell.classList.add('hidden-content');
        cell.addEventListener('click', () => this.handleCellClick(i, cell));
        cell.addEventListener('touchstart', (e) => { e.preventDefault(); this.handleCellClick(i, cell); });
      }

      board.appendChild(cell);
    }

    const phaseLabel = document.getElementById('phase-label');
    if (phaseLabel) phaseLabel.textContent = phase === 'memorize' ? t('memorize') : t('recall');
  },

  fillCell(cell, item) {
    if (item.color) cell.style.backgroundColor = item.color;
    if (item.value !== null && item.value !== undefined) cell.textContent = item.value;
    if (item.emoji) cell.textContent = item.emoji;
    if (item.symbol) cell.textContent = item.symbol;
    if (item.shape) {
      const shape = document.createElement('div');
      shape.className = `shape-${item.shape}`;
      cell.appendChild(shape);
    }
  },

  showSequence(container) {
    const seq = this.levelData.sequence;
    container.innerHTML = '';
    const display = document.createElement('div');
    display.className = 'sequence-item large';
    display.textContent = seq[0];
    container.appendChild(display);

    let idx = 0;
    const interval = setInterval(() => {
      idx++;
      if (idx >= seq.length) {
        clearInterval(interval);
        return;
      }
      display.style.transform = 'scale(0)';
      setTimeout(() => {
        display.textContent = seq[idx];
        display.style.transform = 'scale(1.2)';
        AudioEngine.playFlip();
      }, 200);
    }, 800);
  },

  renderSequenceInput(container) {
    container.innerHTML = '';
    const seq = this.levelData.sequence;
    const inputRow = document.createElement('div');
    inputRow.className = 'sequence-input-row';

    const options = this.currentLevel.type === 'sequence-emoji' 
      ? this.currentLevel.emojis 
      : [...Array(this.currentLevel.range[1]).keys()].map(i => i + 1);

    options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'sequence-btn';
      btn.textContent = opt;
      btn.addEventListener('click', () => this.handleSequenceInput(opt, btn));
      inputRow.appendChild(btn);
    });

    const progress = document.createElement('div');
    progress.className = 'sequence-progress';
    progress.id = 'sequence-progress';
    progress.textContent = '_ '.repeat(seq.length);

    container.appendChild(progress);
    container.appendChild(inputRow);
  },

  handleSequenceInput(value, btn) {
    const seq = this.levelData.sequence;
    const idx = this.levelData.currentIndex;

    if (value === seq[idx]) {
      AudioEngine.playCorrect();
      btn.classList.add('correct-flash');
      this.levelData.currentIndex++;
      this.updateSequenceProgress();

      if (this.levelData.currentIndex >= seq.length) {
        this.handleWin();
      }
    } else {
      AudioEngine.playWrong();
      btn.classList.add('wrong-shake');
      this.loseLife();
    }
  },

  updateSequenceProgress() {
    const el = document.getElementById('sequence-progress');
    if (!el) return;
    const seq = this.levelData.sequence;
    const idx = this.levelData.currentIndex;
    let text = '';
    for (let i = 0; i < seq.length; i++) {
      text += i < idx ? seq[i] + ' ' : '_ ';
    }
    el.textContent = text;
  },

  handleCellClick(index, cell) {
    if (this.state !== 'recall') return;

    const item = this.levelData.find(d => d.index === index);
    const isTarget = !!item;

    if (this.currentLevel.type === 'mixed-emoji-position') {
      // For position memory, just mark positions
      if (!cell.classList.contains('selected')) {
        cell.classList.add('selected');
        this.playerInput.push(index);
        AudioEngine.playClick();

        if (this.playerInput.length === this.levelData.length) {
          this.checkPositionAnswer();
        }
      }
      return;
    }

    if (isTarget) {
      if (!cell.classList.contains('found')) {
        cell.classList.add('found');
        this.fillCell(cell, item);
        AudioEngine.playCorrect();
        Particles.createSparkles(cell.getBoundingClientRect().left + cell.offsetWidth/2, 
                                 cell.getBoundingClientRect().top + cell.offsetHeight/2);

        const allFound = this.levelData.every(d => {
          const c = document.querySelector(`[data-index="${d.index}"]`);
          return c && c.classList.contains('found');
        });

        if (allFound) this.handleWin();
      }
    } else {
      cell.classList.add('wrong');
      AudioEngine.playWrong();
      this.loseLife();
      setTimeout(() => cell.classList.remove('wrong'), 500);
    }
  },

  checkPositionAnswer() {
    const correct = this.levelData.map(d => d.index).sort((a,b) => a-b);
    const input = [...this.playerInput].sort((a,b) => a-b);
    const isCorrect = JSON.stringify(correct) === JSON.stringify(input);

    if (isCorrect) {
      this.handleWin();
    } else {
      this.loseLife();
      this.playerInput = [];
      document.querySelectorAll('.game-cell').forEach(c => c.classList.remove('selected'));
    }
  },

  startRecall() {
    this.state = 'recall';
    this.renderBoard('recall');
    this.startTimer(30, () => this.handleTimeout());
  },

  handleTimeout() {
    this.loseLife();
    if (this.lives > 0) {
      this.startRound();
    }
  },

  loseLife() {
    this.lives--;
    UI.updateHUD({ level: this.currentLevel.id, score: this.score, lives: this.lives, stars: this.stars, timer: this.timer });

    const board = document.getElementById('game-board');
    if (board) {
      board.classList.add('shake');
      setTimeout(() => board.classList.remove('shake'), 500);
    }

    if (this.lives <= 0) {
      this.handleGameOver();
    }
  },

  handleWin() {
    this.stopTimer();
    const timeBonus = Math.floor(this.timer * 10);
    this.score += 100 + timeBonus;

    if (this.round < this.maxRounds) {
      this.round++;
      AudioEngine.playCorrect();
      setTimeout(() => this.startRound(), 1000);
      return;
    }

    this.stars = this.calculateStars();
    const save = Storage.get();
    const prevStars = save.stars[this.currentLevel.id] || 0;
    if (this.stars > prevStars) save.stars[this.currentLevel.id] = this.stars;

    save.totalScore = (save.totalScore || 0) + this.score;
    if (this.currentLevel.id >= save.unlockedLevel) save.unlockedLevel = this.currentLevel.id + 1;

    const prevBest = save.bestScores[this.currentLevel.id] || 0;
    if (this.score > prevBest) save.bestScores[this.currentLevel.id] = this.score;

    Storage.set(save);
    this.checkAchievements(save);

    UI.showVictory(this.score, this.currentLevel.id, this.stars);
  },

  handleGameOver() {
    this.stopTimer();
    UI.showGameOver(this.score, this.currentLevel.id);
  },

  calculateStars() {
    if (this.lives === this.currentLevel.lives) return 3;
    if (this.lives >= this.currentLevel.lives / 2) return 2;
    return 1;
  },

  checkAchievements(save) {
    const newAch = [];
    if (this.currentLevel.id === 1 && !save.achievements.includes('first_win')) newAch.push('first_win');
    if (this.currentLevel.id >= 8 && !save.achievements.includes('halfway')) newAch.push('halfway');
    if (this.stars === 3 && !save.achievements.includes('perfectionist')) newAch.push('perfectionist');
    if (this.currentLevel.id === 15 && !save.achievements.includes('champion')) newAch.push('champion');
    if ((Object.values(save.stars).reduce((a,b) => a+b, 0)) >= 30 && !save.achievements.includes('collector')) newAch.push('collector');

    const hour = new Date().getHours();
    if (hour >= 0 && hour < 6 && !save.achievements.includes('night_owl')) newAch.push('night_owl');

    if (newAch.length > 0) {
      save.achievements = [...new Set([...save.achievements, ...newAch])];
      Storage.set(save);
    }
  },

  startTimer(seconds, onComplete) {
    this.stopTimer();
    this.timer = seconds;
    UI.updateHUD({ level: this.currentLevel.id, score: this.score, lives: this.lives, stars: this.stars, timer: this.timer });

    this.timerInterval = setInterval(() => {
      this.timer -= 0.1;
      if (this.timer <= 0) {
        this.timer = 0;
        this.stopTimer();
        onComplete();
      }
      UI.updateHUD({ level: this.currentLevel.id, score: this.score, lives: this.lives, stars: this.stars, timer: Math.ceil(this.timer) });
    }, 100);
  },

  stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  },

  pause() {
    if (this.state === 'recall' || this.state === 'memorize') {
      this.stopTimer();
      UI.showScreen('pause');
    }
  },

  resume() {
    UI.showScreen('game');
    if (this.state === 'memorize') {
      this.startTimer(this.memorizeTime / 1000, () => this.startRecall());
    } else if (this.state === 'recall') {
      this.startTimer(this.timer, () => this.handleTimeout());
    }
  },

  restart() {
    this.stopTimer();
    this.startLevel(this.currentLevel.id);
  },

  quit() {
    this.stopTimer();
    UI.showScreen('menu');
  },

  nextLevel() {
    const next = this.currentLevel.id + 1;
    if (next <= LEVELS.length) {
      this.startLevel(next);
    } else {
      UI.showScreen('menu');
    }
  },

  getObjectSize() {
    const setting = Storage.getSettings().objectSize;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const minDim = Math.min(vw, vh);

    if (setting === 'small') return Math.max(40, minDim * 0.08);
    if (setting === 'medium') return Math.max(60, minDim * 0.12);
    if (setting === 'large') return Math.max(80, minDim * 0.16);
    // auto fit
    const lvl = this.currentLevel;
    const cols = lvl ? lvl.grid[1] : 3;
    const rows = lvl ? lvl.grid[0] : 3;
    const maxW = (vw * 0.85) / cols;
    const maxH = (vh * 0.5) / rows;
    return Math.min(Math.max(40, minDim * 0.12), maxW, maxH);
  },

  shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
};
