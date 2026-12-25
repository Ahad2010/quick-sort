import type { MetadataRoute } from "next";
import { publishedTools } from "@/tools/registry";
import { toolContentBySlug } from "@/content/tools";
import { categoryContentByCategory } from "@/content/categories";
import { GUIDES } from "@/content/guides";
import { absoluteUrl } from "@/config/site";
import type { ToolCategory } from "@/tools/types";

export const dynamic = "force-static";

const PAGES = [
  "/",
  "/tools/",
  "/about/",
  "/contact/",
  "/privacy-policy/",
  "/terms/",
  "/cookie-policy/",
  "/disclaimer/",
  "/licenses/",
  "/help/",
  "/guides/",
];
const CATEGORIES: ToolCategory[] = ["pdf", "image", "document", "utilities"];

/**
 * Fixed, not `new Date()`: a build-time timestamp would make every page look
 * "changed" on every deploy, and Google learns to ignore a lastmod like
 * that. Bump this by hand only when page content actually changes.
 */
const LAST_MODIFIED = new Date("2026-12-13T00:00:00.000Z");

/** /sitemap.xml - every page that exists, tools from PUBLISHED registry entries only. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = LAST_MODIFIED;
  return [
    ...PAGES.map((path) => ({
      url: absoluteUrl(path),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : path === "/tools/" ? 0.9 : 0.3,
    })),
    ...CATEGORIES.map((category) => {
      const updated = categoryContentByCategory(category)?.updated;
      return {
        url: absoluteUrl(`/tools/${category}/`),
        lastModified: updated ? new Date(`${updated}T00:00:00.000Z`) : lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      };
    }),
    ...publishedTools().map((tool) => {
      const updated = toolContentBySlug(tool.slug)?.updated;
      return {
        url: absoluteUrl(`/${tool.slug}/`),
        lastModified: updated ? new Date(`${updated}T00:00:00.000Z`) : lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      };
    }),
    ...GUIDES.map((guide) => ({
      url: absoluteUrl(`/guides/${guide.slug}/`),
      lastModified: new Date(`${guide.updated}T00:00:00.000Z`),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
