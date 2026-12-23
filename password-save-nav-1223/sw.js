self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'POST' || url.pathname !== new URL('./login', self.registration.scope).pathname) return;
  event.respondWith(new Response('<!doctype html><meta charset="utf-8"><title>Local form handled</title><h1>Local form handled</h1><p>The service worker handled this form within the browser. No credential was sent to a server.</p><a href="./">Back to test form</a>', {
    status: 200,
    headers: {'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store'}
  }));
});
