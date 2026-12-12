import type { ToolContent } from "./types";
import jpgToPng from "./jpg-to-png";
import pngToJpg from "./png-to-jpg";
import jpgToWebp from "./jpg-to-webp";
import webpToJpg from "./webp-to-jpg";
import pngToWebp from "./png-to-webp";
import webpToPng from "./webp-to-png";
import gifToPng from "./gif-to-png";
import avifToJpg from "./avif-to-jpg";
import svgToPng from "./svg-to-png";
import svgToJpg from "./svg-to-jpg";
import bmpToJpg from "./bmp-to-jpg";
import avifToPng from "./avif-to-png";
import avifToWebp from "./avif-to-webp";

const CONTENT: Record<string, ToolContent> = {
  "jpg-to-png": jpgToPng,
  "png-to-jpg": pngToJpg,
  "jpg-to-webp": jpgToWebp,
  "webp-to-jpg": webpToJpg,
  "png-to-webp": pngToWebp,
  "webp-to-png": webpToPng,
  "gif-to-png": gifToPng,
  "avif-to-jpg": avifToJpg,
  "svg-to-png": svgToPng,
  "svg-to-jpg": svgToJpg,
  "bmp-to-jpg": bmpToJpg,
  "avif-to-png": avifToPng,
  "avif-to-webp": avifToWebp,
};

export const toolContentBySlug = (slug: string): ToolContent | undefined => CONTENT[slug];
