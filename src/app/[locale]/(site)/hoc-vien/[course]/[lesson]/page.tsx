import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { Link, redirect } from "@/i18n/navigation";
import { prisma } from "@/lib/db";
import { canOpenCourse, findCourse } from "@/content/academy";
import { getAcademyViewer, hasMemberAccess } from "@/lib/academy-access";
import { ProductDescription } from "@/components/site/ProductDescription";
import { LessonFigure } from "@/components/academy/LessonFigure";
import { LessonQuiz } from "@/components/academy/LessonQuiz";
import { setLocaleFromParams } from "@/i18n/static-locale";

type Params = Promise<{ locale: string; course: string; lesson: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  await setLocaleFromParams(params);
  const { course, lesson } = await params;
  const found = findCourse(course)?.lessons.find((l) => l.slug === lesson);
  return { title: found?.title, robots: { index: false, follow: false } };
}

export default async function LessonPage({ params }: { params: Params }) {
  await setLocaleFromParams(params);
  const { course: courseSlug, lesson: lessonSlug } = await params;
  const [t, viewer, locale] = await Promise.all([getTranslations("academy"), getAcademyViewer(), getLocale()]);
  const course = findCourse(courseSlug);
  const index = course?.lessons.findIndex((l) => l.slug === lessonSlug) ?? -1;
  if (!course || index < 0) notFound();
  if (!hasMemberAccess(viewer)) {
    redirect({
      href: `/hoc-vien/dang-nhap?next=${encodeURIComponent(`/hoc-vien/${courseSlug}/${lessonSlug}`)}`,
      locale,
    });
  }
  if (!canOpenCourse(course, viewer)) redirect({ href: "/hoc-vien", locale });

  const lesson = course.lessons[index];
  const prev = course.lessons[index - 1];
  const next = course.lessons[index + 1];
  const alreadyDone = viewer.customer
    ? !!(await prisma.lessonProgress.findUnique({
        where: {
          customerId_courseSlug_lessonSlug: { customerId: viewer.customer.id, courseSlug, lessonSlug },
        },
        select: { id: true },
      }))
    : false;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link href={`/hoc-vien/${courseSlug}`} className="text-sm font-semibold text-blue-900 hover:text-amber-600">
        ← {course.title}
      </Link>
      {course.status === "review" && (
        <p className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">{t("course.reviewBanner")}</p>
      )}
      <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-slate-500">
        {t("course.lessonNo", { n: index + 1 })} · {t("course.minutes", { minutes: lesson.minutes })}
      </p>
      <h1 className="mt-1 text-3xl font-extrabold text-slate-900">{lesson.title}</h1>

      <ProductDescription
        text={lesson.body}
        className="mt-6 text-base text-slate-700"
        figure={(name) => <LessonFigure name={name} />}
      />

      <div className="mt-10">
        <LessonQuiz courseSlug={courseSlug} lessonSlug={lessonSlug} quiz={lesson.quiz} alreadyDone={alreadyDone} />
      </div>

      <nav className="mt-10 flex flex-wrap justify-between gap-4 border-t border-slate-200 pt-6 text-sm font-semibold">
        {prev ? (
          <Link href={`/hoc-vien/${courseSlug}/${prev.slug}`} className="text-blue-900 hover:text-amber-600">
            {t("lesson.prev")}
          </Link>
        ) : (
          <span />
        )}
        <Link
          href={next ? `/hoc-vien/${courseSlug}/${next.slug}` : `/hoc-vien/${courseSlug}`}
          className="rounded-md bg-blue-900 px-5 py-2.5 text-white hover:bg-blue-800"
        >
          {next ? t("lesson.next") : t("lesson.finish")}
        </Link>
      </nav>
    </div>
  );
}
