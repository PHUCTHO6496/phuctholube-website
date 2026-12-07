import type { Metadata } from "next";
import { NotFoundContent, notFoundTitle } from "@/components/site/NotFoundContent";

export const metadata: Metadata = {
  title: notFoundTitle,
  robots: { index: false, follow: false },
};

// notFound() from a locale page (unknown product, post, category…) renders
// here, inside app/[locale]/layout.tsx, so the 404 keeps the page's <html lang>
// and is fully server-rendered.
export default function LocaleNotFound() {
  return <NotFoundContent />;
}
