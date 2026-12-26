import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFImage, type PDFPage } from "pdf-lib";
import { MAX_PDF_PAGES } from "@/config/limits";

/**
 * Lays headings, paragraphs, lists, tables and pictures out on A4 pages with
 * selectable text. Shared by Word to PDF and Excel to PDF.
 */
export type DocRun = { text: string; bold?: boolean; italic?: boolean };
export type DocAlign = "center" | "right";
export type DocCell = { runs: DocRun[]; alignRight?: boolean };

export type DocBlock =
  | { type: "heading"; level: number; runs: DocRun[]; align?: DocAlign }
  | { type: "paragraph"; runs: DocRun[]; align?: DocAlign }
  | { type: "list-item"; marker: string; depth: number; runs: DocRun[] }
  | { type: "table"; rows: DocCell[][]; headerRow: boolean }
  | { type: "image"; bytes: Uint8Array; mime: "image/png" | "image/jpeg" }
  | { type: "page-break" };

export type DocSection = { blocks: DocBlock[]; landscape?: boolean };

export type DocPdfResult = {
  blob: Blob;
  pages: number;
  unsupportedCharacters: number;
  /** 1 is normal size; smaller when the content was shrunk to fit a page count. */
  scale: number;
  /** False when a page count was asked for but even the smallest size needs more. */
  fitted: boolean;
};

/** Text is never shrunk below this share of its normal size. */
export const MIN_SCALE = 0.6;

export class DocumentPdfError extends Error {}

const A4: [number, number] = [595.28, 841.89];
const INK = rgb(0.12, 0.14, 0.15);
const RULE = rgb(0.75, 0.77, 0.8);
const HEADER_FILL = rgb(0.94, 0.95, 0.96);
const BODY_SIZE = 11;
const HEADING_SIZES = [20, 16, 13.5, 12, 11, 11];
const MIN_COLUMN = 42;

type Fonts = { regular: PDFFont; bold: PDFFont; italic: PDFFont; boldItalic: PDFFont };
type Piece = { text: string; font: PDFFont; width: number };

export async function renderDocumentPdf(sections: DocSection[], options: { fitPages?: number } = {}): Promise<DocPdfResult> {
  const { fitPages } = options;
  if (!fitPages) return { ...(await layOut(sections, 1, false)), scale: 1, fitted: true };

  const attempt = async (source: DocSection[], scale: number) => ({ ...(await layOut(source, scale, true)), scale });
  // Largest text size that stays within `limit` pages, or null when none does.
  const largest = async (source: DocSection[], limit: number) => {
    const full = await attempt(source, 1).catch(() => null);
    if (full && full.pages <= limit) return full;
    let best = await attempt(source, MIN_SCALE);
    if (best.pages > limit) return null;
    let low = MIN_SCALE;
    let high = 1;
    for (let step = 0; step < 5; step++) {
      const middle = (low + high) / 2;
      const tried = await attempt(source, middle).catch(() => null);
      if (tried && tried.pages <= limit) {
        best = tried;
        low = middle;
      } else {
        high = middle;
      }
    }
    return best;
  };

  const kept = await largest(sections, fitPages);
  if (kept) return { ...kept, fitted: true };
  // Manual page breaks can strand a few lines, so give those up before giving up.
  const joined = sections.map((section) => ({
    ...section,
    blocks: section.blocks.filter((block) => block.type !== "page-break"),
  }));
  const merged = await largest(joined, fitPages);
  if (merged) return { ...merged, fitted: true };
  // It cannot fit, so do not shrink further than what actually saves pages.
  const fewest = (await attempt(sections, MIN_SCALE)).pages;
  const readable = (await largest(sections, fewest)) as NonNullable<Awaited<ReturnType<typeof largest>>>;
  return { ...readable, fitted: false };
}

