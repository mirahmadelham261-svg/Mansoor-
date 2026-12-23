const CACHE = 'mansoor-pwa-v1';
const BASE = new URL('./', self.location.href);
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'].map(p => new URL(p, BASE).href);
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('mansoor-pwa-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || !req.url.startsWith(BASE.href)) return;
  if (req.mode === 'navigate') {
    event.respondWith(fetch(req).catch(() => caches.match(new URL('./index.html', BASE).href)));
    return;
  }
  if (ASSETS.includes(req.url)) {
    event.respondWith(caches.match(req).then(cached => cached || fetch(req)));
  }
});
