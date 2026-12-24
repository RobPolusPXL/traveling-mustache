// Waar de foto's staan. Elke fotorepo is een eigen GitHub Pages-site en mag hoogstens 1 GB groot zijn, daarom zijn er meer.
// Een nieuw land komt in de nieuwste repo: zet de map ervan bij `mappen`. Wat nergens bij staat, zit in de eerste repo.
// Gewone JavaScript, want scripts/fotomaten.mjs gebruikt dit ook buiten Astro.
export const FOTOREPOS = [
  { repo: "traveling-mustache-fotos", mappen: [] },
  { repo: "traveling-mustache-fotos-2", mappen: ["images/costa-rica/"] },
];

/** @param {string} src bv. "images/polen/x.webp" @returns {string} de naam van de repo waar die foto staat */
export function repoVan(src) {
  return (FOTOREPOS.find((r) => r.mappen.some((/** @type {string} */ m) => src.startsWith(m))) ?? FOTOREPOS[0]).repo;
}

/** @param {string} src @returns {string} het adres van de fotorepo waar die foto staat, met / op het einde */
export function fotoBasis(src) { return `https://robpoluspxl.github.io/${repoVan(src)}/`; }
