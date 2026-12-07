/**
 * How long cached database reads stay fresh before Next refreshes them in the
 * background. Prerendered pages take the shortest window of the reads they
 * use, so this also sets how often each public page is rebuilt.
 *
 * Admin edits don't wait for it: they invalidate the matching cache tags
 * ("products", "posts", "settings", …) immediately. This window only catches
 * changes made outside the admin and agent API, e.g. direct database edits.
 * It was 5 minutes, which rebuilt every page that often and used up the
 * Vercel CPU allowance.
 */
export const DATA_REVALIDATE_SECONDS = 60 * 60 * 24;
