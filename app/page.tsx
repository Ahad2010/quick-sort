import type { Metadata } from "next";
import JsonLd, { organization } from "@/components/seo/JsonLd";
import { SITE_NAME, absoluteUrl } from "@/config/site";
import { publishedTools } from "@/tools/registry";
import { toolContentBySlug } from "@/content/tools";
import HomeHero from "@/components/home/HomeHero";
import FormatMarquee from "@/components/home/FormatMarquee";
import ScrollStatement from "@/components/home/ScrollStatement";
import ProblemsGrid from "@/components/home/ProblemsGrid";
import ToolExplorer from "@/components/home/ToolExplorer";
import HowItWorks from "@/components/home/HowItWorks";
import HomeFaq, { HOME_FAQS } from "@/components/home/HomeFaq";
import DarkFinale from "@/components/home/DarkFinale";
import { QUICK_PICK_SLUGS, pickTools, type HomeTool } from "@/components/home/homeData";

export const metadata: Metadata = {
  title: "Quick Sort - Free PDF, Image and File Converters Online",
  description:
    "Free PDF, image and file converters that work in your browser. Convert, compress and edit files with no sign-up, no watermark and no uploads.",
  keywords: ["free file converter", "PDF converter", "image converter", "JPG to PDF", "HEIC to JPG", "compress image", "merge PDF", "online converter no upload"],
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
};

/**
 * Home page (docs/PRD.md, "Home page (premium, section by section)"),
 * built with the owner's approval. Server component: it reads the
 * registry and content once at build time and hands each client part
 * only the small, published-only tool list it needs - no tool content
 * files or heavy libraries reach the browser bundle.
 */
export default function Home() {
  const tools: HomeTool[] = publishedTools().map((tool) => ({
    slug: tool.slug,
    name: tool.name,
    aliases: tool.aliases,
    icon: tool.icon,
    category: tool.category,
    description: toolContentBySlug(tool.slug)?.intro ?? "",
  }));

  return (
    <main className="relative flex flex-1 flex-col">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: SITE_NAME,
            url: absoluteUrl("/"),
            description: "Free PDF, image and file converters that work in your browser. No uploads, no sign-up, no watermark.",
            inLanguage: "en",
          },
          organization,
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: HOME_FAQS.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: { "@type": "Answer", text: item.answer },
            })),
          },
        ]}
      />
      <HomeHero tools={tools} quickPicks={pickTools(tools, QUICK_PICK_SLUGS)} />
      <FormatMarquee />
      <ScrollStatement />
      <ProblemsGrid tools={tools} />
      <ToolExplorer tools={tools} />
      <HowItWorks />
      <HomeFaq />
      <DarkFinale tools={tools} />
    </main>
  );
}
