import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { localeAlternates } from "@/lib/seo";
import Image from "next/image";
import {
  Activity,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  FileText,
  FlaskConical,
  Headset,
  Lightbulb,
  PackageCheck,
  Truck,
  Wrench,
} from "lucide-react";
import { PHOTOS, type PhotoKey } from "@/lib/site-images";
import { PageHero } from "@/components/site/PageHero";
import { setLocaleFromParams } from "@/i18n/static-locale";

// Same order as services.coreServices in messages: a real photo, or a small
// drawn panel where no photo fits (maintenance plan, product documents).
const CORE_VISUALS: (PhotoKey | "maintenance" | "documents")[] = [
  "bucketStore",
  "technician",
  "warehouse",
  "maintenance",
  "documents",
];
const ADDITIONAL_ICONS = [Wrench, Truck, Headset, FlaskConical];
const PROCESS_ICONS = [ClipboardList, Lightbulb, PackageCheck, Activity];
const MAINTENANCE_ICONS = [FlaskConical, CalendarClock, Activity];

/** "A, b, c and d." (vi/en) or "甲，乙，并丙。" (zh) -> ["A", "B", "C", "D"] for a checklist. */
function benefitList(text: string) {
  return text
    .replace(/[.。]\s*$/, "")
    .split(/,\s*|，|、/)
    .map((b) => b.trim().replace(/^(and|并)\s*/, ""))
    .filter(Boolean)
    .map((b) => b.charAt(0).toLocaleUpperCase() + b.slice(1));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  await setLocaleFromParams(params);
  const [t, locale] = await Promise.all([getTranslations("services"), getLocale()]);
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    ...localeAlternates(locale, "/dich-vu"),
  };
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  await setLocaleFromParams(params);
  const [t, tCalc, tPhoto] = await Promise.all([
    getTranslations("services"),
    getTranslations("costCalculator"),
    getTranslations("photos"),
  ]);

  const coreServices = t.raw("coreServices") as {
    title: string;
    description: string;
    benefits: string;
  }[];
  const additionalServices = t.raw("additionalServices") as {
    title: string;
    description: string;
  }[];
  const processSteps = t.raw("processSteps") as {
    step: string;
    title: string;
    description: string;
  }[];
  const commitmentItems = t.raw("commitmentItems") as string[];
  const maintenanceVisual = t.raw("maintenanceVisual") as string[];
  const documentsVisual = t.raw("documentsVisual") as { code: string; label: string }[];

  const visual = (i: number) => {
    const v = CORE_VISUALS[i];
    if (v === "maintenance") {
      return (
        <div className="flex h-full w-full flex-col justify-center gap-3 bg-gradient-to-br from-blue-900 to-slate-900 p-6">
          {maintenanceVisual.map((label, j) => {
            const Icon = MAINTENANCE_ICONS[j] ?? Activity;
            return (
              <div key={label} className="flex items-center gap-3 rounded-lg bg-white/10 px-4 py-3">
                <Icon className="h-6 w-6 shrink-0 text-amber-400" aria-hidden />
                <span className="text-sm font-semibold text-white">{label}</span>
              </div>
            );
          })}
        </div>
      );
    }
    if (v === "documents") {
      return (
        <div className="grid h-full w-full grid-cols-2 gap-3 bg-gradient-to-br from-slate-100 to-blue-50 p-6">
          {documentsVisual.map((d) => (
            <div key={d.code} className="flex flex-col items-center justify-center rounded-lg bg-white p-3 text-center shadow-sm ring-1 ring-slate-200">
              <FileText className="h-7 w-7 text-blue-900" aria-hidden />
              <span className="mt-1 text-base font-extrabold text-blue-900">{d.code}</span>
              <span className="text-xs leading-tight text-slate-500">{d.label}</span>
            </div>
          ))}
        </div>
      );
    }
    if (!v) return null;
    return (
      <Image
        src={PHOTOS[v]}
        alt={tPhoto(v)}
        fill
        sizes="(min-width: 1024px) 40vw, 100vw"
        className="object-cover"
      />
    );
  };

  return (
    <div>
      <PageHero
        title={t("title")}
        intro={t("intro")}
        image={PHOTOS.truckLoading}
        imageAlt={tPhoto("truckLoading")}
      />

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900">{t("coreServicesTitle")}</h2>
          <p className="mt-1 text-sm text-slate-600">{t("coreServicesSubtitle")}</p>
          <div className="mt-10 space-y-12">
            {coreServices.map((s, i) => (
              <div key={s.title} className="grid grid-cols-1 items-center gap-6 lg:grid-cols-2 lg:gap-10">
                <div
                  className={`relative aspect-[16/10] overflow-hidden rounded-2xl shadow-md ${
                    i % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  {visual(i)}
                </div>
                <div>
                  <span className="text-sm font-extrabold text-amber-500">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-1 text-xl font-bold text-slate-900">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{s.description}</p>
                  <p className="mt-4 text-sm font-semibold text-slate-900">{t("benefitsLabel")}</p>
                  <ul className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {benefitList(s.benefits).map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-slate-600">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900">{t("additionalServicesTitle")}</h2>
          <p className="mt-1 text-sm text-slate-600">{t("additionalServicesSubtitle")}</p>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {additionalServices.map((s, i) => {
              const Icon = ADDITIONAL_ICONS[i] ?? Wrench;
              return (
                <div key={s.title} className="flex gap-4 rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-50">
                    <Icon className="h-6 w-6 text-blue-900" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{s.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{s.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900">{t("processTitle")}</h2>
          <p className="mt-1 text-sm text-slate-600">{t("processSubtitle")}</p>
          <ol className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {processSteps.map((s, i) => {
              const Icon = PROCESS_ICONS[i] ?? ClipboardList;
              return (
                <li key={s.step} className="relative text-center">
                  {i < processSteps.length - 1 && (
                    <ArrowRight
                      className="absolute -right-5 top-7 hidden h-5 w-5 text-amber-400 lg:block"
                      aria-hidden
                    />
                  )}
                  <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-900 shadow-md">
                    <Icon className="h-7 w-7 text-amber-400" aria-hidden />
                    <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-white">
                      {i + 1}
                    </span>
                  </span>
                  <h3 className="mt-4 text-base font-bold text-slate-900">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{s.description}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-xl font-bold text-slate-900">{tCalc("servicesCtaTitle")}</h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">{tCalc("servicesCtaText")}</p>
          </div>
          <Link
            href="/tinh-chi-phi-dau-nhot"
            className="inline-flex shrink-0 items-center justify-center rounded-md bg-amber-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-600"
          >
            {tCalc("servicesCtaButton")}
          </Link>
        </div>
      </section>

      <section className="relative overflow-hidden bg-blue-950 text-white">
        <Image
          src={PHOTOS.warehouse}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/90 via-blue-900/80 to-slate-900/90" aria-hidden />
        <div className="relative mx-auto max-w-3xl px-4 py-14 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold">{t("commitmentSectionTitle")}</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            {t("commitmentSectionText")}
          </p>
          <ul className="mt-6 space-y-2 text-left">
            {commitmentItems.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-slate-200">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                {item}
              </li>
            ))}
          </ul>
          <Link
            href="/lien-he"
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-amber-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-600"
          >
            {t("contactCta")}
          </Link>
        </div>
      </section>
    </div>
  );
}
