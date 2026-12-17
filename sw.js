const version='niro-lab-f96c33d17026bc23',paths=["/index.html","/chip.svg","/chip-192.png","/chip-512.png","/manifest.webmanifest","/assets/index-CEFxcPTp.css","/assets/index-CuYcW3vh.js"];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(version).then(cache => cache.addAll(paths.map(path => new Request(path, { cache: 'reload' })))))
})
self.addEventListener('message', event => {
  if (event.data === 'activate') event.waitUntil(self.skipWaiting())
})
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('niro-lab-') && k !== version).map(k => caches.delete(k)))))
})
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url)
  const path = url.pathname === '/' ? '/index.html' : url.pathname
  if (event.request.method === 'GET' && url.origin === location.origin && paths.includes(path)) {
    event.respondWith(caches.open(version).then(cache => cache.match(path)).then(hit => hit || fetch(event.request)))
  }
})
