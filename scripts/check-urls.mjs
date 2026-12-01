#!/usr/bin/env node
// Checks that a deployment of the docs answers every address GitBook answered
// on docs.leadbay.app (measured 2026-12-01), and every docs link in Leadbay's
// own code. Usage: node scripts/check-urls.mjs https://docs.leadbay.app

const base = (process.argv[2] ?? "https://docs.leadbay.app").replace(/\/$/, "");
const FR = "/doc/documentation-leadbay";

const EN_PAGES = [
  "",
  "/product-guides/onboarding",
  "/product-guides/discover-monitor-activate",
  "/product-guides/lead-profile",
  "/product-guides/lenses",
  "/product-guides/ai-assistant",
  "/product-guides/contact-enrichment",
  "/product-guides/export",
  "/product-guides/data-sources",
  "/product-guides/sftp-connector",
  "/product-guides/team-management",
  "/product-guides/manager-dashboard",
  "/product-guides/install-mobile-app",
  "/leadbay-mcp/what-is-leadbay-mcp",
  "/leadbay-mcp/quickstart",
  "/leadbay-mcp/installation",
  "/leadbay-mcp/admin-setup",
  "/leadbay-mcp/tools-reference",
  "/leadbay-mcp/example-prompts",
  "/best-practices/leadbay-for-sales-reps",
  "/best-practices/leadbay-for-managers",
  "/q-and-a/how-are-scores-calculated",
  "/q-and-a/leads-dissapear-from-wishlist-after-i-export-them",
  "/q-and-a/manager-dashboard-chart-and-list-numbers-dont-match",
  "/news/changelog",
  "/contact-us/support",
].map((p) => `/doc${p}`);

const FR_GROUPS = {
  "product-guides": "guides-produit",
  "best-practices": "bonnes-pratiques",
  "q-and-a": "questions-frequentes",
  news: "nouveautes",
  "contact-us": "nous-contacter",
};
const FR_PAGES = EN_PAGES.map((p) => {
  const rest = p.slice("/doc".length);
  const [, group, ...tail] = rest.split("/");
  if (!group) return FR;
  return `${FR}/${FR_GROUPS[group] ?? group}/${tail.join("/")}`;
});

// Old addresses -> where they must land (GitBook's redirects, measured).
const REDIRECTS = {
  "/": "/doc",
  "/doc/product-guides/making-a-post": "/doc/product-guides/onboarding",
  "/doc/product-guides/quick-start": "/doc/product-guides/onboarding",
  "/doc/product-guides/enrichment": "/doc/product-guides/contact-enrichment",
  "/doc/dashboard": "/doc/product-guides/manager-dashboard",
  "/doc/contact-us": "/doc/contact-us/support",
  "/doc/overview/best-practice-guides/leadbay-for-sales":
    "/doc/best-practices/leadbay-for-sales-reps",
  "/doc/overview/best-practice-guides/leadbay-for-sales-reps":
    "/doc/best-practices/leadbay-for-sales-reps",
  "/doc/overview/best-practice-guides/leadbay-for-managers":
    "/doc/best-practices/leadbay-for-managers",
  "/doc/product-guides/leadbay-mcp": "/doc/leadbay-mcp/what-is-leadbay-mcp",
  [`${FR}/product-guides/onboarding`]: `${FR}/guides-produit/onboarding`,
  [`${FR}/product-guides/lenses`]: `${FR}/guides-produit/lenses`,
  [`${FR}/overview/best-practice-guides/leadbay-for-managers`]: `${FR}/bonnes-pratiques/leadbay-for-managers`,
  [`${FR}/q-and-a/how-are-scores-calculated`]: `${FR}/questions-frequentes/how-are-scores-calculated`,
  [`${FR}/news/changelog`]: `${FR}/nouveautes/changelog`,
  [`${FR}/contact-us/support`]: `${FR}/nous-contacter/support`,
  // Web app OAuth consent screen link; GitBook answered 404 here.
  "/oauth-apps": "/doc/leadbay-mcp/installation",
};

// Links in Leadbay's code (frontend, backend, mcp, chatgpt plugin, mad-max,
// pirate_fog, leadbay.ai navbar): each must end on a page.
const PRODUCT_LINKS = [
  "/doc",
  `${FR}`,
  `${FR}/product-guides/onboarding`,
  "/doc/leadbay-mcp/quickstart",
  "/doc/leadbay-mcp",
  "/oauth-apps",
  // GitBook matched addresses whatever their case.
  "/DOC/Product-Guides/Onboarding",
];

