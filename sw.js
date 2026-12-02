// Offline cache. Network first so updates show up; cache as fallback when offline.
// Calls to the Google Apps Script backend are never cached.
const CACHE = "tgpc-free-v7";
const FILES = ["./", "./index.html", "./config.js", "./nav.js?v=5", "./bank.json", "./manifest.webmanifest", "./privacy.html",
  "./fonts/noto-sans-telugu-400.woff2", "./fonts/noto-sans-telugu-600.woff2", "./fonts/noto-sans-telugu-700.woff2", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/maskable-512.png", "./icons/apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match("./index.html"))));
});
