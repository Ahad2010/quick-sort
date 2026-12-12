import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

const PAGE_WIDTH = 612; // US Letter, points
const PAGE_HEIGHT = 792;
const MARGIN = 56;
const FONT_SIZE = 11;
const LINE_HEIGHT = FONT_SIZE * 1.4;

/** Wraps a single line of text to fit maxWidth, measured with the given font. */
function wrapLine(line: string, font: Awaited<ReturnType<PDFDocument["embedFont"]>>, maxWidth: number): string[] {
  if (line.trim() === "") return [""];
  const words = line.split(/\s+/);
  const wrapped: string[] = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, FONT_SIZE) > maxWidth && current) {
      wrapped.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) wrapped.push(current);
  return wrapped;
}

/** Lays out plain text across as many US-Letter pages as needed, entirely in the browser. */
export async function textToPdf(text: string): Promise<Blob> {
  const pdfDoc = await PDFDocument.create();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const maxWidth = PAGE_WIDTH - MARGIN * 2;

  // The built-in Helvetica font only supports WinAnsi (basic Latin) text -
  // replace anything else so the PDF still generates instead of throwing.
  const safeText = text.replace(/[^\x00-\xFF]/g, "?");
  const rawLines = safeText.replace(/\r\n/g, "\n").split("\n");
  const lines = rawLines.flatMap((line) => wrapLine(line, font, maxWidth));

  let page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  let y = PAGE_HEIGHT - MARGIN;

  for (const line of lines) {
    if (y < MARGIN) {
      page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
      y = PAGE_HEIGHT - MARGIN;
    }
    page.drawText(line, { x: MARGIN, y, size: FONT_SIZE, font, color: rgb(0.12, 0.14, 0.15) });
    y -= LINE_HEIGHT;
  }

  const pdfBytes = await pdfDoc.save();
  return new Blob([pdfBytes.buffer as ArrayBuffer], { type: "application/pdf" });
}
