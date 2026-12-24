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

Foto's: zet het bestand in de nieuwste fotorepo onder `images/<land>/`, zet die map bij `mappen` in `src/lib/fotorepos.js` en vul `src` en `alt` in (allebei verplicht).

## Nieuwe reis
Maak `data/reizen/<slug>.js` met `export default { ... }`. Zie een bestaande reis voor de velden.
`countries` bevat de slugs van de bestemmingen; `days[].places` de slugs van plaatsen in die bestemmingen.
