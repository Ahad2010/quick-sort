// @vitest-environment node
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { MANIFEST, hashPage, pageSources } from "../../scripts/lastmod.mjs";

const manifest: Record<string, { date: string; hash: string }> = JSON.parse(readFileSync(MANIFEST, "utf8"));
const sources = pageSources();

describe("sitemap lastmod", () => {
  it("has an entry for exactly the sitemap's URLs", () => {
    const urls = sitemap().map((entry) => new URL(entry.url).pathname).sort();
    expect(Object.keys(manifest).sort()).toEqual(urls);
    expect(Object.keys(sources).sort()).toEqual(urls);
  });

  it("is up to date with every page's content (fix: pnpm lastmod)", () => {
    const stale = Object.keys(sources).filter((url) => manifest[url]?.hash !== hashPage(sources[url]));
    expect(stale).toEqual([]);
  });
});
