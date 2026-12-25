/**
 * Keeps config/lastmod.json, the sitemap's lastmod dates. Each page stores the
 * date its own content last changed plus a hash of that content.
 *
 *   pnpm lastmod   re-date (today) every page whose content hash changed
 *
 * tests/unit/lastmod.test.ts fails when a hash is out of date, so content
 * can't change without its date. Shared chrome (templates, header, footer)
 * is deliberately not part of any page's hash.
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

export const MANIFEST = "config/lastmod.json";
const STATIC = ["about", "contact", "privacy-policy", "terms", "cookie-policy", "disclaimer", "licenses", "help"];
const CATEGORIES = ["pdf", "image", "document", "utilities"];

function files(entry) {
  if (!existsSync(entry)) return [];
  if (!statSync(entry).isDirectory()) return [entry];
  return readdirSync(entry).sort().flatMap((name) => files(path.posix.join(entry, name)));
}

/**
 * URL path -> source files, plus any list the page renders from the registry.
 * @returns {Record<string, { files: string[]; list?: string }>}
 */
export function pageSources() {
  const tools = [...readFileSync("tools/registry.ts", "utf8").matchAll(/\{ id: "[^"]+", slug: "([^"]+)".*?category: "([^"]+)".*?status: "published"/g)];
  const slugs = (category) => tools.filter((t) => !category || t[2] === category).map((t) => t[1]).sort().join(",");
  const guides = readdirSync("content/guides").filter((f) => f.startsWith("how-")).map((f) => f.replace(".ts", ""));
  const pages = {
    "/": { files: ["app/page.tsx", "components/home"] },
    "/tools/": { files: ["app/tools/page.tsx", "components/tools/ToolsDirectory.tsx"], list: slugs() },
    "/guides/": { files: ["app/guides/page.tsx"], list: guides.join(",") },
  };
  for (const name of STATIC) pages[`/${name}/`] = { files: [`app/${name}`] };
  pages["/contact/"].files.push("components/contact");
  for (const c of CATEGORIES) pages[`/tools/${c}/`] = { files: [`content/categories/${c}.ts`], list: slugs(c) };
  for (const [, slug] of tools) pages[`/${slug}/`] = { files: [`content/tools/${slug}.ts`] };
  for (const slug of guides) pages[`/guides/${slug}/`] = { files: [`content/guides/${slug}.ts`] };
  return pages;
}

export function hashPage({ files: entries, list = "" }) {
  const hash = createHash("sha256").update(list);
  for (const file of entries.flatMap(files)) {
    // The hand-typed `updated` field is not content.
    hash.update(readFileSync(file, "utf8").replace(/\r\n/g, "\n").replace(/^\s*updated: "[\d-]+",\n/gm, ""));
  }
  return hash.digest("hex").slice(0, 16);
}

if (process.argv[1]?.endsWith("lastmod.mjs")) {
  const old = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, "utf8")) : {};
  const today = new Date().toISOString().slice(0, 10);
  const next = {};
  for (const [url, page] of Object.entries(pageSources()).sort()) {
    const hash = hashPage(page);
    next[url] = old[url]?.hash === hash ? old[url] : { date: today, hash };
    if (next[url] !== old[url]) console.log(url, old[url]?.date ?? "new", "->", today);
  }
  writeFileSync(MANIFEST, `${JSON.stringify(next, null, 2)}\n`);
}
