// script.js - Main Entry Point
document.addEventListener('DOMContentLoaded', () => {
  Storage.get();
  AudioEngine.init();
  Particles.init();
  Graphics.init();
  UI.init();

  UI.showScreen('menu');
  AudioEngine.startMusic();

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('service-worker.js')
      .then(() => console.log('SW registered'))
      .catch(err => console.log('SW failed', err));
  }

  const brightnessSlider = document.getElementById('setting-brightness');
  if (brightnessSlider) {
    brightnessSlider.addEventListener('input', (e) => {
      document.getElementById('brightness-value').textContent = e.target.value + '%';
      document.body.style.filter = `brightness(${e.target.value}%)`;
    });
  }

  let lastTouchEnd = 0;
  document.addEventListener('touchend', (e) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) e.preventDefault();
    lastTouchEnd = now;
  }, false);

  document.addEventListener('keydown', (e) => {
    if (UI.currentScreen === 'menu') {
      const buttons = Array.from(document.querySelectorAll('#screen-menu .btn'));
      const current = document.activeElement;
      const idx = buttons.indexOf(current);
      if (e.key === 'ArrowDown' && idx < buttons.length - 1) buttons[idx + 1]?.focus();
      if (e.key === 'ArrowUp' && idx > 0) buttons[idx - 1]?.focus();
    }
  });

  console.log('Memory Master initialized');
});