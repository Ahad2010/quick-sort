/**
 * Site-wide settings for SEO and launch. Set these in Vercel
 * (Project -> Settings -> Environment Variables):
 *
 * - NEXT_PUBLIC_SITE_URL (optional): overrides the live address
 *   https://quicksort.site (no trailing slash), e.g. for a preview domain.
 *   Used for canonical links, Open Graph, JSON-LD, sitemap.xml, robots.txt
 *   and llms.txt.
 * - NEXT_PUBLIC_ALLOW_INDEXING: "true" on launch day. Until then every page
 *   says noindex and robots.txt blocks crawlers, so a half-finished site
 *   never lands in Google.
 */
const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");

export const SITE_URL = raw || "https://quicksort.site";
export const SITE_NAME = "Quick Sort";
export const ALLOW_INDEXING = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
export const CONTACT_EMAIL = "quick.sort15@gmail.com";

/** Absolute URL for a site path ("/jpg-to-png/" -> "https://.../jpg-to-png/"). */
export const absoluteUrl = (path = "/") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
