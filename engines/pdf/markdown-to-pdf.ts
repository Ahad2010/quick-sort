import { PDFDocument, StandardFonts, rgb, type RGB } from "pdf-lib";

const PAGE_WIDTH = 612;
const PAGE_HEIGHT = 792;
const MARGIN = 56;
const BODY_SIZE = 11;

type Block = { text: string; size: number; bold: boolean; level: number };

export type MarkdownPdfColors = {
  /** Body text color. */
  text: string;
  /** Color for a level-1 (#) heading. */
  h1: string;
  /** Color for level-2 to level-6 headings. */
  heading: string;
  /** Page background fill. */
  background: string;
};

export const DEFAULT_MARKDOWN_PDF_COLORS: MarkdownPdfColors = {
  text: "#1f2427",
  h1: "#1f2427",
  heading: "#1f2427",
  background: "#ffffff",
};

/** Strips the most common inline markdown markers (bold/italic/code/links) down to plain text. */
function stripInline(line: string): string {
  return line
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/__(.+?)__/g, "$1")
    .replace(/\*(.+?)\*/g, "$1")
    .replace(/`(.+?)`/g, "$1")
    .replace(/\[(.+?)\]\(.+?\)/g, "$1");
}

/** #rrggbb -> pdf-lib's 0-1 RGB. Falls back to black on a malformed value. */
function hexToRgb(hex: string): RGB {
  const match = /^#?([0-9a-fA-F]{6})$/.exec(hex.trim());
  if (!match) return rgb(0, 0, 0);
  const n = parseInt(match[1], 16);
  return rgb(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
}

/** A line-by-line, heading-aware markdown reader - not a full CommonMark renderer, but enough
    for headings, lists and paragraphs to look structured on the page. */
function parseBlocks(markdown: string): Block[] {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const blocks: Block[] = [];
  for (const raw of lines) {
    const line = raw.trimEnd();
    const heading = /^(#{1,6})\s+(.*)$/.exec(line);
    if (heading) {
      const level = heading[1].length;
      blocks.push({ text: stripInline(heading[2]), size: Math.max(14, 22 - level * 2), bold: true, level });
      continue;
    }
    const listItem = /^[-*+]\s+(.*)$/.exec(line);
    if (listItem) {
      blocks.push({ text: `•  ${stripInline(listItem[1])}`, size: BODY_SIZE, bold: false, level: 0 });
      continue;
    }
    blocks.push({ text: stripInline(line), size: BODY_SIZE, bold: false, level: 0 });
  }
  return blocks;
}

/** Renders a parsed markdown document across as many US-Letter pages as needed, in the
    given (or default, near-black-on-white) colors. */
export async function markdownToPdf(markdown: string, colors: MarkdownPdfColors = DEFAULT_MARKDOWN_PDF_COLORS): Promise<Blob> {
  const pdfDoc = await PDFDocument.create();
  const regular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const bold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const maxWidth = PAGE_WIDTH - MARGIN * 2;

  const textColor = hexToRgb(colors.text);
  const h1Color = hexToRgb(colors.h1);
  const headingColor = hexToRgb(colors.heading);
  const bgColor = hexToRgb(colors.background);

  const safeMarkdown = markdown.replace(/[^\x00-\xFF]/g, "?");
  const blocks = parseBlocks(safeMarkdown);

  const newPage = () => {
    const p = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
    p.drawRectangle({ x: 0, y: 0, width: PAGE_WIDTH, height: PAGE_HEIGHT, color: bgColor });
    return p;
  };

  let page = newPage();
  let y = PAGE_HEIGHT - MARGIN;

  const wrap = (text: string, font: typeof regular, size: number) => {
    if (text.trim() === "") return [""];
    const words = text.split(/\s+/);
    const wrapped: string[] = [];
    let current = "";
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (font.widthOfTextAtSize(candidate, size) > maxWidth && current) {
        wrapped.push(current);
        current = word;
      } else {
        current = candidate;
      }
    }
    if (current) wrapped.push(current);
    return wrapped;
  };

  for (const block of blocks) {
    const font = block.bold ? bold : regular;
    const color = block.level === 1 ? h1Color : block.level > 1 ? headingColor : textColor;
    const lineHeight = block.size * 1.4;
    for (const line of wrap(block.text, font, block.size)) {
      if (y < MARGIN) {
        page = newPage();
        y = PAGE_HEIGHT - MARGIN;
      }
      page.drawText(line, { x: MARGIN, y, size: block.size, font, color });
      y -= lineHeight;
    }
    if (block.bold) y -= 4; // a little extra space after a heading
  }

  const pdfBytes = await pdfDoc.save();
  return new Blob([pdfBytes.buffer as ArrayBuffer], { type: "application/pdf" });
}
