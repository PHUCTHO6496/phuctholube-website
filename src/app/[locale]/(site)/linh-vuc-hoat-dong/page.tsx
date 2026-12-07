import type { Metadata } from "next";
import { unstable_cache } from "next/cache";
import { getLocale, getTranslations } from "next-intl/server";
import { localeAlternates } from "@/lib/seo";
import { prisma } from "@/lib/db";
import { localized } from "@/lib/localized";
import { IndustryCard } from "@/components/site/IndustryCard";
import { setLocaleFromParams } from "@/i18n/static-locale";
import { DATA_REVALIDATE_SECONDS } from "@/lib/cache-config";

const getIndustriesWithCounts = unstable_cache(
  async () =>
    prisma.industry.findMany({
      orderBy: { sortOrder: "asc" },
      select: {
        slug: true,
        name: true,
        nameEn: true,
        nameZh: true,
        description: true,
        descriptionEn: true,
        descriptionZh: true,
        image: true,
        _count: { select: { products: true } },
      },
    }),
  ["industries-list"],
  { tags: ["industries"], revalidate: DATA_REVALIDATE_SECONDS }
);

const getPublishedProductCount = unstable_cache(
  async () => prisma.product.count({ where: { published: true } }),
  ["published-product-count"],
  { tags: ["products"], revalidate: DATA_REVALIDATE_SECONDS }
);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  await setLocaleFromParams(params);
  const [t, locale] = await Promise.all([getTranslations("industriesPage"), getLocale()]);
  return {
    title: t("title"),
    description: t("metaDescription"),
    ...localeAlternates(locale, "/linh-vuc-hoat-dong"),
  };
}

export default async function IndustriesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  await setLocaleFromParams(params);
  const [t, locale] = await Promise.all([
    getTranslations("industriesPage"),
    getLocale(),
  ]);

  const industries = await getIndustriesWithCounts();

  const totalProducts = await getPublishedProductCount();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-extrabold text-slate-900">{t("title")}</h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {t("description")}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {industries.map((ind) => (
          <IndustryCard
            key={ind.slug}
            slug={ind.slug}
            image={ind.image}
            name={localized(locale, ind.name, ind.nameEn, ind.nameZh)}
            description={localized(locale, ind.description, ind.descriptionEn, ind.descriptionZh)}
            cta={t("viewDetail")}
          />
        ))}
      </div>

      <div className="mt-14 grid grid-cols-1 gap-8 border-t border-slate-200 pt-10 sm:grid-cols-3">
        <div className="text-center">
          <div className="text-4xl font-extrabold text-blue-900">
            {industries.length}+
          </div>
          <p className="mt-1 text-sm text-slate-600">{t("statIndustries")}</p>
        </div>
        <div className="text-center">
          <div className="text-4xl font-extrabold text-blue-900">
            {totalProducts}+
          </div>
          <p className="mt-1 text-sm text-slate-600">{t("statProducts")}</p>
        </div>
        <div className="text-center">
          <div className="text-4xl font-extrabold text-blue-900">30+</div>
          <p className="mt-1 text-sm text-slate-600">{t("statYears")}</p>
        </div>
      </div>
    </div>
  );
}
