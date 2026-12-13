import { PDFDocument } from "pdf-lib";

export class MergePdfError extends Error {}

/** Merges multiple PDFs, in the given order, into one PDF - entirely in the browser. */
export async function mergePdfs(files: File[]): Promise<Blob> {
  if (files.length < 2) {
    throw new MergePdfError("Add at least 2 PDF files to merge.");
  }

  const merged = await PDFDocument.create();
  for (const file of files) {
    let doc: PDFDocument;
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      doc = await PDFDocument.load(bytes);
    } catch {
      throw new MergePdfError(`"${file.name}" could not be read as a PDF.`);
    }
    const pages = await merged.copyPages(doc, doc.getPageIndices());
    for (const page of pages) merged.addPage(page);
  }

  const bytes = await merged.save();
  return new Blob([bytes.buffer as ArrayBuffer], { type: "application/pdf" });
}
