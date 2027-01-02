// Keeps a copy of the app on the device so it opens with no connection.
// Raise VERSION here and in js/version.js whenever any app file changes.
const VERSION = '7';
const PREFIX = 'scoundrel-';
const CACHE = PREFIX + VERSION;
const FILES = [
  './',
  'index.html',
  'styles.css',
  'manifest.webmanifest',
  'icons/icon-180.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'js/app.js',
  'js/art.js',
  'js/cards.js',
  'js/deck.js',
  'js/history.js',
  'js/main.js',
  'js/menu.js',
  'js/rules.js',
  'js/stats.js',
  'js/storage.js',
  'js/ui.js',
  'js/version.js',
];

// All files or none, and never from the browser's ordinary cache.
async function store() {
  const requests = FILES.map((file) => new Request(file, { cache: 'reload' }));
  const cache = await caches.open(CACHE);
  await cache.addAll(requests);
}

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(store());
});

self.addEventListener('activate', (event) => {
  // Other sites on the same github.io address share this storage: delete only our own.
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names
      .filter((name) => name.startsWith(PREFIX) && name !== CACHE)
      .map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const stored = await cache.match(request.mode === 'navigate' ? 'index.html' : request);
    if (stored) return stored;
    // The copy was emptied, perhaps by another site on this address: store it again.
    // Offline this fails, and the next opening tries again.
    if (request.mode === 'navigate') event.waitUntil(store().catch(() => {}));
    return fetch(request);
  })());
});
