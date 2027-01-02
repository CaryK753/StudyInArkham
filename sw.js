/* Service Worker for 我在阿卡姆读大学 (StudyInArkham)
 * - Network-first for HTML / JS / CSS / manifests so updates land promptly.
 * - Cache-first (with runtime population) for static images, audio, and icons.
 * - Never intercepts external API requests (e.g. ElevenLabs / OpenAI / analytics).
 */
const BASE = new URL(self.registration.scope).pathname;
const CACHE_PREFIX = 'studyinarkham:' + BASE + ':';
const CACHE_VERSION = CACHE_PREFIX + 'v10';
const APP_SHELL = [
  './',
  './index.html',
  './404.html',
  './manifest.webmanifest',
  './assets/icons/favicon.svg',
  './assets/icons/favicon-32.png',
  './assets/icons/apple-touch-icon.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
];

const MEDIA_EXT_RE = /\.(?:webp|png|jpg|jpeg|svg|gif|mp3|wav|ogg|m4a|woff2?|ttf|eot)$/i;
const SPA_ROUTE_RE = /^\/(?:bookshelf|home|atlas|play|gallery|inspector|saves)(?:\/.*)?$/;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => (k.startsWith(CACHE_PREFIX) || BASE === '/' && k === 'studyinarkham-v1') && k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (!url.pathname.startsWith(BASE)) return;
  const appPath = '/' + url.pathname.slice(BASE.length);
  if (url.origin !== self.location.origin) return;
  if (appPath.startsWith('/_vercel/')) return;
  if (appPath === '/sw.js') return;

  // Range requests (streaming audio/video) go straight to network
  if (request.headers.has('range')) return;

  // HTML navigations: network-first with cached app-shell fallback for SPA routes
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res.ok && (appPath === '/' || appPath === '/index.html' || SPA_ROUTE_RE.test(appPath))) {
            const copy = res.clone();
            caches.open(CACHE_VERSION).then((c) => c.put(BASE + 'index.html', copy));
          }
          return res;
        })
        .catch(async () => {
          const cache = await caches.open(CACHE_VERSION);
          if (appPath === '/' || SPA_ROUTE_RE.test(appPath)) {
            return (await cache.match(BASE + 'index.html')) || (await cache.match(BASE)) || Response.error();
          }
          return (await cache.match(BASE + '404.html')) || (await cache.match(BASE + 'index.html')) || Response.error();
        })
    );
    return;
  }

  // Static art / audio / icons: cache-first for fast replay and offline reading
  if (appPath.startsWith('/assets/') && MEDIA_EXT_RE.test(appPath)) {
    event.respondWith(
      caches.open(CACHE_VERSION).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        const res = await fetch(request);
        if (res.ok && res.status === 200) cache.put(request, res.clone());
        return res;
      })
    );
    return;
  }

  // 带版本号的代码命中本地缓存后立即可用，后台更新；新版本URL仍走网络。
  if (/\.(?:js|css)$/.test(appPath) && url.searchParams.has('v')) {
    event.respondWith(caches.open(CACHE_VERSION).then(async cache => {
      const cached = await cache.match(request);
      const refresh = fetch(request).then(async response => {
        if (response.ok && response.status === 200) {
          try { await cache.put(request, response.clone()); } catch { /* 缓存配额不影响在线访问 */ }
        }
        return response;
      });
      if (cached) { event.waitUntil(refresh.catch(() => {})); return cached; }
      return refresh.catch(() => Response.error());
    }));
    return;
  }

  // 未带版本的脚本、正文和JSON保持network-first，保证剧情修订可见。
  event.respondWith(
    fetch(request)
      .then((res) => {
        if (res.ok && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then((c) => c.put(request, copy));
        }
        return res;
      })
      .catch(async () => (await caches.match(request)) || Response.error())
  );
});