const FILES = {
  // GitBook sent text/markdown; static .txt files go out as text/plain.
  "/doc/llms.txt": "text/",
  "/doc/llms-full.txt": "text/",
  "/doc/readme.md": "text/markdown",
  "/doc/leadbay-mcp/quickstart.md": "text/markdown",
  [`${FR}/readme.md`]: "text/markdown",
  "/doc/sitemap.xml": "xml",
  "/doc/sitemap-pages.xml": "xml",
  [`${FR}/sitemap-pages.xml`]: "xml",
  "/sitemap.xml": "xml",
  "/robots.txt": "text/plain",
};

let failures = 0;
const fail = (msg) => {
  failures += 1;
  console.log(`FAIL ${msg}`);
};

// A few requests at a time: a burst of hundreds times out on some networks.
let active = 0;
const queue = [];
async function limited(fn) {
  if (active >= 8) await new Promise((resolve) => queue.push(resolve));
  active += 1;
  try {
    return await fn();
  } finally {
    active -= 1;
    queue.shift()?.();
  }
}

async function fetchRetry(url, init) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await limited(() => fetch(url, init));
    } catch (error) {
      if (attempt === 3) throw error;
    }
  }
}

async function get(path, redirect = "manual") {
  return fetchRetry(`${base}${path}`, {
    redirect,
    headers: { "user-agent": "leadbay-docs-check" },
  });
}

const pathOf = (location) =>
  new URL(location, base).pathname.replace(/\/$/, "") || "/";

let images = 0;
async function checkImages(path, html) {
  const visible = html.replace(/<!--[\s\S]*?-->/g, "");
  const srcs = [...visible.matchAll(/<img[^>]+src="([^"]+)"/g)].map((m) =>
    m[1].replace(/&amp;/g, "&"),
  );
  await Promise.all(
    srcs.map(async (src) => {
      images += 1;
      const res = await fetchRetry(new URL(src, `${base}${path}`), {
        method: "GET",
      });
      if (res.status !== 200)
        fail(`${path}: image ${decodeURIComponent(src)} answers ${res.status}`);
    }),
  );
}

async function checkPage(path) {
  const res = await get(path);
  if (res.status === 200) {
    if (!(res.headers.get("content-type") ?? "").includes("text/html"))
      fail(`${path}: 200 but not HTML`);
    await checkImages(path, await res.text());
    return;
  }
  // A trailing-slash normalisation to the same page is fine.
  if (
    res.status >= 300 &&
    res.status < 400 &&
    pathOf(res.headers.get("location")) === path
  ) {
    const page = await get(path, "follow");
    await checkImages(new URL(page.url).pathname, await page.text());
    return;
  }
  fail(`${path}: ${res.status}`);
}

async function checkRedirect(from, to) {
  const res = await get(from);
  const location = res.headers.get("location");
  if (res.status < 300 || res.status >= 400 || !location)
    return fail(`${from}: ${res.status}, expected redirect to ${to}`);
  if (pathOf(location) !== to)
    return fail(`${from}: redirects to ${pathOf(location)}, expected ${to}`);
  const end = await get(from, "follow");
  if (end.status !== 200) fail(`${from}: ends on ${end.status}`);
}

async function checkFinal(path) {
  const res = await get(path, "follow");
  if (res.status !== 200) fail(`${path}: ends on ${res.status}`);
}

async function checkFile(path, type) {
  const res = await get(path, "follow");
  const contentType = res.headers.get("content-type") ?? "";
  if (res.status !== 200 || !contentType.includes(type))
    fail(`${path}: ${res.status} ${contentType}`);
}

const pages = [...EN_PAGES, ...FR_PAGES];
await Promise.all(pages.map(checkPage));
await Promise.all(
  Object.entries(REDIRECTS).map(([from, to]) => checkRedirect(from, to)),
);
await Promise.all(PRODUCT_LINKS.map(checkFinal));
await Promise.all(
  Object.entries(FILES).map(([path, type]) => checkFile(path, type)),
);
const missing = await get("/doc/this-page-does-not-exist");
if (missing.status !== 404)
  fail(`unknown page answered ${missing.status}, expected 404`);

const total =
  pages.length +
  Object.keys(REDIRECTS).length +
  PRODUCT_LINKS.length +
  Object.keys(FILES).length +
  1;
console.log(
  `${base}: ${total - failures}/${total} checks passed, ${images} images (${pages.length} pages, ${Object.keys(REDIRECTS).length} old addresses, ${PRODUCT_LINKS.length} product links, ${Object.keys(FILES).length} files, 1 missing page)`,
);
process.exit(failures ? 1 : 0);
