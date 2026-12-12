import { PDFDocument } from "pdf-lib";
import { convertImage, ImageConversionError } from "@/engines/image/convert";

/**
 * Embeds one PNG-normalized image onto a pdf-lib page sized to its own
 * pixels. Shared by both the single-image "pdf" option inside
 * ConverterWorkspace and imagesToPdf below.
 */
async function embedImagePage(pdfDoc: PDFDocument, file: File): Promise<void> {
  const pngBlob = await convertImage(file, "png");
  const pngBytes = new Uint8Array(await pngBlob.arrayBuffer());
  let image;
  try {
    image = await pdfDoc.embedPng(pngBytes);
  } catch {
    throw new ImageConversionError(`"${file.name}" could not be placed on a PDF page.`);
  }
  const page = pdfDoc.addPage([image.width, image.height]);
  page.drawImage(image, { x: 0, y: 0, width: image.width, height: image.height });
}

/**
 * Wraps one image in a single-page PDF, entirely in the browser (no server).
 * Used by ConverterWorkspace's generic "Convert to PDF" option, where each
 * image becomes its own downloadable PDF.
 */
export async function imageToPdf(file: File): Promise<Blob> {
  const pdfDoc = await PDFDocument.create();
  await embedImagePage(pdfDoc, file);
  const pdfBytes = await pdfDoc.save();
  return new Blob([pdfBytes.buffer as ArrayBuffer], { type: "application/pdf" });
}

/**
 * Combines one or more images into a single multi-page PDF, one image per
 * page, entirely in the browser. Used by the dedicated JPG/PNG/Image to PDF
 * tools, where the whole point is one PDF out of several photos.
 */
export async function imagesToPdf(files: File[]): Promise<Blob> {
  if (files.length === 0) {
    throw new ImageConversionError("Add at least one image first.");
  }
  const pdfDoc = await PDFDocument.create();
  for (const file of files) {
    await embedImagePage(pdfDoc, file);
  }
  const pdfBytes = await pdfDoc.save();
  return new Blob([pdfBytes.buffer as ArrayBuffer], { type: "application/pdf" });
}
