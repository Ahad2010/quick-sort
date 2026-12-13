/**
 * Extra fonts for the rich text editor (Text/Markdown/HTML to PDF), beyond
 * PDF's 3 built-in Standard-14 families (Helvetica/Times/Courier). Every
 * font here is a Google Font (SIL Open Font License) packaged by the
 * @fontsource project (MIT-licensed packaging) - see docs/DECISIONS.md.
 * Some requested names (Arial, Georgia, Impact, Bradley Hand ITC, Mv Boli)
 * are proprietary Microsoft/Monotype fonts we cannot legally redistribute,
 * so the closest free, open-license match is used instead and labeled by
 * its real name, not the proprietary one.
 *
 * The regular/bold .ttf files these fetch from /fonts/pdf/ were converted
 * once at build time from @fontsource's .woff2 files with fonttools (MIT/
 * BSD-licensed) - pdf-lib's bundled fontkit can parse WOFF2 for text
 * layout, but a PDF viewer's own renderer expects a plain TrueType/OpenType
 * program as the embedded font file, so the WOFF2 wrapper has to come off
 * first (confirmed everything else breaks silently in some PDF viewers
 * otherwise, even though pdf-lib accepts the raw WOFF2 bytes without
 * complaint).
 */
export const CUSTOM_FONT_FAMILIES = [
  "arimo",
  "gelasio",
  "anton",
  "patrick-hand",
  "noto-sans-thaana",
  "inter",
  "roboto",
  "open-sans",
  "lato",
  "montserrat",
  "poppins",
  "merriweather",
  "playfair-display",
  "nunito",
  "oswald",
  "raleway",
  "source-sans-3",
  "ubuntu",
  "pt-sans",
  "dancing-script",
  "jetbrains-mono",
  "fira-sans",
] as const;

export type CustomFontFamily = (typeof CUSTOM_FONT_FAMILIES)[number];

export const CUSTOM_FONT_LABELS: Record<CustomFontFamily, string> = {
  arimo: "Arimo (Arial-style, free)",
  gelasio: "Gelasio (Georgia-style, free)",
  anton: "Anton (Impact-style, free)",
  "patrick-hand": "Patrick Hand (Bradley Hand-style, free)",
  "noto-sans-thaana": "Noto Sans Thaana (Dhivehi script, free)",
  inter: "Inter",
  roboto: "Roboto",
  "open-sans": "Open Sans",
  lato: "Lato",
  montserrat: "Montserrat",
  poppins: "Poppins",
  merriweather: "Merriweather",
  "playfair-display": "Playfair Display",
  nunito: "Nunito",
  oswald: "Oswald",
  raleway: "Raleway",
  "source-sans-3": "Source Sans 3",
  ubuntu: "Ubuntu",
  "pt-sans": "PT Sans",
  "dancing-script": "Dancing Script",
  "jetbrains-mono": "JetBrains Mono",
  "fira-sans": "Fira Sans",
};

/** The CSS font-family value the live preview uses for each custom family - matched to the @font-face rules in globals.css. */
export function customFontCssValue(family: CustomFontFamily): string {
  return `"qs-${family}", sans-serif`;
}

const fontByteCache = new Map<string, ArrayBuffer>();

async function fetchFontBytes(path: string): Promise<ArrayBuffer | null> {
  if (fontByteCache.has(path)) return fontByteCache.get(path)!;
  try {
    const res = await fetch(path);
    if (!res.ok) return null;
    const bytes = await res.arrayBuffer();
    fontByteCache.set(path, bytes);
    return bytes;
  } catch {
    return null;
  }
}

/** Fetches the regular/bold .ttf bytes for one custom family - bold falls back to regular when a family only ships one weight (e.g. Anton). */
export async function loadCustomFontBytes(
  family: CustomFontFamily,
): Promise<{ regular: ArrayBuffer; bold: ArrayBuffer } | null> {
  const regular = await fetchFontBytes(`/fonts/pdf/${family}-regular.ttf`);
  if (!regular) return null;
  const bold = (await fetchFontBytes(`/fonts/pdf/${family}-bold.ttf`)) ?? regular;
  return { regular, bold };
}
