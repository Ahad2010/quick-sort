import { describe, expect, it } from "vitest";
import { detectRealFormat, outputFileName, validateImageFile } from "@/engines/image/convert";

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
