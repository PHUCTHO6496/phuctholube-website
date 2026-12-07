import "server-only";
import { permanentRedirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { cachedQuery } from "@/lib/cache-config";

// The whole table (a few hundred short rows) in one cached read, so a 404 for
// a path that was never redirected doesn't cost a database query of its own.
const getRedirectMap = cachedQuery(
  async () => {
    const rows = await prisma.redirect.findMany({ select: { fromPath: true, toPath: true } });
    return Object.fromEntries(rows.map((r) => [r.fromPath, r.toPath])) as Record<string, string>;
  },
  ["redirect-map"],
  { tags: ["redirects"] }
);

/**
 * Sends a permanent (308) redirect when `path` (without locale prefix, e.g.
 * "/san-pham/old-slug") has moved — merged into another product, renamed —
 * so old links and search results keep working. Returns normally when there
 * is nothing to redirect; the caller then shows its 404.
 */
export async function redirectIfMoved(locale: string, path: string) {
  const redirects = await getRedirectMap();
  const target = Object.hasOwn(redirects, path) ? redirects[path] : null;
  if (target) permanentRedirect(locale === "vi" ? target : `/${locale}${target}`);
}

type RedirectWriter = {
  redirect: {
    upsert: typeof prisma.redirect.upsert;
    updateMany: typeof prisma.redirect.updateMany;
    deleteMany: typeof prisma.redirect.deleteMany;
  };
};

/**
 * Records that `fromPath` now lives at `toPath`, rewriting older redirects
 * that pointed at `fromPath` so visitors never go through a chain, and
 * dropping any redirect away from `toPath` (something lives there now).
 */
export async function recordMove(db: RedirectWriter, fromPath: string, toPath: string) {
  if (fromPath === toPath) return;
  await db.redirect.deleteMany({ where: { fromPath: toPath } });
  await db.redirect.updateMany({ where: { toPath: fromPath }, data: { toPath } });
  await db.redirect.upsert({
    where: { fromPath },
    create: { fromPath, toPath },
    update: { toPath },
  });
}
