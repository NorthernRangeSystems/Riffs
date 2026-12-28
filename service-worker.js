// When styles.css, script.js or riffs-map.js change, bump this number and the
// matching ?v= in the HTML files so returning visitors get the new version.
const CACHE_NAME = "riffs-store-v49";
const CORE_ASSETS = [
  "/",
  "/index.html",
  "/legal.html",
  "/404.html",
  "/assets/img/favicon_ico/site.webmanifest",
  "/assets/css/tailwind.min.css",
  "/assets/css/styles.css?v=49",
  "/assets/js/script.js?v=49",
  "/assets/js/riffs-map.js?v=49",
  "/assets/js/store-data.js",
  "/assets/img/Riffs.webp",
  "/assets/img/riffs-red.webp",
  "/assets/img/background.webp",
  "/assets/img/heritage.webp",
  "/assets/img/challenge.webp",
  "/assets/img/favicon_ico/favicon.ico",
  "/assets/img/favicon_ico/favicon.svg",
  "/assets/img/favicon_ico/favicon-32x32.png",
  "/assets/img/favicon_ico/apple-touch-icon.png",
  "/assets/img/favicon_ico/android-chrome-192x192.png",
  "/assets/img/favicon_ico/android-chrome-512x512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then(cache => cache.addAll(CORE_ASSETS.map(url => new Request(url, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches
      .keys()
      .then(cacheNames =>
        Promise.all(
          cacheNames
            .filter(cacheName => cacheName !== CACHE_NAME)
            .map(cacheName => caches.delete(cacheName))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const { request } = event;
  const requestUrl = new URL(request.url);

  if (request.method !== "GET" || requestUrl.origin !== self.location.origin) {
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request).then(response => {
          if (response) return response;
          return requestUrl.pathname === "/" || requestUrl.pathname === "/index.html"
            ? caches.match("/index.html")
            : caches.match("/404.html");
        }))
    );
    return;
  }

  // Sale banners change independently of site releases, so they always come
  // from the network and are never stored in the app cache.
  if (requestUrl.pathname.startsWith("/assets/img/promotions/")) {
    event.respondWith(fetch(request));
    return;
  }

  event.respondWith(
    caches.match(request).then(cachedResponse => {
      const networkResponse = fetch(request).then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      }).catch(() => cachedResponse || Response.error());

      return cachedResponse || networkResponse;
    })
  );
});
