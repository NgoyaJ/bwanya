/* Only the app shell and static assets are stored here. User data lives in IndexedDB. */
const CACHE_VERSION = '8ee028d5c498';
const PRECACHE = ["./","./version.json","./BILDNACHWEISE.md","./BWANYA_AI_IMPORT_GUIDE.md","./assets/Curriculum-RiLv0SpJ.js","./assets/FilterBar-DcfcpB0o.js","./assets/ImportPage-DdUOsH2k.js","./assets/LessonPage-BJeySa2_.js","./assets/Library-D5zktiKl.js","./assets/Monuments-C2uEsHVG.js","./assets/PrintPage-Cqb0mdAt.js","./assets/Progress-CEVmocc9.js","./assets/RecapView-QV9VO2D-.js","./assets/Review--M6zvZkL.js","./assets/Settings-DBHlmGWo.js","./assets/exportMd-BiCspcA2.js","./assets/field-notes-D1plnhX2.webp","./assets/giza-photo-vDl7yXws.webp","./assets/index-5rUkJF4o.js","./assets/index-BCLJtx1J.css","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/parthenon-photo-DckVbvJw.webp","./assets/zimbabwe-photo-DvE91hvz.webp","./brand/app-icon-maskable.svg","./brand/app-icon.svg","./brand/favicon.svg","./brand/logo-horizontal-dark.svg","./brand/logo-horizontal-light.svg","./brand/logo-horizontal.svg","./brand/logo-mark-dark.svg","./brand/logo-mark-light.svg","./brand/logo-mark.svg","./brand/wordmark-dark.svg","./brand/wordmark-light.svg","./brand/wordmark.svg","./examples/example-curriculum.json","./examples/example-diagnostics.json","./examples/example-learning-content.json","./examples/example-lesson.json","./examples/example-monuments.json","./icons/apple-touch-icon.png","./icons/favicon-32.png","./icons/icon-192.png","./icons/icon-512.png","./icons/maskable-512.png","./index.html","./manifest.webmanifest","./schema/bwanya-import.schema.json","./theme-init.js"];
const BASE = new URL('./', self.location).pathname;
const PREFIX = 'bwanya@' + BASE + '@';
const CACHE = PREFIX + CACHE_VERSION;

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(PRECACHE.map(url => new Request(url, { cache: 'reload' })));
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data?.type === 'SKIP_WAITING') event.waitUntil(self.skipWaiting());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (request.mode === 'navigate' && (url.pathname === BASE || url.pathname === BASE + 'index.html')) {
      // Continue serving the complete active build while a new build is waiting.
      return await cache.match(BASE + 'index.html') || await fetch(request);
    }
    const cached = await cache.match(request);
    if (cached) return cached;
    try {
      return await fetch(request);
    } catch {
      return new Response('Offline', { status: 503 });
    }
  })());
});
