# Inhoud van de site

- `data/landen/<slug>.js`: één bestand per bestemming (teksten, plaatsen, foto's).
- `data/reizen/<slug>.js`: één bestand per reis (dagen, foto's, kosten).

De bestandsnaam is het adres: `data/landen/polen.js` wordt `/bestemmingen/polen/`.
Alle velden staan in `src/lib/schema.ts`. Met `npm run dev` zie je een wijziging na het herladen van de pagina.

## Nieuwe bestemming
Maak `data/landen/<slug>.js`:

    export default { iso: "...", werelddeel: "Europa", name: "...", done: false, pin: [lat, lng] };

`iso` is de driecijferige landcode (voor de kaart). Een land met `done: true` heeft een uitgewerkte pagina en heeft ook
een `cover`, `intro` en `vlag` nodig (`vlag: "pl"` verwijst naar `public/images/flags/pl.svg`). De rest toont "volgt binnenkort".

- Een activiteit met `photos` krijgt een eigen pagina; het adres volgt uit de titel (`t`).
- `city: true` is een stad met eigen plaatsen; die plaatsen verwijzen ernaar met `in: "<titel van de stad>"`.
- `park: true` is een pretpark: komt in het menu, op de homepage en op de kaart.
- `ok: false` is concept: moet nog door Rob bevestigd worden (wordt gestippeld getoond).

### Indeling op een breed scherm (vanaf 2200 px)
`indeling` zegt welk stuk links, rechts of in het midden staat; een stippellijn verbindt ze. Op een laptop of gsm verandert er niets.

    indeling: ["inleiding", [0, 1], 2, { midden: ["praktisch", "tips"] }]

- `[0, 1]`: 0 links, 1 rechts en iets lager. `2`: in het midden. `{ midden: [a, b] }`: twee vakken naast elkaar in het midden.
- Een getal is een tekst in `gallery` met de foto's erbij, geteld vanaf 0 (foto's vóór de eerste tekst tellen mee als 0).
- Namen: `inleiding`, `plaatsen`, `waarschuwing`, `goud`, `mening`, `fotos`, `verhaal`, `praktisch`, `tips`.
- Twee stukken naast elkaar moeten in de gewone volgorde op elkaar volgen.
- Een stuk dat niet vermeld is, komt in het midden. Zonder `indeling` staat alles onder elkaar, zonder lijn.

Foto's: zet het bestand in de nieuwste fotorepo onder `images/<land>/`, zet die map bij `mappen` in `src/lib/fotorepos.js` en vul `src` en `alt` in (allebei verplicht).

## Nieuwe reis
Maak `data/reizen/<slug>.js` met `export default { ... }`. Zie een bestaande reis voor de velden.
`countries` bevat de slugs van de bestemmingen; `days[].places` de slugs van plaatsen in die bestemmingen.
`indeling` werkt zoals bij een plaats, met de nummers van de dagen: `[[1, 2], [3, 4], 5]`.
`kaart` (voorlopig enkel op `/proef/costa-rica/`) tekent de route: `stops` met naam, plaats, nachten en eerste dag, en `wegen` als reeksen punten langs de gereden weg.
