const CACHE_NAME = 'neet-cbt-hub-v11';
const CORE_ASSETS = [
  './',
  './index.html',
  './syllabus.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;

  const isHtmlNav = event.request.mode === 'navigate'
    || reqUrl.pathname.endsWith('/')
    || reqUrl.pathname.endsWith('.html');

  if (isHtmlNav) {
    const cacheKey = reqUrl.pathname.endsWith('/syllabus.html')
      ? './syllabus.html'
      : (reqUrl.pathname.endsWith('/') || reqUrl.pathname.endsWith('/index.html'))
        ? './index.html'
        : event.request;

    // Network-first for HTML so GitHub Pages updates arrive automatically,
    // caching each page under its own key with offline fallback.
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(cacheKey, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() =>
          caches.match(cacheKey)
            .then((cached) => cached || caches.match('./index.html'))
            .then((cached) => cached || caches.match('./'))
        )
    );
    return;
  }

  // Cache-first for manifest and icons
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
        }
        return response;
      });
    })
  );
});

