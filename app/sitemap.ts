import type { MetadataRoute } from "next";
import { publishedTools } from "@/tools/registry";
import { GUIDES } from "@/content/guides";
import { absoluteUrl } from "@/config/site";
import lastmod from "@/config/lastmod.json";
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

/** Per-page content-change dates, kept by scripts/lastmod.mjs (pnpm lastmod). */
function lastModified(path: string): Date | undefined {
  const date = (lastmod as Record<string, { date: string }>)[path]?.date;
  return date ? new Date(`${date}T00:00:00.000Z`) : undefined;
}

/** /sitemap.xml - every page that exists, tools from PUBLISHED registry entries only. */
export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, priority: number) => ({
    url: absoluteUrl(path),
    lastModified: lastModified(path),
    changeFrequency: "monthly" as const,
    priority,
  });
  return [
    ...PAGES.map((path) => entry(path, path === "/" ? 1 : path === "/tools/" ? 0.9 : 0.3)),
    ...CATEGORIES.map((category) => entry(`/tools/${category}/`, 0.7)),
    ...publishedTools().map((tool) => entry(`/${tool.slug}/`, 0.8)),
    ...GUIDES.map((guide) => entry(`/guides/${guide.slug}/`, 0.5)),
  ];
}
