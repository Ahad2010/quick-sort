import { loadPdf, pageCountToProcess } from "./pdf-read";

export type PdfPageImage = { blob: Blob; pageNumber: number };

/** Renders every page of a PDF to a JPG or PNG image, entirely in the browser (pdf.js + canvas). */
export async function pdfToImages(file: File, format: "jpg" | "png", scale = 2): Promise<PdfPageImage[]> {
  const pdf = await loadPdf(file);
  const pageCount = pageCountToProcess(pdf);
  const mime = format === "jpg" ? "image/jpeg" : "image/png";
  const results: PdfPageImage[] = [];

  for (let i = 1; i <= pageCount; i++) {
    const page = await pdf.getPage(i);
    const viewport = page.getViewport({ scale });
    const canvas = document.createElement("canvas");
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Your browser could not draw this page.");
    if (format === "jpg") {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    await page.render({ canvasContext: ctx, viewport, canvas }).promise;
    const blob: Blob | null = await new Promise((resolve) => canvas.toBlob(resolve, mime, 0.92));
    if (!blob) throw new Error(`Your browser cannot save ${format.toUpperCase()} files.`);
    results.push({ blob, pageNumber: i });
  }

  return results;
}
