// Wereldkaart op de homepage: bezochte landen klikbaar, pretparken als pin.
import { gegevens, laadKaart, KLEUR } from "./kaart";
import type { Wereldkaart } from "../lib/home";

const PARK = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="10" r="6.5"/><circle cx="12" cy="10" r="1"/><path d="M12 3.5v13M5.5 10h13M7.4 5.4l9.2 9.2M16.6 5.4l-9.2 9.2"/><path d="M12 10l-4.5 11M12 10l4.5 11M5.5 21.5h13"/></svg>';

const el = document.getElementById("map")!;
const { countries, parks } = gegevens<Wereldkaart>("map-data");
const bezocht = new Map(countries.map((c) => [c.iso, c]));

laadKaart(el, (L, landen) => {
  const kaart = L.map(el, { scrollWheelZoom: false, zoomSnap: 0.25, minZoom: 2, maxBounds: [[-60, -200], [85, 200]], attributionControl: false });

  L.geoJSON(landen, {
    style: (f) => ({ color: KLEUR.grens, weight: 0.8, fillColor: bezocht.has(String(f?.id)) ? KLEUR.bezocht : KLEUR.land, fillOpacity: 1 }),
    onEachFeature: (f, vlak) => {
      const land = bezocht.get(String(f.id));
      if (!land || !(vlak instanceof L.Path)) return;
      vlak.bindTooltip(land.name, { sticky: true });
      vlak.on({
        click: () => { location.href = land.href; },
        mouseover: () => vlak.setStyle({ fillColor: KLEUR.hover }),
        mouseout: () => vlak.setStyle({ fillColor: KLEUR.bezocht }),
      });
    },
  }).addTo(kaart);

  const icon = L.divIcon({ className: "park-pin", iconSize: [22, 22], iconAnchor: [11, 11], html: PARK });
  for (const { t, pin, href } of parks) {
    L.marker(pin, { icon, title: t, riseOnHover: true }).addTo(kaart)
      .bindTooltip(t, { direction: "top", offset: [0, -8] })
      .on("click", () => { location.href = href; });
  }

  const legende = new L.Control({ position: "bottomleft" });
  legende.onAdd = () => {
    const div = L.DomUtil.create("div", "map-legend");
    div.innerHTML = `<span class="park-pin">${PARK}</span> Pretpark`;
    return div;
  };
  legende.addTo(kaart);

  kaart.fitBounds(L.latLngBounds(countries.map((c) => c.pin)), { padding: [40, 40], maxZoom: 4 });
});
