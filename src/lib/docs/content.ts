// The docs are the Markdown files at the repository root (English) and under
// `fr/` (French), with the menu of each language in its SUMMARY.md. This is the
// layout GitBook used, so writers keep editing the same files. This module reads
// them at build time and turns them into pages whose URLs match the ones GitBook
// published on docs.leadbay.app, so every existing link keeps working.

import { Marked, type Tokens } from "marked";

export type Lang = "en" | "fr";

export interface Space {
  lang: Lang;
  /** URL prefix GitBook used for this language. */
  prefix: string;
  /** Folder of this language's Markdown, relative to the repository root. */
  dir: string;
  label: string;
}

export const SPACES: Record<Lang, Space> = {
  en: { lang: "en", prefix: "/doc", dir: "", label: "English" },
  fr: {
    lang: "fr",
    prefix: "/doc/documentation-leadbay",
    dir: "fr/",
    label: "Français",
  },
};

export interface Page {
  lang: Lang;
  /** Repository path of the Markdown file, e.g. `fr/product-guides/lenses.md`. */
  file: string;
  /** Path of the file inside its language folder, e.g. `product-guides/lenses.md`. */
  localFile: string;
  /** Public URL path, e.g. `/doc/documentation-leadbay/guides-produit/lenses`. */
  url: string;
  /** Menu title from SUMMARY.md. */
  title: string;
  group?: string;
  description?: string;
  /** Markdown without front matter. */
  markdown: string;
}

export interface NavGroup {
  title?: string;
  pages: Page[];
}

// Read every Markdown file the menus can point to. Explicit folders keep
// node_modules and tooling folders out of the build.
const SOURCES = import.meta.glob(
  [
    "/*.md",
    "/product-guides/**/*.md",
    "/leadbay-mcp/**/*.md",
    "/overview/**/*.md",
    "/q-and-a/**/*.md",
    "/news/**/*.md",
    "/contact-us/**/*.md",
    "/fr/**/*.md",
  ],
  { query: "?raw", import: "default", eager: true },
) as Record<string, string>;

// Keyed by NFC file name. "Capture d'écran" files can be committed with the
// accent composed or decomposed (git on macOS composes it), and the Markdown
// may spell it the other way. macOS ignores the difference; Linux does not.
const ASSETS = Object.fromEntries(
  Object.entries(
    import.meta.glob("/.gitbook/assets/*", {
      query: "?url",
      import: "default",
      eager: true,
    }) as Record<string, string>,
  ).map(([path, url]) => [path.normalize("NFC"), url]),
);

const source = (file: string): string | undefined => SOURCES[`/${file}`];

/** GitBook's slug for a menu group title: "Q&A" -> "q-and-a", "Nouveautés" -> "nouveautes". */
export function slugify(text: string): string {
  return text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, " and ")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function parseFrontMatter(raw: string): {
  description?: string;
  body: string;
} {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return { body: raw };
  const yaml = match[1];
  const body = raw.slice(match[0].length);
  const folded = yaml.match(
    /^description:\s*>-?\s*\r?\n((?:[ \t]+.*(?:\r?\n|$))+)/m,
  );
  if (folded) {
    return {
      description: folded[1]
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean)
        .join(" "),
      body,
    };
  }
  const inline = yaml.match(/^description:\s*(.+)$/m);
  return {
    description: inline?.[1].trim().replace(/^['"]|['"]$/g, ""),
    body,
  };
}

function buildSpace(space: Space): { groups: NavGroup[]; pages: Page[] } {
  const summary = source(`${space.dir}SUMMARY.md`);
  if (!summary) throw new Error(`Missing ${space.dir}SUMMARY.md`);
  const groups: NavGroup[] = [{ pages: [] }];
  const pages: Page[] = [];
  for (const line of summary.split(/\r?\n/)) {
    const heading = line.match(/^##\s+(.+?)\s*$/);
    if (heading) {
      groups.push({ title: heading[1], pages: [] });
      continue;
    }
    const item = line.match(/^\s*[*-]\s+\[([^\]]+)\]\(([^)\s]+)\)/);
    if (!item) continue;
    const [, title, localFile] = item;
    const file = `${space.dir}${localFile}`;
    const raw = source(file);
    if (raw === undefined)
      throw new Error(
        `${space.dir}SUMMARY.md lists ${localFile}, which does not exist`,
      );
    const group = groups[groups.length - 1];
    const base = localFile.replace(/\.md$/, "").split("/").pop()!;
    const isHome = localFile === "README.md";
    const url = isHome
      ? space.prefix
      : group.title
        ? `${space.prefix}/${slugify(group.title)}/${base}`
        : `${space.prefix}/${base}`;
    const { description, body } = parseFrontMatter(raw);
    const page: Page = {
      lang: space.lang,
      file,
      localFile,
      url,
      title,
      group: group.title,
      description,
      markdown: body,
    };
    group.pages.push(page);
    pages.push(page);
  }
  return { groups: groups.filter((g) => g.pages.length > 0), pages };
}

