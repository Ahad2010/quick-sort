import { describe, expect, it } from "vitest";
import { publishedTools } from "@/tools/registry";
import { toolContentBySlug } from "@/content/tools";
import { categoryContentByCategory } from "@/content/categories";
import { GUIDES } from "@/content/guides";

/**
 * Every page title follows one format: "Keyword: short benefit - Quick
 * Sort", under 60 characters, no "|" or en-dash separators.
 */
const SUFFIX = " - Quick Sort";

function expectWellFormedTitle(title: string, label: string) {
  expect(title, `${label}: missing " - Quick Sort" suffix`).toMatch(/ - Quick Sort$/);
  expect(title, `${label}: must not contain "|"`).not.toContain("|");
  expect(title, `${label}: must not contain an en-dash`).not.toContain("–");
  expect(title.length, `${label}: "${title}" is ${title.length} chars, over the 60 limit`).toBeLessThanOrEqual(60);
  const name = title.slice(0, title.length - SUFFIX.length);
  expect(name, `${label}: body must have a "Keyword: benefit" shape`).toMatch(/.+: .+/);
}

describe("page titles", () => {
  it("every published tool title matches the site format", () => {
    for (const tool of publishedTools()) {
      const content = toolContentBySlug(tool.slug);
      expect(content, `missing content for ${tool.slug}`).toBeTruthy();
      if (content) expectWellFormedTitle(content.title, tool.slug);
    }
  });

  it("every category hub title matches the site format", () => {
    for (const category of ["pdf", "image", "document", "utilities"] as const) {
      const content = categoryContentByCategory(category);
      expect(content, `missing content for category ${category}`).toBeTruthy();
      if (content) expectWellFormedTitle(content.title, `category:${category}`);
    }
  });

  it("every guide title matches the site format", () => {
    for (const guide of GUIDES) {
      expectWellFormedTitle(guide.title, `guide:${guide.slug}`);
    }
  });
});
