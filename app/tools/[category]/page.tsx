import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { toolsInCategory, newFirst } from "@/tools/registry";
import { toolContentBySlug } from "@/content/tools";
import { categoryContentByCategory } from "@/content/categories";
import { toolIcon } from "@/components/tools/toolIcons";
import FaqAccordion from "@/components/tools/FaqAccordion";
import ToolHero from "@/components/tools/ToolHero";
import FinalCta from "@/components/home/FinalCta";
import { SITE_NAME, absoluteUrl } from "@/config/site";
import type { ToolCategory } from "@/tools/types";

export const dynamicParams = false;

const CATEGORIES: ToolCategory[] = ["pdf", "image", "document", "utilities"];

const CATEGORY_ACCENT_TEXT: Record<ToolCategory, string> = {
  image: "text-category-image",
  pdf: "text-category-pdf",
  document: "text-category-document",
  utilities: "text-category-utilities",
};
const CATEGORY_ACCENT_BG: Record<ToolCategory, string> = {
  image: "bg-category-image-tint",
  pdf: "bg-category-pdf-tint",
  document: "bg-category-document-tint",
  utilities: "bg-category-utilities-tint",
};

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ category }));
}

function getContent(category: string) {
  if (!CATEGORIES.includes(category as ToolCategory)) return null;
  const content = categoryContentByCategory(category);
  if (!content) return null;
  const tools = newFirst(toolsInCategory(category as ToolCategory));
  if (tools.length === 0) return null;
  return { content, tools };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const found = getContent(category);
  if (!found) return {};
  const { content } = found;
  const path = `/tools/${category}/`;
  return {
    title: content.title,
    description: content.metaDescription,
    alternates: { canonical: path },
    openGraph: { title: content.title, description: content.metaDescription, url: path, siteName: SITE_NAME, type: "website" },
    twitter: { card: "summary_large_image", title: content.title, description: content.metaDescription },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const found = getContent(category);
  if (!found) notFound();
  const { content, tools } = found;

  const pageUrl = absoluteUrl(`/tools/${category}/`);
  const accentText = CATEGORY_ACCENT_TEXT[content.category];
  const accentBg = CATEGORY_ACCENT_BG[content.category];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Tools", item: absoluteUrl("/tools/") },
        { "@type": "ListItem", position: 3, name: content.h1, item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: content.h1,
      description: content.metaDescription,
      url: pageUrl,
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: content.h1,
      numberOfItems: tools.length,
      itemListElement: tools.map((tool, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: tool.name,
        url: absoluteUrl(`/${tool.slug}/`),
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: content.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ];

  return (
    <>
      <main className="mx-auto flex w-full min-w-0 max-w-[1320px] flex-1 flex-col gap-12 px-4 py-10 sm:px-6">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        <div className="flex flex-col items-center gap-3">
          <nav aria-label="Breadcrumb" className="mb-2 text-sm text-text-muted">
            <Link href="/" className="hover:text-primary">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/tools/" className="hover:text-primary">
              Tools
            </Link>
            <span className="mx-2">/</span>
            <span className="text-ink">{content.h1}</span>
          </nav>
          <ToolHero h1={content.h1} intro={content.intro} />
        </div>

        <section aria-label={`All ${content.h1}`}>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((tool) => {
              const Icon = toolIcon(tool.icon);
              return (
                <Link
                  key={tool.slug}
                  href={`/${tool.slug}/`}
                  className="group flex flex-col gap-3 rounded-2xl border border-border-decorative bg-surface p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:shadow-[0_8px_24px_rgba(31,36,39,0.08)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${accentBg} ${accentText}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-heading font-semibold text-ink">{tool.name}</span>
                    <span className="mt-1 block text-sm text-text-muted">
                      {toolContentBySlug(tool.slug)?.intro ?? ""}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="mx-auto flex w-full max-w-3xl min-w-0 flex-col gap-8">
          <h2 className="font-heading text-2xl font-bold text-ink">Which tool for which problem?</h2>
          {content.problemSections.map((section) => (
            <div key={section.heading} className="min-w-0">
              <h3 className="break-words font-heading text-lg font-bold text-ink">{section.heading}</h3>
              <p className="mt-2 break-words text-text-muted">{section.paragraph}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {section.tools.map((slug) => {
                  const tool = tools.find((t) => t.slug === slug);
                  if (!tool) return null;
                  return (
                    <Link
                      key={slug}
                      href={`/${slug}/`}
                      className={`rounded-full border border-border-decorative px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:border-primary hover:text-primary`}
                    >
                      {tool.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </section>

        <section>
          <h2 className="text-center font-heading text-2xl font-bold text-ink">
            Frequently Asked Questions (FAQs)
          </h2>
          <div className="mx-auto mt-6 max-w-2xl">
            <FaqAccordion items={content.faq} />
          </div>
        </section>

        <section className="flex flex-wrap items-center justify-center gap-3">
          {CATEGORIES.filter((c) => c !== content.category).map((c) => {
            const other = categoryContentByCategory(c);
            if (!other) return null;
            return (
              <Link
                key={c}
                href={`/tools/${c}/`}
                className="rounded-full border border-border-decorative px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
              >
                {other.h1} &rarr;
              </Link>
            );
          })}
        </section>
      </main>
      <FinalCta toolCount={tools.length} />
    </>
  );
}
