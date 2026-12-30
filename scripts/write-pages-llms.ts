/**
 * Write out/llms.txt after the GitHub Pages static export.
 * The /llms.txt route is stashed for that export, so this uses the same
 * builder with Pages-safe wording and live Vercel API URLs.
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { VERCEL_APP_URL } from "../lib/hosting";
import { buildLlmsTxt } from "../lib/llms";

const pagesSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "") || "https://akiba-labs.github.io/japan-trip-brain";

writeFileSync(
  join(process.cwd(), "out", "llms.txt"),
  buildLlmsTxt({ base: VERCEL_APP_URL, pagesSiteUrl }),
);
