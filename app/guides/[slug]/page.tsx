import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import FaqAccordion from "@/components/tools/FaqAccordion";
import { toolIcon } from "@/components/tools/toolIcons";
import { GUIDES, guideBySlug } from "@/content/guides";
import { toolBySlug } from "@/tools/registry";
import { absoluteUrl, SITE_NAME } from "@/config/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) return {};
  const path = `/guides/${slug}/`;
  return {
    title: guide.title,
    description: guide.metaDescription,
    alternates: { canonical: path },
    openGraph: { title: guide.title, description: guide.metaDescription, url: path, siteName: SITE_NAME, type: "article" },
    twitter: { card: "summary_large_image", title: guide.title, description: guide.metaDescription },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) notFound();

  const pageUrl = absoluteUrl(`/guides/${slug}/`);
  const tools = guide.tools.map((toolSlug) => toolBySlug(toolSlug)).filter((t) => t !== undefined);
  const relatedGuide = guideBySlug(guide.relatedGuide);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Guides", item: absoluteUrl("/guides/") },
        { "@type": "ListItem", position: 3, name: guide.h1, item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: guide.h1,
      description: guide.metaDescription,
      url: pageUrl,
      datePublished: guide.updated,
      dateModified: guide.updated,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: guide.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ];

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-4 py-12 sm:px-6 sm:py-16">
      <JsonLd data={jsonLd} />
      <nav aria-label="Breadcrumb" className="text-sm text-text-muted">
        <Link href="/" className="hover:text-primary">
          Home
        </Link>
        <span className="mx-2">/</span>
        <Link href="/guides/" className="hover:text-primary">
          Guides
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink">{guide.h1}</span>
      </nav>

      <div className="flex flex-col gap-4">
        <h1 className="font-heading text-3xl font-extrabold text-ink sm:text-4xl">{guide.h1}</h1>
        <p className="text-lg text-text-muted">{guide.quickAnswer}</p>
      </div>

      <section className="flex flex-col gap-3">
        <h2 className="font-heading text-xl font-bold text-ink">Steps</h2>
        <ol className="flex flex-col gap-3">
          {guide.steps.map((step, i) => (
            <li key={step} className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 font-heading text-sm font-bold text-primary">
                {i + 1}
              </span>
              <span className="pt-0.5 text-text-muted">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {tools.length > 0 && (
        <section className="flex flex-col gap-4 rounded-2xl border border-border-decorative bg-surface-raised p-5">
          <h2 className="font-heading text-lg font-bold text-ink">Try it now</h2>
          <div className="flex flex-wrap gap-3">
            {tools.map((tool) => {
              const Icon = toolIcon(tool.icon);
              return (
                <Link
                  key={tool.slug}
                  href={`/${tool.slug}/`}
                  className="group flex items-center gap-2 rounded-full border border-border-decorative bg-surface px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {tool.name}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              );
            })}
          </div>
        </section>
      )}

      <section>
        <h2 className="font-heading text-xl font-bold text-ink">Frequently Asked Questions</h2>
        <div className="mt-4">
          <FaqAccordion items={guide.faq} />
        </div>
      </section>

      {relatedGuide && (
        <section className="flex flex-col gap-2 border-t border-border-decorative pt-6">
          <h2 className="font-heading text-sm font-bold uppercase tracking-wide text-text-muted">
            Related guide
          </h2>
          <Link
            href={`/guides/${relatedGuide.slug}/`}
            className="font-semibold text-primary hover:underline"
          >
            {relatedGuide.h1} &rarr;
          </Link>
        </section>
      )}
    </main>
  );
}
