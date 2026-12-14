import type { Metadata } from "next";
import Link from "next/link";
import { publishedTools, newFirst } from "@/tools/registry";
import type { ToolCategory } from "@/tools/types";
import { toolContentBySlug } from "@/content/tools";
import JsonLd, { breadcrumb } from "@/components/seo/JsonLd";
import FinalCta from "@/components/home/FinalCta";
import { absoluteUrl } from "@/config/site";
import ToolsDirectory, { type DirectoryGroup } from "@/components/tools/ToolsDirectory";

export const metadata: Metadata = {
  title: "All Tools - Image, PDF & Utility Converters | Quick Sort",
  description:
    "Every free Quick Sort tool in one place: image and PDF converters, document tools and everyday utilities like Base64, color and unit conversion.",
  alternates: { canonical: "/tools/" },
  openGraph: { url: "/tools/" },
};

const GROUP_ORDER: { id: string; category: ToolCategory; label: string; blurb: string; hubHref: string }[] = [
  {
    id: "image-converters",
    category: "image",
    label: "Image Converters",
    blurb: "Switch between JPG, PNG, WEBP, AVIF, SVG, BMP, GIF and ICO, resize DPI and encode to Base64.",
    hubHref: "/tools/image/",
  },
  {
    id: "pdf-tools",
    category: "pdf",
    label: "PDF Tools",
    blurb: "Turn images, plain text and Markdown into a PDF you can download straight away.",
    hubHref: "/tools/pdf/",
  },
  {
    id: "document-converters",
    category: "document",
    label: "Document Converters",
    blurb: "Convert between everyday document and data formats.",
    hubHref: "/tools/document/",
  },
  {
    id: "text-code-tools",
    category: "utilities",
    label: "Text & Code Tools",
    blurb: "Quick everyday conversions: Base64, URL encoding, color formats, units and timestamps.",
    hubHref: "/tools/utilities/",
  },
];

export default function ToolsPage() {
  const tools = publishedTools();
  const toolCount = tools.length;

  const groups: DirectoryGroup[] = GROUP_ORDER.map(({ id, category, label, blurb, hubHref }) => ({
    id,
    label,
    blurb,
    hubHref,
    tools: newFirst(tools.filter((tool) => tool.category === category)).map((tool) => ({
      slug: tool.slug,
      name: tool.name,
      icon: tool.icon,
      category: tool.category,
      isNew: tool.isNew ?? false,
      description: toolContentBySlug(tool.slug)?.intro ?? "",
    })),
  })).filter((group) => group.tools.length > 0);

  return (
    <>
    <main className="mx-auto w-full max-w-[1320px] px-4 py-12 sm:px-6 sm:py-16">
      <JsonLd
        data={[
          breadcrumb("All Tools", "/tools/"),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "All Quick Sort tools",
            numberOfItems: tools.length,
            itemListElement: tools.map((tool, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: tool.name,
              url: absoluteUrl(`/${tool.slug}/`),
            })),
          },
        ]}
      />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-text-muted">
        <Link href="/" className="hover:text-primary">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink">All Tools</span>
      </nav>

      <div className="mb-10 flex flex-col gap-4">
        <h1 className="font-heading text-3xl font-extrabold text-ink sm:text-4xl">All Quick Sort Tools</h1>
        <p className="max-w-2xl text-lg text-text-muted">
          {toolCount} free tools - image and PDF converters plus everyday utilities - all running fully in
          your browser. No uploads, no sign-up, no watermark. Search below or jump to a category.
        </p>
      </div>

      <ToolsDirectory groups={groups} />
    </main>
    <FinalCta toolCount={tools.length} />
    </>
  );
}
