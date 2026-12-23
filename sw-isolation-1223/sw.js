const CACHE_NAME = 'mango-sw-isolation-1223-v1';
const CACHE_KEY = new URL('./cache-marker.txt', self.location.href);
const BOARD_PATH = new URL('./board.html', self.location.href).pathname;
const WORKER_MARKER = 'MANGO_SW_013_1223_V1';

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.put(CACHE_KEY, new Response(WORKER_MARKER, {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      })))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.mode !== 'navigate' || url.origin !== self.location.origin || url.pathname !== BOARD_PATH) {
    return;
  }

  event.respondWith(new Response(`<!doctype html>
<html lang="en"><meta charset="utf-8"><title>Worker board</title>
<main><h1>Worker board</h1><p id="board-marker">${WORKER_MARKER}</p>
<p>This response was supplied by the service worker for this origin and path.</p>
<a href="./diagnostic.html">Open local diagnostics</a></main></html>`, {
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  }));
});
