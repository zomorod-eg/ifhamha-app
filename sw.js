/* Service worker: بيخلي الهيكل الأساسي يفتح أوفلاين */
const CACHE = "ifhamha-app-v1";

const SHELL = [
  "./",
  "index.html",
  "styles.css",
  "app.js",
  "content.js",
  "manifest.json",
  "assets/logo.svg",
  "assets/poster.jpg",
  "assets/lesson/frame-3.jpg",
  "assets/lesson/frame-25.jpg",
  "assets/lesson/frame-50.jpg",
  "assets/lesson/frame-65.jpg",
  "icons/icon-192.png",
  "icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);

  /* التنقل بين الصفحات: من الشبكة الأول، ولو مفيش نت نفتح الهيكل */
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).catch(() => caches.match("index.html").then((r) => r || caches.match("./")))
    );
    return;
  }

  /* الملفات المحلية: من الكاش الأول مع تحديث في الخلفية */
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const network = fetch(req).then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(req, copy));
          }
          return res;
        }).catch(() => cached);
        return cached || network;
      })
    );
    return;
  }

  /* خطوط جوجل: كاش مع رجوع للشبكة */
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    event.respondWith(
      caches.match(req).then((cached) => cached || fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((cache) => cache.put(req, copy));
        return res;
      }).catch(() => cached))
    );
  }
});
