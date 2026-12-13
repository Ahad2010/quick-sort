import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/components/seo/ogImage";
import { publishedTools } from "@/tools/registry";

export const alt = "Quick Sort - free PDF, image and file converters that work in your browser";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

/** Default share image for every page without its own (home, /tools/, legal pages). */
export default function Image() {
  return renderOgImage({
    eyebrow: `${publishedTools().length} free tools`,
    title: "Free file converters",
    subtitle: "PDF, image and document tools that run right in your browser. Your files never leave your device.",
  });
}
