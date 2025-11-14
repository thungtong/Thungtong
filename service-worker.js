const CACHE_NAME = 'exchangtheworld-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/log in.html',
  '/signup.html'
];

// ติดตั้ง service worker และเก็บ cache
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(urlsToCache);
    })
  );
  console.log('Service Worker installed.');
});

// ดึงไฟล์จาก cache ก่อนถ้ามี
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