const BUILT = {
  en: buildSpace(SPACES.en),
  fr: buildSpace(SPACES.fr),
};

export const ALL_PAGES: Page[] = [...BUILT.en.pages, ...BUILT.fr.pages];

export const navFor = (lang: Lang): NavGroup[] => BUILT[lang].groups;
export const pagesFor = (lang: Lang): Page[] => BUILT[lang].pages;

const BY_FILE = new Map(ALL_PAGES.map((p) => [p.file, p]));
const BY_URL = new Map(ALL_PAGES.map((p) => [p.url, p]));

export const pageByUrl = (url: string): Page | undefined => BY_URL.get(url);
export const pageByFile = (file: string): Page | undefined => BY_FILE.get(file);

/** The same page in the other language, or that language's home. */
export function counterpart(page: Page): Page {
  const other: Lang = page.lang === "en" ? "fr" : "en";
  return (
    pageByFile(`${SPACES[other].dir}${page.localFile}`) ?? pagesFor(other)[0]
  );
}

/** Resolve a path written in `fromFile` (relative, may start with ../) to a repository path. */
function resolvePath(fromFile: string, target: string): string {
  const parts = fromFile.split("/").slice(0, -1);
  for (const seg of target.split("/")) {
    if (seg === "..") parts.pop();
    else if (seg !== "." && seg !== "") parts.push(seg);
  }
  return parts.join("/");
}

function assetUrl(name: string): string | undefined {
  let decoded = name;
  try {
    decoded = decodeURIComponent(name);
  } catch {
    // keep the raw name
  }
  return (
    ASSETS[`/.gitbook/assets/${decoded}`.normalize("NFC")] ??
    ASSETS[`/.gitbook/assets/${name}`.normalize("NFC")]
  );
}

