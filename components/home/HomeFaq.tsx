import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import FaqAccordion from "@/components/tools/FaqAccordion";
import { MAX_FILES_PER_BATCH, MAX_FILE_SIZE_MB, MAX_PDF_PAGES } from "@/config/limits";
import { SectionHeading } from "./Reveal";

export const HOME_FAQS: { question: string; answer: string }[] = [
  {
    question: "Is Quick Sort really free?",
    answer: "Yes. Every tool on the site is free to use, with no sign-up, no trial and no watermark on your files.",
  },
  {
    question: "Are my files uploaded anywhere?",
    answer:
      "No. Each tool runs inside your own browser, so the file is read and converted on your device. It isn't sent to our servers or anyone else's.",
  },
  {
    question: "How many files can I convert at once?",
    answer: `Up to ${MAX_FILES_PER_BATCH} files per batch, each up to ${MAX_FILE_SIZE_MB} MB. PDF tools handle up to ${MAX_PDF_PAGES} pages per file.`,
  },
  {
    question: "Do I need to create an account?",
    answer: "No. There's nothing to sign up for - open a tool, add your file and download the result.",
  },
  {
    question: "Does it work on my phone?",
    answer:
      "Yes. The tools work in modern browsers on phones, tablets and computers. Very large files can take a little longer on older phones, because your own device does the work.",
  },
  {
    question: "Why does a big file take a few seconds?",
    answer:
      "Because the work happens on your device instead of a server. Bigger files and older devices simply need a moment longer - you'll see a progress state while it runs.",
  },
  {
    question: "The tool I need isn't here. What can I do?",
    answer: "Tell us on the contact page which formats you need, and we'll look at adding it to the toolbox.",
  },
];

/** Home FAQ (docs/PRD.md section 13): same accordion and layout as the contact page's FAQ. */
export default function HomeFaq() {
  return (
    <section aria-labelledby="faq-h" className="mx-auto w-full max-w-[1320px] px-4 py-16 sm:px-6 sm:py-24">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16">
        <div className="flex flex-col gap-8 lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="faq-h"
            align="left"
            eyebrow="FAQ"
            title="Questions, answered."
            intro="Safety, limits, cost and mobile - the things people ask before they drop in a file."
          />
          <div className="flex items-center gap-4 rounded-3xl border border-border-decorative bg-surface p-5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary">
              <MessageCircle className="h-6 w-6" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-heading font-bold text-ink">Still have a question?</p>
              <p className="text-sm text-text-muted">A real person reads every message.</p>
            </div>
            <Link
              href="/contact/"
              aria-label="Contact us"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-white transition-colors hover:bg-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <FaqAccordion items={HOME_FAQS} />
      </div>
    </section>
  );
}
