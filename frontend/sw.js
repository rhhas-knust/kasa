const CACHE_NAME = "kasa-shell-v17";
const SHELL_ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./course.js",
  "./art.js",
  "./audio-index.js",
  "./voice.js",
  "./write.js",
  "./grammar-worker.js",
  "./vendor/baloo-2.woff2",
  "./install.js",
  "./birthday/birthday.js",
  "./birthday/birthday.mp3",
  "./icons/logo.svg",
  "./icons/icon-192.png",
  "./manifest.json",
  "./model-worker.js",
  "./privacy.html"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith("kasa-shell-") && k !== CACHE_NAME).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.pathname.includes("/translate") || url.hostname.endsWith(".supabase.co")) return;
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request).catch((error) => {
      // Only page loads fall back to the app shell; model and script downloads must fail as errors.
      if (event.request.mode === "navigate") return caches.match("./index.html");
      throw error;
    }))
  );
});
