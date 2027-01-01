// Brede schermen: verdeelt foto's over rijen die de breedte precies vullen, zonder iets af te snijden.
// Foto's in één rij zijn even hoog. Elke foto krijgt haar verhouding (--r) en haar deel van de rij (--d, --n).
import { fotomaat } from "./fotomaat";

// som van de verhoudingen (breedte / hoogte) in een ideale rij: hoe lager, hoe groter de foto's
const DOELEN = [3.1, 2.6, 2.2, 1.8, 1.5];
const KOLOM = 1400; // geschatte breedte van de fotokolom, in px
const MAX_HOOGTE = 800; // hoogste foto, in px

export function verhouding(src?: string, anders = 1.5) {
  const { width, height } = src ? fotomaat(src) : {};
  return width && height ? width / height : anders;
}

// geschatte hoogte van een tekst in de kolom naast de foto's, in px
export const tekstHoogte = (alineas: string[]) => alineas.reduce((h, p) => h + Math.ceil(p.length / 78) * 34 + 22, 0);

// met een hoge tekst ernaast worden de foto's groter, zodat beide kolommen ongeveer even lang zijn
export function rijen(r: number[], naast = 0) {
  const opties = DOELEN.map((doel) => verdeel(r, doel));
  return opties.reduce((a, b) => (Math.abs(b.hoogte - naast) < Math.abs(a.hoogte - naast) && a.hoogte < naast ? b : a));
}

function verdeel(r: number[], doel: number) {
  // beste[i] = goedkoopste verdeling van de eerste i foto's
  const beste: { kost: number; van: number }[] = [{ kost: 0, van: 0 }];
  for (let i = 1; i <= r.length; i++) {
    beste[i] = { kost: Infinity, van: 0 };
    for (let j = i - 1, som = 0; j >= 0; j--) {
      som += r[j];
      const kost = beste[j].kost + Math.log(som / doel) ** 2;
      if (kost < beste[i].kost) beste[i] = { kost, van: j };
    }
  }
  const stijl: string[] = [];
  let smalst = Infinity, hoogte = 0;
  for (let i = r.length; i > 0; i = beste[i].van) {
    const rij = r.slice(beste[i].van, i);
    const som = rij.reduce((a, b) => a + b, 0);
    smalst = Math.min(smalst, som);
    hoogte += KOLOM / som;
    stijl.unshift(...rij.map((x) => `--r:${x.toFixed(4)};--d:${(x / som).toFixed(5)};--n:${rij.length - 1}`));
  }
  return { stijl, hoogte, breedte: `--fb:${Math.round(smalst * MAX_HOOGTE)}px` };
}
