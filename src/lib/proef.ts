// Plaatsen met een kopie onder /proef/. Alles wat je daar uitprobeert, staat los van de echte pagina's.
import { countries } from "./data";
import { u } from "./util";

const PLAATSEN = [
  ["verenigde-staten", "miami-heat-in-het-kaseya-center"],
  ["verenigde-staten", "cruisen-met-de-msc-seashore"],
  ["polen", "energylandia"],
  ["bosnie-en-herzegovina", "mostar-de-oude-stad-en-de-stari-most"],
];

export const proefPaginas = PLAATSEN.map(([land, plaats]) => {
  const c = countries.find((x) => x.slug === land);
  const a = c?.places.find((x) => x.slug === plaats);
  if (!c || !a) throw new Error(`src/lib/proef.ts: ${land}/${plaats} bestaat niet`);
  return { c, a, href: u(`proef/${a.slug}/`) };
});
