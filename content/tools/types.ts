/**
 * Plain typed content modules instead of PRD's .mdx files, so this phase
 * doesn't need an MDX toolchain yet (see docs/DECISIONS.md). One module per
 * published tool, following the Tool page content template in docs/PRD.md.
 */
export type ComparisonTable = {
  caption: string;
  columns: string[];
  rows: { label: string; values: string[] }[];
};

export type GuideSection = {
  heading: string;
  /** One or more paragraphs; rendered as separate <p> tags. */
  paragraphs: string[];
};

export type Screenshot = {
  /** Path under public/, e.g. "/screenshots/jpg-to-pdf.png". */
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type ToolContent = {
  slug: string;
  title: string;
  metaDescription: string;
  h1: string;
  intro: string;
  /**
   * 46-60 word answer box shown right under the subtitle, answering
   * "how do I convert X to Y" on its own (docs/CONTENT-BLUEPRINT.md, Quick
   * answer box).
   */
  quickAnswer: string;
  /** A real capture of this tool's own result, shown under the how-to steps. */
  screenshot?: Screenshot;
  /** Exactly 3 steps (docs/CONTENT-BLUEPRINT.md). */
  howTo: string[];
  features: string[];
  limits: string[];
  /** Optional: only tools where a side-by-side actually helps get one. */
  comparisonTable?: ComparisonTable;
  /**
   * 5-9 H2 sections, 500-700 words total (docs/CONTENT-BLUEPRINT.md, guide
   * text). Rendered under the tool, above the FAQ.
   */
  guideSections: GuideSection[];
  /** 5-6 questions, 30-50 words per answer (docs/CONTENT-BLUEPRINT.md). */
  faq: { question: string; answer: string }[];
  /**
   * ISO date (YYYY-MM-DD) this page's own content was last really rewritten.
   * Optional - only set it when the content actually changes, so sitemap.xml's
   * per-page lastmod stays honest instead of moving on every deploy (see
   * app/sitemap.ts and docs/SEO-AUDIT.md, M5).
   */
  updated?: string;
};
