import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { Link, redirect } from "@/i18n/navigation";
import { getCustomer } from "@/lib/customer-auth";
import { LoginForm } from "@/components/academy/LoginForm";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("academy.login");
  return { title: t("metaTitle"), robots: { index: false, follow: false } };
}

function safeNext(value: string | undefined) {
  return value && value.startsWith("/") && !value.startsWith("//") && !value.includes("\\") ? value : "/hoc-vien";
}

export default async function AcademyLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string; next?: string }>;
}) {
  const [t, params, customer, locale] = await Promise.all([
    getTranslations("academy.login"),
    searchParams,
    getCustomer(),
    getLocale(),
  ]);
  const next = safeNext(params.next);
  if (customer) redirect({ href: next, locale });

  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
      <h1 className="text-2xl font-extrabold text-slate-900">{t("title")}</h1>
      <div className="mt-6 rounded-xl border border-slate-200 p-6">
        <LoginForm initialEmail={params.email} next={next} />
      </div>
      <p className="mt-4 text-sm text-slate-600">
        <Link href="/hoc-vien" className="font-semibold text-blue-900 hover:text-amber-600">
          {t("noAccount")}
        </Link>
      </p>
    </div>
  );
}
