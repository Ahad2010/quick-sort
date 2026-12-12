import type { ImageFormat } from "@/tools/types";

export const IMAGE_MIME_TYPES: Record<ImageFormat, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  avif: "image/avif",
  gif: "image/gif",
  bmp: "image/bmp",
  svg: "image/svg+xml",
};

export const IMAGE_EXTENSIONS: Record<ImageFormat, string> = {
  jpg: "jpg",
  png: "png",
  webp: "webp",
  avif: "avif",
  gif: "gif",
  bmp: "bmp",
  svg: "svg",
};

const DEFAULT_QUALITY = 0.92;

/** Pure checks only (type, extension, size) - no decoding. */
export function validateImageFile(
  file: File,
  from: ImageFormat,
  maxBytes: number,
): string | null {
  if (file.size === 0) {
    return "This file is empty.";
  }
  if (file.size > maxBytes) {
    const maxMb = Math.round(maxBytes / (1024 * 1024));
    return `This file is too large (max ${maxMb} MB).`;
  }
  const name = file.name.toLowerCase();
  const matchesMime = file.type === IMAGE_MIME_TYPES[from];
  const matchesExt =
    name.endsWith(`.${IMAGE_EXTENSIONS[from]}`) || (from === "jpg" && name.endsWith(".jpeg"));
  if (!matchesMime && !matchesExt) {
    return `This isn't a ${from.toUpperCase()} file.`;
  }
  return null;
}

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

/** A file format this engine (or the PDF engine) can read, detected from content, not the name. */
export type DetectedFormat = ImageFormat | "pdf";

const MAGIC_SIGNATURES: { format: ImageFormat; bytes: number[] }[] = [
  { format: "png", bytes: [0x89, 0x50, 0x4e, 0x47] },
  { format: "jpg", bytes: [0xff, 0xd8, 0xff] },
  { format: "gif", bytes: [0x47, 0x49, 0x46, 0x38] },
  { format: "bmp", bytes: [0x42, 0x4d] },
];

/**
 * Detects the real file type from its first bytes (a "magic number" check),
 * not the file name or the browser-reported MIME type, which can both lie.
 */
export async function detectRealFormat(file: File): Promise<DetectedFormat | null> {
  const head = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  if (head[0] === 0x25 && head[1] === 0x50 && head[2] === 0x44 && head[3] === 0x46) {
    return "pdf"; // %PDF
  }
  // SVG is text, not a fixed magic number - look for the opening tag in the
  // first chunk of the file instead (skips BOM/whitespace/XML declaration).
  const textHead = await file.slice(0, 512).text();
  if (/^\s*(<\?xml[^>]*>\s*)?(<!--[\s\S]*?-->\s*)*<svg[\s>]/i.test(textHead)) {
    return "svg";
  }
  if (
    head[0] === 0x52 &&
    head[1] === 0x49 &&
    head[2] === 0x46 &&
    head[3] === 0x46 &&
    head[8] === 0x57 &&
    head[9] === 0x45 &&
    head[10] === 0x42 &&
    head[11] === 0x50
  ) {
    return "webp"; // RIFF....WEBP
  }
  for (const signature of MAGIC_SIGNATURES) {
    if (signature.bytes.every((byte, i) => head[i] === byte)) {
      return signature.format;
    }
  }
  return null;
}

export class ImageConversionError extends Error {}

async function decodeSvg(file: File): Promise<ImageBitmap> {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error("svg decode failed"));
      img.src = url;
    });
    const width = img.naturalWidth || 300;
    const height = img.naturalHeight || 150;
    return await createImageBitmap(img, { resizeWidth: width, resizeHeight: height });
  } finally {
    URL.revokeObjectURL(url);
  }
}

/**
 * Converts one image file to another raster format entirely in the browser:
 * decode -> draw on a canvas -> re-encode. No file data leaves the device.
 */
export async function convertImage(
  file: File,
  toFormat: ImageFormat,
  quality: number = DEFAULT_QUALITY,
): Promise<Blob> {
  const isSvg = file.type === "image/svg+xml" || file.name.toLowerCase().endsWith(".svg");

  let bitmap: ImageBitmap;
  try {
    // SVG is a vector format: `createImageBitmap(file)` can't rasterize it
    // directly in every browser, so it is loaded as an <img> first (which
    // never runs scripts inside the SVG) and then rasterized from there.
    // An SVG with no width/height/viewBox falls back to the browser's own
    // default size, same as it would render on a normal web page.
    bitmap = isSvg ? await decodeSvg(file) : await createImageBitmap(file);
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
