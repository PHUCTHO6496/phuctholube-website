import "./globals.css";

// <html> and <body> are rendered one level down, by app/[locale]/layout.tsx
// (public site, which knows the page's language from the URL) and
// app/admin/layout.tsx. A root layout here can't know the locale without
// reading request headers, and doing that made every page render on demand.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
