// Routekaart op een reispagina: het hele land, genummerde stops en een stippellijn langs de gereden wegen.
import { gegevens, laadKaart, KLEUR } from "./kaart";
import type { KaartData } from "../components/trip/RouteKaart.astro";

type Punt = [number, number];
const el = document.getElementById("routeKaart")!;
const { iso, kaart: { stops, wegen } } = gegevens<KaartData>("route-kaart-data");

// vloeiende lijn door de punten (Catmull-Rom)
function vloeiend(p: Punt[]): Punt[] {
  return p.slice(0, -1).flatMap((b, i) => {
    const a = p[i - 1] ?? b, c = p[i + 1], d = p[i + 2] ?? c;
    return Array.from({ length: 12 }, (_, k): Punt => {
      const t = k / 12;
      const as = (n: 0 | 1) => 0.5 * (2 * b[n] + (c[n] - a[n]) * t + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * t ** 2 + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * t ** 3);
      return [as(0), as(1)];
    });
  }).concat([p[p.length - 1]]);
}

laadKaart(el, (L, landen) => {
  const kaart = L.map(el, {
    zoomControl: false, attributionControl: false, scrollWheelZoom: false, dragging: false,
    doubleClickZoom: false, boxZoom: false, keyboard: false, touchZoom: false, zoomSnap: 0.1,
  });
  const klei = getComputedStyle(document.documentElement).getPropertyValue("--clay").trim();
  const lagen = L.geoJSON(landen, {
    style: (f) => ({ color: KLEUR.grens, weight: 1.5, fillColor: f?.id === iso ? KLEUR.bezocht : KLEUR.land, fillOpacity: 1 }),
    interactive: false,
  });
  const land = L.geoJSON(landen, { filter: (f) => f.id === iso }).getBounds();
  const pas = () => kaart.fitBounds(land, { padding: [18, 18] });
  pas();
  lagen.addTo(kaart);
  for (const w of wegen) L.polyline(vloeiend(w), { color: klei, weight: 4, dashArray: "1 10", lineCap: "round", interactive: false, smoothFactor: 0 }).addTo(kaart);
  stops.forEach(({ t, pin, dag, kant }, i) => {
    const icon = L.divIcon({ className: "num-pin", iconSize: [30, 30], iconAnchor: [15, 15], html: `<span>${i + 1}</span>` });
    const rand = { left: [-16, 0], right: [16, 0], top: [0, -16], bottom: [0, 16] }[kant] as Punt;
    L.marker(pin, { icon, keyboard: false }).addTo(kaart)
      .bindTooltip(t, { permanent: true, direction: kant, offset: rand, className: "route-naam" })
      .on("click", () => { location.hash = `dag-${dag}`; });
  });
  addEventListener("resize", () => { kaart.invalidateSize(); pas(); });
});
