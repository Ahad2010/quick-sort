import { textToPdf } from "./text-to-pdf";

/**
 * A basic HTML to PDF conversion: strips tags down to plain text (keeping
 * paragraph/line breaks for block-level elements), then lays that text out
 * with the same engine as Text to PDF. No visual styling (colors, images,
 * layout) carries over - this is a "get the readable content into a PDF"
 * tool, not a full HTML renderer.
 */
export async function htmlToPdf(html: string): Promise<Blob> {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");

  const blockTags = new Set([
    "p", "div", "br", "li", "h1", "h2", "h3", "h4", "h5", "h6", "tr", "blockquote", "section", "article",
  ]);
  const lines: string[] = [];
  let current = "";

  function visit(node: Node) {
    if (node.nodeType === Node.TEXT_NODE) {
      current += node.textContent ?? "";
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const el = node as Element;
    const tag = el.tagName.toLowerCase();
    if (tag === "script" || tag === "style") return;
    for (const child of Array.from(el.childNodes)) visit(child);
    if (blockTags.has(tag)) {
      lines.push(current.replace(/\s+/g, " ").trim());
      current = "";
    }
  }

  for (const child of Array.from(doc.body.childNodes)) visit(child);
  if (current.trim()) lines.push(current.replace(/\s+/g, " ").trim());

  const text = lines.filter((line) => line.length > 0).join("\n\n");
  if (!text.trim()) {
    throw new Error("No readable text was found in this HTML.");
  }
  return textToPdf(text);
}
