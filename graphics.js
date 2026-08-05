const Graphics = {
  scene: null, camera: null, renderer: null,
  particles: [], lights: [], frameId: null,

  init() {
    if (this.renderer) return;
    const canvas = document.getElementById('webgl-bg');
    if (!canvas || !window.THREE) return;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    this.camera.position.z = 30;

    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    this.createParticles();
    this.createLights();
    this.animate();

    window.addEventListener('resize', () => this.onResize());
  },

  createParticles() {
    const geometry = new THREE.BufferGeometry();
    const count = 800;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const colorPalette = [
      new THREE.Color('#FF006E'),
      new THREE.Color('#FB5607'),
      new THREE.Color('#FFBE0B'),
      new THREE.Color('#8338EC'),
      new THREE.Color('#3A86FF')
    ];

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40;
      const c = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.3,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending
    });

    this.particleSystem = new THREE.Points(geometry, material);
    this.scene.add(this.particleSystem);
  },

  createLights() {
    const ambient = new THREE.AmbientLight(0x404040, 0.5);
    this.scene.add(ambient);

    const colors = [0xFF006E, 0x3A86FF, 0xFFBE0B];
    colors.forEach((c, i) => {
      const light = new THREE.PointLight(c, 1, 50);
      light.position.set(
        Math.sin(i * 2.1) * 15,
        Math.cos(i * 1.7) * 10,
        Math.sin(i * 3.3) * 10
      );
      this.lights.push(light);
      this.scene.add(light);
    });
  },

  animate() {
    this.frameId = requestAnimationFrame(() => this.animate());
    const time = Date.now() * 0.0005;

    if (this.particleSystem) {
      this.particleSystem.rotation.y = time * 0.1;
      this.particleSystem.rotation.x = time * 0.05;
    }

    this.lights.forEach((light, i) => {
      light.position.x = Math.sin(time + i * 2) * 15;
      light.position.y = Math.cos(time + i * 1.5) * 10;
    });

    this.renderer.render(this.scene, this.camera);
  },

  onResize() {
    if (!this.camera || !this.renderer) return;
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  },

  destroy() {
    if (this.frameId) cancelAnimationFrame(this.frameId);
    if (this.renderer) this.renderer.dispose();
    this.renderer = null;
  }
};
