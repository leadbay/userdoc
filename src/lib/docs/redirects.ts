// Addresses that worked on GitBook and must keep working. Measured on
// 2026-12-01 against docs.leadbay.app: each old address below answered with a
// redirect to the page on the right.

import { SPACES, navFor, pageByFile, pageByUrl, slugify } from "./content";

const FR = SPACES.fr.prefix;

/** Old page addresses GitBook still redirected, and the one product link that never had a page. */
export const LEGACY_REDIRECTS: Record<string, string> = {
  "/doc/product-guides/making-a-post": "/doc/product-guides/onboarding",
  "/doc/product-guides/quick-start": "/doc/product-guides/onboarding",
  "/doc/product-guides/enrichment": "/doc/product-guides/contact-enrichment",
  "/doc/dashboard": "/doc/product-guides/manager-dashboard",
  "/doc/contact-us": "/doc/contact-us/support",
  "/doc/overview/best-practice-guides/leadbay-for-sales":
    "/doc/best-practices/leadbay-for-sales-reps",
  "/doc/product-guides/leadbay-mcp": "/doc/leadbay-mcp/what-is-leadbay-mcp",
  [`${FR}/product-guides/leadbay-mcp`]: `${FR}/leadbay-mcp/what-is-leadbay-mcp`,
  // The OAuth consent screen in the web app links here (frontend
  // OauthScreen.tsx). GitBook answered 404; the MCP installation page explains
  // the "Sign in with Leadbay" approval it is about.
  "/doc/oauth-apps": "/doc/leadbay-mcp/installation",
};

/**
 * Where an address GitBook would have answered should go now, or undefined.
 * Covers, in order: the fixed list above, addresses outside /doc (GitBook
 * prefixed them with /doc), and addresses built from a file's path, such as
 * `/doc/documentation-leadbay/product-guides/onboarding` (the web app links to
 * that one), which GitBook sent to the page made from that file, and a menu
 * group's address, such as `/doc/leadbay-mcp`.
 */
export function legacyTarget(rawPath: string): string | undefined {
  const path = rawPath.replace(/\/+$/, "") || "/";
  if (LEGACY_REDIRECTS[path]) return LEGACY_REDIRECTS[path];
  if (path === "/") return SPACES.en.prefix;
  if (!path.startsWith("/doc/") && path !== "/doc") {
    const prefixed = `/doc${path}`;
    return pageByUrl(prefixed) ? prefixed : legacyTarget(prefixed);
  }
  const fr = path === FR || path.startsWith(`${FR}/`);
  const space = fr ? SPACES.fr : SPACES.en;
  let rest = path.slice(space.prefix.length).replace(/^\//, "");
  rest = rest.replace(/\.md$/i, "").replace(/(^|\/)readme$/i, "");
  // A menu group's own address opens its first page, as on GitBook.
  const group = navFor(space.lang).find(
    (g) => g.title && slugify(g.title) === rest,
  );
  if (group) return group.pages[0].url;
  const candidates = rest ? [`${rest}.md`, `${rest}/README.md`] : ["README.md"];
  for (const candidate of candidates) {
    const page = pageByFile(`${space.dir}${candidate}`);
    if (page && page.url !== path) return page.url;
  }
  return undefined;
}
