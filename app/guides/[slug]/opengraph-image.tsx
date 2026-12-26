import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/components/seo/ogImage";
import { GUIDES, guideBySlug } from "@/content/guides";

export const alt = "Quick Sort guide preview";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

/** Per-guide share image: the guide's heading and one-line summary. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  return renderOgImage({
    eyebrow: "Guide",
    title: guide?.h1 ?? "Quick Sort guides",
    subtitle: guide?.summary ?? "",
    accent: "primary",
  });
}
