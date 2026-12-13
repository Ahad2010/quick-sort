export class ImageCompressError extends Error {}

export type CompressFormat = "jpg" | "webp";

/** Re-encodes an image at a lower quality to shrink its file size, via canvas. */
export async function compressImage(
  file: File,
  format: CompressFormat,
  quality: number,
): Promise<Blob> {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new ImageCompressError(
      "This file could not be read as an image. It may be corrupted or in an unsupported format.",
    );
  }

  try {
    const canvas = document.createElement("canvas");
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new ImageCompressError("Your browser could not draw this image.");
    if (format === "jpg") {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.drawImage(bitmap, 0, 0);

    const mime = format === "jpg" ? "image/jpeg" : "image/webp";
    const blob: Blob | null = await new Promise((resolve) => canvas.toBlob(resolve, mime, quality));
    if (!blob) {
      throw new ImageCompressError("Your browser could not compress this image.");
    }
    return blob;
  } finally {
    bitmap.close();
  }
}
