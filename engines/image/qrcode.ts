import QRCode from "qrcode";

export type QrErrorCorrection = "L" | "M" | "Q" | "H";

export type QrOptions = {
  text: string;
  size: number;
  errorCorrection: QrErrorCorrection;
  darkColor: string;
  lightColor: string;
};

/** Renders a QR code for `text` as a PNG data URL, entirely client-side. */
export async function generateQrDataUrl(options: QrOptions): Promise<string> {
  if (!options.text.trim()) {
    throw new Error("Type or paste something to encode first.");
  }
  return QRCode.toDataURL(options.text, {
    width: options.size,
    margin: 2,
    errorCorrectionLevel: options.errorCorrection,
    color: { dark: options.darkColor, light: options.lightColor },
  });
}

/** Renders the same QR code as an SVG markup string, for a crisp/scalable download. */
export async function generateQrSvg(options: QrOptions): Promise<string> {
  if (!options.text.trim()) {
    throw new Error("Type or paste something to encode first.");
  }
  return QRCode.toString(options.text, {
    type: "svg",
    width: options.size,
    margin: 2,
    errorCorrectionLevel: options.errorCorrection,
    color: { dark: options.darkColor, light: options.lightColor },
  });
}