/** One layout pass. With `flow`, a new section continues on the same page instead of starting a new one. */
async function layOut(sections: DocSection[], scale: number, flow: boolean) {
  const margin = 48 * Math.max(scale, 0.7);
  const pdf = await PDFDocument.create();
  const fonts: Fonts = {
    regular: await pdf.embedFont(StandardFonts.Helvetica),
    bold: await pdf.embedFont(StandardFonts.HelveticaBold),
    italic: await pdf.embedFont(StandardFonts.HelveticaOblique),
    boldItalic: await pdf.embedFont(StandardFonts.HelveticaBoldOblique),
  };
  const supported = new Set(fonts.regular.getCharacterSet());
  // The built-in PDF fonts cover Western European text only. Anything else
  // becomes "?" and is counted once, so the page can say so instead of hiding it.
  const invisible = /[\r\u200B-\u200F\uFEFF]/;
  const canShow = (char: string) => char === "\n" || supported.has(char.codePointAt(0)!);
  const clean = (text: string) =>
    Array.from(text.replace(/\t/g, "    "), (char) => (canShow(char) ? char : invisible.test(char) ? "" : "?")).join("");

  const allRuns = sections.flatMap((section) =>
    section.blocks.flatMap((block) => {
      if (block.type === "table") return block.rows.flatMap((row) => row.flatMap((cell) => cell.runs));
      return "runs" in block ? block.runs : [];
    }),
  );
  const unsupportedCharacters = allRuns.reduce(
    (total, run) =>
      total + Array.from(run.text.replace(/\t/g, " ")).filter((char) => !canShow(char) && !invisible.test(char)).length,
    0,
  );

  const fontFor = (run: DocRun, forceBold: boolean) => {
    const bold = forceBold || run.bold;
    if (bold && run.italic) return fonts.boldItalic;
    if (bold) return fonts.bold;
    return run.italic ? fonts.italic : fonts.regular;
  };

  /** Wraps styled runs into lines no wider than maxWidth. */
  const wrap = (runs: DocRun[], size: number, maxWidth: number, forceBold = false): Piece[][] => {
    const lines: Piece[][] = [[]];
    let width = 0;
    const newLine = () => {
      lines.push([]);
      width = 0;
    };
    const push = (text: string, font: PDFFont, textWidth: number) => {
      lines[lines.length - 1].push({ text, font, width: textWidth });
      width += textWidth;
    };
    for (const run of runs) {
      const font = fontFor(run, forceBold);
      clean(run.text)
        .split("\n")
        .forEach((segment, index) => {
          if (index > 0) newLine();
          for (const word of segment.split(/( +)/).filter(Boolean)) {
            const wordWidth = font.widthOfTextAtSize(word, size);
            const isSpace = word.trim() === "";
            if (width + wordWidth <= maxWidth) {
              push(word, font, wordWidth);
            } else if (isSpace) {
              newLine();
            } else if (wordWidth <= maxWidth) {
              newLine();
              push(word, font, wordWidth);
            } else {
              // A single word wider than the line: break it by characters.
              let part = "";
              for (const char of word) {
                if (part && width + font.widthOfTextAtSize(part + char, size) > maxWidth) {
                  push(part, font, font.widthOfTextAtSize(part, size));
                  newLine();
                  part = "";
                }
                part += char;
              }
              if (part) push(part, font, font.widthOfTextAtSize(part, size));
            }
          }
        });
    }
    return lines;
  };

  let page: PDFPage;
  let pageSize: [number, number] = A4;
  let y = 0;
  let fresh = true;

  const addPage = () => {
    if (pdf.getPageCount() >= MAX_PDF_PAGES) {
      throw new DocumentPdfError(`This file needs more than ${MAX_PDF_PAGES} pages. Split it and convert it in parts.`);
    }
    page = pdf.addPage(pageSize);
    y = pageSize[1] - margin;
    fresh = true;
  };

  const room = (height: number) => {
    if (y - height < margin && !fresh) addPage();
  };

  const drawLine = (line: Piece[], x: number, baseline: number, size: number) => {
    let cursor = x;
    for (const piece of line) {
      if (piece.text.trim()) page.drawText(piece.text, { x: cursor, y: baseline, size, font: piece.font, color: INK });
      cursor += piece.width;
    }
  };

  const paragraph = (runs: DocRun[], size: number, indent: number, bold: boolean, marker?: string, align?: DocAlign) => {
    const leading = size * 1.4;
    wrap(runs, size, pageSize[0] - margin * 2 - indent, bold).forEach((line, index) => {
      room(leading);
      const baseline = y - size;
      if (index === 0 && marker) {
        const markerText = clean(marker);
        page.drawText(markerText, {
          x: margin + indent - fonts.regular.widthOfTextAtSize(markerText, size) - 6 * scale,
          y: baseline,
          size,
          font: fonts.regular,
          color: INK,
        });
      }
      const spare = pageSize[0] - margin * 2 - indent - line.reduce((sum, piece) => sum + piece.width, 0);
      const shift = align === "center" ? spare / 2 : align === "right" ? spare : 0;
      drawLine(line, margin + indent + Math.max(0, shift), baseline, size);
      y -= leading;
      fresh = false;
    });
  };

  const table = (rows: DocCell[][], headerRow: boolean) => {
    const columnCount = Math.max(0, ...rows.map((row) => row.length));
    if (columnCount === 0) return;
    const available = pageSize[0] - margin * 2;
    const size = (columnCount > 8 ? 8 : 9.5) * scale;
    const pad = 4 * scale;
    const leading = size * 1.35;

    const natural = Array.from({ length: columnCount }, (_, column) => {
      let widest = MIN_COLUMN * scale;
      for (const row of rows.slice(0, 500)) {
        const cell = row[column];
        if (!cell) continue;
        const text = clean(cell.runs.map((run) => run.text).join(""));
        for (const part of text.split("\n")) {
          widest = Math.max(widest, fonts.bold.widthOfTextAtSize(part, size) + pad * 2 + 1);
        }
      }
      return Math.min(widest, 240 * scale);
    });

    // Too many columns for one page width: print them in bands.
    const bands: number[][] = [[]];
    let bandWidth = 0;
    natural.forEach((width, column) => {
      const needed = Math.min(width, 90 * scale);
      if (bandWidth + needed > available && bands[bands.length - 1].length > 0) {
        bands.push([]);
        bandWidth = 0;
      }
      bands[bands.length - 1].push(column);
      bandWidth += needed;
    });

    bands.forEach((band, bandIndex) => {
      const total = band.reduce((sum, column) => sum + natural[column], 0);
      // Columns are widened or narrowed together so every table spans the text width.
      const widths = band.map((column) => (natural[column] * available) / total);

      const layout = (row: DocCell[], bold: boolean) =>
        band.map((column, i) => wrap(row[column]?.runs ?? [], size, widths[i] - pad * 2, bold));

      // Draws one row, carrying on to the next page if it is taller than the space left.
      const drawRow = (row: DocCell[], isHeader: boolean, repeatHeader: boolean) => {
        const cells = layout(row, isHeader);
        const lineCount = Math.max(1, ...cells.map((lines) => lines.length));
        let from = 0;
        while (from < lineCount) {
          const wanted = Math.min(lineCount - from, Math.floor((pageSize[1] - margin * 2) / leading) - 2);
          if (y - (wanted * leading + pad * 2) < margin && !fresh) {
            addPage();
            if (repeatHeader && headerRow && !isHeader) drawRow(rows[0], true, false);
          }
          const fits = Math.max(1, Math.min(lineCount - from, Math.floor((y - margin - pad * 2) / leading)));
          const height = fits * leading + pad * 2;
          let x = margin;
          band.forEach((column, i) => {
            page.drawRectangle({
              x,
              y: y - height,
              width: widths[i],
              height,
              borderColor: RULE,
              borderWidth: 0.6,
              color: isHeader ? HEADER_FILL : undefined,
            });
            cells[i].slice(from, from + fits).forEach((line, lineIndex) => {
              const textWidth = line.reduce((sum, piece) => sum + piece.width, 0);
              const offset = row[column]?.alignRight && !isHeader ? widths[i] - pad - textWidth : pad;
              drawLine(line, x + offset, y - pad - size - lineIndex * leading, size);
            });
            x += widths[i];
          });
          y -= height;
          fresh = false;
          from += fits;
        }
      };

      if (bandIndex > 0) y -= 12 * scale;
      rows.forEach((row, index) => drawRow(row, headerRow && index === 0, true));
    });
    y -= 10 * scale;
  };

  const image = async (bytes: Uint8Array, mime: string) => {
    let embedded: PDFImage;
    try {
      embedded = mime === "image/png" ? await pdf.embedPng(bytes) : await pdf.embedJpg(bytes);
    } catch {
      return;
    }
    // Word sizes pictures in CSS pixels; 0.75 turns pixels into PDF points.
    const maxWidth = pageSize[0] - margin * 2;
    const maxHeight = pageSize[1] - margin * 2;
    const ratio = Math.min(0.75 * scale, maxWidth / embedded.width, maxHeight / embedded.height);
    const width = embedded.width * ratio;
    const height = embedded.height * ratio;
    room(height);
    page.drawImage(embedded, { x: margin + (maxWidth - width) / 2, y: y - height, width, height });
    y -= height + 8 * scale;
    fresh = false;
  };

  for (const [index, section] of sections.entries()) {
    if (!flow || index === 0) {
      pageSize = section.landscape ? [A4[1], A4[0]] : A4;
      addPage();
    } else {
      y -= 12 * scale;
    }
    for (const block of section.blocks) {
      if (block.type === "page-break") {
        if (!fresh) addPage();
      } else if (block.type === "heading") {
        const size = HEADING_SIZES[Math.min(Math.max(block.level, 1), 6) - 1] * scale;
        if (!fresh) y -= size * 0.5;
        room(size * 3);
        paragraph(block.runs, size, 0, true, undefined, block.align);
        y -= 4 * scale;
      } else if (block.type === "paragraph") {
        paragraph(block.runs, BODY_SIZE * scale, 0, false, undefined, block.align);
        y -= 6 * scale;
      } else if (block.type === "list-item") {
        paragraph(block.runs, BODY_SIZE * scale, (20 + block.depth * 18) * scale, false, block.marker);
        y -= 2 * scale;
      } else if (block.type === "table") {
        table(block.rows, block.headerRow);
      } else {
        await image(block.bytes, block.mime);
      }
    }
  }

  if (pdf.getPageCount() === 0) throw new DocumentPdfError("There is nothing to put in the PDF.");
  const bytes = await pdf.save();
  return {
    blob: new Blob([bytes as BlobPart], { type: "application/pdf" }),
    pages: pdf.getPageCount(),
    unsupportedCharacters,
  };
}
