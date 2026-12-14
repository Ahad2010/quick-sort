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

/**
 * /llms-full.txt (llmstxt.org): the same site map as /llms.txt, but with
 * each tool's real quick-answer, features and limits inlined instead of
 * just a one-line intro - generated straight from the same content files
 * the tool pages themselves render, so it can't drift out of sync with
 * what the site actually says or does.
 */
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
    if (hub) lines.push(`${hub.intro}`, "");
    for (const tool of group) {
      const content = toolContentBySlug(tool.slug);
      lines.push(`### ${tool.name}`, "");
      lines.push(`URL: ${absoluteUrl(`/${tool.slug}/`)}`, "");
      if (content) {
        lines.push(content.quickAnswer, "");
        if (content.features.length) {
          lines.push("Features:");
          for (const feature of content.features) lines.push(`- ${feature}`);
          lines.push("");
        }
        if (content.limits.length) {
          lines.push("Limits:");
          for (const limit of content.limits) lines.push(`- ${limit}`);
          lines.push("");
        }
      }
    }
  }

  if (GUIDES.length > 0) {
    lines.push("## Guides", "");
    for (const guide of GUIDES) {
      lines.push(`### ${guide.h1}`, "");
      lines.push(`URL: ${absoluteUrl(`/guides/${guide.slug}/`)}`, "");
      lines.push(guide.quickAnswer, "");
    }
  }

  lines.push(
    "## About",
    "",
    `- [All tools](${absoluteUrl("/tools/")})`,
    `- [Guides](${absoluteUrl("/guides/")})`,
    `- [Help](${absoluteUrl("/help/")})`,
    `- [About](${absoluteUrl("/about/")})`,
    `- [Contact](${absoluteUrl("/contact/")})`,
    `- [Privacy policy](${absoluteUrl("/privacy-policy/")})`,
    "",
  );
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
