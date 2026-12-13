import { textToPdf } from "./text-to-pdf";
import { extractTextFromHtml } from "@/engines/text/html-text-extract";

/**
 * A basic HTML to PDF conversion: strips tags down to plain text (keeping
 * paragraph/line breaks for block-level elements), then lays that text out
 * with the same engine as Text to PDF. No visual styling (colors, images,
 * layout) carries over - this is a "get the readable content into a PDF"
 * tool, not a full HTML renderer.
 */
export async function htmlToPdf(html: string): Promise<Blob> {
  const text = extractTextFromHtml(html);
  if (!text.trim()) {
    throw new Error("No readable text was found in this HTML.");
  }
  return textToPdf(text);
}
