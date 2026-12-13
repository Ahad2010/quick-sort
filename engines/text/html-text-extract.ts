/**
 * Strips HTML down to plain text, keeping paragraph/line breaks for
 * block-level elements. Shared by HTML to PDF and HTML to Text.
 */
export function extractTextFromHtml(html: string): string {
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

  return lines.filter((line) => line.length > 0).join("\n\n");
}
