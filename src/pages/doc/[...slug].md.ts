import type { APIRoute } from "astro";

import { ALL_PAGES, markdownExport, type Page } from "@/lib/docs/content";
import { markdownUrl } from "@/lib/docs/routes";

export const prerender = true;

// Each page as Markdown at `<page>.md` (the home at `readme.md`), as GitBook
// served it; llms.txt links here.
export function getStaticPaths() {
  return ALL_PAGES.map((page) => ({
    params: {
      slug: markdownUrl(page)
        .replace(/^\/doc\//, "")
        .replace(/\.md$/, ""),
    },
    props: { page },
  }));
}

export const GET: APIRoute = ({ props, site, url }) =>
  new Response(
    markdownExport((props as { page: Page }).page, (site ?? url).origin),
    {
      headers: { "content-type": "text/markdown; charset=utf-8" },
    },
  );
