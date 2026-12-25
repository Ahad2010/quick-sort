import { publishedTools } from "@/tools/registry";
import { toolContentBySlug } from "@/content/tools";
import { categoryContentByCategory } from "@/content/categories";
import { GUIDES } from "@/content/guides";
import { CATEGORY_LABEL } from "@/components/home/homeData";
import { SITE_NAME, absoluteUrl } from "@/config/site";
import type { ToolCategory } from "@/tools/types";
import { MAX_FILES_PER_BATCH, MAX_FILE_SIZE_MB, MAX_PDF_PAGES } from "@/config/limits";

export const dynamic = "force-static";

const ORDER: ToolCategory[] = ["image", "pdf", "document", "utilities"];

/** /llms.txt (llmstxt.org): a plain-Markdown map of the site for AI assistants. Published tools only. */
export function GET() {
  const tools = publishedTools();
  const lines = [
    `# ${SITE_NAME}`,
    "",
    `> Free online file converters for PDFs, images, documents and everyday data. Every tool runs inside the browser: files are never uploaded, there is no sign-up and no watermark.`,
    "",
    `- Tools: ${tools.length}`,
    `- Limits: up to ${MAX_FILES_PER_BATCH} files at a time, ${MAX_FILE_SIZE_MB} MB per file, ${MAX_PDF_PAGES} pages per PDF`,
    "",
  ];
  for (const category of ORDER) {
    const group = tools.filter((tool) => tool.category === category);
    if (!group.length) continue;
    const hub = categoryContentByCategory(category);
    lines.push(`## ${CATEGORY_LABEL[category]} tools`, "");
    if (hub) lines.push(`- [${hub.h1} (all ${group.length})](${absoluteUrl(`/tools/${category}/`)}): ${hub.intro}`);
    for (const tool of group) {
      const intro = toolContentBySlug(tool.slug)?.intro ?? "";
      lines.push(`- [${tool.name}](${absoluteUrl(`/${tool.slug}/`)})${intro ? `: ${intro}` : ""}`);
    }
    lines.push("");
  }
  if (GUIDES.length > 0) {
    lines.push(`## Guides`, "");
    for (const guide of GUIDES) {
      lines.push(`- [${guide.h1}](${absoluteUrl(`/guides/${guide.slug}/`)}): ${guide.summary}`);
    }
    lines.push("");
  }
  lines.push(
    "## About",
    "",
    `- [Home](${absoluteUrl("/")})`,
    `- [All tools](${absoluteUrl("/tools/")})`,
    `- [Guides](${absoluteUrl("/guides/")})`,
    `- [Help](${absoluteUrl("/help/")})`,
    `- [About](${absoluteUrl("/about/")})`,
    `- [Contact](${absoluteUrl("/contact/")})`,
    `- [Privacy policy](${absoluteUrl("/privacy-policy/")})`,
    `- [Terms](${absoluteUrl("/terms/")})`,
    `- [Cookie policy](${absoluteUrl("/cookie-policy/")})`,
    `- [Disclaimer](${absoluteUrl("/disclaimer/")})`,
    `- [Open source licenses](${absoluteUrl("/licenses/")})`,
    "",
  );
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
