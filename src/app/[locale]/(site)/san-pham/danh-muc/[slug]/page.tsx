import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { ChevronRight, Droplets } from "lucide-react";
import { prisma } from "@/lib/db";
import { ProductCard } from "@/components/site/ProductCard";
import { localized } from "@/lib/localized";
import { localeAlternates } from "@/lib/seo";
import { productCardSelect, localizeProductCard } from "@/lib/product-card-data";
import { categoryImage } from "@/lib/site-images";
import { CoverBanner } from "@/components/site/CoverBanner";
import { setLocaleFromParams } from "@/i18n/static-locale";
import { cachedQuery } from "@/lib/cache-config";
import { getCategorySlugs } from "@/lib/catalog-index";

const getCategory = cachedQuery(
  async (slug: string) =>
    prisma.productCategory.findUnique({
      where: { slug },
      select: {
        id: true,
        name: true,
        nameEn: true,
        nameZh: true,
        description: true,
        descriptionEn: true,
        descriptionZh: true,
        image: true,
      },
    }),
  ["category-detail"],
  { tags: ["categories"] }
);

/** The product category, or null for a slug that isn't a product category (checked without a database read). */
async function findCategory(slug: string) {
  const slugs = await getCategorySlugs();
  return slugs.includes(slug) ? getCategory(slug) : null;
}

const getCategoryProducts = cachedQuery(
  async (categoryId: string) =>
    prisma.product.findMany({
      where: { published: true, categoryId },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
      select: productCardSelect,
    }),
  ["category-products"],
  { tags: ["products"] }
);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  await setLocaleFromParams(params);
  const { slug } = await params;
  const [category, locale, t] = await Promise.all([
    findCategory(slug),
    getLocale(),
    getTranslations("categoryPage"),
  ]);
  if (!category) return {};
  const name = localized(locale, category.name, category.nameEn, category.nameZh);
  return {
    title: name,
    description:
      localized(locale, category.description, category.descriptionEn, category.descriptionZh) ??
      t("defaultDescription", { name }),
    ...localeAlternates(locale, `/san-pham/danh-muc/${slug}`, {
      en: !!category.nameEn,
      zh: !!category.nameZh,
    }),
  };
}

export async function generateStaticParams() {
  const categories = await prisma.productCategory.findMany({
    select: { slug: true },
  });
  return categories.map((c) => ({ slug: c.slug }));
}

export default async function ProductCategoryPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  await setLocaleFromParams(params);
  const { slug } = await params;
  const [category, locale, t] = await Promise.all([
    findCategory(slug),
    getLocale(),
    getTranslations("categoryPage"),
  ]);
  if (!category) notFound();

  const name = localized(locale, category.name, category.nameEn, category.nameZh);
  const description = localized(locale, category.description, category.descriptionEn, category.descriptionZh);

  const products = await getCategoryProducts(category.id);

  const localizedProducts = products.map((p) => localizeProductCard(p, locale));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <nav className="flex items-center gap-1 text-sm text-slate-500">
        <Link href="/san-pham" className="hover:text-blue-900">
          {t("breadcrumbProducts")}
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-slate-700">{name}</span>
      </nav>

      <CoverBanner
        title={name}
        description={description}
        image={categoryImage(slug, category.image)}
        icon={Droplets}
      />

      <p className="mt-6 text-sm text-slate-500">
        {t("showingCount", { count: products.length })}
      </p>

      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {localizedProducts.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </div>
  );
}
