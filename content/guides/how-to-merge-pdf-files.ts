import type { GuideContent } from "./types";

const content: GuideContent = {
  slug: "how-to-merge-pdf-files",
  title: "Merge PDF Files: a free, in-browser guide - Quick Sort",
  metaDescription:
    "Combine multiple PDF files into one, free and in your browser - set the order, merge, and download. No sign-up, no upload, no watermark.",
  h1: "How to Merge PDF Files",
  summary: "Combine up to 3 PDFs into one, in the page order you choose, free and in your browser.",
  quickAnswer:
    "Open Merge PDF, add up to 3 PDF files, drag them into the order you want with the up/down arrows, then select Merge. Your browser combines every page from every file into one PDF, with nothing uploaded and no watermark added.",
  steps: [
    "Open Merge PDF and add 2 or 3 PDF files by dragging them in or choosing them from your device.",
    "Use the up/down arrows next to each file to set the order they should appear in the final PDF.",
    "Select Merge, wait for the short, on-device processing step, then hold to download the combined PDF.",
    "If you have more than 3 files, merge the first 3, then merge that result with the rest in a second pass.",
  ],
  tools: ["merge-pdf", "split-pdf", "image-to-pdf"],
  faq: [
    {
      question: "How many PDFs can I merge at once?",
      answer: "Up to 3 files per batch, each up to 50 MB. For more files, merge in a few passes.",
    },
    {
      question: "Will merging lose any pages or quality?",
      answer: "No. Every page from every file is kept in full, in the order you set, with no re-compression - we tested a 1-page and a 2-page PDF merged together and got all 3 pages back, in order.",
    },
    {
      question: "Can I later split the merged file back apart?",
      answer:
        "Yes - Split PDF turns every page of any PDF, including a merged one, into its own single-page PDF.",
    },
    {
      question: "Does merging work with password-protected PDFs?",
      answer: "Not yet - remove the password from each file first, then merge.",
    },
  ],
  relatedGuide: "how-to-turn-photos-into-one-pdf",
  updated: "2026-12-25",
};

export default content;
