import { PDFDocument } from "pdf-lib";
import { MAX_PDF_PAGES } from "@/config/limits";

export class SplitPdfError extends Error {}

/** Splits a PDF into one single-page PDF per page - entirely in the browser. */
export async function splitPdf(file: File): Promise<{ blob: Blob; pageNumber: number }[]> {
  let source: PDFDocument;
  try {
    const bytes = new Uint8Array(await file.arrayBuffer());
    source = await PDFDocument.load(bytes);
  } catch {
    throw new SplitPdfError("This file could not be read as a PDF.");
  }

  const pageCount = Math.min(source.getPageCount(), MAX_PDF_PAGES);
  if (pageCount < 2) {
    throw new SplitPdfError("This PDF only has one page - there's nothing to split.");
  }

  const results: { blob: Blob; pageNumber: number }[] = [];
  for (let i = 0; i < pageCount; i++) {
    const doc = await PDFDocument.create();
    const [page] = await doc.copyPages(source, [i]);
    doc.addPage(page);
    const bytes = await doc.save();
    results.push({ blob: new Blob([bytes.buffer as ArrayBuffer], { type: "application/pdf" }), pageNumber: i + 1 });
  }
  return results;
}
