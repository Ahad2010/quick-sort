export class ImageCropError extends Error {}

export interface PixelCrop {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface ImageAdjustments {
  brightness: number; // 100 = unchanged
  contrast: number; // 100 = unchanged
  saturation: number; // 100 = unchanged
}

export interface CropOptions {
  rotationDeg: number;
  flipHorizontal: boolean;
  flipVertical: boolean;
  adjustments: ImageAdjustments;
}

export type CropOutputFormat = "png" | "jpg";

function toRadians(deg: number): number {
  return (deg * Math.PI) / 180;
}

/** The size of the bounding box that fully contains a rotated width x height rectangle. */
function rotatedBoundingSize(width: number, height: number, rotationDeg: number) {
  const rad = toRadians(rotationDeg);
  return {
    width: Math.abs(Math.cos(rad) * width) + Math.abs(Math.sin(rad) * height),
    height: Math.abs(Math.sin(rad) * width) + Math.abs(Math.cos(rad) * height),
  };
}

function filterString(adjustments: ImageAdjustments): string {
  return `brightness(${adjustments.brightness}%) contrast(${adjustments.contrast}%) saturate(${adjustments.saturation}%)`;
}

/**
 * Crops a region out of an image (in the image's own unrotated pixel space,
 * as react-easy-crop reports it), applying rotation, flip and basic color
 * adjustments along the way. Runs entirely via canvas - no upload.
 */
export async function cropImage(
  file: File,
  pixelCrop: PixelCrop,
  options: CropOptions,
  format: CropOutputFormat,
  quality: number,
): Promise<Blob> {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new ImageCropError(
      "This file could not be read as an image. It may be corrupted or in an unsupported format.",
    );
  }

  try {
    const { rotationDeg, flipHorizontal, flipVertical } = options;
    const bounds = rotatedBoundingSize(bitmap.width, bitmap.height, rotationDeg);

    const rotatedCanvas = document.createElement("canvas");
    rotatedCanvas.width = Math.round(bounds.width);
    rotatedCanvas.height = Math.round(bounds.height);
    const rotatedCtx = rotatedCanvas.getContext("2d");
    if (!rotatedCtx) throw new ImageCropError("Your browser could not draw this image.");

    rotatedCtx.translate(rotatedCanvas.width / 2, rotatedCanvas.height / 2);
    rotatedCtx.rotate(toRadians(rotationDeg));
    rotatedCtx.scale(flipHorizontal ? -1 : 1, flipVertical ? -1 : 1);
    rotatedCtx.translate(-bitmap.width / 2, -bitmap.height / 2);
    rotatedCtx.drawImage(bitmap, 0, 0);

    const outCanvas = document.createElement("canvas");
    outCanvas.width = Math.max(1, Math.round(pixelCrop.width));
    outCanvas.height = Math.max(1, Math.round(pixelCrop.height));
    const outCtx = outCanvas.getContext("2d");
    if (!outCtx) throw new ImageCropError("Your browser could not draw this image.");

    if (format === "jpg") {
      outCtx.fillStyle = "#ffffff";
      outCtx.fillRect(0, 0, outCanvas.width, outCanvas.height);
    }
    outCtx.filter = filterString(options.adjustments);
    outCtx.drawImage(
      rotatedCanvas,
      pixelCrop.x,
      pixelCrop.y,
      pixelCrop.width,
      pixelCrop.height,
      0,
      0,
      outCanvas.width,
      outCanvas.height,
    );

    const mime = format === "jpg" ? "image/jpeg" : "image/png";
    const blob: Blob | null = await new Promise((resolve) => outCanvas.toBlob(resolve, mime, quality));
    if (!blob) throw new ImageCropError("Your browser could not export this image.");
    return blob;
  } finally {
    bitmap.close();
  }
}
