import { ImageConversionError } from "./convert";

const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

/** Standard table-driven CRC32, as PNG's chunk format requires. */
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function makeChunk(type: string, data: Uint8Array): Uint8Array {
  const typeBytes = new TextEncoder().encode(type);
  const chunk = new Uint8Array(4 + 4 + data.length + 4);
  const view = new DataView(chunk.buffer);
  view.setUint32(0, data.length, false);
  chunk.set(typeBytes, 4);
  chunk.set(data, 8);
  const crcInput = chunk.slice(4, 8 + data.length);
  view.setUint32(8 + data.length, crc32(crcInput), false);
  return chunk;
}

/**
 * Sets a PNG's physical pixel density to exactly 300 DPI by inserting a
 * pHYs chunk right after IHDR (replacing one if the image already has it) -
 * the same metadata field tools like Photoshop write, read back correctly
 * by image libraries such as sharp. The pixels themselves never change.
 */
export function setPngDensityTo300Dpi(pngBytes: Uint8Array): Uint8Array {
  for (let i = 0; i < PNG_SIGNATURE.length; i++) {
    if (pngBytes[i] !== PNG_SIGNATURE[i]) {
      throw new ImageConversionError("This isn't a valid PNG file to set the density on.");
    }
  }

  const pixelsPerMeter = Math.round(300 / 0.0254); // 300 dots per inch -> per metre
  const physData = new Uint8Array(9);
  const physView = new DataView(physData.buffer);
  physView.setUint32(0, pixelsPerMeter, false);
  physView.setUint32(4, pixelsPerMeter, false);
  physData[8] = 1; // unit specifier: 1 = metres
  const physChunk = makeChunk("pHYs", physData);

  const chunks: Uint8Array[] = [];
  let offset = PNG_SIGNATURE.length;
  let inserted = false;
  while (offset < pngBytes.length) {
    const length = new DataView(pngBytes.buffer, pngBytes.byteOffset + offset, 4).getUint32(0, false);
    const type = new TextDecoder().decode(pngBytes.slice(offset + 4, offset + 8));
    const chunkEnd = offset + 12 + length;
    const fullChunk = pngBytes.slice(offset, chunkEnd);

    if (type === "pHYs") {
      // Replace an existing density chunk instead of keeping a duplicate.
      chunks.push(physChunk);
      inserted = true;
    } else {
      chunks.push(fullChunk);
      if (type === "IHDR" && !inserted) {
        chunks.push(physChunk);
        inserted = true;
      }
    }
    offset = chunkEnd;
  }

  const signature = pngBytes.slice(0, PNG_SIGNATURE.length);
  const totalLength = signature.length + chunks.reduce((sum, c) => sum + c.length, 0);
  const out = new Uint8Array(totalLength);
  out.set(signature, 0);
  let pos = signature.length;
  for (const chunk of chunks) {
    out.set(chunk, pos);
    pos += chunk.length;
  }
  return out;
}

export async function imageTo300DpiPng(file: File): Promise<Blob> {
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
    if (!ctx) throw new ImageConversionError("Your browser could not draw this image.");
    ctx.drawImage(bitmap, 0, 0);

    const blob: Blob | null = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    if (!blob) throw new ImageConversionError("Your browser could not save a PNG from this image.");
    const bytes = new Uint8Array(await blob.arrayBuffer());
    const withDensity = setPngDensityTo300Dpi(bytes);
    return new Blob([withDensity.slice().buffer], { type: "image/png" });
  } finally {
    bitmap.close();
  }
}
