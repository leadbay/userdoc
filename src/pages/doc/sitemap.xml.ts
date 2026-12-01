import type { APIRoute } from "astro";

import { sitemap } from "@/lib/docs/routes";

export const prerender = true;

// GitBook published sitemaps here; search engines may still have them.
export const GET: APIRoute = ({ site, url }) => sitemap((site ?? url).origin);
