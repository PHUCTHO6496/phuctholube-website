import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { localeAlternates } from "@/lib/seo";
import { prisma } from "@/lib/db";
import { BRANDS } from "@/lib/constants";
import { ProductCard } from "@/components/site/ProductCard";
import { ProductFilterBar } from "@/components/site/ProductFilterBar";
import { productCardSelect, localizeProductCard } from "@/lib/product-card-data";
import { localized } from "@/lib/localized";
import { CategoryTiles } from "@/components/site/CategoryTiles";
import { setLocaleFromParams } from "@/i18n/static-locale";
import { cachedQuery } from "@/lib/cache-config";

const getCategoriesList = cachedQuery(
  async () =>
    prisma.productCategory.findMany({
      orderBy: { sortOrder: "asc" },
      select: { name: true, nameEn: true, nameZh: true, slug: true, image: true },
    }),
  ["products-page-categories"],
  { tags: ["categories"] }
);

const getDistinctBrands = cachedQuery(
  async () =>
    prisma.product.findMany({
      distinct: ["brand"],
      where: { brand: { not: null } },
      select: { brand: true },
      orderBy: { brand: "asc" },
    }),
  ["products-page-brands"],
  { tags: ["products"] }
);

// Every published product in one cached read; the ?category= and ?brand=
// filters run on it in memory. Caching per filter combination missed on each
// new combination crawlers tried, and every miss woke the database.
const getAllProducts = cachedQuery(
  async () =>
    prisma.product.findMany({
      where: { published: true },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
      select: {
        ...productCardSelect,
        category: { select: { ...productCardSelect.category.select, slug: true } },
      },
    }),
  ["products-page-all"],
  { tags: ["products"] }
);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  await setLocaleFromParams(params);
  const [t, locale] = await Promise.all([getTranslations("productsPage"), getLocale()]);
  return {
    title: t("title"),
    description: t("metaDescription"),
    // Filtered views (?category=, ?q=) all point back to the plain list.
    ...localeAlternates(locale, "/san-pham"),
  };
}

export default async function ProductsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  await setLocaleFromParams(params);
  const [t, locale] = await Promise.all([
    getTranslations("productsPage"),
    getLocale(),
  ]);

  const query = await searchParams;
  const categorySlug = typeof query.category === "string" ? query.category : "";
  const brand = typeof query.brand === "string" ? query.brand : "";
  const q = typeof query.q === "string" ? query.q.trim().toLocaleLowerCase(locale) : "";

  const [categories, brandRows, allProducts] = await Promise.all([
    getCategoriesList(),
    getDistinctBrands(),
    getAllProducts(),
  ]);
  const products = allProducts.filter(
    (p) =>
      (!categorySlug || p.category?.slug === categorySlug) && (!brand || p.brand === brand)
  );

  const filtered = (
    q
      ? products.filter((p) =>
          `${p.name} ${p.shortDescription ?? ""} ${p.shortDescriptionEn ?? ""} ${p.shortDescriptionZh ?? ""}`
            .toLocaleLowerCase(locale)
            .includes(q)
        )
      : products
  ).map((p) => localizeProductCard(p, locale));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-extrabold text-slate-900">{t("title")}</h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {t("description")}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {BRANDS.map((b) => (
          <Link
            key={b.slug}
            href={`/san-pham/thuong-hieu/${b.slug}`}
            className="rounded-full bg-blue-900 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-950"
          >
            {b.name}
          </Link>
        ))}
      </div>

      <CategoryTiles
        title={t("browseCategories")}
        categories={categories.map((c) => ({
          slug: c.slug,
          label: localized(locale, c.name, c.nameEn, c.nameZh),
          image: c.image,
        }))}
      />

      <div className="mt-6">
        <ProductFilterBar
          categories={categories.map((c) => ({
            value: c.slug,
            label: localized(locale, c.name, c.nameEn, c.nameZh),
          }))}
          brands={brandRows
            .filter((b): b is { brand: string } => !!b.brand)
            .map((b) => ({ value: b.brand, label: b.brand }))}
        />
      </div>

      <p className="mt-6 text-sm text-slate-500">
        {t("showingCount", { count: filtered.length })}
      </p>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-slate-300 p-12 text-center text-sm text-slate-500">
          {t("noResults")}
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
