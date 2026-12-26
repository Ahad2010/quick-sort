import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "merge-pdf",
  title: "Merge PDF: combine files, free online - Quick Sort",
  metaDescription:
    "Merge PDF files into one, free in your browser, without losing quality. Set the file order yourself - no sign-up, no watermark, no upload.",
  h1: "Merge PDF",
  intro: "Combine multiple PDF files into a single document, in any order you choose - right in your browser, with nothing uploaded.",
  quickAnswer:
    "Add your PDF files, drag to set the order with the up/down arrows, then select Merge. Your browser copies every page from every file into one new PDF, ready to hold-to-download. Nothing is uploaded, no account is needed.",
  howTo: [
    "Add 2 or more PDF files by dragging them in or choosing them from your device.",
    "Use the up/down arrows to set the order the files should appear in.",
    "Select Merge, then hold to download the combined PDF.",
  ],
  features: [
    "Combine up to 3 PDFs into one, in whatever order you set.",
    "Every page is copied as-is, in full quality, with no re-compression.",
    "Processing happens on your device - your PDFs are never uploaded anywhere.",
  ],
  limits: [
    "Up to 3 files per batch, 50 MB per file.",
    "There's no page-count cap when merging - every page from every file is kept (unlike this site's PDF-to-image and PDF-to-text tools, capped at 200 pages).",
    "Password-protected PDFs aren't supported - remove the password first.",
  ],
  guideSections: [
    {
      heading: "We tested it",
      paragraphs: [
        "We merged a 1-page test PDF (883 bytes) with a 2-page test PDF (1,081 bytes) and got back a single 3-page PDF of 1,312 bytes - smaller than the sum of the two originals (1,964 bytes), because the merged file has only one PDF header and cross-reference table instead of two, not because any page content was dropped. All 3 pages came out in full, in the order the files were added.",
      ],
    },
    {
      heading: "Setting the page order",
      paragraphs: [
        "Files are merged in the order shown in the list, top to bottom. Use the up and down arrows next to each file to move it earlier or later, then merge once the order looks right - there's no drag handle, only the arrows.",
      ],
    },
    {
      heading: "Does merging reduce quality?",
      paragraphs: [
        "No. Merging copies each page's existing content into the new file - it doesn't re-render, re-compress or resize anything. Every page keeps the exact resolution, fonts and images it already had.",
      ],
    },
    {
      heading: "This tool's own limits",
      paragraphs: [
        "Three things are specific to merging, not shared with every PDF tool on this site: there's no page-count ceiling (split and the PDF-to-image/text tools stop at 200 pages, this one doesn't, since copying pages is lighter work than rendering or extracting them); a password-protected PDF fails to load entirely rather than merging the pages it can read; and the output file size tracks the sum of the inputs, not a compressed result - this site has no PDF compressor, so check the source files' size before merging large scans.",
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
      question: "Why is the merged file smaller than the two originals added together?",
      answer:
        "Each source PDF carries its own header and internal file table; the merged PDF has only one. Page content itself isn't recompressed, so the saving comes from that shared overhead, not from lost quality.",
    },
    {
      question: "Can I merge password-protected PDFs?",
      answer: "Not directly - remove the password from each file first, using whichever program applied it, then merge the unlocked files here.",
    },
    {
      question: "What happens if I only add one file?",
      answer: "Nothing to merge - the tool needs at least 2 PDF files before the Merge button will do anything.",
    },
  ],
  updated: "2026-12-25",
};

export default content;
