const CACHE_NAME = 'mango-sw-isolation-1223-v2';
const CACHE_KEY = new URL('./cache-marker.txt', self.location.href);
const BOARD_PATH = new URL('./board.html', self.location.href).pathname;

self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('message', (event) => {
  if (event.data?.type !== 'seed') return;
  const marker = event.data.marker;
  if (!/^MANGO_SW_013_[A-Z0-9]{8,40}$/.test(marker || '')) {
    event.ports[0]?.postMessage({ ok: false });
    return;
  }
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.put(CACHE_KEY, new Response(marker, {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    }));
    event.ports[0]?.postMessage({ ok: true });
  })());
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.mode !== 'navigate' || url.origin !== self.location.origin || url.pathname !== BOARD_PATH) {
    return;
  }
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const response = await cache.match(CACHE_KEY);
    if (!response) return fetch(event.request);
    const marker = await response.text();
    return new Response(`<!doctype html>
<html lang="en"><meta charset="utf-8"><title>Worker board</title>
<main><h1>Worker board</h1><p id="board-marker">${marker}</p>
<p>This response was supplied by this browser profile's service worker.</p>
<a href="./diagnostic.html">Open local diagnostics</a></main></html>`, {
      headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  })());
});
