import { buildLlmsTxt } from "@/lib/llms";
import { getSiteUrl } from "@/lib/site";

export function GET() {
  const body = buildLlmsTxt({ base: getSiteUrl() });
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Access-Control-Allow-Origin": "*" } });
}
