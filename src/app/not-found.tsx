import type { Metadata } from "next";
import { NotFoundContent, notFoundTitle } from "@/components/site/NotFoundContent";
import { bodyClassName, htmlClassName } from "./fonts";

export const metadata: Metadata = {
  title: notFoundTitle,
  robots: { index: false, follow: false },
};

// 404 for URLs outside any locale page (and an invalid locale segment). It
// sits under the root layout, which has no <html> of its own (see
// app/layout.tsx), so it renders the document shell itself.
export default function NotFound() {
  return (
    <html lang="vi" className={htmlClassName}>
      <body className={bodyClassName}>
        <NotFoundContent />
      </body>
    </html>
  );
}
