// Keeps the libraries and media engine on the user's device after the first download.
const CACHE = "openconvert-v2";
const CDN = "https://cdn.jsdelivr.net/npm/";
const LIBS = [
  CDN + "@ffmpeg/ffmpeg@0.11.6/dist/ffmpeg.min.js",
  CDN + "jszip@3.10.1/dist/jszip.min.js",
  CDN + "pdf-lib@1.17.1/dist/pdf-lib.min.js",
  CDN + "pdfjs-dist@3.11.174/build/pdf.min.js",
  CDN + "pdfjs-dist@3.11.174/build/pdf.worker.min.js"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(LIBS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const isLib = req.url.startsWith(CDN);
  const isSite = req.url.startsWith(self.registration.scope);
  if (!isLib && !isSite) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    // Libraries have fixed versions: use the saved copy first.
    if (isLib) {
      const hit = await cache.match(req.url);
      if (hit) return hit;
    }
    try {
      const res = await fetch(req);
      if (res.ok) e.waitUntil(cache.put(req.url, res.clone()).catch(() => {}));
      return res;
    } catch (err) {
      // Offline: fall back to the saved page.
      const hit = await cache.match(req.url);
      if (hit) return hit;
      throw err;
    }
  })());
});
