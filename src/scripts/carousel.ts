// Rijen kaarten met pijltjes; een pijl verdwijnt als er aan die kant niets meer is.
for (const rij of document.querySelectorAll(".cont-wrap")) {
  const spoor = rij.querySelector<HTMLElement>(".cont-track")!;
  const vorige = rij.querySelector<HTMLButtonElement>(".prev")!;
  const volgende = rij.querySelector<HTMLButtonElement>(".next")!;

  const pijlen = () => {
    const rest = spoor.scrollWidth - spoor.clientWidth;
    vorige.hidden = spoor.scrollLeft <= 4;
    volgende.hidden = spoor.scrollLeft >= rest - 4;
  };
  const schuif = (richting: 1 | -1) => {
    const kaart = spoor.firstElementChild!.getBoundingClientRect().width + parseFloat(getComputedStyle(spoor).columnGap);
    spoor.scrollBy({ left: richting * kaart });
  };
  vorige.addEventListener("click", () => schuif(-1));
  volgende.addEventListener("click", () => schuif(1));
  spoor.addEventListener("scroll", pijlen, { passive: true });
  new ResizeObserver(pijlen).observe(spoor); // meldt ook de beginbreedte
}
