const CACHE_NAME = 'memory-master-v1';
const ASSETS = [
  '/Memory-Master/',
  '/Memory-Master/index.html',
  '/Memory-Master/style.css',
  '/Memory-Master/script.js',
  '/Memory-Master/storage.js',
  '/Memory-Master/audio.js',
  '/Memory-Master/graphics.js',
  '/Memory-Master/particles.js',
  '/Memory-Master/ui.js',
  '/Memory-Master/levels.js',
  '/Memory-Master/game.js',
  '/Memory-Master/manifest.json'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys => 
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request).catch(() => caches.match('/Memory-Master/index.html')))
  );
});
