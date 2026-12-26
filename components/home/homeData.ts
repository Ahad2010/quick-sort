import type { ToolCategory } from "@/tools/types";

/** A published tool, trimmed to what the home page's client parts need. */
export type HomeTool = {
  slug: string;
  name: string;
  aliases: string[];
  icon: string;
  category: ToolCategory;
  description: string;
};

export const CATEGORY_LABEL: Record<ToolCategory, string> = {
  image: "Image",
  pdf: "PDF",
  document: "Document",
  utilities: "Utilities",
};

/** Anchor ids on /tools/ (app/tools/page.tsx GROUP_ORDER). */
export const CATEGORY_ANCHOR: Record<ToolCategory, string> = {
  image: "image-converters",
  pdf: "pdf-tools",
  document: "document-converters",
  utilities: "text-code-tools",
};

// Static class maps (not template strings) so Tailwind sees every class.
export const CATEGORY_TEXT: Record<ToolCategory, string> = {
  image: "text-category-image",
  pdf: "text-category-pdf",
  document: "text-category-document",
  utilities: "text-category-utilities",
};
export const CATEGORY_TINT: Record<ToolCategory, string> = {
  image: "bg-category-image-tint",
  pdf: "bg-category-pdf-tint",
  document: "bg-category-document-tint",
  utilities: "bg-category-utilities-tint",
};

/**
 * Hand-picked starter set for the "All" tab and the hero's quick picks.
 * Not a "popular" ranking (no fake labels, docs/PRD.md) - just the
 * everyday jobs. Any slug that isn't published is dropped at render time.
 */
export const ESSENTIAL_SLUGS = [
  "excel-to-pdf",
  "word-to-pdf",
  "text-diff-checker",
  "favicon-maker",
  "heic-to-jpg",
  "jpg-to-png",
  "png-to-jpg",
  "image-compressor",
  "image-editor",
  "image-to-text",
  "jpg-to-pdf",
  "merge-pdf",
  "split-pdf",
  "pdf-to-jpg",
  "csv-to-excel",
  "qr-code-generator",
];

/** The latest tools: shown first on the home page with a "New" badge. */
export const NEW_SLUGS = ["excel-to-pdf", "word-to-pdf", "text-diff-checker", "favicon-maker"];

export const isNewTool = (slug: string) => NEW_SLUGS.includes(slug);

export const newToolsFirst = (tools: HomeTool[]) =>
  [...tools].sort((a, b) => Number(isNewTool(b.slug)) - Number(isNewTool(a.slug)));

export const QUICK_PICK_SLUGS = ["jpg-to-pdf", "heic-to-jpg", "image-compressor", "merge-pdf", "png-to-jpg"];

/** "Problem -> tool" cards. Each problem names a real, published tool. */
export const PROBLEMS: { problem: string; detail: string; slug: string }[] = [
  {
    problem: "My iPhone photos won't open on Windows.",
    detail: "HEIC is Apple's format. Turn it into a JPG that opens everywhere.",
    slug: "heic-to-jpg",
  },
  {
    problem: "The form only accepts a PDF, but I have photos.",
    detail: "Put one or more pictures into a single, ready-to-send PDF.",
    slug: "jpg-to-pdf",
  },
  {
    problem: "The site says my image is too big.",
    detail: "Shrink the file size and keep the picture looking sharp.",
    slug: "image-compressor",
  },
  {
    problem: "I need the words out of a screenshot.",
    detail: "Read the text in an image and copy it - no retyping.",
    slug: "image-to-text",
  },
  {
    problem: "Two PDFs need to become one file.",
    detail: "Join them in the order you want, then download one PDF.",
    slug: "merge-pdf",
  },
  {
    problem: "I have a CSV, but my boss wants Excel.",
    detail: "Get a real .xlsx file that opens in Excel and Google Sheets.",
    slug: "csv-to-excel",
  },
];

export function pickTools(tools: HomeTool[], slugs: string[]): HomeTool[] {
  return slugs.map((slug) => tools.find((tool) => tool.slug === slug)).filter((tool): tool is HomeTool => !!tool);
}
