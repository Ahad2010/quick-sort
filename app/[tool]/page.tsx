import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { publishedTools, toolBySlug } from "@/tools/registry";
import { toolContentBySlug } from "@/content/tools";
import { guideForTool } from "@/content/guides";
import ConverterWorkspace from "@/components/tools/converter/ConverterWorkspace";
import SimpleImageToFileWorkspace from "@/components/tools/converter/SimpleImageToFileWorkspace";
import Base64Workspace from "@/components/tools/converter/Base64Workspace";
import TextTransformWorkspace from "@/components/tools/converter/TextTransformWorkspace";
import ColorConverterWorkspace from "@/components/tools/converter/ColorConverterWorkspace";
import UnitConverterWorkspace from "@/components/tools/converter/UnitConverterWorkspace";
import TimestampConverterWorkspace from "@/components/tools/converter/TimestampConverterWorkspace";
import CaseConverterWorkspace from "@/components/tools/converter/CaseConverterWorkspace";
import AnyImageConverterWorkspace from "@/components/tools/converter/AnyImageConverterWorkspace";
import HeicConverterWorkspace from "@/components/tools/converter/HeicConverterWorkspace";
import TextConvertWorkspace from "@/components/tools/converter/TextConvertWorkspace";
import SpreadsheetFileWorkspace from "@/components/tools/converter/SpreadsheetFileWorkspace";
import HtmlToImageWorkspace from "@/components/tools/converter/HtmlToImageWorkspace";
import ImageToTextWorkspace from "@/components/tools/converter/ImageToTextWorkspace";
import MergePdfWorkspace from "@/components/tools/converter/MergePdfWorkspace";
import SplitPdfWorkspace from "@/components/tools/converter/SplitPdfWorkspace";
import ImageCompressorWorkspace from "@/components/tools/converter/ImageCompressorWorkspace";
import QrGeneratorWorkspace from "@/components/tools/converter/QrGeneratorWorkspace";
import QrReaderWorkspace from "@/components/tools/converter/QrReaderWorkspace";
import FontMakerWorkspace from "@/components/tools/converter/FontMakerWorkspace";
import TimezoneCompareWorkspace from "@/components/tools/converter/TimezoneCompareWorkspace";
import ImageEditorWorkspace from "@/components/tools/converter/ImageEditorWorkspace";
import PdfToImageWorkspace from "@/components/tools/converter/PdfToImageWorkspace";
import PdfToTextLikeWorkspace from "@/components/tools/converter/PdfToTextLikeWorkspace";
import ImagesToPdfWorkspace from "@/components/tools/converter/ImagesToPdfWorkspace";
import TextToPdfWorkspace from "@/components/tools/converter/TextToPdfWorkspace";
import RichTextPdfWorkspace from "@/components/tools/converter/RichTextPdfWorkspace";
import OfficeToPdfWorkspace from "@/components/tools/converter/OfficeToPdfWorkspace";
import TextDiffWorkspace from "@/components/tools/converter/TextDiffWorkspace";
import FaviconWorkspace from "@/components/tools/converter/FaviconWorkspace";
import ToolHero from "@/components/tools/ToolHero";
import ConverterHero from "@/components/tools/converter/ConverterHero";
import HowToAccordion from "@/components/tools/HowToAccordion";
import FaqAccordion from "@/components/tools/FaqAccordion";
import { toolIcon } from "@/components/tools/toolIcons";
import type { ToolRegistryEntry } from "@/tools/types";
import { SITE_NAME, absoluteUrl } from "@/config/site";
import FinalCta from "@/components/home/FinalCta";

export const dynamicParams = false;

const CATEGORY_GLOW: Record<ToolRegistryEntry["category"], string> = {
  image: "bg-category-image-tint",
  pdf: "bg-category-pdf-tint",
  document: "bg-category-document-tint",
  utilities: "bg-category-utilities-tint",
};

/**
 * Renders a guide paragraph, turning a simple `[link words](/slug/)` marker
 * into a real internal <Link> so guide text can point a reader at another
 * tool page without the paragraph type needing to become JSX. Plain text
 * with no marker renders exactly as before.
 */