/** Turn a link written in a Markdown file into the public URL it should open. */
export function resolveLink(fromFile: string, href: string): string {
  if (/^(?:[a-z][a-z0-9+.-]*:|#|\/\/)/i.test(href)) return href;
  const [path, hash] = href.split("#");
  if (/\.gitbook\/assets\//.test(path)) {
    return assetUrl(path.replace(/^.*\.gitbook\/assets\//, "")) ?? href;
  }
  if (!path.endsWith(".md")) return href;
  const target = pageByFile(resolvePath(fromFile, path));
  if (!target) return href;
  return hash ? `${target.url}#${hash}` : target.url;
}

const escapeHtml = (text: string): string =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Heading anchor in GitBook's format, so links to `#a-section` keep landing. */
export function headingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s+/g, "-");
}

export interface Heading {
  depth: number;
  text: string;
  id: string;
}

const HINT_LABELS: Record<string, string> = {
  info: "Info",
  success: "Success",
  warning: "Warning",
  danger: "Danger",
};

/**
 * GitBook-only blocks become plain HTML before Markdown parsing:
 * `{% hint %}` becomes a callout, `{% content-ref %}` a link card, and
 * `.gitbook/assets` paths point at the built images.
 */
function preprocess(page: Page): string {
  let text = page.markdown;
  text = text.replace(
    /\{%\s*hint\s+style="(\w+)"\s*%\}([\s\S]*?)\{%\s*endhint\s*%\}/g,
    (_, style: string, inner: string) =>
      `<div class="doc-hint doc-hint-${style}" role="note" aria-label="${HINT_LABELS[style] ?? "Note"}">\n\n${inner.trim()}\n\n</div>`,
  );
  text = text.replace(
    /\{%\s*content-ref\s+url="([^"]+)"\s*%\}[\s\S]*?\{%\s*endcontent-ref\s*%\}/g,
    (_, url: string) => {
      const target = pageByFile(resolvePath(page.file, url.split("#")[0]));
      const href = resolveLink(page.file, url);
      const title = target?.title ?? url;
      return `<a class="doc-card" href="${escapeHtml(href)}"><span class="doc-card-title">${escapeHtml(title)}</span>${
        target?.group
          ? `<span class="doc-card-group">${escapeHtml(target.group)}</span>`
          : ""
      }</a>`;
    },
  );
  text = text.replace(
    /((?:\.\.\/)*\.gitbook\/assets\/)([^"')\s]+(?: [^"')\s]+)*)/g,
    (match, _prefix: string, name: string) => assetUrl(name) ?? match,
  );
  return text;
}

export interface RenderedPage {
  html: string;
  headings: Heading[];
}

export function renderPage(page: Page): RenderedPage {
  const headings: Heading[] = [];
  const used = new Map<string, number>();
  const marked = new Marked({ gfm: true });
  marked.use({
    renderer: {
      heading(
        this: { parser: { parseInline: (t: Tokens.Generic[]) => string } },
        token: Tokens.Heading,
      ) {
        const inner = this.parser.parseInline(token.tokens);
        let id = headingId(token.text);
        const seen = used.get(id) ?? 0;
        used.set(id, seen + 1);
        if (seen > 0) id = `${id}-${seen}`;
        if (token.depth > 1 && token.depth < 4) {
          headings.push({
            depth: token.depth,
            text: token.text.replace(/[*_`]/g, ""),
            id,
          });
        }
        return `<h${token.depth} id="${id}">${inner}</h${token.depth}>\n`;
      },
      link(
        this: { parser: { parseInline: (t: Tokens.Generic[]) => string } },
        token: Tokens.Link,
      ) {
        const inner = this.parser.parseInline(token.tokens);
        const href = resolveLink(page.file, token.href);
        const external = /^https?:\/\//i.test(href);
        const title = token.title ? ` title="${escapeHtml(token.title)}"` : "";
        return `<a href="${escapeHtml(href)}"${title}${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${inner}</a>`;
      },
    },
  });
  const html = marked.parse(preprocess(page), { async: false }) as string;
  // Links inside raw HTML blocks (figures, hints) are not seen by the renderer.
  const fixed = html.replace(
    /href="([^"]+\.md(?:#[^"]*)?)"/g,
    (_, href: string) => `href="${escapeHtml(resolveLink(page.file, href))}"`,
  );
  return { html: fixed, headings };
}

/** Plain text of a page for the search index. */
export function plainText(page: Page): string {
  return page.markdown
    .replace(/\{%[^%]*%\}/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`|~-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** The page as Markdown with links made absolute, as GitBook served it at `<page>.md`. */
export function markdownExport(page: Page, origin: string): string {
  const absolute = (href: string) => {
    const resolved = resolveLink(page.file, href);
    return resolved.startsWith("/") ? new URL(resolved, origin).href : resolved;
  };
  const body = preprocess(page)
    .replace(/\]\(([^)\s]+)\)/g, (_, href: string) => `](${absolute(href)})`)
    .replace(
      /(src|href)="(\/[^"]+)"/g,
      (_, attr: string, href: string) =>
        `${attr}="${new URL(href, origin).href}"`,
    );
  return page.description
    ? `---\ndescription: ${page.description}\n---\n\n${body}`
    : body;
}
