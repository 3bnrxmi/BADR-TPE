/* Archive du site commercial BADR TPE : rend la page installable et lisible hors ligne. */
const VERSION = 'badr-site-v24';
const CORE = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-192.png?v=12', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE.map(u => new Request(u, {cache: 'reload'})))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('badr-site-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Seule la page Fiche TPE est gardée comme ./index.html ; les pages annexes (ex. carte-test/) ne doivent jamais la remplacer.
  const isApp = /\/site\/(index\.html)?$/.test(url.pathname);
  if (req.mode === 'navigate') { e.respondWith(fetch(url.pathname + (url.search ? url.search + '&' : '?') + '_=' + Date.now(), {cache: 'no-store', credentials: 'same-origin'}).then(r => { const c = r.clone(); caches.open(VERSION).then(x => x.put(isApp ? './index.html' : req, c)); return r; }).catch(() => isApp ? caches.match('./index.html') : caches.match(req))); return; }
  if (url.origin === self.location.origin) e.respondWith(caches.match(req).then(h => h || fetch(req)));
});
