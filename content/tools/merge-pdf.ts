import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "merge-pdf",
  title: "Merge PDF: combine files, free online - Quick Sort",
  metaDescription:
    "Merge PDF files into one, free in your browser, without losing quality. Set the file order yourself - no sign-up, no watermark, no upload.",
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
    {
      heading: "Does merging reduce quality?",
      paragraphs: [
        "No. Merging only re-orders and combines existing pages - it doesn't re-render or re-compress them, so every page keeps the exact resolution, text and images it already had. The merged file's size is close to the sum of the originals, not smaller, since nothing is recompressed to save space.",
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
      question: "Does merging lose any quality?",
      answer: "No - pages are combined as-is, with no re-compression, so text and images in the merged file look exactly like they did in the originals.",
    },
    {
      question: "Can I merge password-protected PDFs?",
      answer: "Not directly - remove the password from each file first, using whichever program applied it, then merge the unlocked files here.",
    },
    {
      question: "Is my PDF uploaded to a server?",
      answer: "No. The files are combined entirely in your browser - nothing is sent anywhere.",
    },
  ],
};

export default content;
