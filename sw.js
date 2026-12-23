/* Кэш статики для повторных визитов (GitHub Pages / HTTPS-хостинг) */
var CACHE = "pos-standart-shell-v1";
var PRECACHE = [
  "/",
  "/index.html",
  "/site.css",
  "/studio.css",
  "/cherry-visual.css",
  "/device-accelerator.js",
  "/cherry-visual.js",
  "/app.client-20261105.bundle.js",
  "/fonts/manrope-variable.ttf",
  "/fonts/golostext-variable.ttf",
  "/assets/brand/pos-standard-crane.svg",
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(PRECACHE).catch(function () {});
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys
          .filter(function (k) {
            return k !== CACHE;
          })
          .map(function (k) {
            return caches.delete(k);
          })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(req).then(function (cached) {
      var network = fetch(req)
        .then(function (res) {
          if (res && res.status === 200 && url.pathname.match(/\.(css|js|woff2?|ttf|svg|webp|png|jpg)$/)) {
            var copy = res.clone();
            caches.open(CACHE).then(function (c) {
              c.put(req, copy);
            });
          }
          return res;
        })
        .catch(function () {
          return cached;
        });
      return cached || network;
    })
  );
});