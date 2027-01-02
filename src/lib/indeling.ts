// Brede schermen: verdeelt de stukken van een plaatspagina over rijen met twee kolommen.
// De volgorde blijft behouden (links van boven naar onder, dan rechts, dan de volgende rij);
// een kolom mag meerdere korte stukken bevatten, zodat links en rechts ongeveer even hoog zijn.
import type { GalerijItem } from "./schema";

const KOLOM = 1180; // breedte van een kolom, in px
const STAPEL = 150; // elk extra stuk in een rij moet minstens zoveel px verschil goedmaken, anders moet je te ver terug naar boven lezen
const MAX = 3; // hoogstens zoveel stukken onder elkaar in één kolom

// geschatte hoogtes, in px
export const tekstHoogte = (alineas: string[], kop = true) => (kop ? 46 : 0) + alineas.reduce((h, p) => h + Math.ceil(p.length / 132) * 31 + 20, 0);
export function fotoHoogte(items: GalerijItem[]) {
  let totaal = 0, kolommen = 0, rij = 0;
  for (const x of items) {
    const span = x.frame ? 6 : x.center ? 6 : (x.span ?? 3);
    const breed = (KOLOM * (x.center ? 2 : span)) / 6;
    const hoog = x.frame ? 640 : x.tall ? breed * 1.5 : span === 6 && !x.center ? breed * 0.5625 : breed / 1.5;
    if (kolommen + span > 6) { totaal += rij + 12; kolommen = rij = 0; }
    kolommen += span;
    rij = Math.max(rij, hoog);
  }
  return totaal + rij;
}

export interface Rij { links: number[]; rechts: number[] }

export function verdeel(hoogtes: number[]): Rij[] {
  const n = hoogtes.length;
  const som = (a: number, b: number) => hoogtes.slice(a, b).reduce((x, y) => x + y, 0) + 56 * Math.max(0, b - a - 1);
  // beste[i] = goedkoopste indeling van de stukken vanaf i
  const beste: { kost: number; midden: number; eind: number }[] = Array(n + 1);
  beste[n] = { kost: 0, midden: n, eind: n };
  for (let i = n - 1; i >= 0; i--) {
    beste[i] = { kost: Infinity, midden: n, eind: n };
    for (let m = i + 1; m <= Math.min(n, i + MAX); m++) {
      for (let e = m; e <= Math.min(n, m + MAX); e++) {
        if (e === m && e < n) continue; // enkel de laatste rij mag één kolom hebben
        const kost = Math.abs(som(i, m) - som(m, e)) + STAPEL * Math.max(0, e - i - 2) + beste[e].kost;
        if (kost < beste[i].kost) beste[i] = { kost, midden: m, eind: e };
      }
    }
  }
  const reeks = (a: number, b: number) => Array.from({ length: b - a }, (_, k) => a + k);
  const rijen: Rij[] = [];
  for (let i = 0; i < n; i = beste[i].eind) rijen.push({ links: reeks(i, beste[i].midden), rechts: reeks(beste[i].midden, beste[i].eind) });
  return rijen;
}
