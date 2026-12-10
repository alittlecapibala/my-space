const CACHE_NAME = 'my-space-shell-v1';
const APP_SHELL = './';
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    try { await cache.add(new Request(APP_SHELL, {cache: 'reload'})); } catch (e) { /* first visit may be offline */ }
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('my-space-shell-') && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  // 仅处理本站 GET 请求；Supabase、登录认证和云端数据请求绝不进入缓存。
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const fresh = await fetch(request);
        if (fresh && fresh.ok) await cache.put(APP_SHELL, fresh.clone());
        return fresh;
      } catch (error) {
        return (await cache.match(APP_SHELL)) || Response.error();
      }
    })());
  }
});
