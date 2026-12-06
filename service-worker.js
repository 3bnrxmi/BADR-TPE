/* BADR · TPE service worker: makes the site installable and usable offline.
   Bump VERSION on every release so installed apps pick up the new page. */
const VERSION = 'badr-tpe-v56';
const CORE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './favicon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];
const RUNTIME_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'cdn.jsdelivr.net', 'unpkg.com'];

self.addEventListener('install', event => {
  // cache:'reload' + a version query skip both the browser cache and the GitHub Pages CDN (10 min), so a new release is never installed with an old page.
  event.waitUntil(caches.open(VERSION).then(cache => Promise.all(CORE.map(u => fetch(new Request(u + (u.includes('?') ? '&' : '?') + 'v=' + VERSION, {cache: 'reload'})).then(r => { if (!r.ok) throw new Error(u + ' ' + r.status); return cache.put(u, r); })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Pages: network first so updates show up, cached copy when offline.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(url.pathname + (url.search ? url.search + '&' : '?') + '_=' + Date.now(), { cache: 'no-store', credentials: 'same-origin' })   // unique URL: bypasses the browser cache AND the 10-min GitHub Pages CDN cache
        .then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); return res; })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Own files: cache first.
  if (url.origin === self.location.origin) {
    event.respondWith(caches.match(req).then(hit => hit || fetch(req)));
    return;
  }

  // Fonts and the communes list: serve from cache, refresh in the background.
  if (RUNTIME_HOSTS.includes(url.hostname)) {
    event.respondWith(
      caches.open(VERSION).then(cache =>
        cache.match(req).then(hit => {
          const net = fetch(req).then(res => { if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone()); return res; }).catch(() => hit);
          return hit || net;
        })
      )
    );
  }
});
