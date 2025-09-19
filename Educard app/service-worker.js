const CACHE_NAME = "noorverse-cache-v1";
const urlsToCache = [
  "./index.html",
  "./manifest.json",
  "https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@400;600;700&display=swap",
  "https://cdn-icons-png.flaticon.com/512/3771/3771401.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});