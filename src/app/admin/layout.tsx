import type { Metadata } from "next";
import { buildSiteMetadata } from "@/lib/site-metadata";
import { bodyClassName, htmlClassName } from "../fonts";

// The admin panel is Vietnamese-only and sits outside app/[locale], so it
// renders its own <html> (see app/layout.tsx).
export async function generateMetadata(): Promise<Metadata> {
  return {
    ...(await buildSiteMetadata("vi")),
    robots: { index: false, follow: false },
  };
}

export default function AdminRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={htmlClassName}>
      <body className={bodyClassName}>{children}</body>
    </html>
  );
}
