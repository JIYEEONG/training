importScripts('./precache.js?v=3');

const prefix = 'norimadang:' + self.registration.scope + ':';
const version = prefix + 'v3';
self.addEventListener('install', event => {
  event.waitUntil(caches.open(version).then(cache => cache.addAll(ARCADE_FILES.map(file => new Request(file, {cache: 'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith(prefix) && key !== version)
    .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (!url.href.startsWith(self.registration.scope)) return;
  event.respondWith(caches.open(version).then(async cache => {
    if (event.request.mode === 'navigate') {
      try { return await fetch(event.request); }
      catch { return cache.match('./index.html'); }
    }
    return (await cache.match(event.request)) || fetch(event.request);
  }));
});
