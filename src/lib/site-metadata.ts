import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { SITE, SITE_URL, siteNames } from "@/lib/constants";
import { getSiteSettings } from "@/lib/settings";

const OG_LOCALE: Record<string, string> = { vi: "vi_VN", en: "en_US", zh: "zh_CN" };

/**
 * Site-wide metadata (title template, description, Open Graph, favicon) for
 * the layouts that render <html>. Takes the locale explicitly so it never
 * reads request headers, which would stop the pages being prerendered.
 */
export async function buildSiteMetadata(locale: string): Promise<Metadata> {
  const [settings, t] = await Promise.all([
    getSiteSettings(),
    getTranslations({ locale, namespace: "meta" }),
  ]);

  const brand = siteNames(locale);
  const title = `${brand.fullName} - ${t("tagline")}`;
  const description = t("description", {
    foundedYear: SITE.foundedYear,
    name: brand.name,
  });

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      template: `%s | ${brand.fullName}`,
      default: title,
    },
    description,
    openGraph: {
      type: "website",
      locale: OG_LOCALE[locale] ?? "vi_VN",
      siteName: brand.fullName,
      title,
      description,
    },
    ...(settings.logoUrl ? { icons: { icon: settings.logoUrl } } : {}),
  };
}
