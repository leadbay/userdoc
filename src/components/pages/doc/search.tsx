import { Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";

import type { Lang } from "@/lib/docs/content";

export interface SearchEntry {
  url: string;
  title: string;
  group?: string;
  text: string;
}

const COPY = {
  en: {
    label: "Search",
    placeholder: "Search the docs",
    empty: "No page matches",
    close: "Close",
  },
  fr: {
    label: "Rechercher",
    placeholder: "Rechercher dans la doc",
    empty: "Aucune page ne correspond",
    close: "Fermer",
  },
} as const;

const fold = (text: string) =>
  text.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase();

function excerpt(text: string, words: string[]): string {
  const folded = fold(text);
  const at = Math.min(
    ...words.map((w) => folded.indexOf(w)).filter((i) => i >= 0),
  );
  if (!Number.isFinite(at)) return text.slice(0, 140);
  const start = Math.max(0, at - 50);
  return `${start > 0 ? "…" : ""}${text.slice(start, start + 160)}…`;
}

export function DocSearch({
  lang,
  indexUrl,
}: {
  lang: Lang;
  indexUrl: string;
}) {
  const t = COPY[lang];
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [entries, setEntries] = useState<SearchEntry[] | null>(null);
  const input = useRef<HTMLInputElement>(null);
  // The header's backdrop blur would trap a fixed overlay inside it, so the
  // dialog is portalled to <body>.

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    input.current?.focus();
    if (entries === null) {
      fetch(indexUrl)
        .then((response) => response.json())
        .then((data: SearchEntry[]) => setEntries(data))
        .catch(() => setEntries([]));
    }
  }, [open, entries, indexUrl]);

  const results = useMemo(() => {
    const words = fold(query).split(/\s+/).filter(Boolean);
    if (!entries || words.length === 0) return [];
    return entries
      .map((entry) => {
        const title = fold(entry.title);
        const body = fold(entry.text);
        if (!words.every((w) => title.includes(w) || body.includes(w)))
          return null;
        const score = words.reduce(
          (sum, w) =>
            sum + (title.includes(w) ? 10 : 0) + (body.split(w).length - 1),
          0,
        );
        return { entry, score, words };
      })
      .filter((r): r is NonNullable<typeof r> => r !== null)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8);
  }, [entries, query]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 rounded-md border border-ploy-border-primary px-3 py-1.5 text-sm text-ploy-text-secondary transition-colors hover:text-ploy-text-primary"
      >
        <Search aria-hidden className="size-4" />
        <span className="hidden md:inline">{t.label}</span>
        <kbd className="hidden rounded border border-ploy-border-primary px-1 text-[0.7rem] md:inline">
          ⌘K
        </kbd>
      </button>
      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/30 px-4 pt-[12vh]"
            onClick={() => setOpen(false)}
          >
            <div
              role="dialog"
              aria-label={t.label}
              className="w-full max-w-xl overflow-hidden rounded-xl border border-ploy-border-primary bg-ploy-background-primary shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center gap-2 border-b border-ploy-border-primary px-4">
                <Search
                  aria-hidden
                  className="size-4 text-ploy-text-secondary"
                />
                <input
                  ref={input}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={t.placeholder}
                  className="h-12 flex-1 bg-transparent text-base outline-none"
                />
                <button
                  type="button"
                  aria-label={t.close}
                  onClick={() => setOpen(false)}
                >
                  <X aria-hidden className="size-4 text-ploy-text-secondary" />
                </button>
              </div>
              {query.trim() && (
                <ul className="max-h-[60vh] overflow-y-auto p-2">
                  {results.length === 0 && entries !== null && (
                    <li className="px-3 py-4 text-sm text-ploy-text-secondary">
                      {t.empty}
                    </li>
                  )}
                  {results.map(({ entry, words }) => (
                    <li key={entry.url}>
                      <a
                        href={entry.url}
                        className="block rounded-lg px-3 py-2 hover:bg-ploy-neutral-secondary"
                      >
                        <span className="block text-sm font-semibold">
                          {entry.title}
                        </span>
                        {entry.group && (
                          <span className="block text-xs text-ploy-text-secondary">
                            {entry.group}
                          </span>
                        )}
                        <span className="mt-1 block text-xs text-ploy-text-secondary">
                          {excerpt(entry.text, words)}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
