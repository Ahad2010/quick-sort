/** Parses a hex, rgb()/rgba() or hsl()/hsla() color and returns it in all three forms. */

export type ParsedColor = { hex: string; rgb: string; hsl: string };

const HEX_RE = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;
const RGB_RE = /^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*(?:,\s*[\d.]+\s*)?\)$/i;
const HSL_RE = /^hsla?\(\s*(\d{1,3})\s*,\s*(\d{1,3})%\s*,\s*(\d{1,3})%\s*(?:,\s*[\d.]+\s*)?\)$/i;

function clamp255(n: number): number {
  return Math.min(255, Math.max(0, Math.round(n)));
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, Math.round(l * 100)];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h: number;
  if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) * 60;
  else if (max === gn) h = ((bn - rn) / d + 2) * 60;
  else h = ((rn - gn) / d + 4) * 60;
  return [Math.round(h), Math.round(s * 100), Math.round(l * 100)];
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const sn = s / 100;
  const ln = l / 100;
  const c = (1 - Math.abs(2 * ln - 1)) * sn;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = ln - c / 2;
  let [r, g, b] = [0, 0, 0];
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return [clamp255((r + m) * 255), clamp255((g + m) * 255), clamp255((b + m) * 255)];
}

function toHex(r: number, g: number, b: number): string {
  const part = (n: number) => n.toString(16).padStart(2, "0");
  return `#${part(r)}${part(g)}${part(b)}`;
}

export type Scheme = "complementary" | "analogous" | "triadic" | "tetradic" | "split" | "monochromatic";

export const COLOR_SCHEMES: { id: Scheme; label: string; blurb: string }[] = [
  { id: "complementary", label: "Complementary", blurb: "Your color paired with the one directly across the wheel." },
  { id: "analogous", label: "Analogous", blurb: "Your color and its two closest neighbors, 30° either side." },
  { id: "triadic", label: "Triadic", blurb: "Three colors evenly spaced, 120° apart around the wheel." },
  { id: "tetradic", label: "Tetradic", blurb: "Four colors as two complementary pairs, 90° apart." },
  { id: "split", label: "Split complementary", blurb: "Your color plus the two beside its opposite." },
  { id: "monochromatic", label: "Monochromatic", blurb: "One hue stepped through five lightness levels." },
];

function rotateHue(h: number, degrees: number): number {
  return ((h + degrees) % 360 + 360) % 360;
}

/** Builds a color harmony from a base hex color - pure color-wheel math
    (hue rotation / lightness steps), no external library. */
export function colorScheme(hex: string, scheme: Scheme): string[] {
  const { hex: baseHex } = parseColor(hex);
  const [r, g, b] = [
    parseInt(baseHex.slice(1, 3), 16),
    parseInt(baseHex.slice(3, 5), 16),
    parseInt(baseHex.slice(5, 7), 16),
  ];
  const [h, s, l] = rgbToHsl(r, g, b);

  const hues: [number, number, number][] =
    scheme === "complementary"
      ? [[h, s, l], [rotateHue(h, 180), s, l]]
      : scheme === "analogous"
        ? [[rotateHue(h, -30), s, l], [h, s, l], [rotateHue(h, 30), s, l]]
        : scheme === "triadic"
          ? [[h, s, l], [rotateHue(h, 120), s, l], [rotateHue(h, 240), s, l]]
          : scheme === "tetradic"
            ? [[h, s, l], [rotateHue(h, 90), s, l], [rotateHue(h, 180), s, l], [rotateHue(h, 270), s, l]]
            : scheme === "split"
              ? [[h, s, l], [rotateHue(h, 150), s, l], [rotateHue(h, 210), s, l]]
              : [15, 32, 50, 68, 85].map((level): [number, number, number] => [h, s, level]);

  return hues.map(([hh, ss, ll]) => toHex(...hslToRgb(hh, ss, ll)));
}

function relativeLuminance(r: number, g: number, b: number): number {
  const channel = (v: number) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

/** WCAG 2 contrast ratio between two hex colors, from 1 (no contrast) to 21. */
export function contrastRatio(hexA: string, hexB: string): number {
  const toRgb = (hex: string) => {
    const { hex: clean } = parseColor(hex);
    return [parseInt(clean.slice(1, 3), 16), parseInt(clean.slice(3, 5), 16), parseInt(clean.slice(5, 7), 16)] as const;
  };
  const [la, lb] = [toRgb(hexA), toRgb(hexB)].map(([r, g, b]) => relativeLuminance(r, g, b));
  const [hi, lo] = la > lb ? [la, lb] : [lb, la];
  return (hi + 0.05) / (lo + 0.05);
}

export function randomHexColor(): string {
  const channel = () => Math.floor(Math.random() * 256);
  return toHex(channel(), channel(), channel());
}

export function parseColor(input: string): ParsedColor {
  const trimmed = input.trim();

  const hexMatch = trimmed.match(HEX_RE);
  if (hexMatch) {
    let hex = hexMatch[1];
    if (hex.length === 3) {
      hex = hex
        .split("")
        .map((c) => c + c)
        .join("");
    }
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    const [h, s, l] = rgbToHsl(r, g, b);
    return { hex: `#${hex}`, rgb: `rgb(${r}, ${g}, ${b})`, hsl: `hsl(${h}, ${s}%, ${l}%)` };
  }

  const rgbMatch = trimmed.match(RGB_RE);
  if (rgbMatch) {
    const r = clamp255(Number(rgbMatch[1]));
    const g = clamp255(Number(rgbMatch[2]));
    const b = clamp255(Number(rgbMatch[3]));
    const [h, s, l] = rgbToHsl(r, g, b);
    return { hex: toHex(r, g, b), rgb: `rgb(${r}, ${g}, ${b})`, hsl: `hsl(${h}, ${s}%, ${l}%)` };
  }

  const hslMatch = trimmed.match(HSL_RE);
  if (hslMatch) {
    const h = ((Number(hslMatch[1]) % 360) + 360) % 360;
    const s = Math.min(100, Math.max(0, Number(hslMatch[2])));
    const l = Math.min(100, Math.max(0, Number(hslMatch[3])));
    const [r, g, b] = hslToRgb(h, s, l);
    return { hex: toHex(r, g, b), rgb: `rgb(${r}, ${g}, ${b})`, hsl: `hsl(${h}, ${s}%, ${l}%)` };
  }

  throw new Error("That doesn't look like a hex (#rrggbb), rgb(), or hsl() color.");
}
