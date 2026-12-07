/* Bwanya Service Worker – Precache der App-Shell + Stale-While-Revalidate für gleiche Herkunft.
   CACHE_VERSION und PRECACHE werden beim Build (scripts/postbuild.mjs) gesetzt. Nutzerdaten liegen in IndexedDB und
   werden hier niemals angefasst: Updates ersetzen nur App-Dateien. */
const CACHE_VERSION = 'dac95bd1f5ac';
const PRECACHE = ["./","./BILDNACHWEISE.md","./BWANYA_AI_IMPORT_GUIDE.md","./assets/Curriculum-C7jenCXE.js","./assets/ImportPage-CtY-7ZIG.js","./assets/LessonPage--E33ky0S.js","./assets/Library-Bmi3_1HT.js","./assets/Monuments-7HoAXutP.js","./assets/PrintPage-Db556rNm.js","./assets/Progress-D4xgfWeV.js","./assets/RecapView-DDlvskyt.js","./assets/Review-Dn4LUNC1.js","./assets/Settings-mad9XKQz.js","./assets/exportMd-Bo5Ax7M1.js","./assets/field-notes-D1plnhX2.webp","./assets/giza-photo-vDl7yXws.webp","./assets/index-CdOdKBoD.css","./assets/index-DgCE5L-O.js","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/parthenon-photo-DckVbvJw.webp","./assets/zimbabwe-photo-DvE91hvz.webp","./brand/app-icon-maskable.svg","./brand/app-icon.svg","./brand/favicon.svg","./brand/logo-horizontal-dark.svg","./brand/logo-horizontal-light.svg","./brand/logo-horizontal.svg","./brand/logo-mark-dark.svg","./brand/logo-mark-light.svg","./brand/logo-mark.svg","./brand/wordmark-dark.svg","./brand/wordmark-light.svg","./brand/wordmark.svg","./examples/example-curriculum.json","./examples/example-diagnostics.json","./examples/example-learning-content.json","./examples/example-lesson.json","./examples/example-monuments.json","./icons/apple-touch-icon.png","./icons/favicon-32.png","./icons/icon-192.png","./icons/icon-512.png","./icons/maskable-512.png","./index.html","./manifest.webmanifest","./schema/bwanya-import.schema.json","./theme-init.js"];
const CACHE = 'bwanya-' + CACHE_VERSION;
const BASE = new URL('./', self.location).pathname;

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // Einzeln laden: ein fehlender optionaler Eintrag soll die Installation nicht verhindern, die Shell aber schon.
    await cache.addAll(PRECACHE.map((u) => new Request(u, { cache: 'reload' })));
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('bwanya-') && k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', (e) => { if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting(); });

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // externe Inhalte nie abfangen
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const cached = (await cache.match(BASE + 'index.html')) || (await cache.match(BASE));
      try {
        const fresh = await fetch(req);
        if (fresh.ok) { cache.put(BASE + 'index.html', fresh.clone()); }
        return fresh;
      } catch (_) { return cached || new Response('Offline', { status: 503 }); }
    })());
    return;
  }
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(req);
    const network = fetch(req).then((res) => { if (res.ok) cache.put(req, res.clone()); return res; }).catch(() => null);
    return cached || (await network) || new Response('', { status: 504 });
  })());
});
