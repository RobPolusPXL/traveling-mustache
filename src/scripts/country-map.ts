// Kleine kaart op een landpagina met twee plaatsen.
import { gegevens, laadKaart, KLEUR } from "./kaart";
import type { Props } from "../components/country/LandKaart.astro";

const el = document.getElementById("countryMap")!;
const { iso, pins } = gegevens<Props>("country-map-data");

laadKaart(el, (L, landen) => {
  const kaart = L.map(el, {
    zoomControl: false, attributionControl: false, scrollWheelZoom: false, dragging: false,
    doubleClickZoom: false, boxZoom: false, keyboard: false, touchZoom: false, zoomSnap: 0.1,
  });
  L.geoJSON(landen, {
    style: (f) => ({ color: KLEUR.grens, weight: 0.8, fillColor: f?.id === iso ? KLEUR.bezocht : KLEUR.land, fillOpacity: 1 }),
  }).addTo(kaart);
  pins.forEach(({ t, pin, href }, i) => {
    const icon = L.divIcon({ className: "num-pin", iconSize: [30, 30], iconAnchor: [15, 15], html: `<span>${i + 1}</span>` });
    L.marker(pin, { icon, title: t, keyboard: false }).addTo(kaart)
      .bindTooltip(t, { direction: "top", offset: [0, -12] })
      .on("click", () => { location.href = href; });
  });
  kaart.fitBounds(L.latLngBounds(pins.map((p) => p.pin)), { padding: [60, 60], maxZoom: 7 });
});
