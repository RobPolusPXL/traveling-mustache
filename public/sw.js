// Service worker: bezochte pagina's blijven leesbaar zonder verbinding.
// - bestanden in _astro/ hebben een code in hun naam die verandert met de inhoud: één keer ophalen volstaat;
// - al de rest komt van het net, met de bewaarde versie als reserve;
// - foto's staan op een ander adres en worden niet bewaard.
const CACHE = "tm-v7";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const naam of await caches.keys()) if (naam !== CACHE) await caches.delete(naam);
  await self.clients.claim();
})()));

self.addEventListener("fetch", (e) => {
  const { request } = e;
  const { origin, pathname } = new URL(request.url);
  if (request.method !== "GET" || origin !== self.location.origin) return;

  async function vanNet() {
    const antwoord = await fetch(request);
    if (antwoord.status === 200) {
      const kopie = antwoord.clone();
      e.waitUntil(caches.open(CACHE).then((c) => c.put(request, kopie)));
    }
    return antwoord;
  }
  e.respondWith(pathname.includes("/_astro/")
    ? caches.match(request).then((r) => r ?? vanNet())
    : vanNet().catch(async () => (await caches.match(request)) ?? Response.error()));
});
