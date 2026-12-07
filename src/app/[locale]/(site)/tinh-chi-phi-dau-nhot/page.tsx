import type { Metadata } from "next";
import { unstable_cache } from "next/cache";
import { getLocale, getTranslations } from "next-intl/server";
import { CheckCircle2 } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { prisma } from "@/lib/db";
import {
  CostCalculator,
  type CalculatorProduct,
  type SavedCalculation,
} from "@/components/site/CostCalculator";
import { isEquipmentKind, KIND_CATEGORY, kindForCategory, type EquipmentKind } from "@/lib/cost-calculator";
import { getAcademyViewer, hasMemberAccess } from "@/lib/academy-access";
import { localeAlternates } from "@/lib/seo";
import { localizeSpecValue } from "@/lib/spec-text";
import { setLocaleFromParams } from "@/i18n/static-locale";
import { DATA_REVALIDATE_SECONDS } from "@/lib/cache-config";

const getCalculatorProducts = unstable_cache(
  async () =>
    prisma.product.findMany({
      where: { published: true, category: { slug: { in: Object.values(KIND_CATEGORY) } } },
      orderBy: [{ brand: "asc" }, { name: "asc" }],
      // Names only: prices stay off the public site.
      select: {
        slug: true,
        name: true,
        category: { select: { slug: true } },
        specs: { where: { label: "Chu kỳ thay dầu (theo TDS)" }, take: 1, select: { value: true } },
      },
    }),
  ["cost-calculator-products"],
  { tags: ["products"], revalidate: DATA_REVALIDATE_SECONDS }
);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  await setLocaleFromParams(params);
  const [t, locale] = await Promise.all([getTranslations("costCalculator"), getLocale()]);
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    ...localeAlternates(locale, "/tinh-chi-phi-dau-nhot"),
  };
}

export default async function CostCalculatorPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ loai?: string; sp?: string; "ket-qua"?: string }>;
}) {
  await setLocaleFromParams(params);
  const [t, tAcademy, locale, search, viewer] = await Promise.all([
    getTranslations("costCalculator"),
    getTranslations("academy.gate"),
    getLocale(),
    searchParams,
    getAcademyViewer(),
  ]);

  const hero = (
    <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold sm:text-4xl">{t("title")}</h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">{t("intro")}</p>
      </div>
    </section>
  );
  const how = (
    <section className="mt-12 max-w-3xl border-t border-slate-200 pt-8">
      <h2 className="text-lg font-bold text-slate-900">{t("howTitle")}</h2>
      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-600">
        {(t.raw("how") as string[]).map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </section>
  );

  // Public visitors get the introduction and a way in; the tool itself is
  // for academy members (signed-in customers, and admins).
  if (!hasMemberAccess(viewer)) {
    const query = new URLSearchParams(
      Object.entries(search).filter((entry): entry is [string, string] => typeof entry[1] === "string")
    ).toString();
    const back = `/tinh-chi-phi-dau-nhot${query ? `?${query}` : ""}`;
    return (
      <div>
        {hero}
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="max-w-3xl rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-slate-900">{tAcademy("title")}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{tAcademy("text")}</p>
            <ul className="mt-4 space-y-2">
              {(tAcademy.raw("points") as string[]).map((point) => (
                <li key={point} className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                href={`/hoc-vien/dang-nhap?next=${encodeURIComponent(back)}`}
                className="rounded-md bg-amber-500 px-6 py-3 text-sm font-semibold text-white hover:bg-amber-600"
              >
                {tAcademy("login")}
              </Link>
              <Link href="/hoc-vien" className="text-sm font-semibold text-blue-900 hover:text-amber-600">
                {tAcademy("request")}
              </Link>
            </div>
          </div>
          {how}
        </div>
      </div>
    );
  }

  const rows = await getCalculatorProducts();
  const products: CalculatorProduct[] = rows.flatMap((p) => {
    const kind = kindForCategory(p.category?.slug);
    if (!kind) return [];
    const tds = p.specs[0]?.value;
    return [{ slug: p.slug, name: p.name, kind, tdsInterval: tds ? localizeSpecValue(tds, locale) : null }];
  });

  // Opened from the academy's saved results (only the owner's own).
  const savedRow =
    viewer.customer && search["ket-qua"]
      ? await prisma.savedEstimate.findFirst({
          where: { id: search["ket-qua"], customerId: viewer.customer.id },
          select: { id: true, title: true, kind: true, inputs: true },
        })
      : null;
  const saved: SavedCalculation | undefined =
    savedRow && isEquipmentKind(savedRow.kind)
      ? { ...savedRow, kind: savedRow.kind, inputs: savedRow.inputs as SavedCalculation["inputs"] }
      : undefined;

  // Linked from product pages as ?sp=<slug>: open that tab with the product
  // preselected as the alternative.
  const linked = products.find((p) => p.slug === search.sp);
  const initialKind: EquipmentKind = linked?.kind ?? (isEquipmentKind(search.loai) ? search.loai : "compressor");

  return (
    <div>
      {hero}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <CostCalculator
          products={products}
          initialKind={initialKind}
          initialProposed={linked?.slug}
          saved={saved}
          member={viewer.customer}
          canSave={!!viewer.customer}
        />
        {how}
      </div>
    </div>
  );
}
