// Generates small real sample images for Playwright e2e tests
// (tests/e2e/fixtures). Re-run if a fixture is ever missing.
import sharp from "sharp";
import path from "node:path";
import fs from "node:fs";

const DIR = path.resolve("tests/e2e/fixtures");
fs.mkdirSync(DIR, { recursive: true });

const width = 120;
const height = 80;

async function make(name, format, options = {}) {
  const buffer = await sharp({
    create: {
      width,
      height,
      channels: 4,
      background: { r: 215, g: 38, b: 43, alpha: 1 },
    },
  })
    .png()
    .composite([
      {
        input: Buffer.from(
          `<svg width="${width}" height="${height}"><rect x="10" y="10" width="${width - 20}" height="${height - 20}" fill="#1f2427"/></svg>`,
        ),
        top: 0,
        left: 0,
      },
    ])
    [format](options)
    .toBuffer();
  const file = path.join(DIR, name);
  fs.writeFileSync(file, buffer);
  console.log(`Wrote ${file} (${buffer.length} bytes)`);
}

await make("sample.jpg", "jpeg", { quality: 90 });
await make("sample.png", "png");
fs.writeFileSync(path.join(DIR, "not-an-image.txt"), "this is not an image");
console.log("Done.");
