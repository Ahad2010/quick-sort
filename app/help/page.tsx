import type { Metadata } from "next";
import Link from "next/link";
import JsonLd, { breadcrumb } from "@/components/seo/JsonLd";
import FaqAccordion from "@/components/tools/FaqAccordion";
import { toolIcon } from "@/components/tools/toolIcons";
import { toolsInCategory, newFirst } from "@/tools/registry";
import { toolContentBySlug } from "@/content/tools";
import { categoryContentByCategory } from "@/content/categories";
import { MAX_FILES_PER_BATCH, MAX_FILE_SIZE_MB, MAX_PDF_PAGES } from "@/config/limits";
import type { ToolCategory } from "@/tools/types";

export const metadata: Metadata = {
  title: "Help - File Limits, Privacy and Common Questions | Quick Sort",
  description:
    "Find any Quick Sort tool by category, plus answers to common questions - file limits, privacy, mobile use and download problems.",
  alternates: { canonical: "/help/" },
  openGraph: { url: "/help/" },
};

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

const COMMON_QUESTIONS = [
  {
    question: `How many files can I convert at once, and how big can they be?`,
    answer: `Up to ${MAX_FILES_PER_BATCH} files per batch, each up to ${MAX_FILE_SIZE_MB} MB. A PDF tool also caps out at ${MAX_PDF_PAGES} pages per file. These limits are the same across every tool on the site, and each tool page states them again next to its own upload box.`,
  },
  {
    question: "Are my files uploaded anywhere?",
    answer:
      "No. Every tool reads, converts and re-encodes your file using your own browser - nothing you add to a tool is ever sent to a server. The one exception on this whole site is the contact form, which only sends the message you type, never a file.",
  },
  {
    question: "Do the tools work on my phone?",
    answer:
      "Yes - every tool works in a mobile browser the same way it does on desktop, with no app to install. Very large files or long PDFs can be slower on an older phone, since the conversion runs using your device's own memory and processor.",
  },
  {
    question: "My download didn't start, or the file looks wrong - what do I do?",
    answer:
      "Check that your browser allows downloads from this site (some browsers ask the first time). If you converted several files, they come back as one ZIP - look for that instead of separate files. If a result still looks wrong, open Contact and describe what happened; we never see your file, so the more detail you give, the easier it is to help.",
  },
  {
    question: "Why does a tool say my file isn't supported?",
    answer:
      "Every tool checks the file's real content, not just its name or extension, before converting - a renamed file won't trick it. If a genuinely supported file type is rejected, that's a bug - please report it on Contact.",
  },
  {
    question: "Is there a paid plan or account?",
    answer: "No. Every tool on this site is free, with no sign-up and no account.",
  },
];

export default function HelpPage() {
  const jsonLd = [
    breadcrumb("Help", "/help/"),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: COMMON_QUESTIONS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ];

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-4 py-12 sm:px-6 sm:py-16">
      <JsonLd data={jsonLd} />
      <nav aria-label="Breadcrumb" className="text-sm text-text-muted">
        <Link href="/" className="hover:text-primary">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink">Help</span>
      </nav>

      <div className="flex flex-col items-center gap-3 text-center">
        <h1 className="font-heading text-3xl font-extrabold text-ink sm:text-4xl">Help</h1>
        <p className="max-w-xl text-text-muted">
          Every tool, grouped by category, and answers to the questions people ask most.
        </p>
      </div>

      <section className="flex flex-col gap-10">
        {CATEGORIES.map((category) => {
          const tools = newFirst(toolsInCategory(category));
          if (tools.length === 0) return null;
          const hub = categoryContentByCategory(category);
          const accentText = CATEGORY_ACCENT_TEXT[category];
          const accentBg = CATEGORY_ACCENT_BG[category];
          return (
            <div key={category}>
              <div className="mb-4 flex items-baseline justify-between gap-3">
                <h2 className={`font-heading text-xl font-bold ${accentText}`}>{hub?.h1 ?? category}</h2>
                {hub && (
                  <Link href={`/tools/${category}/`} className="text-sm font-semibold text-primary hover:underline">
                    View hub &rarr;
                  </Link>
                )}
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {tools.map((tool) => {
                  const Icon = toolIcon(tool.icon);
                  const intro = toolContentBySlug(tool.slug)?.intro ?? "";
                  return (
                    <Link
                      key={tool.slug}
                      href={`/${tool.slug}/`}
                      className="qs-card flex items-start gap-3 rounded-xl border border-border-decorative bg-surface p-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                    >
                      <span className={`qs-card-icon flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${accentBg} ${accentText}`}>
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block font-heading text-sm font-semibold text-ink">{tool.name}</span>
                        <span className="mt-0.5 block text-xs text-text-muted">{intro}</span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>

      <section>
        <h2 className="text-center font-heading text-2xl font-bold text-ink">Common questions</h2>
        <div className="mx-auto mt-6 max-w-2xl">
          <FaqAccordion items={COMMON_QUESTIONS} />
        </div>
      </section>
    </main>
  );
}
