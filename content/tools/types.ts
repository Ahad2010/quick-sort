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

export type ToolContent = {
  slug: string;
  title: string;
  metaDescription: string;
  h1: string;
  intro: string;
  howTo: string[];
  features: string[];
  limits: string[];
  /** Optional: only tools where a side-by-side actually helps get one. */
  comparisonTable?: ComparisonTable;
  faq: { question: string; answer: string }[];
};
