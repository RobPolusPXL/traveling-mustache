import { fotoBasis } from "./fotorepos.js";

export const BASE = import.meta.env.BASE_URL.replace(/\/?$/, "/");

// pad binnen de site, rekening houdend met de basis (bv. /traveling-mustache/)
export function u(pad = "") { return BASE + pad; }

// Grote foto's staan in een aparte fotorepo; logo, vlaggen en home blijven lokaal (public/images).
export function foto(src: string) {
  return /^images\/(logo|flags|home)\//.test(src) ? u(src) : fotoBasis(src) + src;
}

export function slugify(t: string) {
  return t.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

// kort een tekst in op een woordgrens
export function excerpt(t: string, n: number) {
  return t.length > n ? t.slice(0, n).replace(/\s+\S*$/, "") + "…" : t;
}

function esc(s: string) {
  const tekens: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return s.replace(/[&<>"']/g, (c) => tekens[c]);
}

// tekst met **nadruk** naar html
export function rich(t: string) { return esc(t).replace(/\*\*(.+?)\*\*/g, '<strong class="hot">$1</strong>'); }

// gegevens voor een <script type="application/json">
export function jsonVoorHtml(x: unknown) { return JSON.stringify(x).replace(/</g, "\\u003c"); }

// indeling van een groep kaarten: 1, 2 of 3 naast elkaar, vanaf 4 in gecentreerde rijen
export function kaartRaster(n: number) { return n > 3 ? "many" : n; }
