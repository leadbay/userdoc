// Shared helpers for the routes under src/pages/doc.

import {
  ALL_PAGES,
  SPACES,
  counterpart,
  markdownExport,
  navFor,
  pagesFor,
  plainText,
  type Lang,
  type Page,
} from "./content";

export const REPO_URL = "https://github.com/leadbay/userdoc";

/** `/doc/x/y` -> `x/y`; `/doc` -> undefined, as Astro's rest parameter expects. */
export const slugOf = (url: string): string | undefined =>
  url === "/doc" ? undefined : url.replace(/^\/doc\//, "");

/** Address of a page's Markdown export, as GitBook served it. */
export const markdownUrl = (page: Page): string =>
  page.localFile === "README.md" ? `${page.url}/readme.md` : `${page.url}.md`;

export function navLinks(lang: Lang) {
  return navFor(lang).map((group) => ({
    title: group.title,
    pages: group.pages.map((p) => ({ title: p.title, url: p.url })),
  }));
}

export function neighbours(page: Page) {
  const list = pagesFor(page.lang);
  const i = list.findIndex((p) => p.url === page.url);
  const link = (p?: Page) => (p ? { title: p.title, url: p.url } : undefined);
  return { prev: link(list[i - 1]), next: link(list[i + 1]) };
}

export function otherLanguage(page: Page) {
  const other = counterpart(page);
  return { lang: other.lang, label: SPACES[other.lang].label, url: other.url };
}

export const searchIndexUrl = (lang: Lang) =>
  `${SPACES[lang].prefix}/search-index.json`;

export function searchIndex(lang: Lang): Response {
  const entries = pagesFor(lang).map((p) => ({
    url: p.url,
    title: p.title,
    group: p.group,
    text: [p.description, plainText(p)].filter(Boolean).join(" "),
  }));
  return new Response(JSON.stringify(entries), {
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

const FLAG: Record<Lang, string> = { en: "🇬🇧 English", fr: "🇫🇷 Français" };

export function llmsTxt(origin: string, full: boolean): string {
  const lines = ["# Leadbay Userdoc", ""];
  for (const lang of ["en", "fr"] as Lang[]) {
    lines.push(`## ${FLAG[lang]}`, "");
    for (const page of pagesFor(lang)) {
      const href = new URL(markdownUrl(page), origin).href;
      lines.push(
        `- [${page.title}](${href})${page.description ? `: ${page.description}` : ""}`,
      );
    }
    lines.push("");
  }
  if (!full) return lines.join("\n");
  const bodies = ALL_PAGES.map(
    (page) =>
      `\n---\n\n<!-- ${new URL(page.url, origin).href} -->\n\n${markdownExport(page, origin)}`,
  );
  return [...lines, ...bodies].join("\n");
}

/** A sitemap of the given pages, as GitBook served at several addresses. */
export function sitemap(origin: string, pages: Page[] = ALL_PAGES): Response {
  const urls = pages.map(
    (p) => `  <url><loc>${new URL(p.url, origin).href}</loc></url>`,
  );
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
    { headers: { "content-type": "application/xml; charset=utf-8" } },
  );
}
