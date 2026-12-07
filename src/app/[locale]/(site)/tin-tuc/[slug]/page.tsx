import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { ChevronRight } from "lucide-react";
import { prisma } from "@/lib/db";
import { JsonLd } from "@/components/site/JsonLd";
import { SITE_URL } from "@/lib/constants";
import { localeAlternates } from "@/lib/seo";
import { linkProductMentions } from "@/lib/product-links";
import { redirectIfMoved } from "@/lib/redirects";
import { setLocaleFromParams } from "@/i18n/static-locale";
import { cachedQuery } from "@/lib/cache-config";
import { getPublishedPostSlugs } from "@/lib/catalog-index";

const getPost = cachedQuery(
  async (slug: string) =>
    prisma.blogPost.findUnique({
      where: { slug, published: true },
      select: {
        slug: true,
        title: true,
        author: true,
        excerpt: true,
        contentHtml: true,
        coverImage: true,
        publishedAt: true,
        updatedAt: true,
        seoTitle: true,
        seoDescription: true,
      },
    }),
  ["post-detail"],
  { tags: ["posts"] }
);

/** The published post, or null for a slug that isn't a published post (checked without a database read). */
async function findPost(slug: string) {
  const slugs = await getPublishedPostSlugs();
  return slugs.includes(slug) ? getPost(slug) : null;
}

// publishedAt/updatedAt come back as ISO strings (not Dates) once they have
// round-tripped through unstable_cache's JSON serialization, so accept both.
function formatDate(date: Date | string) {
  return new Intl.DateTimeFormat("vi-VN").format(new Date(date));
}

// coverImage may be an absolute Blob URL (production) or a relative /uploads
// path (local dev fallback in src/lib/storage.ts) — normalize either to a
// fully-qualified URL for JsonLd/og:image, which require absolute URLs.
function absoluteImageUrl(url: string): string {
  return /^https?:\/\//.test(url) ? url : `${SITE_URL}${url}`;
}

// Prerender every published post at build time; posts published later are
// rendered on their first visit and cached (dynamicParams defaults to true).
export async function generateStaticParams() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    select: { slug: true },
  });
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  await setLocaleFromParams(params);
  const { slug } = await params;
  const [post, locale] = await Promise.all([findPost(slug), getLocale()]);
  if (!post) return {};

  const title = post.seoTitle ?? post.title;
  const description = post.seoDescription ?? post.excerpt ?? undefined;

  return {
    title,
    description,
    // Posts are Vietnamese-only; the /en copy stays out of the index.
    ...localeAlternates(locale, `/tin-tuc/${post.slug}`, false),
    openGraph: {
      title,
      description,
      type: "article",
      url: `${SITE_URL}/tin-tuc/${post.slug}`,
      images: post.coverImage
        ? [{ url: absoluteImageUrl(post.coverImage), width: 1200, height: 630 }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: post.coverImage ? [absoluteImageUrl(post.coverImage)] : undefined,
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  await setLocaleFromParams(params);
  const { slug } = await params;
  const post = await findPost(slug);
  if (!post) {
    await redirectIfMoved(await getLocale(), `/tin-tuc/${slug}`);
    notFound();
  }

  const [contentHtml, t] = await Promise.all([
    linkProductMentions(post.contentHtml),
    getTranslations("blog"),
  ]);

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt ?? undefined,
          image: post.coverImage ? absoluteImageUrl(post.coverImage) : undefined,
          datePublished: post.publishedAt ? new Date(post.publishedAt).toISOString() : undefined,
          dateModified: new Date(post.updatedAt).toISOString(),
          author: post.author ? { "@type": "Person", name: post.author } : undefined,
          mainEntityOfPage: `${SITE_URL}/tin-tuc/${post.slug}`,
        }}
      />
      <nav className="flex items-center gap-1 text-sm text-slate-500">
        <Link href="/tin-tuc" className="hover:text-blue-900">
          {t("breadcrumb")}
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="line-clamp-1 text-slate-700">{post.title}</span>
      </nav>

      {t("vietnameseOnly") && (
        <p className="mt-4 rounded-md bg-amber-50 px-4 py-3 text-sm text-amber-900">
          {t("vietnameseOnly")}
        </p>
      )}

      <h1 lang="vi" className="mt-4 text-2xl font-extrabold text-slate-900 sm:text-3xl">
        {post.title}
      </h1>
      <p className="mt-3 text-sm text-slate-500">
        {post.author}
        {post.publishedAt ? ` · ${formatDate(post.publishedAt)}` : ""}
      </p>

      {post.coverImage && (
        <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-xl bg-slate-100">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            sizes="(min-width: 1024px) 768px, 100vw"
            priority
            className="object-cover"
          />
        </div>
      )}

      <div
        lang="vi"
        className="prose prose-slate mt-8 max-w-none prose-p:leading-relaxed prose-p:text-slate-700"
        dangerouslySetInnerHTML={{ __html: contentHtml }}
      />

      <div className="mt-12 border-t border-slate-200 pt-8">
        <Link
          href="/tin-tuc"
          className="text-sm font-semibold text-blue-900 hover:text-amber-600"
        >
          {t("backToAll")}
        </Link>
      </div>
    </article>
  );
}
