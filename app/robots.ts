import type { MetadataRoute } from "next";
import { ALLOW_INDEXING, absoluteUrl } from "@/config/site";

export const dynamic = "force-static";

/** /robots.txt - closed until launch (NEXT_PUBLIC_ALLOW_INDEXING=true), then open with the sitemap. */
export default function robots(): MetadataRoute.Robots {
  if (!ALLOW_INDEXING) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
