import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/components/seo/ogImage";
import { CATEGORY_LABEL } from "@/components/home/homeData";
import { publishedTools, toolBySlug } from "@/tools/registry";
import { toolContentBySlug } from "@/content/tools";

export const alt = "Quick Sort tool preview";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const dynamicParams = false;

export function generateStaticParams() {
  return publishedTools().map((tool) => ({ tool: tool.slug }));
}

/** Per-tool share image: the tool's real name and intro, in its category colour. */
export default async function Image({ params }: { params: Promise<{ tool: string }> }) {
  const { tool: slug } = await params;
  const tool = toolBySlug(slug);
  const content = toolContentBySlug(slug);
  const intro = content?.intro ?? "";
  return renderOgImage({
    eyebrow: tool ? `${CATEGORY_LABEL[tool.category]} tool` : "Tool",
    title: (content?.h1 ?? tool?.name ?? "Quick Sort").replace(/ - .*/, ""),
    subtitle: intro.length > 120 ? `${intro.slice(0, 117).replace(/\s+\S*$/, "")}...` : intro,
    accent: tool?.category ?? "primary",
  });
}
