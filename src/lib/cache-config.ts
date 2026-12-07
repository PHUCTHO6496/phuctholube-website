import "server-only";
import { unstable_cache } from "next/cache";

/**
 * Changes on every Vercel deployment. Cached reads are keyed on it, so each
 * deploy starts from fresh database reads: a changed `select`, or a row edited
 * directly in the database, shows up after the next deploy.
 */
const DEPLOYMENT_KEY =
  process.env.VERCEL_DEPLOYMENT_ID ?? process.env.VERCEL_GIT_COMMIT_SHA ?? "local";

/**
 * A database read cached until one of its tags is invalidated, with no time
 * limit. Admin edits and the agent API invalidate the matching tags
 * ("products", "posts", "categories", "industries", "settings", "redirects")
 * as soon as they write. Pages that use these reads are therefore rebuilt
 * only when their data changes.
 *
 * Reads used to expire after a time limit (5 minutes, later 1 day). Each
 * refresh woke the Neon compute, which then stays awake for 5 minutes, and
 * refreshes spread across the day kept it running almost around the clock.
 * Neon's free plan allows 100 compute-hours a month.
 */
export function cachedQuery<T extends Parameters<typeof unstable_cache>[0]>(
  fn: T,
  keyParts: string[],
  options: { tags: string[] }
): T {
  return unstable_cache(fn, [DEPLOYMENT_KEY, ...keyParts], {
    tags: options.tags,
    revalidate: false,
  });
}
