const CACHE_NAME = 'cloudhub-v1';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './manifest.json',
  './js/app.js',
  './js/i18n.js',
  './js/zip.js',
  './js/discovery.js',
  './js/providers/base.js',
  './js/providers/demo.js',
  './js/providers/google.js',
  './js/providers/dropbox.js',
  './js/providers/onedrive.js',
  './js/providers/mega.js',
  './js/providers/local.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
