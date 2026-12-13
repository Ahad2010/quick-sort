import type { RichAlign, RichBlock, RichFontFamily, RichRun } from "@/engines/pdf/rich-text-to-pdf";
import { CUSTOM_FONT_FAMILIES, type CustomFontFamily } from "@/engines/pdf/embedded-fonts";

interface RunState {
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  strikethrough?: boolean;
  color?: string;
  highlight?: string;
  fontFamily?: RichFontFamily;
  fontSize?: number;
}

function rgbToHex(value: string): string | undefined {
  const match = value.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
  if (!match) return value.startsWith("#") ? value : undefined;
  const [r, g, b] = [match[1], match[2], match[3]].map((n) => Number(n).toString(16).padStart(2, "0"));
  return `#${r}${g}${b}`;
}

function mapFontFamily(value: string): RichFontFamily | undefined {
  const lower = value.toLowerCase();
  const customMatch = lower.match(/qs-([a-z0-9-]+)/);
  if (customMatch && (CUSTOM_FONT_FAMILIES as readonly string[]).includes(customMatch[1])) {
    return customMatch[1] as CustomFontFamily;
  }
  if (lower.includes("times") || lower.includes("georgia") || lower.includes("serif")) return "times";
  if (lower.includes("courier") || lower.includes("mono")) return "courier";
  if (lower.includes("helvetica") || lower.includes("arial") || lower.includes("sans")) return "helvetica";
  return undefined;
}

function getAlign(el: HTMLElement): RichAlign {
  const align = (el.style.textAlign || "").toLowerCase();
  if (align === "center" || align === "right" || align === "justify") return align;
  return "left";
}

function getLineHeight(el: HTMLElement): number {
  const raw = el.style.lineHeight;
  const parsed = parseFloat(raw);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1.4;
}

function collectRuns(node: Node, state: RunState): RichRun[] {
  const runs: RichRun[] = [];

  const visit = (current: Node, inherited: RunState) => {
    if (current.nodeType === Node.TEXT_NODE) {
      const text = current.textContent ?? "";
      if (text.length > 0) runs.push({ text, ...inherited });
      return;
    }
    if (current.nodeType !== Node.ELEMENT_NODE) return;

    const el = current as HTMLElement;
    const tag = el.tagName.toLowerCase();
    if (tag === "br") {
      runs.push({ text: "\n", ...inherited });
      return;
    }

    const next: RunState = { ...inherited };
    if (tag === "b" || tag === "strong") next.bold = true;
    if (tag === "i" || tag === "em") next.italic = true;
    if (tag === "u") next.underline = true;
    if (tag === "strike" || tag === "s" || tag === "del") next.strikethrough = true;

    const style = el.style;
    if (style.fontWeight === "bold" || style.fontWeight === "700" || Number(style.fontWeight) >= 600) next.bold = true;
    if (style.fontStyle === "italic") next.italic = true;
    const decoration = `${style.textDecorationLine ?? ""} ${style.textDecoration ?? ""}`;
    if (decoration.includes("underline")) next.underline = true;
    if (decoration.includes("line-through")) next.strikethrough = true;
    if (style.color) next.color = rgbToHex(style.color) ?? next.color;
    if (style.backgroundColor && style.backgroundColor !== "transparent" && style.backgroundColor !== "rgba(0, 0, 0, 0)") {
      next.highlight = rgbToHex(style.backgroundColor) ?? next.highlight;
    }
    if (style.fontFamily) next.fontFamily = mapFontFamily(style.fontFamily) ?? next.fontFamily;
    if (style.fontSize) {
      const px = parseFloat(style.fontSize);
      if (Number.isFinite(px)) next.fontSize = px * 0.75; // css px -> pt
    }

    for (const child of Array.from(current.childNodes)) visit(child, next);
  };

  // Visits the container itself, not just its children: when a top-level
  // block ends up being a single inline element directly (e.g. selecting
  // the editor's entire content and changing its font can leave a bare
  // <span style="font-family:..."> as the only child of the editor root,
  // with no wrapping <p>), the element's own inline style still needs to
  // be read, not skipped past straight to its text.
  visit(node, state);
  return runs;
}

const BLOCK_TAGS = new Set(["UL", "OL", "DIV", "P", "BLOCKQUOTE", "H1", "H2", "H3", "H4", "H5", "H6"]);

/** True when an element's direct children are themselves blocks (a list or
    heading the browser wrapped in a plain div/p), rather than inline content
    that belongs in one paragraph. execCommand frequently nests a <ul> inside
    a <div> this way, so a block walk has to look past one level of wrapper. */
function hasNestedBlockChildren(el: HTMLElement): boolean {
  return Array.from(el.children).some((child) => BLOCK_TAGS.has(child.tagName));
}

function walkContainer(container: HTMLElement, blocks: RichBlock[]): void {
  for (const child of Array.from(container.children)) {
    const el = child as HTMLElement;
    const tag = el.tagName;

    if (tag === "UL" || tag === "OL") {
      const ordered = tag === "OL";
      let index = 1;
      for (const li of Array.from(el.children)) {
        if (li.tagName !== "LI") continue;
        const liEl = li as HTMLElement;
        blocks.push({
          type: "list-item",
          ordered,
          index: index++,
          align: getAlign(liEl),
          lineHeight: getLineHeight(liEl),
          runs: collectRuns(liEl, {}),
        });
      }
      continue;
    }

    if (/^H[1-6]$/.test(tag)) {
      blocks.push({
        type: "heading",
        level: tag === "H1" ? 1 : 2,
        align: getAlign(el),
        lineHeight: getLineHeight(el),
        runs: collectRuns(el, {}),
      });
      continue;
    }

    if (hasNestedBlockChildren(el)) {
      walkContainer(el, blocks);
      continue;
    }

    const runs = collectRuns(el, {});
    blocks.push({
      type: "paragraph",
      align: getAlign(el),
      lineHeight: getLineHeight(el),
      runs: runs.length ? runs : [{ text: "" }],
    });
  }
}

/** Walks a contenteditable editor's live DOM into the plain block/run model the PDF layout engine understands. */
export function parseRichEditor(root: HTMLElement): RichBlock[] {
  const blocks: RichBlock[] = [];
  walkContainer(root, blocks);

  if (blocks.length === 0) {
    const runs = collectRuns(root, {});
    blocks.push({ type: "paragraph", align: "left", lineHeight: 1.4, runs: runs.length ? runs : [{ text: "" }] });
  }

  return blocks;
}

export function isEditorEmpty(root: HTMLElement): boolean {
  return (root.textContent ?? "").trim().length === 0;
}
