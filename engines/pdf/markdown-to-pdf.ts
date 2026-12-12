import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

const PAGE_WIDTH = 612;
const PAGE_HEIGHT = 792;
const MARGIN = 56;
const BODY_SIZE = 11;

type Block = { text: string; size: number; bold: boolean };

/** Strips the most common inline markdown markers (bold/italic/code/links) down to plain text. */
function stripInline(line: string): string {
  return line
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/__(.+?)__/g, "$1")
    .replace(/\*(.+?)\*/g, "$1")
    .replace(/`(.+?)`/g, "$1")
    .replace(/\[(.+?)\]\(.+?\)/g, "$1");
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
      blocks.push({ text: stripInline(heading[2]), size: Math.max(14, 22 - level * 2), bold: true });
      continue;
    }
    const listItem = /^[-*+]\s+(.*)$/.exec(line);
    if (listItem) {
      blocks.push({ text: `•  ${stripInline(listItem[1])}`, size: BODY_SIZE, bold: false });
      continue;
    }
    blocks.push({ text: stripInline(line), size: BODY_SIZE, bold: false });
  }
  return blocks;
}

/** Renders a parsed markdown document across as many US-Letter pages as needed. */
export async function markdownToPdf(markdown: string): Promise<Blob> {
  const pdfDoc = await PDFDocument.create();
  const regular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const bold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const maxWidth = PAGE_WIDTH - MARGIN * 2;

  const safeMarkdown = markdown.replace(/[^\x00-\xFF]/g, "?");
  const blocks = parseBlocks(safeMarkdown);

  let page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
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
    const lineHeight = block.size * 1.4;
    for (const line of wrap(block.text, font, block.size)) {
      if (y < MARGIN) {
        page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
        y = PAGE_HEIGHT - MARGIN;
      }
      page.drawText(line, { x: MARGIN, y, size: block.size, font, color: rgb(0.12, 0.14, 0.15) });
      y -= lineHeight;
    }
    if (block.bold) y -= 4; // a little extra space after a heading
  }

  const pdfBytes = await pdfDoc.save();
  return new Blob([pdfBytes.buffer as ArrayBuffer], { type: "application/pdf" });
}
