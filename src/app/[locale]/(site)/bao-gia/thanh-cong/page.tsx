import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { CheckCircle2 } from "lucide-react";
import { SITE, siteNames } from "@/lib/constants";
import { setLocaleFromParams } from "@/i18n/static-locale";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  await setLocaleFromParams(params);
  const t = await getTranslations("quoteSuccess");
  return { title: t("metaTitle") };
}

export default async function QuoteSuccessPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  await setLocaleFromParams(params);
  const [t, locale] = await Promise.all([getTranslations("quoteSuccess"), getLocale()]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6 lg:px-8">
      <CheckCircle2 className="mx-auto h-16 w-16 text-green-500" />
      <h1 className="mt-6 text-2xl font-bold text-slate-900 sm:text-3xl">
        {t("title")}
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">
        {t.rich("description", {
          name: siteNames(locale).name,
          phoneDisplay: SITE.phoneDisplay,
          phone: (chunks) => (
            <a href={`tel:${SITE.phone}`} className="font-semibold text-blue-900">
              {chunks}
            </a>
          ),
        })}
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-md bg-amber-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-600"
      >
        {t("backHome")}
      </Link>
    </div>
  );
}
