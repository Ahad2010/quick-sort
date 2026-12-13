import type { MetadataRoute } from "next";
import { publishedTools } from "@/tools/registry";
import { absoluteUrl } from "@/config/site";

export const dynamic = "force-static";

const PAGES = ["/", "/tools/", "/about/", "/contact/", "/privacy-policy/", "/terms/", "/cookie-policy/", "/disclaimer/"];

/** /sitemap.xml - every page that exists, tools from PUBLISHED registry entries only. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    ...PAGES.map((path) => ({
      url: absoluteUrl(path),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : path === "/tools/" ? 0.9 : 0.3,
    })),
    ...publishedTools().map((tool) => ({
      url: absoluteUrl(`/${tool.slug}/`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
