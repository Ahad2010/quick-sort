export class HeicConversionError extends Error {}

/** Converts a HEIC/HEIF file to a JPG or PNG blob entirely in the browser. */
export async function convertHeic(file: File, toFormat: "jpg" | "png"): Promise<Blob> {
  const heic2any = (await import("heic2any")).default;
  const mime = toFormat === "jpg" ? "image/jpeg" : "image/png";

  let result: Blob | Blob[];
  try {
    result = await heic2any({ blob: file, toType: mime, quality: 0.92 });
  } catch {
    throw new HeicConversionError(
      "This file could not be read as a HEIC/HEIF image. It may be corrupted or in an unsupported format.",
    );
  }

  return Array.isArray(result) ? result[0] : result;
}

export function isHeicFile(file: File): boolean {
  const name = file.name.toLowerCase();
  return (
    file.type === "image/heic" ||
    file.type === "image/heif" ||
    name.endsWith(".heic") ||
    name.endsWith(".heif")
  );
}
