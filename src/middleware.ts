import { defineMiddleware } from "astro:middleware";

import { pageByUrl } from "@/lib/docs/content";
import { legacyTarget } from "@/lib/docs/redirects";

// Pages are prerendered, so this only runs for addresses with no page: the
// site root, old GitBook addresses, and real 404s.
export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname, search } = context.url;
  if (pathname === "/") return context.redirect(`/doc${search}`, 302);
  const response = await next();
  if (response.status !== 404) return response;
  // GitBook matched addresses whatever their case.
  const lower = pathname.toLowerCase();
  const target =
    legacyTarget(pathname) ??
    (lower !== pathname
      ? (pageByUrl(lower.replace(/\/+$/, ""))?.url ?? legacyTarget(lower))
      : undefined);
  return target ? context.redirect(`${target}${search}`, 301) : response;
});
