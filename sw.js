const CACHE = 'aether-wild-frontier-v2';
const THREE_MODULE = 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const page = new URL('./index.html', self.registration.scope).href;
    try {
      const response = await fetch(page, { cache: 'reload' });
      if (response.ok) await cache.put(page, response);
    } catch (error) {}
    try {
      const response = await fetch(THREE_MODULE, { mode: 'cors' });
      if (response.ok) await cache.put(THREE_MODULE, response);
    } catch (error) {}
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('aether-') && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin && event.request.url !== THREE_MODULE) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(event.request);
    if (cached) return cached;
    try {
      const response = await fetch(event.request);
      if (response && response.ok) await cache.put(event.request, response.clone());
      return response;
    } catch (error) {
      if (event.request.mode === 'navigate') {
        const page = new URL('./index.html', self.registration.scope).href;
        return (await cache.match(page)) || Response.error();
      }
      return Response.error();
    }
  })());
});
