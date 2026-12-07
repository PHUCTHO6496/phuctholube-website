import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { setLocaleFromParams } from "@/i18n/static-locale";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  await setLocaleFromParams(params);
  const t = await getTranslations("quoteCartPage");
  return { title: t("title"), robots: { index: false, follow: true } };
}

export default function QuoteCartLayout({ children }: { children: React.ReactNode }) {
  return children;
}
