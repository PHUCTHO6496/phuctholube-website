import { Be_Vietnam_Pro } from "next/font/google";

// Shared by the two layouts that render <html>: app/[locale]/layout.tsx
// (public site) and app/admin/layout.tsx.
export const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam-pro",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
});

export const htmlClassName = `${beVietnamPro.variable} h-full antialiased`;
export const bodyClassName = "min-h-full flex flex-col font-sans";
