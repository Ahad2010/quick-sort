import { ImageConversionError } from "./convert";

/** Sizes bundled into every generated ICO - the standard Windows favicon set. */
const ICO_SIZES: number[] = [16, 32, 48];

async function renderSizePng(bitmap: ImageBitmap, size: number): Promise<Uint8Array> {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new ImageConversionError("Your browser could not draw this image.");
  ctx.drawImage(bitmap, 0, 0, size, size);
  const blob: Blob | null = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw new ImageConversionError("Your browser could not save a PNG for the ICO file.");
  return new Uint8Array(await blob.arrayBuffer());
}

/** Wraps PNG images in the ICO container: a header, one directory entry each, then the data. */
export function packIco(pngs: Uint8Array[], sizes: number[]): Blob {
  const headerSize = 6 + 16 * pngs.length;
  const totalSize = headerSize + pngs.reduce((sum, png) => sum + png.length, 0);
  const out = new Uint8Array(totalSize);
  const view = new DataView(out.buffer);

  view.setUint16(0, 0, true); // reserved
  view.setUint16(2, 1, true); // type: 1 = icon
  view.setUint16(4, pngs.length, true);

  let offset = headerSize;
  pngs.forEach((png, index) => {
    const entryOffset = 6 + 16 * index;
    const size = sizes[index];
    out[entryOffset] = size === 256 ? 0 : size; // width, 0 means 256
    out[entryOffset + 1] = size === 256 ? 0 : size; // height
    out[entryOffset + 2] = 0; // palette colours
    out[entryOffset + 3] = 0; // reserved
    view.setUint16(entryOffset + 4, 1, true); // colour planes
    view.setUint16(entryOffset + 6, 32, true); // bits per pixel
    view.setUint32(entryOffset + 8, png.length, true);
    view.setUint32(entryOffset + 12, offset, true);
    out.set(png, offset);
    offset += png.length;
  });

  return new Blob([out], { type: "image/x-icon" });
}

/**
 * Builds a real multi-size .ico file by packing PNG-compressed images
 * directly into an ICO container (the format Windows Vista and later read
 * natively) - no external library, just the documented ICO header layout.
 */
export async function imageToIco(file: File): Promise<Blob> {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new ImageConversionError(
      "This file could not be read as an image. It may be corrupted or in an unsupported format.",
    );
  }

  try {
    const pngs = await Promise.all(ICO_SIZES.map((size) => renderSizePng(bitmap, size)));

    return packIco(pngs, ICO_SIZES);
  } finally {
    bitmap.close();
  }
}
