import type { Metadata } from "next";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { BookOpenCheck, Calculator, LineChart, Trash2 } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { prisma } from "@/lib/db";
import { COURSES, canOpenCourse } from "@/content/academy";
import { getAcademyViewer } from "@/lib/academy-access";
import { deleteEstimate, logoutCustomer } from "@/lib/actions/academy";
import { AccessRequestForm } from "@/components/academy/AccessRequestForm";
import { localeAlternates } from "@/lib/seo";
import { isEquipmentKind } from "@/lib/cost-calculator";
import { setLocaleFromParams } from "@/i18n/static-locale";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  await setLocaleFromParams(params);
  const [t, locale] = await Promise.all([getTranslations("academy"), getLocale()]);
  return { title: t("metaTitle"), description: t("metaDescription"), ...localeAlternates(locale, "/hoc-vien") };
}

const FEATURE_ICONS = [BookOpenCheck, Calculator, LineChart];

export default async function AcademyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  await setLocaleFromParams(params);
  const [t, tCalc, viewer, format] = await Promise.all([
    getTranslations("academy"),
    getTranslations("costCalculator"),
    getAcademyViewer(),
    getFormatter(),
  ]);
  const member = viewer.customer || viewer.isAdmin;

  const [progress, estimates] = viewer.customer
    ? await Promise.all([
        prisma.lessonProgress.findMany({
          where: { customerId: viewer.customer.id },
          select: { courseSlug: true, lessonSlug: true },
        }),
        prisma.savedEstimate.findMany({
          where: { customerId: viewer.customer.id },
          orderBy: { updatedAt: "desc" },
          select: { id: true, title: true, kind: true, updatedAt: true },
        }),
      ])
    : [[], []];
  const doneIn = (slug: string) => progress.filter((p) => p.courseSlug === slug).length;

  const features = t.raw("features") as { title: string; text: string }[];

  return (
    <div>
      <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          {member ? (
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-amber-400">{t("title")}</p>
                <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
                  {t("dashboard.hello", { name: viewer.customer?.name ?? "Admin" })}
                </h1>
                {viewer.customer?.company && <p className="mt-2 text-slate-300">{viewer.customer.company}</p>}
              </div>
              {viewer.customer && (
                <form action={logoutCustomer}>
                  <button className="rounded-md border border-white/30 px-4 py-2 text-sm font-semibold hover:bg-white/10">
                    {t("dashboard.logout")}
                  </button>
                </form>
              )}
            </div>
          ) : (
            <>
              <h1 className="text-3xl font-extrabold sm:text-4xl">{t("title")}</h1>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">{t("intro")}</p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  href="/hoc-vien/dang-nhap"
                  className="rounded-md bg-amber-500 px-6 py-3 text-sm font-semibold text-white hover:bg-amber-600"
                >
                  {t("loginCta")}
                </Link>
                <p className="max-w-md text-sm text-slate-300">{t("loginHint")}</p>
              </div>
            </>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
        {viewer.isAdmin && !viewer.customer && (
          <p className="rounded-lg bg-amber-50 p-4 text-sm text-amber-900">{t("dashboard.adminBanner")}</p>
        )}

        {!member && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {features.map((f, i) => {
              const Icon = FEATURE_ICONS[i];
              return (
                <div key={f.title} className="rounded-xl border border-slate-200 p-6">
                  <Icon className="h-8 w-8 text-amber-500" />
                  <h2 className="mt-3 text-base font-bold text-slate-900">{f.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.text}</p>
                </div>
              );
            })}
          </div>
        )}

        <section>
          <h2 className="text-2xl font-bold text-slate-900">
            {member ? t("dashboard.coursesTitle") : t("coursesTitle")}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {COURSES.map((course) => {
              const open = member && canOpenCourse(course, viewer);
              const total = course.lessons.length;
              const done = doneIn(course.slug);
              const badge =
                course.status === "planned"
                  ? t("statusPlanned")
                  : course.status === "review"
                    ? t("statusReview")
                    : t("lessonsCount", { count: total });
              const body = (
                <>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-base font-bold text-slate-900">{course.title}</h3>
                    <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
                      {badge}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{course.summary}</p>
                  <p className="mt-2 text-xs text-slate-500">{t("audience", { audience: course.audience })}</p>
                  {open && viewer.customer && total > 0 && (
                    <div className="mt-4">
                      <div className="h-2 rounded-full bg-slate-200">
                        <div className="h-2 rounded-full bg-emerald-500" style={{ width: `${(done / total) * 100}%` }} />
                      </div>
                      <p className="mt-1 text-xs text-slate-500">{t("dashboard.progress", { done, total })}</p>
                    </div>
                  )}
                  {open && (
                    <p className="mt-4 text-sm font-semibold text-blue-900">
                      {done === 0 ? t("dashboard.start") : done >= total ? t("dashboard.completed") : t("dashboard.continue")} →
                    </p>
                  )}
                </>
              );
              return open ? (
                <Link
                  key={course.slug}
                  href={`/hoc-vien/${course.slug}`}
                  className="block rounded-xl border border-slate-200 p-5 transition-shadow hover:shadow-lg"
                >
                  {body}
                </Link>
              ) : (
                <div key={course.slug} className="rounded-xl border border-slate-200 p-5 opacity-90">
                  {body}
                </div>
              );
            })}
          </div>
        </section>

        {member && (
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <Calculator className="h-8 w-8 text-amber-500" />
              <h2 className="mt-3 text-base font-bold text-slate-900">{t("dashboard.toolTitle")}</h2>
              <p className="mt-2 text-sm text-slate-600">{t("dashboard.toolText")}</p>
              <Link
                href="/tinh-chi-phi-dau-nhot"
                className="mt-4 inline-block rounded-md bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
              >
                {t("dashboard.toolCta")}
              </Link>
            </div>
            {viewer.customer && (
              <div className="rounded-xl border border-slate-200 p-6 lg:col-span-2">
                <h2 className="text-base font-bold text-slate-900">{t("dashboard.savedTitle")}</h2>
                {estimates.length === 0 ? (
                  <p className="mt-3 text-sm text-slate-500">{t("dashboard.savedEmpty")}</p>
                ) : (
                  <ul className="mt-3 divide-y divide-slate-200">
                    {estimates.map((e) => (
                      <li key={e.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{e.title}</p>
                          <p className="text-xs text-slate-500">
                            {isEquipmentKind(e.kind) ? tCalc(`kinds.${e.kind}`) : e.kind} ·{" "}
                            {t("dashboard.updated", { date: format.dateTime(e.updatedAt, { dateStyle: "medium" }) })}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <Link
                            href={`/tinh-chi-phi-dau-nhot?ket-qua=${e.id}`}
                            className="text-sm font-semibold text-blue-900 hover:text-amber-600"
                          >
                            {t("dashboard.open")}
                          </Link>
                          <form action={deleteEstimate}>
                            <input type="hidden" name="id" value={e.id} />
                            <button
                              aria-label={t("dashboard.delete")}
                              className="text-slate-400 hover:text-red-600"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </form>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </section>
        )}

        {!member && (
          <section className="rounded-xl border border-blue-100 bg-blue-50/50 p-6">
            <h2 className="text-lg font-bold text-slate-900">{t("request.title")}</h2>
            <p className="mt-1 text-sm text-slate-600">{t("request.text")}</p>
            <div className="mt-4">
              <AccessRequestForm />
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
