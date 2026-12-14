import type { ToolCategory } from "@/tools/types";

/**
 * Plain typed content for the 4 category hub pages (/tools/pdf/, /tools/
 * image/, /tools/document/, /tools/utilities/), same approach as content/
 * tools/*.ts (see docs/PRD.md, "Category page").
 */
export type ProblemSection = {
  heading: string;
  paragraph: string;
  /** Slugs of the tools that solve this specific problem, in order. */
  tools: string[];
};

export type CategoryContent = {
  category: ToolCategory;
  title: string;
  metaDescription: string;
  h1: string;
  intro: string;
  /** "Which tool for which problem" - grounded in the real tools below, not a copy of the tool list. */
  problemSections: ProblemSection[];
  faq: { question: string; answer: string }[];
  /** ISO date (YYYY-MM-DD) this hub's own content was last written. */
  updated: string;
};
