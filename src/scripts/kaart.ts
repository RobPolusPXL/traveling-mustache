// Gedeeld door beide kaarten: Leaflet en de landgrenzen (1,4 MB) pas laden als een kaart bijna in beeld komt.
import type { GeoJsonObject } from "geojson";
import "leaflet/dist/leaflet.css";

export const KLEUR = { grens: "#ffffff", land: "#e9e1d2", bezocht: "#bfdad4", hover: "#0f766e" };

export function gegevens<T>(id: string): T {
  return JSON.parse(document.getElementById(id)!.textContent!);
}

export function laadKaart(el: HTMLElement, teken: (L: typeof import("leaflet"), landen: GeoJsonObject) => void) {
  const kijker = new IntersectionObserver(async ([beeld]) => {
    if (!beeld.isIntersecting) return;
    kijker.disconnect();
    try {
      const [L, landen] = await Promise.all([
        import("leaflet").then((m) => m.default),
        fetch(`${import.meta.env.BASE_URL}data/landgrenzen.json`).then((r) => r.json()),
      ]);
      teken(L, landen);
    } catch {
      el.hidden = true; // geen verbinding: de links naar de landen en plaatsen blijven werken
    }
  }, { rootMargin: "800px 0px" });
  kijker.observe(el);
}
