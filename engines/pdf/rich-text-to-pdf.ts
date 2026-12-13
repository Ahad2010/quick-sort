import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import type { CustomFontFamily } from "./embedded-fonts";
import { loadCustomFontBytes } from "./embedded-fonts";

export type RichFontFamily = "helvetica" | "times" | "courier" | CustomFontFamily;
export type RichAlign = "left" | "center" | "right" | "justify";

export interface RichRun {
  text: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  strikethrough?: boolean;
  color?: string; // hex, e.g. "#1f2427"
  highlight?: string; // hex
  fontFamily?: RichFontFamily;
  fontSize?: number; // pt
}

export type RichBlock =
  | { type: "paragraph"; align: RichAlign; lineHeight: number; runs: RichRun[] }
  | { type: "heading"; level: 1 | 2; align: RichAlign; lineHeight: number; runs: RichRun[] }
  | { type: "list-item"; ordered: boolean; index: number; align: RichAlign; lineHeight: number; runs: RichRun[] };

// A4 in points, with 0.75in (54pt) margins on every side.
export const RICH_PAGE_WIDTH = 595.28;
export const RICH_PAGE_HEIGHT = 841.89;
export const RICH_MARGIN = 54;
export const RICH_CONTENT_WIDTH = RICH_PAGE_WIDTH - RICH_MARGIN * 2;
export const RICH_CONTENT_HEIGHT = RICH_PAGE_HEIGHT - RICH_MARGIN * 2;

const DEFAULT_FONT_SIZE = 12;

export class RichTextPdfError extends Error {}

