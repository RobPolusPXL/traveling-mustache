// Schermvullende foto's: openen met een klik of met Enter, bladeren met de pijltjestoetsen of door te vegen,
// sluiten met Escape, een klik naast de foto of een veeg naar beneden. Toont altijd het origineel.
const fotos = [...document.querySelectorAll<HTMLImageElement>(".photo img")].filter((i) => !i.closest("a"));

let lijst: HTMLImageElement[] = [];
let nr = 0;
let box: ReturnType<typeof maak> | undefined;

function maak() {
  const el = document.createElement("div");
  el.className = "lightbox";
  el.role = "dialog";
  el.ariaModal = "true";
  el.ariaLabel = "Foto";
  el.innerHTML = '<button type="button" class="lb-close" aria-label="Sluiten">&times;</button><img alt=""><div class="lb-count" aria-live="polite"></div>';
  document.body.append(el);
  const foto = el.querySelector("img")!;

  el.addEventListener("click", (e) => { if (e.target !== foto) sluit(); });
  let x = 0, y = 0;
  el.addEventListener("touchstart", (e) => { x = e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true });
  el.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) blader(dx < 0 ? 1 : -1);
    else if (dy > 90 && dy > Math.abs(dx) * 1.5) sluit();
  }, { passive: true });

  return { el, foto, knop: el.querySelector("button")!, teller: el.querySelector(".lb-count")! };
}

const isOpen = () => !!box?.el.classList.contains("open");
// de pagina achter de foto is niet bereikbaar zolang die open is
const blokkeerPagina = (aan: boolean) => { for (const el of document.body.children) if (el !== box?.el) el.toggleAttribute("inert", aan); };

function toon() {
  box!.foto.src = lijst[nr].src; // src is het origineel; de kleinere versies staan in srcset
  box!.foto.alt = lijst[nr].alt;
  box!.teller.textContent = lijst.length > 1 ? `${nr + 1} / ${lijst.length}` : "";
}

function blader(stap: 1 | -1) {
  if (lijst.length < 2) return;
  nr = (nr + stap + lijst.length) % lijst.length;
  toon();
}

function open(foto: HTMLImageElement) {
  const groep = foto.closest(".d-photos, .s-photos");
  lijst = groep ? fotos.filter((i) => groep.contains(i)) : [foto];
  nr = lijst.indexOf(foto);
  box ??= maak();
  toon();
  box.el.classList.add("open");
  document.body.classList.add("lb-open");
  blokkeerPagina(true);
  box.knop.focus();
  box.el.requestFullscreen?.({ navigationUI: "hide" }).catch(() => {}); // niet elk toestel kan dit; dan blijft het een overlay
}

function sluit() {
  if (!isOpen()) return;
  box!.el.classList.remove("open");
  document.body.classList.remove("lb-open");
  blokkeerPagina(false);
  // terug naar de foto waar je was, zodra het volledig scherm weg is
  const terug = () => lijst[nr].focus({ preventScroll: true });
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {}).then(terug);
  else terug();
}

for (const foto of fotos) {
  foto.tabIndex = 0;
  foto.role = "button";
  foto.ariaLabel = `Vergroot: ${foto.alt}`;
  foto.addEventListener("click", () => open(foto));
  foto.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    open(foto);
  });
}
document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement) sluit(); });
document.addEventListener("keydown", (e) => {
  if (!isOpen()) return;
  if (e.key === "Escape") sluit();
  else if (e.key === "ArrowRight") blader(1);
  else if (e.key === "ArrowLeft") blader(-1);
});
