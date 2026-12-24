const SHELL_CACHE = "nepal-patro-shell-v8";
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css?v=33",
  "./data/panchang-days.js?v=1",
  "./calculators.js?v=2",
  "./app.js?v=35",
  "./data/daily-data.js?v=26",
  "./vendor/remotemerge-nepali-date-converter/ndc-browser.js",
  "./manifest.webmanifest",
  "./favicon.ico",
  "./build/icon.png",
  "./fonts/gotu-latin-400-normal.woff2",
  "./fonts/gotu-devanagari-400-normal.woff2",
  "./fonts/hind-latin-400-normal.woff2",
  "./fonts/hind-latin-600-normal.woff2",
  "./fonts/hind-devanagari-400-normal.woff2",
  "./fonts/hind-devanagari-600-normal.woff2",
  "./art/pen-ring.svg",
  "./art/pen-line.svg",
  "./art/pen-tick.svg",
  "./art/skyline.webp",
  "./build/social-preview.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(SHELL_CACHE).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== SHELL_CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== "GET" || url.origin !== self.location.origin || url.pathname.startsWith("/api/")) {
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(SHELL_CACHE).then((cache) => cache.put("./index.html", copy));
          return response;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      const update = fetch(request).then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(SHELL_CACHE).then((cache) => cache.put(request, copy));
        }
        return response;
      });
      return cached || update;
    })
  );
});
