import "server-only";
import { prisma } from "@/lib/db";
import { cachedQuery } from "@/lib/cache-config";

/*
 * Whole-table lookups, one cached query each, used to answer "does this slug
 * exist?" without a per-slug database read.
 *
 * Crawlers request many URLs that don't exist: listings from the old site,
 * mistyped slugs, probes. A per-slug cache misses on every new one and wakes
 * the database. With these lists, unknown slugs are rejected from the cache.
 */

export const getPublishedProductSlugs = cachedQuery(
  async () =>
    (await prisma.product.findMany({ where: { published: true }, select: { slug: true } })).map(
      (p) => p.slug
    ),
  ["index-product-slugs"],
  { tags: ["products"] }
);

export const getPublishedPostSlugs = cachedQuery(
  async () =>
    (await prisma.blogPost.findMany({ where: { published: true }, select: { slug: true } })).map(
      (p) => p.slug
    ),
  ["index-post-slugs"],
  { tags: ["posts"] }
);

export const getCategorySlugs = cachedQuery(
  async () => (await prisma.productCategory.findMany({ select: { slug: true } })).map((c) => c.slug),
  ["index-category-slugs"],
  { tags: ["categories"] }
);

export const getIndustrySlugs = cachedQuery(
  async () => (await prisma.industry.findMany({ select: { slug: true } })).map((i) => i.slug),
  ["index-industry-slugs"],
  { tags: ["industries"] }
);

/** TDS/MSDS source URLs of every published product, keyed by slug. */
export const getProductDocuments = cachedQuery(
  async () => {
    const rows = await prisma.product.findMany({
      where: { published: true },
      select: { slug: true, tdsUrl: true, msdsUrl: true },
    });
    return Object.fromEntries(rows.map((r) => [r.slug, { tds: r.tdsUrl, msds: r.msdsUrl }])) as Record<
      string,
      { tds: string | null; msds: string | null }
    >;
  },
  ["index-product-documents"],
  { tags: ["products"] }
);
