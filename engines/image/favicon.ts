import { packIco } from "./to-ico";
import { ImageConversionError } from "./convert";

export type FaviconOptions = {
  /** Space around the picture, as a share of the icon (0 to 0.25). */
  padding: number;
  /** Corner rounding, as a share of the icon (0 square, 0.5 circle). */
  radius: number;
  /** A CSS colour, or null to keep transparency. */
  background: string | null;
  siteName: string;
};

export type FaviconFile = { name: string; blob: Blob };

export const FAVICON_PNGS = [
  { name: "favicon-16x16.png", size: 16 },
  { name: "favicon-32x32.png", size: 32 },
  { name: "apple-touch-icon.png", size: 180 },
  { name: "android-chrome-192x192.png", size: 192 },
  { name: "android-chrome-512x512.png", size: 512 },
];
const ICO_SIZES = [16, 32, 48];

export const FAVICON_HTML = [
  '<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">',
  '<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">',
  '<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">',
  '<link rel="manifest" href="/site.webmanifest">',
].join("\n");

export function webManifest(siteName: string): string {
  return JSON.stringify(
    {
      name: siteName,
      short_name: siteName,
      icons: [
        { src: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
        { src: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
      ],
      theme_color: "#ffffff",
      background_color: "#ffffff",
      display: "standalone",
    },
    null,
    2,
  );
}

/** Loads any picture the browser can show, SVG included. */
export async function loadIconSource(file: File): Promise<HTMLImageElement> {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    return image;
  } catch {
    throw new ImageConversionError("This file could not be read as an image. Try a PNG, JPG, WEBP or SVG.");
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Draws the picture centred in a square without stretching it. */
export function drawIcon(source: HTMLImageElement, size: number, options: FaviconOptions): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new ImageConversionError("Your browser could not draw this image.");

  ctx.beginPath();
  ctx.roundRect(0, 0, size, size, size * options.radius);
  ctx.clip();
  if (options.background) {
    ctx.fillStyle = options.background;
    ctx.fillRect(0, 0, size, size);
  }

  // An SVG with no width or height reports 0; treat it as square.
  const width = source.naturalWidth || 1;
  const height = source.naturalHeight || 1;
  const box = size * (1 - options.padding * 2);
  const scale = Math.min(box / width, box / height);
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(source, (size - width * scale) / 2, (size - height * scale) / 2, width * scale, height * scale);
  return canvas;
}

async function png(canvas: HTMLCanvasElement): Promise<Blob> {
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw new ImageConversionError("Your browser could not save a PNG.");
  return blob;
}

export async function buildFaviconFiles(source: HTMLImageElement, options: FaviconOptions): Promise<FaviconFile[]> {
  const icoPngs = await Promise.all(
    ICO_SIZES.map(async (size) => new Uint8Array(await (await png(drawIcon(source, size, options))).arrayBuffer())),
  );
  const files: FaviconFile[] = [{ name: "favicon.ico", blob: packIco(icoPngs, ICO_SIZES) }];
  for (const { name, size } of FAVICON_PNGS) {
    // iOS paints transparent areas black and rounds the corners itself.
    const settings =
      name === "apple-touch-icon.png" ? { ...options, radius: 0, background: options.background ?? "#ffffff" } : options;
    files.push({ name, blob: await png(drawIcon(source, size, settings)) });
  }
  files.push({ name: "site.webmanifest", blob: new Blob([webManifest(options.siteName)], { type: "application/manifest+json" }) });
  files.push({ name: "favicon-html.txt", blob: new Blob([`${FAVICON_HTML}\n`], { type: "text/plain" }) });
  return files;
}

export async function zipFiles(files: FaviconFile[]): Promise<Blob> {
  const { default: JSZip } = await import("jszip");
  const zip = new JSZip();
  for (const file of files) zip.file(file.name, await file.blob.arrayBuffer());
  return zip.generateAsync({ type: "blob" });
}
