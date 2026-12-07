import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { CheckCircle2, Circle } from "lucide-react";
import { Link, redirect } from "@/i18n/navigation";
import { prisma } from "@/lib/db";
import { canOpenCourse, findCourse } from "@/content/academy";
import { getAcademyViewer, hasMemberAccess } from "@/lib/academy-access";
import { setLocaleFromParams } from "@/i18n/static-locale";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; course: string }> }): Promise<Metadata> {
  await setLocaleFromParams(params);
  const course = findCourse((await params).course);
  return { title: course?.title, robots: { index: false, follow: false } };
}

export default async function CoursePage({ params }: { params: Promise<{ locale: string; course: string }> }) {
  await setLocaleFromParams(params);
  const { course: slug } = await params;
  const [t, viewer, locale] = await Promise.all([getTranslations("academy"), getAcademyViewer(), getLocale()]);
  const course = findCourse(slug);
  if (!course) notFound();
  if (!hasMemberAccess(viewer)) {
    redirect({ href: `/hoc-vien/dang-nhap?next=${encodeURIComponent(`/hoc-vien/${slug}`)}`, locale });
  }
  if (!canOpenCourse(course, viewer)) redirect({ href: "/hoc-vien", locale });

  const done = new Set(
    viewer.customer
      ? (
          await prisma.lessonProgress.findMany({
            where: { customerId: viewer.customer.id, courseSlug: slug },
            select: { lessonSlug: true },
          })
        ).map((p) => p.lessonSlug)
      : []
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link href="/hoc-vien" className="text-sm font-semibold text-blue-900 hover:text-amber-600">
        {t("course.back")}
      </Link>
      {course.status === "review" && (
        <p className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">{t("course.reviewBanner")}</p>
      )}
      {locale !== "vi" && <p className="mt-4 rounded-lg bg-slate-100 p-3 text-sm text-slate-700">{t("course.languageNote")}</p>}
      <h1 className="mt-4 text-3xl font-extrabold text-slate-900">{course.title}</h1>
      <p className="mt-3 text-base leading-relaxed text-slate-600">{course.summary}</p>
      <p className="mt-2 text-sm text-slate-500">{t("audience", { audience: course.audience })}</p>

      <ol className="mt-8 divide-y divide-slate-200 rounded-xl border border-slate-200">
        {course.lessons.map((lesson, i) => (
          <li key={lesson.slug}>
            <Link
              href={`/hoc-vien/${slug}/${lesson.slug}`}
              className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-slate-50"
            >
              {done.has(lesson.slug) ? (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" aria-label={t("course.done")} />
              ) : (
                <Circle className="h-5 w-5 shrink-0 text-slate-300" />
              )}
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {t("course.lessonNo", { n: i + 1 })} · {t("course.minutes", { minutes: lesson.minutes })}
                </p>
                <p className="text-base font-semibold text-slate-900">{lesson.title}</p>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