function renderParagraph(text: string) {
  const linkPattern = /\[([^\]]+)\]\((\/[a-z0-9-]+\/)\)/g;
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = linkPattern.exec(text)) !== null) {
    if (match.index > lastIndex) parts.push(text.slice(lastIndex, match.index));
    parts.push(
      <Link key={key++} href={match[2]} className="text-primary underline underline-offset-2 hover:text-primary-hover">
        {match[1]}
      </Link>,
    );
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  return parts;
}

/**
 * The "from" and "to" format labels for a tool's hero badge pair, or null
 * for a tool that isn't really a single-format conversion (e.g. setting a
 * DPI value). Every format-conversion tool gets the same two-badge hero as
 * the image converters, not just "image-convert" ones.
 */
function getFormatPair(tool: ToolRegistryEntry): { from: string; to: string } | null {
  if (tool.engine.kind === "image-convert") return { from: tool.engine.from, to: tool.engine.to };
  if (tool.engine.kind === "heic-convert") return { from: "heic", to: tool.engine.to };
  if (tool.engine.kind === "text-convert") {
    const [from, to] = tool.engine.transform.split("-to-");
    return { from, to };
  }
  if (tool.engine.kind === "spreadsheet-file-convert") {
    const [from, to] = tool.engine.transform.split("-to-");
    return { from, to };
  }
  if (tool.engine.kind === "text-to-word") return { from: "txt", to: "docx" };
  if (tool.engine.kind === "html-to-image") return { from: "html", to: "png" };
  if (tool.engine.kind === "image-to-text") return { from: "img", to: "txt" };
  if (tool.engine.kind === "images-to-pdf") {
    const from = tool.slug === "jpg-to-pdf" ? "jpg" : tool.slug === "png-to-pdf" ? "png" : "img";
    return { from, to: "pdf" };
  }
  if (tool.engine.kind === "text-to-pdf") return { from: "txt", to: "pdf" };
  if (tool.engine.kind === "markdown-to-pdf") return { from: "md", to: "pdf" };
  if (tool.engine.kind === "html-to-pdf") return { from: "html", to: "pdf" };
  if (tool.engine.kind === "pdf-to-jpg") return { from: "pdf", to: "jpg" };
  if (tool.engine.kind === "pdf-to-png") return { from: "pdf", to: "png" };
  if (tool.engine.kind === "pdf-to-text") return { from: "pdf", to: "txt" };
  if (tool.engine.kind === "pdf-to-html") return { from: "pdf", to: "html" };
  if (tool.engine.kind === "pdf-to-markdown") return { from: "pdf", to: "md" };
  if (tool.engine.kind === "image-to-ico") return { from: "img", to: "ico" };
  if (tool.engine.kind === "image-to-base64") return { from: "img", to: "b64" };
  if (tool.engine.kind === "base64-to-image") return { from: "b64", to: "img" };
  if (tool.engine.kind === "excel-to-pdf") return { from: "xlsx", to: "pdf" };
  if (tool.engine.kind === "word-to-pdf") return { from: "docx", to: "pdf" };
  if (tool.engine.kind === "favicon") return { from: "img", to: "ico" };
  return null;
}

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
  const { tool, content } = found;
  const path = `/${slug}/`;
  return {
    title: content.title,
    description: content.metaDescription,
    keywords: [...new Set([tool.name.replace(/ - .*/, ""), ...tool.aliases, "free", "online", "no upload"])],
    alternates: { canonical: path },
    openGraph: {
      title: content.title,
      description: content.metaDescription,
      url: path,
      siteName: SITE_NAME,
      type: "website",
    },
    twitter: { card: "summary_large_image", title: content.title, description: content.metaDescription },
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

  const supportedEngineKinds = [
    "image-convert",
    "heic-convert",
    "text-convert",
    "spreadsheet-file-convert",
    "text-to-word",
    "html-to-image",
    "image-to-text",
    "merge-pdf",
    "split-pdf",
    "image-compress",
    "image-to-ico",
    "image-to-300-dpi",
    "image-to-base64",
    "base64-to-image",
    "base64-text",
    "url-encode-decode",
    "color-convert",
    "unit-convert",
    "timestamp-convert",
    "case-convert",
    "any-image-convert",
    "qr-generate",
    "qr-read",
    "font-preview",
    "timezone-compare",
    "image-editor",
    "images-to-pdf",
    "text-to-pdf",
    "markdown-to-pdf",
    "html-to-pdf",
    "pdf-to-jpg",
    "pdf-to-png",
    "pdf-to-text",
    "pdf-to-html",
    "pdf-to-markdown",
    "excel-to-pdf",
    "word-to-pdf",
    "text-diff",
    "favicon",
  ];
  if (!supportedEngineKinds.includes(tool.engine.kind)) notFound();

  const relatedEntries = tool.related
    .map((relatedSlug) => toolBySlug(relatedSlug))
    .filter((related): related is NonNullable<typeof related> => !!related && related.status === "published");
  const relatedTools = relatedEntries.map((related) => ({ slug: related.slug, name: related.name }));
  const guide = guideForTool(tool.slug);
  const relatedCards = relatedEntries.map((related) => ({
    slug: related.slug,
    name: related.name,
    icon: related.icon,
    description: toolContentBySlug(related.slug)?.intro ?? "",
  }));

  const pageUrl = absoluteUrl(`/${slug}/`);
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
      "@type": "SoftwareApplication",
      name: content.h1,
      description: content.metaDescription,
      url: pageUrl,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any (runs in a web browser)",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      publisher: { "@type": "Organization", name: SITE_NAME, url: absoluteUrl("/") },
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

  const formatPair = getFormatPair(tool);

  return (
    <>
    <main className="mx-auto flex w-full min-w-0 max-w-[1320px] flex-1 flex-col gap-12 px-4 py-10 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="relative isolate overflow-hidden">
        {formatPair && (
          <>
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -left-24 -top-16 -z-10 h-64 w-64 rounded-full blur-3xl ${CATEGORY_GLOW[tool.category]}`}
            />
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -right-20 top-24 -z-10 h-56 w-56 rounded-full blur-3xl ${CATEGORY_GLOW[tool.category]}`}
            />
          </>
        )}

        <div className="flex flex-col gap-4">
          <div className="order-1 flex flex-col items-center gap-3 text-center">
            {/* "Tools" hub (/tools/) is its own later milestone (CLAUDE.md,
                Build only tool pages for now), so it's plain text here, not
                a link, until that page exists. */}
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

            {formatPair ? (
              <ConverterHero from={formatPair.from} to={formatPair.to} h1={content.h1} intro={content.intro} />
            ) : (
              <ToolHero h1={content.h1} intro={content.intro} />
            )}
          </div>

          {/* On mobile the drop zone stays visible without scrolling past
              this box (owner instruction), so it renders after the
              workspace there; sm+ keeps it where Momentix shows it, right
              under the subtitle. */}
          <section
            aria-label="Quick answer"
            className="order-3 mx-auto w-full max-w-2xl rounded-2xl border-l-4 border-primary bg-primary-soft/40 p-4 text-left sm:order-2 sm:p-5"
          >
            <p className="break-words text-sm text-ink line-clamp-3 sm:line-clamp-none sm:text-base">
              <span className="font-heading font-bold">Quick answer: </span>
              {content.quickAnswer}
            </p>
          </section>

          <section aria-label="Converter" className="order-2 sm:order-3">
            {tool.engine.kind === "image-convert" && (
              <ConverterWorkspace
                from={tool.engine.from}
                to={tool.engine.to}
                relatedTools={relatedTools}
              />
            )}
            {tool.engine.kind === "any-image-convert" && <AnyImageConverterWorkspace relatedTools={relatedTools} />}
            {tool.engine.kind === "heic-convert" && (
              <HeicConverterWorkspace to={tool.engine.to} relatedTools={relatedTools} />
            )}
            {tool.engine.kind === "text-convert" && <TextConvertWorkspace transform={tool.engine.transform} />}
            {tool.engine.kind === "spreadsheet-file-convert" && (
              <SpreadsheetFileWorkspace transform={tool.engine.transform} />
            )}
            {tool.engine.kind === "text-to-word" && (
              <TextToPdfWorkspace kind="word" placeholder="Type or paste your text here..." accept=".txt,text/plain" outputName="document.docx" />
            )}
            {tool.engine.kind === "html-to-image" && <HtmlToImageWorkspace />}
            {tool.engine.kind === "image-to-text" && <ImageToTextWorkspace />}
            {tool.engine.kind === "merge-pdf" && <MergePdfWorkspace />}
            {tool.engine.kind === "split-pdf" && <SplitPdfWorkspace />}
            {tool.engine.kind === "image-compress" && <ImageCompressorWorkspace />}
            {tool.engine.kind === "image-to-ico" && (
              <SimpleImageToFileWorkspace
                kind="image-to-ico"
                outputExtension="ico"
                dropLabel="Drop your image here"
                buttonLabel="Convert to ICO"
                relatedTools={relatedTools}
              />
            )}
            {tool.engine.kind === "image-to-300-dpi" && (
              <SimpleImageToFileWorkspace
                kind="image-to-300-dpi"
                outputExtension="png"
                dropLabel="Drop your image here"
                buttonLabel="Set to 300 DPI"
                relatedTools={relatedTools}
              />
            )}
            {tool.engine.kind === "image-to-base64" && <Base64Workspace mode="encode" />}
            {tool.engine.kind === "base64-to-image" && <Base64Workspace mode="decode" />}
            {tool.engine.kind === "base64-text" && (
              <TextTransformWorkspace
                kind="base64"
                encodeLabel="Encode"
                decodeLabel="Decode"
                placeholder="Type or paste text to encode, or base64 to decode"
              />
            )}
            {tool.engine.kind === "url-encode-decode" && (
              <TextTransformWorkspace
                kind="url"
                encodeLabel="Encode"
                decodeLabel="Decode"
                placeholder="Type or paste text/a URL to encode, or a percent-encoded string to decode"
              />
            )}
            {tool.engine.kind === "color-convert" && <ColorConverterWorkspace />}
            {tool.engine.kind === "unit-convert" && <UnitConverterWorkspace />}
            {tool.engine.kind === "timestamp-convert" && <TimestampConverterWorkspace />}
            {tool.engine.kind === "case-convert" && <CaseConverterWorkspace />}
            {tool.engine.kind === "qr-generate" && <QrGeneratorWorkspace />}
            {tool.engine.kind === "qr-read" && <QrReaderWorkspace />}
            {tool.engine.kind === "font-preview" && <FontMakerWorkspace />}
            {tool.engine.kind === "timezone-compare" && <TimezoneCompareWorkspace />}
            {tool.engine.kind === "image-editor" && <ImageEditorWorkspace />}
            {tool.engine.kind === "images-to-pdf" && (
              <ImagesToPdfWorkspace
                acceptHint={tool.slug === "jpg-to-pdf" ? "JPG" : tool.slug === "png-to-pdf" ? "PNG" : "image"}
              />
            )}
            {tool.engine.kind === "text-to-pdf" && <RichTextPdfWorkspace />}
            {tool.engine.kind === "markdown-to-pdf" && <RichTextPdfWorkspace importKind="markdown" />}
            {tool.engine.kind === "html-to-pdf" && <RichTextPdfWorkspace importKind="html" />}
            {tool.engine.kind === "pdf-to-jpg" && <PdfToImageWorkspace format="jpg" />}
            {tool.engine.kind === "pdf-to-png" && <PdfToImageWorkspace format="png" />}
            {tool.engine.kind === "pdf-to-text" && <PdfToTextLikeWorkspace kind="text" />}
            {tool.engine.kind === "pdf-to-html" && <PdfToTextLikeWorkspace kind="html" />}
            {tool.engine.kind === "pdf-to-markdown" && <PdfToTextLikeWorkspace kind="markdown" />}
            {tool.engine.kind === "excel-to-pdf" && <OfficeToPdfWorkspace kind="excel" />}
            {tool.engine.kind === "word-to-pdf" && <OfficeToPdfWorkspace kind="word" />}
            {tool.engine.kind === "text-diff" && <TextDiffWorkspace />}
            {tool.engine.kind === "favicon" && <FaviconWorkspace />}
          </section>
        </div>
      </div>

      <HowToAccordion title={`How do you use the ${content.h1}?`} steps={content.howTo} />

      {content.screenshot && (
        <figure className="mx-auto w-full max-w-3xl min-w-0">
          <Image
            src={content.screenshot.src}
            alt={content.screenshot.alt}
            width={content.screenshot.width}
            height={content.screenshot.height}
            className="h-auto w-full rounded-2xl border border-border-decorative"
          />
          {content.screenshot.caption && (
            <figcaption className="mt-2 text-center text-sm text-text-muted">{content.screenshot.caption}</figcaption>
          )}
        </figure>
      )}

      <section className="mx-auto flex w-full max-w-3xl min-w-0 flex-col gap-8">
        {content.guideSections.map((guideSection, index) => (
          <div key={guideSection.heading} className="min-w-0">
            <h2 className="break-words font-heading text-xl font-bold text-ink">{guideSection.heading}</h2>
            <div className="mt-3 flex flex-col gap-3 text-text-muted">
              {guideSection.paragraphs.map((paragraph, pIndex) => (
                <p key={pIndex} className="break-words">{renderParagraph(paragraph)}</p>
              ))}
            </div>

            {index === 0 && content.comparisonTable && (
              <div className="mt-6 overflow-x-auto rounded-2xl border border-border-decorative">
                <table className="w-full table-fixed border-collapse text-left text-sm">
                  <caption className="bg-primary-soft px-4 py-3 text-left font-heading font-semibold text-ink">
                    {content.comparisonTable.caption}
                  </caption>
                  <colgroup>
                    <col className="w-[28%]" />
                  </colgroup>
                  <thead>
                    <tr className="bg-surface-raised">
                      {content.comparisonTable.columns.map((column) => (
                        <th key={column} className="break-words px-4 py-3 font-heading font-semibold text-ink">
                          {column}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {content.comparisonTable.rows.map((row) => (
                      <tr key={row.label} className="border-t border-border-decorative">
                        <th scope="row" className="break-words px-4 py-3 font-medium text-ink">
                          {row.label}
                        </th>
                        {row.values.map((value, vIndex) => (
                          <td key={vIndex} className="break-words px-4 py-3 text-text-muted">
                            {value}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ))}

        <div>
          <h2 className="font-heading text-xl font-bold text-ink">Features and limits</h2>
          <ul className="mt-3 flex flex-col gap-2 text-text-muted">
            {[...content.features, ...content.limits].map((line) => (
              <li key={line} className="break-words">- {line}</li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <h2 className="text-center font-heading text-2xl font-bold text-ink">
          Frequently Asked Questions (FAQs)
        </h2>
        <div className="mx-auto mt-6 max-w-2xl">
          <FaqAccordion items={content.faq} />
        </div>
      </section>

      {relatedCards.length > 0 && (
        <section>
          <h2 className="font-heading text-xl font-bold text-ink">Related tools</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedCards.map((related) => {
              const Icon = toolIcon(related.icon);
              return (
                <Link
                  key={related.slug}
                  href={`/${related.slug}/`}
                  className="qs-card group flex flex-col gap-3 rounded-2xl border border-border-decorative bg-surface p-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  <span className="qs-card-icon flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary transition-transform duration-200 group-hover:scale-105">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-heading font-semibold text-ink">{related.name}</span>
                    <span className="mt-1 block text-sm text-text-muted">{related.description}</span>
                  </span>
                </Link>
              );
            })}
          </div>
          <Link
            href="/tools/"
            className="mt-5 inline-block text-sm font-semibold text-primary hover:underline"
          >
            View all tools &rarr;
          </Link>
          {guide && (
            <Link
              href={`/guides/${guide.slug}/`}
              className="mt-2 block text-sm font-semibold text-primary hover:underline"
            >
              Guide: {guide.h1} &rarr;
            </Link>
          )}
        </section>
      )}
    </main>
    <FinalCta toolCount={publishedTools().length} />
    </>
  );
}
