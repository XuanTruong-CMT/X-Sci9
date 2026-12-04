/**
 * X-Sci 9 Pro | KHTN 9 KNTT — Service Worker PWA Offline-First (v1.0.3-GK-CK)
 * Đã vá lỗi kiểm tra fresh.ok và chống cache poisoning (chặn HTML giả mạo tệp .js).
 */
const CACHE_NAME = 'xsci9-pro-v1.0.3-gkck';

const CORE_ASSETS = [
  './',
  './index.html',
  './css/style.css',
  './manifest.webmanifest',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './js/svg-phy.js',
  './js/svg-chem.js',
  './js/svg-bio.js',
  './js/toolkit.js',
  './js/lab-phy.js',
  './js/lab-chem.js',
  './js/lab-bio.js',
  './js/exam-drawer.js',
  './js/exam-room.js',
  './js/exam-tools.js',
  './data/mm-phy-1.js',
  './data/mm-phy-2.js',
  './data/mm-chem-1.js',
  './data/mm-chem-2.js',
  './data/mm-bio-1.js',
  './data/mm-bio-2.js'
];

const QUESTION_PACKS = [
  './data/q-b01-b03.js',
  './data/q-b04-b06.js',
  './data/q-b07-b09.js',
  './data/q-b10-b12.js',
  './data/q-b13-b15.js',
  './data/q-b16-b18.js',
  './data/q-b19-b21.js',
  './data/q-b22-b24.js',
  './data/q-b25-b27.js',
  './data/q-b28-b30.js',
  './data/q-b31-b33.js',
  './data/q-b34-b36.js',
  './data/q-b37-b39.js',
  './data/q-b40-b42.js',
  './data/q-b43-b45.js',
  './data/q-b46-b48.js',
  './data/q-b49-b51.js'
];

function isValidResponseForUrl(reqUrl, res) {
  if (!res || !res.ok) return false;
  const ct = (res.headers.get('content-type') || '').toLowerCase();
  const path = new URL(reqUrl, self.location.href).pathname.toLowerCase();
  // Chặn tuyệt đối tình trạng server trả text/html cho tệp .js / .svg / .png / .webmanifest
  if ((path.endsWith('.js') || path.endsWith('.css') || path.endsWith('.svg') || path.endsWith('.png') || path.endsWith('.webmanifest')) && ct.includes('text/html')) {
    return false;
  }
  return true;
}

async function safeCacheAdd(cache, url) {
  try {
    const res = await fetch(url, { cache: 'no-cache' });
    if (isValidResponseForUrl(url, res)) {
      await cache.put(url, res.clone());
      return true;
    }
  } catch (e) {}
  return false;
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.allSettled(CORE_ASSETS.map((u) => safeCacheAdd(cache, u)));
    await Promise.allSettled(QUESTION_PACKS.map((u) => safeCacheAdd(cache, u)));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(req);
        if (fresh && fresh.ok) {
          const cache = await caches.open(CACHE_NAME);
          cache.put('./index.html', fresh.clone());
        }
        return fresh;
      } catch (err) {
        const cached = await caches.match('./index.html');
        return cached || Response.error();
      }
    })());
    return;
  }

  if (url.origin === self.location.origin) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(req);
      const networkPromise = fetch(req).then((res) => {
        if (isValidResponseForUrl(req.url, res)) cache.put(req, res.clone());
        return res;
      }).catch(() => null);
      return cached || (await networkPromise) || Response.error();
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(req);
    if (cached) return cached;
    try {
      const res = await fetch(req);
      if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
      return res;
    } catch (err) {
      return cached || Response.error();
    }
  })());
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'CACHE_ALL_QUESTIONS') {
    event.waitUntil((async () => {
      const cache = await caches.open(CACHE_NAME);
      const results = await Promise.all(QUESTION_PACKS.map((u) => safeCacheAdd(cache, u)));
      const okCount = results.filter(Boolean).length;
      if (event.source) {
        event.source.postMessage({ type: 'CACHE_ALL_DONE', okCount, total: QUESTION_PACKS.length });
      }
    })());
  }
});
