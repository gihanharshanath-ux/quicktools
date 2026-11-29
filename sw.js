const CACHE_NAME = 'quicktools-cache-v1';
const urlsToCache = [
  '/quicktools/',
  '/quicktools/index.html'
];

// Install event - ෆයිල්ස් Cache කරගන්නවා
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache);
      })
  );
});

// Fetch event - ඉන්ටර්නෙට් නැතුව ලෝඩ් වෙන්න උදව් වෙනවා
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Cache එකේ තියෙනවා නම් ඒක දෙනවා
        if (response) {
          return response;
        }
        // නැත්නම් ඉන්ටර්නෙට් එකෙන් ගන්නවා
        return fetch(event.request);
      })
  );
});
