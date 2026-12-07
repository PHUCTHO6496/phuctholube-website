import Link from "next/link";
import { SITE } from "@/lib/constants";

/** Body of the 404 page, shared by app/not-found.tsx and app/[locale]/not-found.tsx. */
export function NotFoundContent() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 py-24 text-center">
      <p className="text-5xl font-extrabold text-blue-900">404</p>
      <h1 className="mt-4 text-xl font-bold text-slate-900">Không tìm thấy trang</h1>
      <p className="mt-1 text-sm text-slate-500">Page not found · 页面未找到</p>
      <Link
        href="/"
        className="mt-8 inline-flex rounded-md bg-amber-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-600"
      >
        Về trang chủ {SITE.fullName}
      </Link>
    </main>
  );
}

export const notFoundTitle = { absolute: `404 | ${SITE.fullName}` };
