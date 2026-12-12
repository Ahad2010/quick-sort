import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRightLeft, Gauge, Layers, ShieldCheck, Smartphone } from "lucide-react";
import { publishedTools, toolBySlug } from "@/tools/registry";
import { toolContentBySlug } from "@/content/tools";
import ConverterWorkspace from "@/components/tools/converter/ConverterWorkspace";
import ToolHero from "@/components/tools/ToolHero";
import TrustRow from "@/components/tools/TrustRow";
import FaqAccordion from "@/components/tools/FaqAccordion";

export const dynamicParams = false;

const FEATURE_ICONS = [ShieldCheck, Layers, Gauge, Smartphone];

export function generateStaticParams() {
  return publishedTools().map((tool) => ({ tool: tool.slug }));
}

function getToolAndContent(slug: string) {
  const tool = toolBySlug(slug);
  const content = toolContentBySlug(slug);
  if (!tool || tool.status !== "published" || !content) return null;
  return { tool, content };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tool: string }>;
}): Promise<Metadata> {
  const { tool: slug } = await params;
  const found = getToolAndContent(slug);
  if (!found) return {};
  const { content } = found;
  const path = `/${slug}/`;
  return {
    title: content.title,
    description: content.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      title: content.title,
      description: content.metaDescription,
      url: path,
      type: "website",
    },
  };
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ tool: string }>;
}) {
  const { tool: slug } = await params;
  const found = getToolAndContent(slug);
  if (!found) notFound();
  const { tool, content } = found;

  if (tool.engine.kind !== "image-convert") notFound();

  const relatedTools = tool.related
    .map((relatedSlug) => toolBySlug(relatedSlug))
    .filter((related): related is NonNullable<typeof related> => !!related && related.status === "published")
    .map((related) => ({ slug: related.slug, name: related.name }));

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Quick Sort",
      url: "/",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "/" },
        { "@type": "ListItem", position: 2, name: content.h1, item: `/${slug}/` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: content.h1,
      applicationCategory: "BrowserApplication",
      operatingSystem: "Any",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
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
    <main className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col gap-12 px-4 py-10 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* "Tools" hub (/tools/) is its own later milestone (CLAUDE.md, Build
          only tool pages for now), so it's plain text here, not a link, until
          that page exists. */}
      <nav aria-label="Breadcrumb" className="text-sm text-text-muted">
        <Link href="/" className="hover:text-primary">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span>Tools</span>
        <span className="mx-2">/</span>
        <span className="text-ink">{content.h1}</span>
      </nav>

      <ToolHero
        from={tool.engine.from}
        to={tool.engine.to}
        h1={content.h1}
        intro={content.intro}
      />

      <section
        aria-label="Quick answer"
        className="mx-auto max-w-2xl rounded-2xl border border-border-decorative bg-surface-raised p-5 text-center"
      >
        <p className="text-ink">{content.quickAnswer}</p>
      </section>

      <section aria-label="Converter">
        <ConverterWorkspace
          from={tool.engine.from}
          to={tool.engine.to}
          relatedTools={relatedTools}
        />
      </section>

      <TrustRow />

      <section>
        <h2 className="text-center font-heading text-2xl font-bold text-ink">How to use it</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {content.howTo.map((step, index) => (
            <div
              key={step}
              className="rounded-2xl border border-border-decorative bg-surface p-5"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                {index + 1}
              </span>
              <p className="mt-3 text-ink">{step}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-center font-heading text-2xl font-bold text-ink">Features</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {content.features.map((feature, index) => {
            const Icon = FEATURE_ICONS[index % FEATURE_ICONS.length];
            return (
              <div
                key={feature}
                className="flex items-start gap-3 rounded-2xl border border-border-decorative bg-surface p-5"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-category-image-tint text-category-image">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="text-ink">{feature}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="font-heading text-xl font-bold text-ink">Limits</h2>
        <ul className="mt-4 flex flex-col gap-2">
          {content.limits.map((limit) => (
            <li key={limit} className="text-text-muted">
              - {limit}
            </li>
          ))}
        </ul>
      </section>

      {content.comparisonTable && (
        <section>
          <h2 className="font-heading text-xl font-bold text-ink">
            {content.comparisonTable.caption}
          </h2>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-border-decorative">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="bg-surface-raised">
                  {content.comparisonTable.columns.map((column) => (
                    <th key={column} className="px-4 py-3 font-heading font-semibold text-ink">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {content.comparisonTable.rows.map((row) => (
                  <tr key={row.label} className="border-t border-border-decorative">
                    <th scope="row" className="px-4 py-3 font-medium text-ink">
                      {row.label}
                    </th>
                    {row.values.map((value, index) => (
                      <td key={index} className="px-4 py-3 text-text-muted">
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section className="mx-auto flex max-w-3xl flex-col gap-8">
        {content.guideSections.map((guideSection) => (
          <div key={guideSection.heading}>
            <h2 className="font-heading text-xl font-bold text-ink">{guideSection.heading}</h2>
            <div className="mt-3 flex flex-col gap-3 text-text-muted">
              {guideSection.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section>
        <h2 className="text-center font-heading text-2xl font-bold text-ink">FAQ</h2>
        <div className="mx-auto mt-6 max-w-2xl">
          <FaqAccordion items={content.faq} />
        </div>
      </section>

      {relatedTools.length > 0 && (
        <section>
          <h2 className="font-heading text-xl font-bold text-ink">Related tools</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {relatedTools.map((related) => (
              <Link
                key={related.slug}
                href={`/${related.slug}/`}
                className="flex items-center gap-3 rounded-2xl border border-border-decorative bg-surface p-4 transition-colors hover:border-primary"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
                  <ArrowRightLeft className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-medium text-ink">{related.name}</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
