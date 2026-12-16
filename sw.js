/* Service worker قديم كان بيخزن الصفحة الصغيرة — ده بينضّف الكاش ويلغي نفسه */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));
    try { await self.registration.unregister(); } catch (e) {}
  })());
});
