const CACHE_NAME = "freud-ruler-v2"; // Đã đổi lên v2 để reset cache cũ

const ASSETS = [
  "./",
  "index.html",
  "manifest.json",
  "style.css",
  "script.js",
  "sw.js",
  "icon-192.png",
  "alert-amber.mp3", // Tên mới ngắn gọn
  "alert-red.mp3",   // Tên mới ngắn gọn
  "success.mp3"      // Tên mới ngắn gọn
];

// CÀI ĐẶT
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log("Dang cache file...");
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting();
});

// KÍCH HOẠT & XÓA CACHE CŨ
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.map(key => {
          if (key !== CACHE_NAME) {
            console.log("Xoa cache cu:", key);
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// FETCH
self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(cached => {
      return cached || fetch(event.request).catch(() => {
          // Fallback nếu mất mạng và không có trong cache
          if (event.request.destination === 'document') {
             return caches.match("index.html");
          }
      });
    })
  );
});