import * as pdfjsLib from "pdfjs-dist";
import { MAX_PDF_PAGES } from "@/config/limits";

let workerConfigured = false;

function ensureWorker() {
  if (workerConfigured) return;
  pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/build/pdf.worker.min.mjs",
    import.meta.url,
  ).toString();
  workerConfigured = true;
}

export class PdfReadError extends Error {}

/** Loads a PDF file with pdf.js, entirely client-side. */
export async function loadPdf(file: File) {
  ensureWorker();
  const data = new Uint8Array(await file.arrayBuffer());
  try {
    return await pdfjsLib.getDocument({ data }).promise;
  } catch {
    throw new PdfReadError("This file could not be read as a PDF. It may be corrupted or password-protected.");
  }
}

/** The page count to actually process, capped at the shared limit. */
export function pageCountToProcess(pdf: { numPages: number }): number {
  return Math.min(pdf.numPages, MAX_PDF_PAGES);
}
