// Photos and fonts come from the device after the first visit. Pages, code and data are always asked from the network first.
const NAME = "arrivals-1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((k) => k.startsWith("arrivals-") && k !== NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith((async () => {
    const box = await caches.open(NAME), still = /\/assets\/(photos|fonts)\//.test(u.pathname), old = await box.match(e.request);
    if (still && old) return old;
    try { const r = await fetch(e.request); if (r.status === 200) box.put(e.request, r.clone()); return r; } catch (x) { if (old) return old; throw x; }
  })());
});
