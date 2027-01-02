// Vorm van de databestanden. Bij het bouwen wordt elk bestand hiermee gecontroleerd: een ontbrekend verplicht veld
// of een tikfout in een veldnaam laat de build stoppen met de bestandsnaam en de plaats van de fout.
// De types onderaan volgen uit deze schema's, zodat de componenten dezelfde velden kennen.
import { z } from "astro/zod";
import { FACT_ICONS, LINK_ICONS } from "./icons";

// ook de volgorde in het menu en op de homepage
export const WERELDDELEN = ["Europa", "Noord-Amerika", "Midden-Amerika", "Zuid-Amerika", "Azië", "Afrika", "Oceanië"] as const;

const tekst = z.string().min(1);
const url = z.url();
const jaNee = z.boolean().default(false);
const alinea = z.array(z.string());
const lijst = <T extends z.ZodType>(s: T) => z.array(s).default([]);
// één item of een lijst: de code krijgt altijd een lijst
const eenOfMeer = <T extends z.ZodType>(s: T) => z.preprocess((x) => (x === undefined || Array.isArray(x) ? x : [x]), lijst(s));
const sleutelVan = <T extends object>(o: T) => z.enum(Object.keys(o) as [Extract<keyof T, string>]);

// brede schermen: stukken of dagen van boven naar onder (zie data/README.md)
const stuk = z.union([z.enum(["inleiding", "plaatsen", "waarschuwing", "goud", "mening", "fotos", "verhaal", "praktisch", "tips"]), z.number().int().min(0)]);
const dag = z.number().int().min(1);

const afbeelding = z.string().startsWith("images/");
const pin = z.tuple([z.number(), z.number()]);
const tijdzone = z.string().refine((tz) => {
  try { return !!new Intl.DateTimeFormat("nl", { timeZone: tz }); } catch { return false; }
}, "onbekende tijdzone");

const foto = z.strictObject({ src: afbeelding, alt: tekst, caption: tekst.optional() });
const kader = z.strictObject({ label: tekst.optional(), p: alinea, closing: tekst.optional() });
const waarschuwing = z.strictObject({ label: tekst.optional(), h: tekst, p: tekst.optional() });
const feitje = z.strictObject({ label: tekst, t: tekst, ok: z.boolean().default(true) });

// Een item in de galerij is een tekstblok, een video, een iframe, een Strava-kaart of een foto.
const galerijItem = z.strictObject({
  section: z.strictObject({
    h: tekst,
    p: alinea,
    links: lijst(z.strictObject({ type: sleutelVan(LINK_ICONS), href: url, label: tekst })),
  }).optional(),
  video: afbeelding.optional(),
  poster: afbeelding.optional(),
  frame: jaNee,
  embed: jaNee,
  src: afbeelding.optional(),
  alt: z.string().optional(),
  caption: tekst.optional(),
  href: url.optional(),
  // plaats in het raster: breedte in kolommen (van de 6) en vorm
  span: z.union([z.literal(2), z.literal(3), z.literal(4), z.literal(6)]).optional(),
  tall: jaNee, fill: jaNee, nat: jaNee, center: jaNee,
}).refine((x) => [x.section, x.video, x.frame, x.embed, x.src].filter(Boolean).length === 1,
  "geef precies één van: section, video, frame, embed of src")
  .refine((x) => !(x.src || x.video) || x.alt, "een foto of video heeft een alt nodig");

const activiteit = z.strictObject({
  t: tekst,
  text: tekst.optional(),
  ok: z.boolean().default(true),
  pin: pin.optional(),
  park: jaNee, // pretpark: komt in het menu, op de homepage en op de kaart
  city: jaNee, // stad met eigen plaatsen: komt ook in het menu
  in: tekst.optional(), // titel van de stad waar deze plaats bij hoort
  photos: lijst(foto),
  hero: foto.optional(),
  body: lijst(z.union([
    z.strictObject({ h: tekst, p: alinea }),
    z.strictObject({ box: z.literal(true), label: tekst.optional(), p: alinea }),
  ])),
  gallery: lijst(galerijItem),
  stravaEmbed: tekst.optional(),
  frameHtml: tekst.optional(),
  warn: eenOfMeer(waarschuwing),
  goldTip: kader.optional(),
  mening: z.strictObject({ score: z.number().min(0).max(5).multipleOf(0.5), p: alinea }).optional(),
  story: eenOfMeer(kader),
  practical: lijst(feitje),
  tips: lijst(tekst),
  related: z.strictObject({
    q: tekst,
    links: z.array(z.strictObject({ c: tekst, s: tekst.optional(), small: tekst, b: tekst })),
  }).optional(),
  indeling: z.array(z.union([stuk, z.tuple([stuk, stuk]), z.strictObject({ midden: z.tuple([stuk, stuk]) })])).optional(),
  sources: lijst(z.strictObject({ t: tekst, url })), // alleen ter info, komt niet op de site
});

