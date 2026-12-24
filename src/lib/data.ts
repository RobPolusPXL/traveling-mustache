// Leest en controleert data/landen/*.js en data/reizen/*.js. Het adres van een land of reis volgt uit de bestandsnaam.
// Verwijzingen tussen bestanden (land van een reis, plaats bij een dag, gerelateerde pagina) worden hier meteen
// opgezocht; klopt er een niet, dan stopt de build met de plaats van de fout.
import fs from "node:fs";
import type { z } from "astro/zod";
import { landSchema, reisSchema, type Activiteit, type LandData, type ReisData, type Foto } from "./schema";
import { slugify, u } from "./util";

// activiteit met foto's: krijgt een eigen pagina
export interface Plaats extends Omit<Activiteit, "related"> {
  slug: string;
  href: string;
  related?: { q: string; links: { href: string; small: string; b: string }[] };
}
export interface Land extends Omit<LandData, "activities"> {
  slug: string;
  href: string;
  places: Plaats[];
  rest: Activiteit[]; // activiteiten zonder eigen pagina
}
export type AfgewerktLand = Land & { cover: Foto; vlag: string; intro: string }; // done: true (het schema controleert dit)
export interface Reis extends Omit<ReisData, "countries" | "days"> {
  slug: string;
  href: string;
  countries: Land[];
  days: (Omit<ReisData["days"][number], "places"> & { places: Plaats[] })[];
}

function lees<S extends z.ZodType>(bestanden: Record<string, unknown>, schema: S): { slug: string; data: z.output<S> }[] {
  return Object.entries(bestanden).map(([pad, inhoud]) => {
    const r = schema.safeParse(inhoud);
    if (!r.success) {
      const fouten = r.error.issues.map((i) => `  - ${i.path.join(".") || "(bestand)"}: ${i.message}`).join("\n");
      throw new Error(`${pad.replace(/^[./]+/, "")} klopt niet:\n${fouten}`);
    }
    return { slug: pad.replace(/^.*\/|\.js$/g, ""), data: r.data };
  });
}

function zoek<T>(lijst: T[], klopt: (x: T) => boolean, fout: string): T {
  const x = lijst.find(klopt);
  if (!x) throw new Error(fout);
  return x;
}

const landBestanden = lees(import.meta.glob("../../data/landen/*.js", { eager: true, import: "default" }), landSchema);
const reisBestanden = lees(import.meta.glob("../../data/reizen/*.js", { eager: true, import: "default" }), reisSchema);

export const countries: Land[] = landBestanden.map(({ slug, data: { activities, ...land } }) => {
  const href = u(`bestemmingen/${slug}/`);
  const places = activities.filter((a) => a.photos.length).map(({ related: _, ...a }): Plaats => {
    const s = slugify(a.t);
    return { ...a, slug: s, href: `${href}${s}/` };
  });
  const waar = `data/landen/${slug}.js`;
  for (const p of places) {
    if (places.some((x) => x !== p && x.slug === p.slug)) throw new Error(`${waar}: twee plaatsen krijgen het adres "${p.slug}"`);
    if (p.in) zoek(places, (x) => x.city && x.t === p.in, `${waar}: "${p.t}" hoort bij "${p.in}", maar die stad bestaat niet`);
  }
  const vlag = `public/images/flags/${land.vlag}.svg`;
  if (land.vlag && !fs.existsSync(vlag)) throw new Error(`${waar}: ${vlag} ontbreekt`);
  return { ...land, slug, href, places, rest: activities.filter((a) => !a.photos.length) };
});

// gerelateerde pagina's kunnen in een ander land liggen: pas opzoeken als alle landen er zijn
for (const { slug, data } of landBestanden) {
  const land = countries.find((c) => c.slug === slug)!;
  for (const { t, related } of data.activities) {
    const plaats = land.places.find((p) => p.t === t);
    if (!related || !plaats) continue;
    const waar = `data/landen/${slug}.js: "${t}" (related)`;
    plaats.related = {
      q: related.q,
      links: related.links.map(({ c, s, small, b }) => {
        const doel = zoek(countries, (x) => x.slug === c, `${waar}: land "${c}" bestaat niet`);
        return { small, b, href: s ? zoek(doel.places, (x) => x.slug === s, `${waar}: plaats "${s}" bestaat niet in ${c}`).href : doel.href };
      }),
    };
  }
}

export const trips: Reis[] = reisBestanden.map(({ slug, data }) => {
  const waar = `data/reizen/${slug}.js`;
  const landen = data.countries.map((s) => zoek(countries, (c) => c.slug === s, `${waar}: land "${s}" bestaat niet`));
  const plaatsen = landen.flatMap((c) => c.places);
  return {
    ...data, slug, href: u(`reizen/${slug}/`), countries: landen,
    days: data.days.map((d) => ({
      ...d,
      places: d.places.map((s) => zoek(plaatsen, (p) => p.slug === s, `${waar}: plaats "${s}" bij "${d.title}" bestaat niet`)),
    })),
  };
});

export const byName = (a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name, "nl");

// landen met een uitgewerkte pagina, op naam
export const destinations = countries.filter((c): c is AfgewerktLand => c.done).sort(byName);
