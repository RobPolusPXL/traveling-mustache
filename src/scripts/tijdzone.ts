// Uurverschil opnieuw berekenen: na een klokwissel klopt de tekst van bij het bouwen niet meer.
import { tijdzone } from "../lib/tz";

for (const el of document.querySelectorAll<HTMLElement>("[data-tz]")) {
  const { gmt, verschil } = tijdzone(el.dataset.tz!);
  el.querySelector("[data-gmt]")!.textContent = gmt;
  el.querySelector("small")!.textContent = verschil;
}
