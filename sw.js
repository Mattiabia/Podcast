// Service worker minimo: rende l'app installabile e apre sempre la pagina più recente. Non salva nulla in cache.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.mode !== "navigate") return;
  // chiede sempre al sito se c'è una versione nuova; senza rete usa quella che Chrome ha già
  e.respondWith(fetch(e.request.url, {cache: "no-cache"}).catch(() => fetch(e.request)));
});
