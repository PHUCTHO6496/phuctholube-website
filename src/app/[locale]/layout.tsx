import type { Metadata } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { setLocaleFromParams } from "@/i18n/static-locale";
import { buildSiteMetadata } from "@/lib/site-metadata";
import { bodyClassName, htmlClassName } from "../fonts";

// BCP 47 tag for <html lang>: "zh-Hans" picks Simplified Chinese glyphs and fonts.
const HTML_LANG: Record<string, string> = { zh: "zh-Hans" };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  return buildSiteMetadata(await setLocaleFromParams(params));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  await setLocaleFromParams(params);

  return (
    <html lang={HTML_LANG[locale] ?? locale} className={htmlClassName}>
      <body className={bodyClassName}>
        <NextIntlClientProvider locale={locale}>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