function hexToRgb(hex?: string) {
  if (!hex) return rgb(0.12, 0.14, 0.15);
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return rgb(0.12, 0.14, 0.15);
  return rgb(((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255);
}

interface FontSet {
  regular: PDFFont;
  bold: PDFFont;
  italic: PDFFont;
  boldItalic: PDFFont;
}

function collectFontFamilies(blocks: RichBlock[]): Set<RichFontFamily> {
  const families = new Set<RichFontFamily>();
  for (const block of blocks) {
    for (const run of block.runs) {
      if (run.fontFamily) families.add(run.fontFamily);
    }
  }
  return families;
}

async function loadFonts(pdfDoc: PDFDocument, blocks: RichBlock[]): Promise<Map<RichFontFamily, FontSet>> {
  const fonts = new Map<RichFontFamily, FontSet>();
  const fontkitMod = await import("@pdf-lib/fontkit");
  pdfDoc.registerFontkit(fontkitMod.default);

  const [hR, hB, hI, hBI, tR, tB, tI, tBI, cR, cB, cI, cBI] = await Promise.all([
    pdfDoc.embedFont(StandardFonts.Helvetica),
    pdfDoc.embedFont(StandardFonts.HelveticaBold),
    pdfDoc.embedFont(StandardFonts.HelveticaOblique),
    pdfDoc.embedFont(StandardFonts.HelveticaBoldOblique),
    pdfDoc.embedFont(StandardFonts.TimesRoman),
    pdfDoc.embedFont(StandardFonts.TimesRomanBold),
    pdfDoc.embedFont(StandardFonts.TimesRomanItalic),
    pdfDoc.embedFont(StandardFonts.TimesRomanBoldItalic),
    pdfDoc.embedFont(StandardFonts.Courier),
    pdfDoc.embedFont(StandardFonts.CourierBold),
    pdfDoc.embedFont(StandardFonts.CourierOblique),
    pdfDoc.embedFont(StandardFonts.CourierBoldOblique),
  ]);
  fonts.set("helvetica", { regular: hR, bold: hB, italic: hI, boldItalic: hBI });
  fonts.set("times", { regular: tR, bold: tB, italic: tI, boldItalic: tBI });
  fonts.set("courier", { regular: cR, bold: cB, italic: cI, boldItalic: cBI });

  // Only fetch + embed the custom (non-standard) font families the document
  // actually uses, instead of all 22 every time.
  const usedFamilies = collectFontFamilies(blocks);

  for (const family of usedFamilies) {
    if (family === "helvetica" || family === "times" || family === "courier") continue;
    const loaded = await loadCustomFontBytes(family);
    if (!loaded) continue; // fall back to Helvetica via pickFont if the font failed to load
    // embedFont() mutates pdfDoc's internal ref/object-number state - two
    // concurrent embeds (Promise.all) on the same document raced and
    // corrupted it (observed as a bogus "NaN" font type error), so these
    // run one at a time instead.
    const regular = await pdfDoc.embedFont(loaded.regular);
    const bold = loaded.bold === loaded.regular ? regular : await pdfDoc.embedFont(loaded.bold);
    // These Google Fonts only ship regular + bold .ttf files (see
    // embedded-fonts.ts) - italic/bold-italic reuse the closest weight
    // rather than faking a synthetic slant pdf-lib doesn't support.
    fonts.set(family, { regular, bold, italic: regular, boldItalic: bold });
  }

  return fonts;
}

function pickFont(fonts: Map<RichFontFamily, FontSet>, run: RichRun): PDFFont {
  const set = fonts.get(run.fontFamily ?? "helvetica") ?? fonts.get("helvetica")!;
  if (run.bold && run.italic) return set.boldItalic;
  if (run.bold) return set.bold;
  if (run.italic) return set.italic;
  return set.regular;
}

interface Token {
  text: string;
  run: RichRun;
  font: PDFFont;
  size: number;
  width: number;
  forceBreak?: boolean;
}

function tokenizeRun(run: RichRun, font: PDFFont, size: number): Token[] {
  const tokens: Token[] = [];
  const segments = run.text.split("\n");
  segments.forEach((segment, i) => {
    const words = segment.split(/( +)/).filter((w) => w.length > 0);
    for (const word of words) {
      tokens.push({ text: word, run, font, size, width: font.widthOfTextAtSize(word, size) });
    }
    if (i < segments.length - 1) {
      tokens.push({ text: "", run, font, size, width: 0, forceBreak: true });
    }
  });
  return tokens;
}

interface Line {
  tokens: Token[];
  height: number;
  align: RichAlign;
  prefix?: string;
  prefixFont?: PDFFont;
  prefixSize?: number;
  indent: number;
}

function layoutBlockLines(
  block: RichBlock,
  fonts: Map<RichFontFamily, FontSet>,
  maxWidth: number,
): Line[] {
  const isList = block.type === "list-item";
  const indent = isList ? 18 : 0;
  const effectiveWidth = maxWidth - indent;

  const safeRuns: RichRun[] = block.runs.length ? block.runs : [{ text: "" }];
  const tokens: Token[] = [];
  for (const run of safeRuns) {
    const safeText = run.text.replace(/[^\x09\x0A\x0D\x20-\xFF]/g, "?");
    const size = run.fontSize ?? (block.type === "heading" ? (block.level === 1 ? 22 : 17) : DEFAULT_FONT_SIZE);
    const font = pickFont(fonts, { ...run, bold: run.bold ?? block.type === "heading" });
    tokens.push(...tokenizeRun({ ...run, text: safeText }, font, size));
  }

  const lines: Line[] = [];
  let current: Token[] = [];
  let currentWidth = 0;
  const flush = () => {
    const maxSize = current.reduce((m, t) => Math.max(m, t.size), DEFAULT_FONT_SIZE);
    const height = maxSize * block.lineHeight;
    lines.push({ tokens: current, height, align: block.align, indent });
    current = [];
    currentWidth = 0;
  };

  for (const token of tokens) {
    if (token.forceBreak) {
      flush();
      continue;
    }
    if (token.width > effectiveWidth && current.length === 0) {
      lines.push({ tokens: [token], height: token.size * block.lineHeight, align: block.align, indent });
      continue;
    }
    if (currentWidth + token.width > effectiveWidth && current.length > 0) {
      flush();
    }
    current.push(token);
    currentWidth += token.width;
  }
  if (current.length > 0 || lines.length === 0) flush();

  if (isList && lines.length > 0) {
    const firstRun = safeRuns[0] ?? {};
    const size = firstRun.fontSize ?? DEFAULT_FONT_SIZE;
    const font = pickFont(fonts, firstRun);
    lines[0].prefix = block.ordered ? `${block.index}.` : "•";
    lines[0].prefixFont = font;
    lines[0].prefixSize = size;
  }

  return lines;
}

function drawLine(page: PDFPage, line: Line, x: number, y: number, contentWidth: number) {
  const leading = x + line.indent;
  if (line.prefix && line.prefixFont && line.prefixSize) {
    page.drawText(line.prefix, { x: leading - 14, y, size: line.prefixSize, font: line.prefixFont, color: rgb(0.12, 0.14, 0.15) });
  }

  const lineWidth = line.tokens.reduce((sum, t) => sum + t.width, 0);
  const availableWidth = contentWidth - line.indent;
  let startX = leading;
  let extraSpacing = 0;

  if (line.align === "center") {
    startX = leading + Math.max(0, (availableWidth - lineWidth) / 2);
  } else if (line.align === "right") {
    startX = leading + Math.max(0, availableWidth - lineWidth);
  } else if (line.align === "justify" && line.tokens.length > 1) {
    const spaceCount = line.tokens.filter((t) => t.text.trim() === "" && t.text.length > 0).length;
    if (spaceCount > 0) extraSpacing = Math.max(0, (availableWidth - lineWidth) / spaceCount);
  }

  let cursorX = startX;
  for (const token of line.tokens) {
    if (token.text.length === 0) continue;
    const isSpace = token.text.trim() === "";
    if (!isSpace) {
      const color = hexToRgb(token.run.color);
      if (token.run.highlight) {
        page.drawRectangle({
          x: cursorX,
          y: y - token.size * 0.22,
          width: token.width,
          height: token.size * 1.15,
          color: hexToRgb(token.run.highlight),
        });
      }
      page.drawText(token.text, { x: cursorX, y, size: token.size, font: token.font, color });
      if (token.run.underline) {
        page.drawLine({
          start: { x: cursorX, y: y - token.size * 0.12 },
          end: { x: cursorX + token.width, y: y - token.size * 0.12 },
          thickness: Math.max(0.6, token.size * 0.045),
          color,
        });
      }
      if (token.run.strikethrough) {
        page.drawLine({
          start: { x: cursorX, y: y + token.size * 0.3 },
          end: { x: cursorX + token.width, y: y + token.size * 0.3 },
          thickness: Math.max(0.6, token.size * 0.045),
          color,
        });
      }
    }
    cursorX += token.width + (isSpace ? extraSpacing : 0);
  }
}

/** Lays real formatted blocks out onto A4 pages with pdf-lib's built-in fonts (always selectable text, no font files to load). */
export async function richTextToPdf(blocks: RichBlock[], options?: { marginPt?: number }): Promise<Blob> {
  if (blocks.length === 0) {
    throw new RichTextPdfError("There is nothing to convert yet - type something first.");
  }

  const margin = options?.marginPt ?? RICH_MARGIN;
  const contentWidth = RICH_PAGE_WIDTH - margin * 2;

  const pdfDoc = await PDFDocument.create();
  const fonts = await loadFonts(pdfDoc, blocks);

  let page = pdfDoc.addPage([RICH_PAGE_WIDTH, RICH_PAGE_HEIGHT]);
  let y = RICH_PAGE_HEIGHT - margin;

  const newPage = () => {
    page = pdfDoc.addPage([RICH_PAGE_WIDTH, RICH_PAGE_HEIGHT]);
    y = RICH_PAGE_HEIGHT - margin;
  };

  for (const block of blocks) {
    const lines = layoutBlockLines(block, fonts, contentWidth);
    for (const line of lines) {
      if (y - line.height < margin) newPage();
      y -= line.height * 0.82;
      drawLine(page, line, margin, y, contentWidth);
      y -= line.height * 0.18;
    }
  }

  const bytes = await pdfDoc.save();
  return new Blob([bytes.buffer as ArrayBuffer], { type: "application/pdf" });
}
