const CACHE_NAME = "quotes-pwa-v1";document.getElementById("exportJsonBtn").onclick = () => {
      downloadFile(`quotes-backup-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(state, null, 2), "application/json");
    };

    document.getElementById("exportTxtBtn").onclick = () => {
      const lines = getVisibleQuotes().map((q) => `„${q.text}“ – ${q.author || t().unknown}`);
      downloadFile(`quotes-${new Date().toISOString().slice(0, 10)}.txt`, lines.join("\n\n"), "text/plain;charset=utf-8");
    };
const ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./manifest.json",
  "./icon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);

  // GitHub API / Gists immer frisch vom Netz laden
  if (url.hostname === "api.github.com") return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && url.origin === self.location.origin) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});