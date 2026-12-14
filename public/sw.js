self.addEventListener('install', event => {
  event.waitUntil(caches.open('azad-owner-demo-v1').then(cache => cache.addAll(['/owner-demo','/logo.png'])))
  self.skipWaiting()
})
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== 'azad-owner-demo-v1').map(k => caches.delete(k)))))
  self.clients.claim()
})
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return
  event.respondWith(fetch(event.request).catch(() => caches.match(event.request)))
})
