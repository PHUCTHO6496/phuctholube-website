import type { Metadata } from "next";
import { unstable_cache } from "next/cache";
import { getLocale, getTranslations } from "next-intl/server";
import { localeAlternates } from "@/lib/seo";
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  Eye,
  Gem,
  HeartHandshake,
  MapPin,
  Settings2,
  ShieldCheck,
  Target,
  Truck,
  Users,
  Warehouse,
  Zap,
} from "lucide-react";
import { prisma } from "@/lib/db";
import { BRANDS, SITE, localizedAddress, siteNames } from "@/lib/constants";
import { localized } from "@/lib/localized";
import { PHOTOS } from "@/lib/site-images";
import { PageHero } from "@/components/site/PageHero";
import { IndustryCard } from "@/components/site/IndustryCard";
import { setLocaleFromParams } from "@/i18n/static-locale";
import { DATA_REVALIDATE_SECONDS } from "@/lib/cache-config";

const MISSION_ICONS = [Target, Eye, Gem, HeartHandshake, Warehouse];
// Same order as about.commitments in messages.
const COMMITMENT_ICONS = [ShieldCheck, Settings2, Zap, Users, Warehouse, Truck];

const getIndustriesList = unstable_cache(
  async () =>
    prisma.industry.findMany({
      orderBy: { sortOrder: "asc" },
      select: { slug: true, name: true, nameEn: true, nameZh: true, image: true },
    }),
  ["about-industries"],
  { tags: ["industries"], revalidate: DATA_REVALIDATE_SECONDS }
);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  await setLocaleFromParams(params);
  const [t, locale] = await Promise.all([getTranslations("about"), getLocale()]);
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    ...localeAlternates(locale, "/ve-chung-toi"),
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  await setLocaleFromParams(params);
  const [t, tPhoto, locale] = await Promise.all([
    getTranslations("about"),
    getTranslations("photos"),
    getLocale(),
  ]);
  const brand = siteNames(locale);

  const industries = await getIndustriesList();

  const missionCards = t.raw("missionCards") as { title: string; description: string }[];
  const commitments = t.raw("commitments") as { title: string; description: string }[];
  const shellChain = t.raw("shellChain") as { title: string; note: string }[];
  const areaGroups = t.raw("shellAreaGroups") as { label: string; places: string[] }[];

  return (
    <div>
      <PageHero
        eyebrow={t("since", { foundedYear: SITE.foundedYear })}
        title={t("title", { fullName: brand.fullName })}
        intro={t("intro")}
        image={PHOTOS.team}
        imageAlt={tPhoto("team")}
      />

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {missionCards.map((card, i) => {
              const Icon = MISSION_ICONS[i];
              return (
                <div
                  key={card.title}
                  className="rounded-xl border border-slate-200 p-6"
                >
                  <Icon className="h-8 w-8 text-amber-500" />
                  <h3 className="mt-4 text-base font-bold text-slate-900">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">{t("journeyTitle")}</h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
              {t("journeyDescription", { foundedYear: SITE.foundedYear, name: brand.name })}
            </p>
            <div className="mt-8 grid max-w-md grid-cols-2 gap-6">
              <div>
                <div className="text-4xl font-extrabold text-blue-900">
                  {SITE.foundedYear}
                </div>
                <p className="mt-1 text-sm text-slate-600">{t("yearFounded")}</p>
              </div>
              <div>
                <div className="text-4xl font-extrabold text-blue-900">{BRANDS.length}</div>
                <p className="mt-1 text-sm text-slate-600">{t("genuineBrands")}</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-xl">
              <Image src={PHOTOS.warehouse} alt={tPhoto("warehouse")} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image src={PHOTOS.bucketStore} alt={tPhoto("bucketStore")} fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image src={PHOTOS.deliveryVan} alt={tPhoto("deliveryVan")} fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Linked from Shell product pages as /ve-chung-toi#shell. */}
      <section id="shell" className="scroll-mt-20 border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 px-4 py-14 sm:px-6 lg:grid-cols-5 lg:px-8">
          <div className="lg:col-span-3">
            <h2 className="text-2xl font-bold text-slate-900">{t("shellPartnerTitle")}</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {t("shellPartnerBody", { name: brand.name })}
            </p>
            <h3 className="mt-6 flex items-center gap-2 text-sm font-bold text-slate-900">
              <MapPin className="h-4 w-4 text-amber-500" aria-hidden />
              {t("shellAreaTitle")}
            </h3>
            <div className="mt-3 space-y-3">
              {areaGroups.map((g) => (
                <div key={g.label} className="flex flex-col gap-2 sm:flex-row sm:items-start">
                  <span className="w-20 shrink-0 pt-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    {g.label}
                  </span>
                  <ul className="flex flex-wrap gap-1.5">
                    {g.places.map((place) => (
                      <li key={place} className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-900">
                        {place}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {t("shellOtherBrands", { name: brand.name })}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 lg:col-span-2">
            <h2 className="text-base font-bold text-slate-900">{t("companyInfoTitle")}</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-slate-500">{t("legalNameLabel")}</dt>
                <dd className="font-semibold text-slate-900">{SITE.legalName}</dd>
              </div>
              <div>
                <dt className="text-slate-500">{t("taxCodeLabel")}</dt>
                <dd className="font-semibold text-slate-900">{SITE.taxCode}</dd>
              </div>
              <div>
                <dt className="text-slate-500">{t("registeredAddressLabel")}</dt>
                <dd className="font-semibold text-slate-900">{localizedAddress(SITE.registeredAddress, locale)}</dd>
              </div>
            </dl>
          </div>
          <ol className="grid grid-cols-1 gap-2 lg:col-span-5 lg:grid-cols-4 lg:gap-0">
            {shellChain.map((step, i) => {
              const own = i === 2;
              return (
                <li key={step.title} className="flex flex-col items-center lg:flex-row lg:items-stretch">
                  <div
                    className={`w-full flex-1 rounded-xl px-4 py-3 text-center ${
                      own ? "bg-blue-900 text-white shadow-md" : "border border-slate-200 bg-white"
                    }`}
                  >
                    <p className={`text-sm font-bold ${own ? "text-white" : "text-slate-900"}`}>
                      {step.title.replace("{name}", brand.name)}
                    </p>
                    <p className={`mt-1 text-xs leading-snug ${own ? "text-blue-100" : "text-slate-500"}`}>
                      {step.note}
                    </p>
                  </div>
                  {i < shellChain.length - 1 && (
                    <>
                      <ArrowDown className="my-1 h-4 w-4 text-amber-500 lg:hidden" aria-hidden />
                      <ArrowRight className="mx-1 hidden h-4 w-4 shrink-0 self-center text-amber-500 lg:block" aria-hidden />
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900">
            {t("commitmentTitle", { name: brand.name })}
          </h2>
          <p className="mt-2 text-sm text-slate-600">{t("commitmentSubtitle")}</p>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {commitments.map((c, i) => {
              const Icon = COMMITMENT_ICONS[i] ?? ShieldCheck;
              return (
                <div key={c.title} className="flex gap-4 rounded-xl bg-slate-50 p-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber-100">
                    <Icon className="h-5 w-5 text-amber-600" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{c.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{c.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold text-slate-900">{t("industriesTitle")}</h2>
            <p className="mt-2 text-sm text-slate-600">{t("industriesSubtitle")}</p>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {industries.map((ind) => (
              <IndustryCard
                key={ind.slug}
                compact
                slug={ind.slug}
                image={ind.image}
                name={localized(locale, ind.name, ind.nameEn, ind.nameZh)}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
