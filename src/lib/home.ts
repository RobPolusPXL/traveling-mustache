// Gegevens voor de homepagina en de wereldkaart.
import { countries, destinations, trips, byName } from "./data";

const MAANDEN = ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"];

// "21 – 28 juni 2026" of "april 2025" naar een getal om op te sorteren
function einddatum(period: string) {
  const [, dag, maand, jaar] = period.match(/(\d{1,2})?\D*?([a-z]+) (\d{4})$/) ?? [];
  return Date.UTC(+jaar, MAANDEN.indexOf(maand), +(dag ?? 1));
}

export const recenteReizen = trips.toSorted((a, b) => einddatum(b.period) - einddatum(a.period));
export const soon = countries.filter((c) => !c.done).sort(byName);
export const parks = destinations
  .flatMap((land) => land.places.filter((p) => p.park).map((park) => ({ land, park })))
  .sort((a, b) => a.park.t.localeCompare(b.park.t, "nl"));

// gegevens voor de wereldkaart (komen als JSON in de pagina)
export const wereldkaart = {
  countries: countries.map((c) => ({ iso: c.iso, name: c.name, pin: c.pin, href: c.href })),
  parks: parks.flatMap(({ park }) => (park.pin ? [{ t: park.t, pin: park.pin, href: park.href }] : [])),
};
export type Wereldkaart = typeof wereldkaart;
