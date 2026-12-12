import { PDFDocument } from "pdf-lib";
import { convertImage, ImageConversionError } from "@/engines/image/convert";

/**
 * Wraps one image in a single-page PDF, entirely in the browser (no server).
 * Normalizes to PNG first (via the canvas engine) so any readable image
 * format - not just JPG/PNG - can be embedded with pdf-lib.
 */
export async function imageToPdf(file: File): Promise<Blob> {
  const pngBlob = await convertImage(file, "png");
  const pngBytes = new Uint8Array(await pngBlob.arrayBuffer());

  const pdfDoc = await PDFDocument.create();
  let image;
  try {
    image = await pdfDoc.embedPng(pngBytes);
  } catch {
    throw new ImageConversionError("This image could not be placed on a PDF page.");
  }
  const page = pdfDoc.addPage([image.width, image.height]);
  page.drawImage(image, { x: 0, y: 0, width: image.width, height: image.height });

  const pdfBytes = await pdfDoc.save();
  return new Blob([pdfBytes.buffer as ArrayBuffer], { type: "application/pdf" });
}
