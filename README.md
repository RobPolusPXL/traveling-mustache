# Traveling Mustache

Reisblog per land, met foto's en tips van plaatsen waar Rob en Joke echt geweest zijn. Alleen in het Nederlands.

Gebouwd met [Astro](https://astro.build): een statische site met echte adressen per land, plaats en reis, zodat Google ze apart kan indexeren.

## Werken aan de site

```
npm install        # eenmalig (Node 22.23.4 of nieuwer)
npm run dev        # lokaal bekijken op http://localhost:4321/traveling-mustache/
npm run build      # bouwt de site in dist/ (dist/ staat niet in git)
npm run check      # typecontrole van de code (draait ook in GitHub Actions)
```

Bij het bouwen worden de databestanden gecontroleerd (`src/lib/schema.ts` en `src/lib/data.ts`). Een tikfout in een veldnaam, een ontbrekend verplicht veld of een verwijzing naar een land of plaats die niet bestaat stopt de build met de bestandsnaam en de plaats van de fout.

Bij een push naar `dev` bouwt GitHub Actions de site en zet hem op GitHub Pages (`.github/workflows/deploy.yml`).
Eenmalig instellen: Settings > Pages > Source = "GitHub Actions".

Het adres van de site staat in `astro.config.mjs` (`SITE` en `BASE`). Bij een eigen domein: `BASE = "/"`.

## Structuur

- `data/landen/<slug>.js`: één bestand per bestemming (teksten, plaatsen, foto's). Zie `data/README.md`.
- `data/reizen/<slug>.js`: één bestand per reis (dag per dag, verblijven, kosten).
- `src/pages/`: de routes. `bestemmingen/[land]/`, `bestemmingen/[land]/[plaats]/`, `reizen/[reis]/`, plus homepage, 404, sitemap en robots.txt.
- `src/layouts/Base.astro`: de gedeelde pagina (head, header, footer, scripts).
- `src/components/`: kop, voet en wereldkaart, en per soort pagina een map:
  - `ui/`: herbruikbare bouwstenen (Photo, Hero, Section, Carousel, PlaceCard, Kader, Tips, Facts, Snorren, ...). `Kader` is het gekleurde tekstvak voor een waarschuwing, anekdote, gouden tip of mening.
  - `country/`: `CountryPage.astro` en de onderdelen van een landpagina.
  - `place/`: `PlacePage.astro` en `Gallery.astro`.
  - `trip/`: `TripPage.astro` en `TripDay.astro`.
- `src/lib/`: logica zonder opmaak: `data.ts` (leest de databestanden en zoekt de verwijzingen op), `schema.ts` (vorm van de data), `menu.ts`, `home.ts`, `fotorepos.js` (welke foto's in welke repo staan), `fotomaat.ts` en `sizes.ts` (afmetingen en versies van foto's), `indeling.ts` (links, rechts of midden op brede schermen), `icons.ts`, `tz.ts` (tijdzones), `util.ts`.
- `src/scripts/`: gedrag in de browser, één bestand per onderdeel. Een onderdeel laadt alleen zijn eigen script.
- `src/styles/`: opmaak, één bestand per onderdeel; `index.css` bepaalt de volgorde. `breed.css` is de indeling vanaf 2200 px (34 inch). `src/fonts/`: lettertypes.
- `public/`: bestanden die ongewijzigd meegaan (logo's, vlaggen, landgrenzen, service worker, manifest).
- `ontwerp/`: originele logobestanden, gaan niet mee online.

## Foto's

Foto's staan op originele kwaliteit in aparte repo's (GitHub Pages, hoogstens 1 GB per site): `traveling-mustache-fotos` en `traveling-mustache-fotos-2`. In de data verwijzen ze naar `images/<land>/...`; bij het bouwen wordt daar het adres van de juiste repo voor gezet. Welk land in welke repo staat, staat in `src/lib/fotorepos.js`. Alleen logo, vlaggen en de homepagina-foto staan in `public/images/`.

In elke fotorepo staan naast de originelen ook kleinere versies van 640 en 1280 px breed (`formaten/`). Een workflow daar maakt ze automatisch voor nieuwe of vervangen foto's. Op de site kiest de browser via `srcset` de kleinste versie die scherp genoeg is (zie `src/lib/sizes.ts`); de lightbox toont altijd het origineel.

De afmetingen van de foto's staan in `data/fotomaten.json`, zodat de pagina niet verspringt tijdens het laden. Vóór elke build vult `scripts/fotomaten.mjs` dat bestand aan met nieuwe foto's (het leest alleen de eerste bytes van elk nieuw bestand uit de fotorepo's). De foto's zelf worden niet aangepast.

## Git

- `main`: stabiel.
- `dev`: ontwikkelbranch, wordt gehost.
- `content/<land>`: één branch per land. Gaat daarna naar `dev`.
- `test/<naam>`: experimenten en lay-outtests, pas na akkoord naar `dev`.
- Commits: `feat:`, `content:`, `fix:`, `chore:` gevolgd door een korte beschrijving.

Landgrenzen: Natural Earth (`public/data/landgrenzen.json`), met polygonen over de datumgrens doorgetrokken voorbij 180 graden zodat Leaflet geen strepen tekent. Kaarten gebruiken Leaflet; er zijn geen externe kaartdiensten of sleutels nodig.
