import { ArrowLeft, ArrowRight, Menu } from "lucide-react";
import type { ReactNode } from "react";

import { LeadbayLogo } from "@/components/svgs/leadbay-logo";
import type { Heading, Lang } from "@/lib/docs/content";

export interface NavLink {
  title: string;
  url: string;
}

export interface NavSection {
  title?: string;
  pages: NavLink[];
}

export interface DocPageProps {
  lang: Lang;
  url: string;
  html: string;
  headings: Heading[];
  nav: NavSection[];
  homeUrl: string;
  otherLanguage: { lang: Lang; label: string; url: string };
  prev?: NavLink;
  next?: NavLink;
  editUrl: string;
  /** The search box, hydrated by the Astro route (named slot `search`). */
  search?: ReactNode;
}

const COPY = {
  en: {
    docs: "Docs",
    openApp: "Open Leadbay",
    menu: "Menu",
    onThisPage: "On this page",
    previous: "Previous",
    next: "Next",
    edit: "Edit this page on GitHub",
  },
  fr: {
    docs: "Docs",
    openApp: "Ouvrir Leadbay",
    menu: "Menu",
    onThisPage: "Sur cette page",
    previous: "Précédent",
    next: "Suivant",
    edit: "Modifier cette page sur GitHub",
  },
} as const;

function NavList({ nav, url }: { nav: NavSection[]; url: string }) {
  return (
    <nav aria-label="Documentation" className="space-y-7 text-sm">
      {nav.map((section, index) => (
        <div key={section.title ?? index}>
          {section.title && (
            <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-ploy-text-secondary">
              {section.title}
            </p>
          )}
          <ul className="space-y-0.5">
            {section.pages.map((page) => {
              const active = page.url === url;
              return (
                <li key={page.url}>
                  <a
                    href={page.url}
                    aria-current={active ? "page" : undefined}
                    className={
                      active
                        ? "block rounded-md bg-ploy-neutral-secondary px-3 py-1.5 font-semibold text-ploy-text-primary"
                        : "block rounded-md px-3 py-1.5 text-ploy-text-secondary transition-colors hover:bg-ploy-neutral-secondary hover:text-ploy-text-primary"
                    }
                  >
                    {page.title}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function DocPage(props: DocPageProps) {
  const t = COPY[props.lang];
  return (
    <div className="min-h-screen bg-ploy-background-primary font-sans text-ploy-text-primary">
      <header className="sticky top-0 z-40 border-b border-ploy-border-primary bg-ploy-background-primary/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[90rem] items-center gap-4 px-4 md:px-8">
          <a href={props.homeUrl} className="flex shrink-0 items-center gap-3">
            <span className="block w-[7.5rem]">
              <LeadbayLogo />
            </span>
            <span className="border-l border-ploy-border-primary pl-3 text-sm font-semibold text-ploy-text-secondary">
              {t.docs}
            </span>
          </a>
          <div className="ml-auto flex items-center gap-2 md:gap-4">
            {props.search}
            <a
              href={props.otherLanguage.url}
              hrefLang={props.otherLanguage.lang}
              lang={props.otherLanguage.lang}
              className="rounded-md px-2 py-1.5 text-sm text-ploy-text-secondary transition-colors hover:text-ploy-text-primary"
            >
              {props.otherLanguage.label}
            </a>
            <a
              href="https://go.leadbay.app/"
              className="hidden rounded-full bg-ploy-button-primary-background px-4 py-2 text-sm text-ploy-button-primary-text transition-opacity hover:opacity-85 sm:inline-block"
            >
              {t.openApp}
            </a>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[90rem] gap-10 px-4 md:px-8">
        <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-64 shrink-0 overflow-y-auto py-8 lg:block">
          <NavList nav={props.nav} url={props.url} />
        </aside>

        <main className="min-w-0 flex-1 py-8 lg:py-12">
          <details className="doc-mobile-menu mb-8 rounded-lg border border-ploy-border-primary lg:hidden">
            <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 text-sm font-semibold">
              <Menu aria-hidden className="size-4" />
              {t.menu}
            </summary>
            <div className="border-t border-ploy-border-primary px-1 py-4">
              <NavList nav={props.nav} url={props.url} />
            </div>
          </details>

          <article
            className="doc-prose"
            dangerouslySetInnerHTML={{ __html: props.html }}
          />

          <div className="mt-16 grid gap-4 border-t border-ploy-border-primary pt-8 sm:grid-cols-2">
            {props.prev ? (
              <a
                href={props.prev.url}
                className="group rounded-lg border border-ploy-border-primary p-4 transition-colors hover:border-ploy-text-secondary"
              >
                <span className="flex items-center gap-1 text-xs text-ploy-text-secondary">
                  <ArrowLeft aria-hidden className="size-3" />
                  {t.previous}
                </span>
                <span className="mt-1 block font-semibold">
                  {props.prev.title}
                </span>
              </a>
            ) : (
              <span />
            )}
            {props.next && (
              <a
                href={props.next.url}
                className="group rounded-lg border border-ploy-border-primary p-4 text-right transition-colors hover:border-ploy-text-secondary"
              >
                <span className="flex items-center justify-end gap-1 text-xs text-ploy-text-secondary">
                  {t.next}
                  <ArrowRight aria-hidden className="size-3" />
                </span>
                <span className="mt-1 block font-semibold">
                  {props.next.title}
                </span>
              </a>
            )}
          </div>
          <p className="mt-8 text-sm">
            <a
              href={props.editUrl}
              className="text-ploy-text-secondary underline underline-offset-4 hover:text-ploy-text-primary"
            >
              {t.edit}
            </a>
          </p>
        </main>

        {props.headings.length > 1 && (
          <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-56 shrink-0 overflow-y-auto py-12 xl:block">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-ploy-text-secondary">
              {t.onThisPage}
            </p>
            <ul className="space-y-2 text-sm">
              {props.headings.map((heading) => (
                <li
                  key={heading.id}
                  className={heading.depth === 3 ? "pl-3" : undefined}
                >
                  <a
                    href={`#${heading.id}`}
                    className="text-ploy-text-secondary transition-colors hover:text-ploy-text-primary"
                  >
                    {heading.text}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>
    </div>
  );
}
