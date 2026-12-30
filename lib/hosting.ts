/** GitHub Pages static export. Unset for the Vercel build, so link helpers stay no-ops. */
export const isGithubPages = process.env.NEXT_PUBLIC_GITHUB_PAGES === "1";

/** Live Vercel URLs already served by this app. Pages itself does not serve these routes. */
export const VERCEL_APP_URL = "https://japan-trip-brain.vercel.app";
export const VERCEL_API_PLAN_URL = `${VERCEL_APP_URL}/api/plan`;
export const VERCEL_API_CITIES_URL = `${VERCEL_APP_URL}/api/cities`;
export const VERCEL_OPENAPI_URL = `${VERCEL_APP_URL}/openapi.json`;
export const VERCEL_PLUGIN_URL = `${VERCEL_APP_URL}/.well-known/ai-plugin.json`;

/** Shown only when NEXT_PUBLIC_GITHUB_PAGES=1. The Vercel build does not render this. */
export const PAGES_STATIC_NOTE =
  `This planner page is static on GitHub Pages. The keyless JSON API, OpenAPI, and plugin manifest are live at ${VERCEL_API_PLAN_URL}, ${VERCEL_API_CITIES_URL}, ${VERCEL_OPENAPI_URL}, and ${VERCEL_PLUGIN_URL}.`;

/** Site origin for this build. Falls back to the Vercel URL when Pages env is unset. */
export function pagesSiteUrl(fallback: string): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");
  return fallback.replace(/\/$/, "");
}

function looksLikeFile(path: string): boolean {
  const segment = path.split("?")[0].split("#")[0].split("/").pop() ?? "";
  return segment.includes(".");
}

/**
 * Prefix root-relative URLs for a GitHub Pages project site.
 * The Vercel build leaves them unchanged, including no added trailing slash.
 */
export function withBasePath(path: string): string {
  if (!path.startsWith("/")) return path;
  const base = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
  let href = `${base}${path}`;
  if (isGithubPages && !looksLikeFile(path) && !href.endsWith("/")) href += "/";
  return href;
}
