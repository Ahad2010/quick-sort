import type { ToolCategory } from "@/tools/types";
import type { CategoryContent } from "./types";
import pdf from "./pdf";
import image from "./image";
import document from "./document";
import utilities from "./utilities";

const CONTENT: Record<ToolCategory, CategoryContent> = { pdf, image, document, utilities };

export const categoryContentByCategory = (category: string): CategoryContent | undefined =>
  CONTENT[category as ToolCategory];
