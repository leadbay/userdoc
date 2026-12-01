import type { APIRoute } from "astro";

import { ALL_PAGES } from "@/lib/docs/content";

export const prerender = true;

// GitBook published its sitemap here; search engines may still have it.
export const GET: APIRoute = ({ site, url }) => {
  const origin = (site ?? url).origin;
  const urls = ALL_PAGES.map(
    (p) => `  <url><loc>${new URL(p.url, origin).href}</loc></url>`,
  );
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
    { headers: { "content-type": "application/xml; charset=utf-8" } },
  );
};
