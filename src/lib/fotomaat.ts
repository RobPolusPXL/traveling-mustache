// Alles wat de browser over een foto moet weten: adres, afmetingen (zodat de pagina niet verspringt tijdens het laden)
// en de kleinere versies (640 en 1280 px) voor srcset.
// Foto's uit de fotorepo's: data/fotomaten.json (bijgewerkt door scripts/fotomaten.mjs vóór elke build),
// in de vorm "images/x.webp": [breedte, hoogte, [640, 1280]]; het derde deel ontbreekt als er geen versies zijn.
// Foto's in public/images: rechtstreeks uit het bestand.
import fs from "node:fs";
import path from "node:path";
import bestand from "../../data/fotomaten.json";
import { webpMaat } from "./webp.js";
import { foto } from "./util";
import { fotoBasis } from "./fotorepos.js";

const maten = bestand as unknown as Record<string, [breedte: number, hoogte: number, versies?: number[]] | undefined>;

function maat(src: string) {
  if (maten[src]) return maten[src];
  const f = path.join(process.cwd(), "public", src);
  return src.endsWith(".webp") && fs.existsSync(f) ? webpMaat(fs.readFileSync(f)) : null;
}

// { width, height }, of {} als de maat onbekend is
export function fotomaat(src: string) {
  const m = maat(src);
  return m ? { width: m[0], height: m[1] } : {};
}

// attributen voor <img>; sizes zegt hoe breed de foto op het scherm staat (zie sizes.ts)
export function fotoAttrs(src: string, sizes?: string) {
  const [breedte, , versies = []] = maten[src] ?? [];
  const srcset = sizes && versies.length
    ? [...versies.map((b) => `${fotoBasis(src)}formaten/${b}/${src} ${b}w`), `${foto(src)} ${breedte}w`].join(", ")
    : undefined;
  return { src: foto(src), srcset, sizes: srcset && sizes, ...fotomaat(src) };
}
