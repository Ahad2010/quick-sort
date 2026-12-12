import type { ToolContent } from "./types";
import jpgToPng from "./jpg-to-png";
import pngToJpg from "./png-to-jpg";
import jpgToWebp from "./jpg-to-webp";

const CONTENT: Record<string, ToolContent> = {
  "jpg-to-png": jpgToPng,
  "png-to-jpg": pngToJpg,
  "jpg-to-webp": jpgToWebp,
};

export const toolContentBySlug = (slug: string): ToolContent | undefined => CONTENT[slug];
