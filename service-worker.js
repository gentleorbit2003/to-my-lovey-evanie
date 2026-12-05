'use strict';
const CACHE_NAME = 'lovey-evanie-v8-youtube';
const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './script.js',
  './manifest.json',
  './assets/icons/flower.svg',
  './assets/photos/photo-01.webp',
  './assets/photos/photo-02.webp',
  './assets/photos/photo-03.webp',
  './assets/photos/photo-04.webp',
  './assets/photos/photo-05.webp',
  './assets/photos/photo-06.webp',
  './assets/photos/photo-07.webp',
  './assets/photos/photo-08.webp',
  './assets/photos/photo-09.webp',
  './assets/photos/photo-10.webp',
  './assets/photos/photo-11.webp'
];
const OPTIONAL_ASSETS = [];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(CORE_ASSETS);
    for (const asset of OPTIONAL_ASSETS) {
      try { await cache.add(asset); } catch (_) { /* Audio is optional; the site still works without it. */ }
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((name) => name !== CACHE_NAME).map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok && request.destination !== 'document') {
        const cache = await caches.open(CACHE_NAME);
        cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      if (request.mode === 'navigate') {
        const offlinePage = await caches.match('./index.html');
        if (offlinePage) return offlinePage;
      }
      throw error;
    }
  })());
});
