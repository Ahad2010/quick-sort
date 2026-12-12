import type { ImageFormat } from "@/tools/types";

export const IMAGE_MIME_TYPES: Record<ImageFormat, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  avif: "image/avif",
};

export const IMAGE_EXTENSIONS: Record<ImageFormat, string> = {
  jpg: "jpg",
  png: "png",
  webp: "webp",
  avif: "avif",
};

const DEFAULT_QUALITY = 0.92;

/** Same base name as the original file, with the new format's extension. */
export function outputFileName(originalName: string, toFormat: ImageFormat): string {
  const lastDot = originalName.lastIndexOf(".");
  const base = (
    lastDot > 0 ? originalName.slice(0, lastDot) : lastDot === -1 ? originalName : ""
  )
    .replace(/[\\/:*?"<>|]+/g, "-")
    .trim();
  return `${base || "image"}.${IMAGE_EXTENSIONS[toFormat]}`;
}

/** Feature-detects whether this browser can encode a canvas to the given format. */
export async function canEncodeTo(format: ImageFormat): Promise<boolean> {
  if (typeof document === "undefined") return false;
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const blob: Blob | null = await new Promise((resolve) =>
    canvas.toBlob(resolve, IMAGE_MIME_TYPES[format]),
  );
  return !!blob && blob.type === IMAGE_MIME_TYPES[format];
}

export class ImageConversionError extends Error {}

/**
 * Converts one image file to another raster format entirely in the browser:
 * decode -> draw on a canvas -> re-encode. No file data leaves the device.
 */
export async function convertImage(
  file: File,
  toFormat: ImageFormat,
  quality: number = DEFAULT_QUALITY,
): Promise<Blob> {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new ImageConversionError(
      "This file could not be read as an image. It may be corrupted or in an unsupported format.",
    );
  }

  try {
    const canvas = document.createElement("canvas");
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new ImageConversionError("Your browser could not draw this image.");
    }
    if (toFormat === "jpg") {
      // JPG has no transparency, so flatten onto white first.
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.drawImage(bitmap, 0, 0);

    const blob: Blob | null = await new Promise((resolve) =>
      canvas.toBlob(resolve, IMAGE_MIME_TYPES[toFormat], quality),
    );
    if (!blob) {
      throw new ImageConversionError(
        `Your browser cannot save ${toFormat.toUpperCase()} files. Try a different browser or output format.`,
      );
    }
    return blob;
  } finally {
    bitmap.close();
  }
}
