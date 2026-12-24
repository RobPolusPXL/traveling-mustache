// Gedrag op elke pagina.
import "./lightbox";

/* oude hash-links (#/land, #/kaart) doorsturen naar de echte adressen */
if (location.hash.startsWith("#/")) {
  const oud = location.hash.replace(/^#\/|\/$/g, "");
  const vast: Record<string, string> = { "": "", kaart: "#kaart", landen: "#bestemmingen" };
  location.replace(import.meta.env.BASE_URL + (vast[oud] ?? `bestemmingen/${oud}/`));
}

/* naar-boven-knop */
const naarBoven = document.getElementById("toTop")!;
const toonKnop = () => naarBoven.classList.toggle("show", window.scrollY > 700);
window.addEventListener("scroll", toonKnop, { passive: true });
naarBoven.addEventListener("click", () => window.scrollTo({ top: 0 })); // vloeiend of niet: zie scroll-behavior in de css
toonKnop();

/* service worker: bezochte pagina's blijven beschikbaar zonder verbinding */
if ("serviceWorker" in navigator && import.meta.env.PROD) {
  window.addEventListener("load", () => { navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {}); });
}
