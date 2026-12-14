import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "merge-pdf",
  title: "Merge PDF - Combine PDF Files Free Online | Quick Sort",
  metaDescription:
    "Combine multiple PDF files into one PDF, free, right in your browser. Drag to set the page order - no sign up, no watermark, no upload.",
  h1: "Merge PDF",
  intro: "Combine multiple PDF files into a single document, in any order you choose - right in your browser, with nothing uploaded.",
  quickAnswer:
    "Add your PDF files, drag to set the order with the up/down arrows, then select Merge. Your browser combines every page into one PDF, ready to hold-to-download. Nothing is uploaded, no account is needed.",
  howTo: [
    "Add 2 or more PDF files by dragging them in or choosing them from your device.",
    "Use the up/down arrows to set the order the files should appear in.",
    "Select Merge, then hold to download the combined PDF.",
  ],
  features: [
    "Runs fully in your browser - your PDFs are never uploaded anywhere.",
    "Combine up to 3 files into one PDF, in any order.",
    "Keeps every page from each file, in full quality, with no re-compression.",
  ],
  limits: [
    "Up to 3 files per batch, 50 MB per file.",
    "Every page from every file is kept - there's no page-count cap on merging, unlike this site's PDF-to-image and PDF-to-text tools.",
    "Password-protected PDFs aren't supported - remove the password first.",
  ],
  guideSections: [
    {
      heading: "Setting the page order",
      paragraphs: [
        "The files are merged in the order shown in the list, from top to bottom. Use the up and down arrows next to each file to move it before or after another, then merge once the order looks right.",
      ],
    },
  ],
  faq: [
    {
      question: "How many PDFs can I merge at once?",
      answer: "Up to 3 files per batch, up to 50 MB each. Run the tool again for more files afterwards.",
    },
    {
      question: "Can I change the order the files are combined in?",
      answer: "Yes - use the up and down arrows next to each file in the list before merging.",
    },
    {
      question: "Is my PDF uploaded to a server?",
      answer: "No. The files are combined entirely in your browser - nothing is sent anywhere.",
    },
  ],
};

export default content;
