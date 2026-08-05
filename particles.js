const Particles = {
  canvas: null, ctx: null, items: [], animating: false,

  init() {
    this.canvas = document.getElementById('particle-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.resize();
    window.addEventListener('resize', () => this.resize());
  },

  resize() {
    if (!this.canvas) return;
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  },

  createExplosion(x, y, color, count = 30) {
    for (let i = 0; i < count; i++) {
      this.items.push({
        x, y,
        vx: (Math.random() - 0.5) * 12,
        vy: (Math.random() - 0.5) * 12 - 4,
        life: 1,
        decay: 0.02 + Math.random() * 0.02,
        size: 2 + Math.random() * 4,
        color: color || ['#FF006E','#FB5607','#FFBE0B','#8338EC','#3A86FF'][Math.floor(Math.random()*5)],
        gravity: 0.2
      });
    }
    if (!this.animating) this.animate();
  },

  createConfetti(x, y, count = 50) {
    const colors = ['#FF006E','#FB5607','#FFBE0B','#8338EC','#3A86FF','#06FFB4','#FF4081'];
    for (let i = 0; i < count; i++) {
      this.items.push({
        x: x || Math.random() * this.canvas.width,
        y: y || -10,
        vx: (Math.random() - 0.5) * 4,
        vy: 2 + Math.random() * 4,
        life: 1,
        decay: 0.005,
        size: 4 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        gravity: 0.05,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.2,
        shape: Math.random() > 0.5 ? 'rect' : 'circle'
      });
    }
    if (!this.animating) this.animate();
  },

  createFireworks(x, y) {
    const colors = ['#FF006E','#FB5607','#FFBE0B','#8338EC','#3A86FF','#06FFB4'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    for (let i = 0; i < 40; i++) {
      const angle = (Math.PI * 2 / 40) * i;
      const speed = 3 + Math.random() * 5;
      this.items.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        decay: 0.015,
        size: 2 + Math.random() * 3,
        color,
        gravity: 0.1,
        trail: []
      });
    }
    if (!this.animating) this.animate();
  },

  createSparkles(x, y, count = 20) {
    for (let i = 0; i < count; i++) {
      this.items.push({
        x, y,
        vx: (Math.random() - 0.5) * 2,
        vy: -1 - Math.random() * 2,
        life: 1,
        decay: 0.03,
        size: 1 + Math.random() * 2,
        color: '#FFD740',
        gravity: -0.05,
        glow: true
      });
    }
    if (!this.animating) this.animate();
  },

  animate() {
    this.animating = true;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    for (let i = this.items.length - 1; i >= 0; i--) {
      const p = this.items[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity || 0;
      p.life -= p.decay;

      if (p.rotSpeed) p.rotation += p.rotSpeed;

      if (p.life <= 0) {
        this.items.splice(i, 1);
        continue;
      }

      this.ctx.globalAlpha = p.life;
      this.ctx.fillStyle = p.color;

      if (p.glow) {
        this.ctx.shadowBlur = 10;
        this.ctx.shadowColor = p.color;
      } else {
        this.ctx.shadowBlur = 0;
      }

      if (p.shape === 'rect') {
        this.ctx.save();
        this.ctx.translate(p.x, p.y);
        this.ctx.rotate(p.rotation || 0);
        this.ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size);
        this.ctx.restore();
      } else {
        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        this.ctx.fill();
      }
    }

    this.ctx.globalAlpha = 1;
    this.ctx.shadowBlur = 0;

    if (this.items.length > 0) {
      requestAnimationFrame(() => this.animate());
    } else {
      this.animating = false;
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }
};
