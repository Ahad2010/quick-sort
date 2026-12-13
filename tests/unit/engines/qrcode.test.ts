import { describe, expect, it } from "vitest";
import { generateQrDataUrl, generateQrSvg } from "@/engines/image/qrcode";

describe("generateQrDataUrl", () => {
  it("rejects empty text", async () => {
    await expect(generateQrDataUrl({ text: "   ", size: 256, errorCorrection: "M", darkColor: "#000", lightColor: "#fff" })).rejects.toThrow();
  });

  it("returns a PNG data URL for real text", async () => {
    const url = await generateQrDataUrl({ text: "https://example.com", size: 256, errorCorrection: "M", darkColor: "#000000", lightColor: "#ffffff" });
    expect(url).toMatch(/^data:image\/png;base64,/);
  });
});

describe("generateQrSvg", () => {
  it("rejects empty text", async () => {
    await expect(generateQrSvg({ text: "", size: 256, errorCorrection: "M", darkColor: "#000", lightColor: "#fff" })).rejects.toThrow();
  });

  it("returns SVG markup for real text", async () => {
    const svg = await generateQrSvg({ text: "hello", size: 256, errorCorrection: "H", darkColor: "#000000", lightColor: "#ffffff" });
    expect(svg).toContain("<svg");
  });
});
