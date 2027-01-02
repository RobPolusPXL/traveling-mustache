// Brede schermen: welk stuk van een plaats of reis links, rechts of in het midden staat.
// Op smallere schermen telt dit niet; daar staat alles gewoon onder elkaar, in de volgorde van "volgorde".
export type Stuk = string | number;
// "duo" = links en daarna rechts, iets lager; "paar" = twee vakken naast elkaar in het midden; "midden" = één stuk
export interface Rij { soort: "midden" | "paar" | "duo"; stukken: Stuk[]; plek: number }
export type Indeling = (Stuk | Stuk[] | { midden: Stuk[] })[];

export function maakRijen(indeling: Indeling, volgorde: Stuk[], naam: string): Rij[] {
  const weg = indeling.map((r) => typeof r === "object" && !Array.isArray(r)
    ? { soort: "paar" as const, stukken: r.midden }
    : { soort: "duo" as const, stukken: [r].flat() as Stuk[] })
    .map((r) => ({ ...r, stukken: r.stukken.filter((x) => volgorde.includes(x)) }))
    .filter((r) => r.stukken.length);
  // een stuk dat niet in de indeling staat (bv. een nieuwe tekst) komt in het midden, na het stuk dat eraan voorafgaat
  volgorde.forEach((x, n) => {
    if (weg.some((r) => r.stukken.includes(x))) return;
    console.warn(`Indeling van ${naam}: "${x}" staat er niet in en komt in het midden`);
    weg.splice(n ? weg.findIndex((r) => r.stukken.includes(volgorde[n - 1])) + 1 : 0, 0, { soort: "duo", stukken: [x] });
  });
  return weg
    .map(({ soort, stukken }, plek): Rij => ({ soort: stukken.length > 1 ? soort : "midden", stukken, plek }))
    .sort((a, b) => volgorde.indexOf(a.stukken[0]) - volgorde.indexOf(b.stukken[0]));
}
