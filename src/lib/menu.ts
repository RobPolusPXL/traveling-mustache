// Bestemmingen per werelddeel en de inhoud van de uitklapmenu's in het hoofdmenu.
import { destinations, trips, type AfgewerktLand } from "./data";
import { WERELDDELEN } from "./schema";

const opTekst = <T>(tekst: (x: T) => string) => (a: T, b: T) => tekst(a).localeCompare(tekst(b), "nl");
const opsomming = new Intl.ListFormat("nl");

interface MenuItem { href: string; label: string; sub?: string }
interface MenuKolom { name: string; items: MenuItem[] }

export const perWerelddeel: { name: string; items: AfgewerktLand[] }[] = WERELDDELEN
  .map((name) => ({ name, items: destinations.filter((c) => c.werelddeel === name) }))
  .filter((g) => g.items.length);

const bestemmingen: MenuKolom[] = perWerelddeel.map((g) => ({
  name: g.name,
  items: g.items
    .flatMap((c) => [{ href: c.href, label: c.name }, ...c.places.filter((p) => p.city).map((p) => ({ href: p.href, label: p.t }))])
    .sort(opTekst((i) => i.label)),
}));

const jaar = (period: string) => period.slice(-4);
const reizen: MenuKolom[] = [...new Set(trips.map((t) => jaar(t.period)))].sort().reverse().map((y) => ({
  name: y,
  items: trips.filter((t) => jaar(t.period) === y).map((t) => ({
    href: t.href,
    label: opsomming.format(t.countries.map((c) => c.name)),
    sub: `${t.period.slice(0, -5)} · ${t.nights} nachten`,
  })),
}));

const pretparken: MenuKolom[] = destinations
  .map((c) => ({ name: c.name, items: c.places.filter((p) => p.park).map((p) => ({ href: p.href, label: p.t })).sort(opTekst((i) => i.label)) }))
  .filter((g) => g.items.length);

export const menu = { bestemmingen, reizen, pretparken };
