// Keeps the page opening when the internet drops. Always prefers the newest version online.
const CACHE = 'dsk-packing-demo';
const SLOW = 4000;

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'logo.png', 'vendor/zxing-reader.js', 'vendor/zxing_reader.wasm'])));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const saved = () => caches.match(e.request, { ignoreSearch: true });
  const online = fetch(e.request, { cache: 'no-cache' }).then(async r => {
    if (r.ok) await (await caches.open(CACHE)).put(url.origin + url.pathname, r.clone());
    return r;
  });
  e.waitUntil(online.catch(() => {}));
  const slow = new Promise(r => setTimeout(r, SLOW)).then(saved).then(r => r || online);
  e.respondWith(Promise.race([online, slow]).catch(async () => (await saved()) || Response.error()));
});
