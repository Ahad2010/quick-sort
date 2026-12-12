// One-off: turn the flat, white-background logo render in docs/assets/logo.jpeg
// into a real transparent PNG for use on cards and dark-enough surfaces.
// Alpha = distance from white (so white becomes transparent, ink stays opaque).
// Re-run this if docs/assets/logo.jpeg changes, or once a real logo SVG exists.
import sharp from "sharp";
import path from "node:path";

const SRC = path.resolve("docs/assets/logo.jpeg");
const OUT = path.resolve("public/logo/logo.png");

const { data, info } = await sharp(SRC)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height, channels } = info;
for (let i = 0; i < width * height; i++) {
  const o = i * channels;
  const r = data[o];
  const g = data[o + 1];
  const b = data[o + 2];
  const whiteness = Math.min(r, g, b);
  data[o + 3] = 255 - whiteness;
}

await sharp(data, { raw: { width, height, channels } })
  .png()
  .toFile(OUT);

console.log(`Wrote ${OUT} (${width}x${height})`);
