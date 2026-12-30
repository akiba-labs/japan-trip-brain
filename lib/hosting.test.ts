import assert from "node:assert/strict";
import test from "node:test";
import {
  PAGES_STATIC_NOTE,
  VERCEL_API_CITIES_URL,
  VERCEL_API_PLAN_URL,
  VERCEL_APP_URL,
  VERCEL_OPENAPI_URL,
  VERCEL_PLUGIN_URL,
  isGithubPages,
  withBasePath,
} from "./hosting";
import { buildLlmsTxt } from "./llms";

test("Vercel build keeps root-relative links", () => {
  assert.equal(isGithubPages, false);
  assert.equal(withBasePath("/legal/disclaimer"), "/legal/disclaimer");
  assert.equal(withBasePath("/llms.txt"), "/llms.txt");
  assert.equal(withBasePath("/"), "/");
});

test("Pages note describes the static planner and the live Vercel API", () => {
  assert.doesNotMatch(PAGES_STATIC_NOTE, /hosting is back/i);
  assert.doesNotMatch(PAGES_STATIC_NOTE, /returns when/i);
  assert.match(PAGES_STATIC_NOTE, /static on GitHub Pages/);
  assert.match(PAGES_STATIC_NOTE, /keyless JSON API/);
  assert.match(PAGES_STATIC_NOTE, /OpenAPI/);
  assert.match(PAGES_STATIC_NOTE, /plugin manifest/);
  for (const url of [VERCEL_API_PLAN_URL, VERCEL_API_CITIES_URL, VERCEL_OPENAPI_URL, VERCEL_PLUGIN_URL]) {
    assert.match(PAGES_STATIC_NOTE, new RegExp(url.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
});

test("Vercel llms.txt keeps live API URLs and the educational disclaimer", () => {
  const llms = buildLlmsTxt({ base: VERCEL_APP_URL });
  assert.doesNotMatch(llms, /hosting is back/i);
  assert.match(llms, /https:\/\/japan-trip-brain\.vercel\.app\/api\/plan/);
  assert.match(llms, /https:\/\/japan-trip-brain\.vercel\.app\/api\/cities/);
  assert.match(llms, /https:\/\/japan-trip-brain\.vercel\.app\/openapi\.json/);
  assert.match(llms, /https:\/\/japan-trip-brain\.vercel\.app\/\.well-known\/ai-plugin\.json/);
  assert.match(llms, /Travel guidance only/);
  assert.doesNotMatch(llms, /static planner/);
});

test("Pages llms.txt is static-copy wording with Vercel API URLs", () => {
  const llms = buildLlmsTxt({
    base: VERCEL_APP_URL,
    pagesSiteUrl: "https://akiba-labs.github.io/japan-trip-brain",
  });
  assert.doesNotMatch(llms, /hosting is back/i);
  assert.match(llms, /static planner/);
  assert.match(llms, /https:\/\/japan-trip-brain\.vercel\.app\/api\/plan/);
  assert.match(llms, /https:\/\/japan-trip-brain\.vercel\.app\/openapi\.json/);
  assert.match(llms, /https:\/\/japan-trip-brain\.vercel\.app\/\.well-known\/ai-plugin\.json/);
  assert.doesNotMatch(llms, /akiba-labs\.github\.io\/japan-trip-brain\/api\//);
  assert.match(llms, /Travel guidance only/);
});
