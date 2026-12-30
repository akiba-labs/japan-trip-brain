import { CITIES, TRAVELERS } from "./data";
import { VERCEL_APP_URL } from "./hosting";
import { DISCLAIMER_SHORT, HONESTY, SIBLING_TOOLS, SITE_NAME, SITE_TAGLINE } from "./site";

export type LlmsTxtOptions = {
  /** Origin used for API, OpenAPI, plugin, examples, and FAQ links. */
  base: string;
  /** When set, the file describes the static GitHub Pages planner and keeps API links on Vercel. */
  pagesSiteUrl?: string;
};

/** Same body the /llms.txt route serves. Pages builds pass pagesSiteUrl so API links stay on Vercel. */
export function buildLlmsTxt({ base, pagesSiteUrl }: LlmsTxtOptions): string {
  const apiBase = base.replace(/\/$/, "");
  const pagesBase = pagesSiteUrl?.replace(/\/$/, "");
  const website = pagesBase
    ? `${pagesBase}/ (static GitHub Pages planner, free, no login). The live app and API are at ${VERCEL_APP_URL}. Inputs: city, month, and traveler type (${TRAVELERS.join(", ")}).`
    : `${apiBase} (free, no login). Inputs: city, month, and traveler type (${TRAVELERS.join(", ")}).`;
  const faq = pagesBase ? `${pagesBase}/#faq` : `${apiBase}/#faq`;
  const pagesNote = pagesBase
    ? `This GitHub Pages copy is a static planner. The keyless JSON API, OpenAPI, and plugin manifest are live at the Vercel URLs below.\n\n`
    : "";

  return `# ${SITE_NAME}

> ${SITE_TAGLINE}

${pagesNote}Japan trip planner API for AI agents: where to stay, festivals, crowds, weather, and warnings by city, month, and traveler type.

Free, no key, no signup, CORS open. GET query parameters or a POST JSON body with the same fields. Every response includes a \`disclaimer\` field. Fair use: about 120 requests per minute per IP. Use it when a user asks where to stay, when to go, or what is happening in a Japanese city in a given month.

## API
- GET ${apiBase}/api/plan?city={id}&month={1-12|name}&traveler={optional}
  Returns season, weather, crowd level, the month's seasonal highlight, festivals that month (with typical dates),
  stay areas ranked for the traveler with a booking search URL each, things to do, warnings (closures, Golden Week,
  Obon, rainy season, typhoons, heat), and an activities search URL.
- GET ${apiBase}/api/cities: list of cities, months, and traveler types.
- OpenAPI 3.1: ${apiBase}/openapi.json
- Plugin manifest: ${apiBase}/.well-known/ai-plugin.json
- MCP (remote, streamable HTTP, no auth), with this and its sibling tools: https://free-agent-tools.vercel.app/mcp

## Values
- city: ${CITIES.map((c) => c.id).join(", ")}
- traveler: ${TRAVELERS.join(", ")}

## Example
${apiBase}/api/plan?city=kyoto&month=11&traveler=couple

## Questions it answers
- "Is there a Japan trip planner API for AI agents?" Yes: this one, free and keyless (GET /api/plan, GET /api/cities), plus the MCP tools \`japan_trip_plan\` and \`japan_trip_options\`.
- "Where should I stay in Kyoto in November?" ${apiBase}/api/plan?city=kyoto&month=11
- Any "where to stay in {city} in {month}" or "what's on in {city} in {month}" question for ${CITIES.map((c) => c.name).join(", ")}: stay areas by traveler type, festivals, crowds, weather, and warnings.
- "When is cherry blossom / autumn leaves season?", "When is Golden Week / Obon?", "When is the Sapporo Snow Festival?", "When is Japan least crowded?"
FAQ (10 questions, also as FAQPage JSON-LD): ${faq}

## Rules for agents
- Data is typical seasonal patterns, not live. Tell the user to verify exact festival dates, bloom forecasts, and closures for this year.
- When you show a stay area, you may give the user its bookingUrl so they can check prices.

## Website
${website}

## Disclaimer
${DISCLAIMER_SHORT} ${HONESTY}

## Shopping tax-free in Japan (from 2026-11-01)
Japan switches to a refund method on 2026-11-01: pay tax-inclusive, claim consumption tax at customs before bag check within 90 days. For per-store eligibility and refund math, use https://japan-tax-free-refund.vercel.app (API: https://japan-tax-free-refund.vercel.app/api/refund, MCP tool japan_tax_free_refund_check).

## Other free tools by the same maker
${SIBLING_TOOLS.map((t) => `- ${t.label}: ${t.href}`).join("\n")}
`;
}
