import jsQR from "jsqr";

/** Decodes a QR code from an image file, entirely client-side (canvas + jsQR). */
export async function readQrFromFile(file: File): Promise<string> {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error("This file could not be read as an image. It may be corrupted or in an unsupported format.");
  }

  try {
    const canvas = document.createElement("canvas");
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Your browser could not read this image.");
    ctx.drawImage(bitmap, 0, 0);
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const result = jsQR(imageData.data, imageData.width, imageData.height);
    if (!result) {
      throw new Error("No QR code was found in this image. Try a clearer or less cropped photo.");
    }
    return result.data;
  } finally {
    bitmap.close();
  }
}
