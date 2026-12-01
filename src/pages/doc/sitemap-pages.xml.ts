import type { APIRoute } from "astro";

import { pagesFor } from "@/lib/docs/content";
import { sitemap } from "@/lib/docs/routes";

export const prerender = true;

export const GET: APIRoute = ({ site, url }) =>
  sitemap((site ?? url).origin, pagesFor("en"));
