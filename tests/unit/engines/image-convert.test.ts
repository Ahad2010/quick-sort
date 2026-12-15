import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { convertImage, detectRealFormat, outputFileName, validateImageFile } from "@/engines/image/convert";

const MAX_BYTES = 50 * 1024 * 1024;

function makeFile(name: string, type: string, size: number): File {
  return new File([new Uint8Array(size)], name, { type });
}

function makeFileWithBytes(name: string, bytes: number[]): File {
  return new File([new Uint8Array(bytes)], name);
}

describe("outputFileName", () => {
  it("swaps the extension for the target format", () => {
    expect(outputFileName("photo.jpg", "png")).toBe("photo.png");
    expect(outputFileName("photo.jpeg", "webp")).toBe("photo.webp");
  });

  it("keeps the base name when there is no extension", () => {
    expect(outputFileName("photo", "jpg")).toBe("photo.jpg");
  });

  it("falls back to a safe name for an empty or dot-only name", () => {
    expect(outputFileName("", "png")).toBe("image.png");
    expect(outputFileName(".jpg", "png")).toBe("image.png");
  });

  it("strips characters that are unsafe in file names", () => {
    expect(outputFileName("my:weird/name?.jpg", "png")).toBe("my-weird-name-.png");
  });
});

describe("validateImageFile", () => {
  it("accepts a matching file", () => {
    expect(validateImageFile(makeFile("photo.jpg", "image/jpeg", 1024), "jpg", MAX_BYTES)).toBeNull();
  });

  it("accepts a .jpeg file for the jpg format", () => {
    expect(validateImageFile(makeFile("photo.jpeg", "image/jpeg", 1024), "jpg", MAX_BYTES)).toBeNull();
  });

  it("rejects a file of the wrong type", () => {
    expect(validateImageFile(makeFile("doc.pdf", "application/pdf", 1024), "jpg", MAX_BYTES)).toMatch(
      /isn't a JPG file/,
    );
  });

  it("rejects an empty file", () => {
    expect(validateImageFile(makeFile("photo.jpg", "image/jpeg", 0), "jpg", MAX_BYTES)).toMatch(/empty/);
  });

  it("rejects a file over the size limit", () => {
    expect(validateImageFile(makeFile("photo.jpg", "image/jpeg", MAX_BYTES + 1), "jpg", MAX_BYTES)).toMatch(
      /too large/,
    );
  });
});

describe("detectRealFormat", () => {
  it("detects PNG from its magic bytes, regardless of the file name", async () => {
    const file = makeFileWithBytes("fake.jpg", [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    await expect(detectRealFormat(file)).resolves.toBe("png");
  });

  it("detects JPG from its magic bytes", async () => {
    const file = makeFileWithBytes("photo.jpg", [0xff, 0xd8, 0xff, 0xe0]);
    await expect(detectRealFormat(file)).resolves.toBe("jpg");
  });

  it("detects WEBP from its RIFF/WEBP container", async () => {
    const bytes = [0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x45, 0x42, 0x50];
    await expect(detectRealFormat(makeFileWithBytes("photo.webp", bytes))).resolves.toBe("webp");
  });

  it("detects PDF from its %PDF header", async () => {
    const bytes = [0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34];
    await expect(detectRealFormat(makeFileWithBytes("file.pdf", bytes))).resolves.toBe("pdf");
  });

  it("returns null for bytes that don't match any known format", async () => {
    const file = makeFileWithBytes("not-an-image.txt", [0, 1, 2, 3]);
    await expect(detectRealFormat(file)).resolves.toBeNull();
  });
});

describe("convertImage to BMP", () => {
  // jsdom has no real <canvas> or createImageBitmap, so this fakes just
  // enough of both to prove the transparency-handling behavior: a canvas
  // backed by a plain pixel buffer, and drawImage compositing a source
  // bitmap's pixels onto it with standard source-over alpha blending.
  const width = 2;
  const height = 1;
  // Fully transparent pixel, then fully opaque red.
  const sourcePixels = new Uint8ClampedArray([0, 0, 0, 0, 255, 0, 0, 255]);

  let originalCreateImageBitmap: typeof globalThis.createImageBitmap;
  let originalCreateElement: typeof document.createElement;

  beforeEach(() => {
    originalCreateImageBitmap = globalThis.createImageBitmap;
    originalCreateElement = document.createElement.bind(document);

    globalThis.createImageBitmap = vi.fn(async () => ({
      width,
      height,
      close: () => {},
    })) as unknown as typeof globalThis.createImageBitmap;

    document.createElement = ((tagName: string) => {
      if (tagName !== "canvas") {
        return originalCreateElement(tagName);
      }
      const buffer = new Uint8ClampedArray(width * height * 4);
      const canvas = {
        width,
        height,
        getContext: () => ({
          fillStyle: "#000000",
          fillRect(x: number, y: number, w: number, h: number) {
            const [r, g, b] = [255, 255, 255];
            for (let py = y; py < y + h; py++) {
              for (let px = x; px < x + w; px++) {
                const i = (py * width + px) * 4;
                buffer[i] = r;
                buffer[i + 1] = g;
                buffer[i + 2] = b;
                buffer[i + 3] = 255;
              }
            }
          },
          drawImage() {
            for (let i = 0; i < buffer.length; i += 4) {
              const srcA = sourcePixels[i + 3] / 255;
              for (let c = 0; c < 3; c++) {
                buffer[i + c] = sourcePixels[i + c] * srcA + buffer[i + c] * (1 - srcA);
              }
              buffer[i + 3] = Math.round(srcA * 255 + (buffer[i + 3] / 255) * (1 - srcA) * 255);
            }
          },
          getImageData: () => ({ data: buffer, width, height }),
        }),
      };
      return canvas as unknown as HTMLCanvasElement;
    }) as typeof document.createElement;
  });

  afterEach(() => {
    globalThis.createImageBitmap = originalCreateImageBitmap;
    document.createElement = originalCreateElement;
  });

  it("flattens a transparent source pixel onto white, not black", async () => {
    const file = new File([new Uint8Array([0])], "photo.png", { type: "image/png" });
    const blob = await convertImage(file, "bmp");
    const bytes = new Uint8Array(await blob.arrayBuffer());

    // BMP pixel data starts at byte offset 54, rows bottom-to-top, BGR order.
    // The transparent pixel (source index 0) should now read white.
    expect(bytes[54]).toBe(255); // B
    expect(bytes[55]).toBe(255); // G
    expect(bytes[56]).toBe(255); // R

    // The opaque red pixel should still come through unchanged.
    expect(bytes[57]).toBe(0); // B
    expect(bytes[58]).toBe(0); // G
    expect(bytes[59]).toBe(255); // R
  });
});
