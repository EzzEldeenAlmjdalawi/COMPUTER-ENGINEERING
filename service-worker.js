/**
 * COMPUTER ENGINEERING IUG — SERVICE WORKER
 * Offline Cache & High-Speed Asset Acceleration
 */

const CACHE_NAME = 'ce-iug-pwa-v34';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './assets/px.css',
  './assets/px-theme.css',
  './assets/px-chrome.css',
  './assets/px-chrome.js',
  './assets/px-motion.js',
  './assets/px-loader.css',
  './assets/px-loader.js',
  './assets/px-media.js',
  './assets/sx.js',
  './assets/fonts.css',
  './assets/fa/css/all.min.css',
  './assets/fa/webfonts/fa-solid-900.woff2',
  './assets/fa/webfonts/fa-brands-400.woff2',
  './assets/fonts/Vazirmatn-300-800-arabic.woff2',
  './assets/fonts/Zain-800-arabic.woff2',
  './assets/fonts/Zain-700-arabic.woff2',
  './assets/brand/iug-eng-logo.png',
  './assets/brand/code-nexus-mark.png',
  './assets/img/art/hero.webp',
  './index.css',
  './main.js',
  './subjects-data.js',
  './themes.css',
  './years.css',
  './welcome.css',
  './site-language.js',
  './entry-splash.js',
  './manifest.json',
  './favicon.png',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable.png',
  './app-icon.png',
  './ce_luxury_app_icon.png',
  './iug_campus_splash.jpg',
  './Com.png',
  './engineer_hardware_male.jpg',
  './firstYear.html',
  './secndYear.html',
  './thirdYear.html',
  './fourthYear.html',
  './fifthYear.html',
  './university-requirements.html',
  './gpa-calculator.html',
  './gpa-calculator.js',
  './gpa.css',
  './final-calculator.html',
  './final-calculator.css',
  './final-calculator.js',
  './schedule-builder.html',
  './schedule-builder.css',
  './schedule-builder.js',
  './degree-tracker.html',
  './degree-tracker.css',
  './degree-tracker.js',
  './quran-wird.html',
  './quran-wird.css',
  './quran-wird.js',
  './quran-data.js',
  './study-tools.html',
  './search.html',
  './search.css',
  './search.js',
  './Programming_Fundamentals_lec.html'
];

// Install Event
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(PRECACHE_ASSETS).catch((err) => {
        console.warn('PWA Precache partial fail:', err);
      });
    })
  );
  self.skipWaiting();
});

// Activate Event
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch Strategy: Stale-While-Revalidate for static assets, Network-First for HTML navigations
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isHtml = req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html');
  if (isHtml) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then((c) => c || caches.match('./index.html')))
    );
    return;
  }

  // Static CSS, JS, fonts, SVG, WebP, PNG: serve instantly from cache and refresh in background
  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(req).then((cached) => {
        const net = fetch(req)
          .then((res) => {
            if (res && res.status === 200) cache.put(req, res.clone());
            return res;
          })
          .catch(() => cached);
        return cached || net;
      })
    )
  );
});
