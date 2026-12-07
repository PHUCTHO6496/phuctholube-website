import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { routing, type AppLocale } from "./routing";

/**
 * Hand the `[locale]` route param to next-intl. Without this, next-intl reads
 * the locale from request headers, which forces Next to render the page on
 * every request instead of prerendering it once and serving it from the CDN.
 * That per-request rendering used up the Vercel CPU allowance in Dec 2026.
 *
 * Call it first in every layout, page and generateMetadata under app/[locale].
 * Pages that are dynamic anyway (cookies, searchParams) call it too, so that
 * the layouts they share stay static.
 */
export async function setLocaleFromParams(
  params: Promise<{ locale: string }>
): Promise<AppLocale> {
  const { locale } = await params;
  // An unknown locale is rejected with a 404 by app/[locale]/layout.tsx.
  const resolved = hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
  setRequestLocale(resolved);
  return resolved;
}
