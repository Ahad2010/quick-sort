/**
 * A curated list of popular Google Fonts, used only by the Font Maker tool
 * to offer a quick way to try a font without uploading a file. Loaded
 * on demand via Google's own CSS2 stylesheet API (a lazy <link>, not a
 * bundled font file), the same way any site self-hosts or loads a web font -
 * nothing here is vendored or copied from another site's font list.
 */
export const GOOGLE_FONTS = [
  "Inter",
  "Roboto",
  "Open Sans",
  "Lato",
  "Montserrat",
  "Poppins",
  "Source Sans 3",
  "Raleway",
  "Oswald",
  "Merriweather",
  "Playfair Display",
  "Nunito",
  "Ubuntu",
  "Rubik",
  "Work Sans",
  "Noto Sans",
  "PT Sans",
  "Quicksand",
  "Inconsolata",
  "Fira Sans",
  "Karla",
  "Manrope",
  "DM Sans",
  "Space Grotesk",
  "Barlow",
  "Cabin",
  "Josefin Sans",
  "Libre Baskerville",
  "Crimson Text",
  "Bebas Neue",
  "Pacifico",
  "Dancing Script",
  "JetBrains Mono",
  "Roboto Mono",
  "Source Code Pro",
] as const;

export type GoogleFontName = (typeof GOOGLE_FONTS)[number];

const WEIGHTS = "300;400;500;600;700;800";

/** The Google Fonts CSS2 stylesheet URL for one family, a few common weights. */
export function googleFontStylesheetUrl(family: GoogleFontName): string {
  const param = family.replace(/ /g, "+");
  return `https://fonts.googleapis.com/css2?family=${param}:wght@${WEIGHTS}&display=swap`;
}
