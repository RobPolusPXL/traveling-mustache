// Brede schermen: verdeelt een reeks foto's over rijen die de breedte precies vullen, zonder iets af te snijden.
// Een korte reeks blijft even breed als de tekst, een langere loopt breder uit, met meer foto's naast elkaar.
import { fotomaat } from "./fotomaat";

const DOEL = 4.4; // som van de verhoudingen (breedte / hoogte) in een ideale rij: hoe hoger, hoe kleiner de foto's
const KORT = 3.4; // een reeks die in totaal smaller is dan dit, past in één rij naast elkaar op tekstbreedte

export function verhouding(src?: string, anders = 1.5) {
  const { width, height } = src ? fotomaat(src) : {};
  return width && height ? width / height : anders;
}

export function rijen(r: number[]) {
  // beste[i] = goedkoopste verdeling van de eerste i foto's
  const beste: { kost: number; van: number }[] = [{ kost: 0, van: 0 }];
  for (let i = 1; i <= r.length; i++) {
    beste[i] = { kost: Infinity, van: 0 };
    for (let j = i - 1, som = 0; j >= 0; j--) {
      som += r[j];
      const kost = beste[j].kost + Math.log(som / DOEL) ** 2;
      if (kost < beste[i].kost) beste[i] = { kost, van: j };
    }
  }
  const stijl: string[] = [];
  for (let i = r.length; i > 0; i = beste[i].van) {
    const rij = r.slice(beste[i].van, i);
    const som = rij.reduce((a, b) => a + b, 0);
    stijl.unshift(...rij.map((x) => `--r:${x.toFixed(4)};--d:${(x / som).toFixed(5)};--n:${rij.length - 1}`));
  }
  return { stijl, breed: r.reduce((a, b) => a + b, 0) >= KORT, alleen: r.length === 1 };
}
