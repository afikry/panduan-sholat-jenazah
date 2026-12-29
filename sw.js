// Service worker: keeps the whole guide available offline.
// Bump VERSION whenever any cached file changes so phones pick up the new copy.
const VERSION = 'v4';
const CACHE = 'jenazah-' + VERSION;
const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './fonts/fonts.css',
  "./fonts/Amiri-arabic-0.woff2",
  "./fonts/Amiri-arabic-3.woff2",
  "./fonts/Amiri-latin-2.woff2",
  "./fonts/Amiri-latin-5.woff2",
  "./fonts/Amiri-latin-ext-1.woff2",
  "./fonts/Amiri-latin-ext-4.woff2",
  "./fonts/PlusJakartaSans-latin-7.woff2",
  "./fonts/PlusJakartaSans-latin-ext-6.woff2",
  './audio/fatihah.mp3',
  './audio/niat-l-m.mp3',
  './audio/niat-l-i.mp3',
  './audio/niat-p-m.mp3',
  './audio/niat-p-i.mp3',
  './audio/shalawat.mp3',
  './audio/doa3-l.mp3',
  './audio/doa3-p.mp3',
  './audio/doa4-l.mp3',
  './audio/doa4-p.mp3',
  './audio/salam.mp3',
  './pose/berdiri.png',
  './pose/takbir.png',
  './pose/sedekap.png',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('jenazah-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // Pages: try the network first so updates arrive, fall back to the cached copy offline.
  if (req.mode === 'navigate') {
    const path = new URL(req.url).pathname, root = new URL('./', location).pathname;
    const isApp = path === root || path === root + 'index.html';
    e.respondWith(
      fetch(req)
        .then(res => {
          // Only a good copy of the app page itself replaces the offline copy.
          if (res.ok && isApp) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put('./index.html', copy))); }
          return res;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }
  // Everything else: serve the cached copy at once and refresh it in the background.
  e.respondWith(caches.open(CACHE).then(c => c.match(req).then(hit => {
    const net = fetch(req).then(res => { if (res.ok) c.put(req, res.clone()); return res; });
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net;
  })));
});
