import type { APIRoute } from "astro";
import { destinations, trips } from "../lib/data";
import { u } from "../lib/util";

export const GET: APIRoute = ({ site }) => {
  const paden = [u(), ...destinations.flatMap((c) => [c.href, ...c.places.map((p) => p.href)]), ...trips.map((t) => t.href)];
  const urls = paden.map((p) => `  <url><loc>${new URL(p, site)}</loc></url>`).join("\n");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
