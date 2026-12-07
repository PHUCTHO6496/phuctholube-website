import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { ChevronRight } from "lucide-react";
import { prisma } from "@/lib/db";
import { ProductCard } from "@/components/site/ProductCard";
import { localized } from "@/lib/localized";
import { localeAlternates } from "@/lib/seo";
import { productCardSelect, localizeProductCard } from "@/lib/product-card-data";
import { industryImage } from "@/lib/site-images";
import { CoverBanner } from "@/components/site/CoverBanner";
import { industryIcon } from "@/components/site/IndustryCard";
import { setLocaleFromParams } from "@/i18n/static-locale";
import { cachedQuery } from "@/lib/cache-config";
import { getIndustrySlugs } from "@/lib/catalog-index";

const getIndustry = cachedQuery(
  async (slug: string) =>
    prisma.industry.findUnique({
      where: { slug },
      select: {
        name: true,
        nameEn: true,
        nameZh: true,
        description: true,
        descriptionEn: true,
        descriptionZh: true,
        image: true,
      },
    }),
  ["industry-detail"],
  { tags: ["industries"] }
);

/** The industry, or null for a slug that isn't an industry (checked without a database read). */
async function findIndustry(slug: string) {
  const slugs = await getIndustrySlugs();
  return slugs.includes(slug) ? getIndustry(slug) : null;
}

const getIndustryProducts = cachedQuery(
  async (slug: string) =>
    prisma.product.findMany({
      where: { published: true, industries: { some: { slug } } },
      orderBy: { sortOrder: "asc" },
      select: productCardSelect,
    }),
  ["industry-products"],
  { tags: ["products"] }
);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  await setLocaleFromParams(params);
  const { slug } = await params;
  const [industry, locale, t] = await Promise.all([
    findIndustry(slug),
    getLocale(),
    getTranslations("industryDetail"),
  ]);
  if (!industry) return {};
  const name = localized(locale, industry.name, industry.nameEn, industry.nameZh);
  return {
    title: name,
    description:
      localized(locale, industry.description, industry.descriptionEn, industry.descriptionZh) ??
      t("defaultDescription", { name }),
    ...localeAlternates(locale, `/linh-vuc-hoat-dong/${slug}`, {
      en: !!industry.nameEn,
      zh: !!industry.nameZh,
    }),
  };
}

export async function generateStaticParams() {
  const industries = await prisma.industry.findMany({ select: { slug: true } });
  return industries.map((i) => ({ slug: i.slug }));
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  await setLocaleFromParams(params);
  const { slug } = await params;
  const [industry, locale, t] = await Promise.all([
    findIndustry(slug),
    getLocale(),
    getTranslations("industryDetail"),
  ]);
  if (!industry) notFound();

  const name = localized(locale, industry.name, industry.nameEn, industry.nameZh);
  const description = localized(locale, industry.description, industry.descriptionEn, industry.descriptionZh);

  const productsRaw = await getIndustryProducts(slug);
  const products = productsRaw.map((p) => localizeProductCard(p, locale));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <nav className="flex items-center gap-1 text-sm text-slate-500">
        <Link href="/linh-vuc-hoat-dong" className="hover:text-blue-900">
          {t("breadcrumbIndustries")}
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-slate-700">{name}</span>
      </nav>

      <CoverBanner
        title={name}
        description={description}
        image={industryImage(slug, industry.image)}
        icon={industryIcon(slug)}
      />

      <p className="mt-6 text-sm text-slate-500">
        {products.length > 0
          ? t("matchingProducts", { count: products.length })
          : t("noProducts")}
      </p>

      {products.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-xl border border-dashed border-slate-300 p-12 text-center text-sm text-slate-500">
          {t("contactPrompt", { name: name.toLowerCase() })}
          <div className="mt-4">
            <Link
              href="/lien-he"
              className="inline-flex items-center gap-2 rounded-md bg-amber-500 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-amber-600"
            >
              {t("contactCta")}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
