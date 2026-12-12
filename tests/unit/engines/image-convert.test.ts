import { describe, expect, it } from "vitest";
import { outputFileName } from "@/engines/image/convert";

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
