// Service Worker — Plan Sport
// Scope /plan-sport/ — prend priorité sur le SW racine (recettes)
const CACHE = 'plan-sport-v1';

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(['/plan-sport/', '/plan-sport/index.html', '/plan-sport/manifest.json']))
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  // Plan-sport uniquement : cache-first avec fallback réseau
  if (e.request.url.includes('/plan-sport/')) {
    e.respondWith(
      caches.match(e.request).then(cached => cached || fetch(e.request))
    );
  }
});