export const landSchema = z.strictObject({
  name: tekst,
  iso: tekst,
  werelddeel: z.enum(WERELDDELEN),
  vlag: z.string().length(2).optional(),
  pin,
  done: z.boolean(),
  tagline: tekst.optional(),
  intro: tekst.optional(),
  cover: foto.optional(),
  podcast: z.strictObject({ url, show: tekst, title: tekst, embed: tekst.optional(), duur: z.unknown() }).optional(),
  facts: lijst(z.strictObject({ icon: sleutelVan(FACT_ICONS), label: tekst, v: tekst.optional(), tz: tijdzone.optional() })
    .refine((f) => f.v || f.tz, "vul v of tz in")),
  activities: lijst(activiteit),
  weetjes: lijst(feitje),
  tips: lijst(tekst),
  practical: lijst(z.strictObject({
    label: tekst, t: tekst, group: tekst, ok: z.boolean().default(true), tone: z.enum(["safe", "warn"]).optional(),
    link: z.strictObject({ href: url, label: tekst }).optional(),
  })),
  getThere: z.strictObject({
    stand: z.string().regex(/^[a-z]+ \d{4}$/, "bijvoorbeeld: oktober 2026"),
    from: z.array(z.strictObject({
      from: tekst,
      routes: z.array(z.strictObject({ airport: tekst, airline: tekst, to: tekst, seasonal: jaNee, ours: jaNee })),
      note: tekst.optional(),
    })),
  }).optional(),
  gallery: lijst(foto),
  // alleen ter info, komt niet op de site
  visited: tekst.optional(), nights: z.number().optional(), with: tekst.optional(),
}).refine((c) => !c.done || (c.cover && c.vlag && c.intro), "een afgewerkt land (done) heeft een cover, vlag en intro nodig");

export const reisSchema = z.strictObject({
  title: tekst,
  countries: z.array(tekst).min(1),
  period: z.string().regex(/[a-z]+ \d{4}$/, "periode moet eindigen op een maand en jaartal"),
  nights: z.number(),
  with: tekst.optional(),
  tagline: tekst.optional(),
  cover: foto,
  intro: tekst,
  route: lijst(tekst),
  days: z.array(z.strictObject({
    title: tekst, date: tekst, temp: z.number().nullable().default(null), text: alinea,
    places: lijst(tekst), tips: lijst(tekst), photos: lijst(foto),
  })),
  indeling: z.array(z.union([dag, z.tuple([dag, dag])])).optional(),
  // routekaart: genummerde stops en de gereden wegen als reeksen punten
  kaart: z.strictObject({
    stops: z.array(z.strictObject({ t: tekst, pin, nachten: z.number(), dag, kant: z.enum(["left", "right", "top", "bottom"]).default("right") })).min(2),
    wegen: z.array(z.array(pin).min(2)),
  }).optional(),
  stays: lijst(z.strictObject({ place: tekst, name: tekst, nights: z.number(), text: tekst, photo: foto.optional(), perNight: tekst.optional() })),
  transport: lijst(z.strictObject({ t: tekst, text: tekst.optional(), ok: z.boolean().default(true) })),
  costPerDay: lijst(z.strictObject({ label: tekst, amount: tekst, sub: z.string() })),
  costNote: tekst.optional(),
  costSource: z.strictObject({ t: tekst, url }).optional(),
});

export type Foto = z.infer<typeof foto>;
export type Kader = z.infer<typeof kader>;
export type Waarschuwing = z.infer<typeof waarschuwing>;
export type Feitje = z.infer<typeof feitje>;
export type GalerijItem = z.infer<typeof galerijItem>;
export type Activiteit = z.infer<typeof activiteit>;
export type LandData = z.infer<typeof landSchema>;
export type ReisData = z.infer<typeof reisSchema>;
