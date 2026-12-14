/**
 * Plain typed content for /guides/ (hub) and /guides/{slug}/ (one guide per
 * real user question), same approach as content/tools/*.ts and content/
 * categories/*.ts (see docs/PRD.md, "Guide page").
 */
export type GuideContent = {
  slug: string;
  title: string;
  metaDescription: string;
  h1: string;
  /** One-line summary for the guide card on /guides/. */
  summary: string;
  /** Short answer first (docs/PRD.md, Guide page), before the numbered steps. */
  quickAnswer: string;
  steps: string[];
  /** Slugs of the 1-3 tools this guide sends people to, in order. */
  tools: string[];
  faq: { question: string; answer: string }[];
  /** Slug of the 1 related guide shown at the end. */
  relatedGuide: string;
  /** ISO date (YYYY-MM-DD) this guide was last written. */
  updated: string;
};
