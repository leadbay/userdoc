import type { APIRoute } from "astro";

import { llmsTxt } from "@/lib/docs/routes";

export const prerender = true;

export const GET: APIRoute = ({ site, url }) =>
  new Response(llmsTxt((site ?? url).origin, false), {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
