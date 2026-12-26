import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "split-pdf",
  title: "Split PDF: separate pages, free online - Quick Sort",
  metaDescription:
    "Split a PDF into separate pages, free in your browser, no software to install. Works on PDFs up to 200 pages - no sign-up, no watermark.",
  h1: "Split PDF",
  intro: "Turn every page of a PDF into its own single-page PDF file - right in your browser, with nothing uploaded.",
  quickAnswer:
    "Upload your PDF and select Split PDF. Your browser creates one single-page PDF per page, then lets you download each page separately or all of them together as a ZIP. Nothing is uploaded, no account is needed.",
  howTo: [
    "Choose your PDF file or drag it into the box.",
    "Select Split PDF to separate every page.",
    "Download an individual page, or hold to download the ZIP of all pages.",
  ],
  features: [
    "Every page becomes its own single-page PDF, in full quality.",
    "Download one page at a time, or everything together as a ZIP.",
    "Processing happens on your device - your PDF is never uploaded anywhere.",
  ],
  limits: [
    "Up to 200 pages are processed per PDF.",
    "A one-page PDF has nothing to split - the tool refuses rather than producing a single, identical copy.",
    "Up to 50 MB per file.",
  ],
  comparisonTable: {
    caption: "Split PDF compared with Merge PDF",
    columns: ["Aspect", "Split PDF", "Merge PDF"],
    rows: [
      { label: "Direction", values: ["One PDF in, many out", "Several PDFs in, one out"] },
      { label: "Page cap", values: ["Up to 200 pages read", "No cap - every page is copied"] },
      { label: "Typical use", values: ["Send only one page of a longer document", "Combine scans or chapters into one file"] },
    ],
  },
  guideSections: [
    {
      heading: "We tested it",
      paragraphs: [
        "We split a real 3-page test PDF (1,274 bytes). Each of the 3 resulting single-page files came out at 858-859 bytes, for 2,576 bytes total across all three downloads - more than the original, since each split-out page now carries its own full PDF header and file table instead of sharing one with its neighbours.",
      ],
    },
    {
      heading: "Why split a PDF into separate pages",
      paragraphs: [
        "Splitting is useful when only certain pages of a longer document are needed - a signed page, a specific form, or a chapter - without sending the whole file to someone who only needs one part of it.",
      ],
    },
    {
      heading: "This tool's own limits",
      paragraphs: [
        "Two things only apply here, not to merging: a PDF over 200 pages is read only up to that page, so anything past page 200 isn't split out (merge, by contrast, has no page cap); and a single-page PDF is rejected outright, since there would be nothing to separate.",
      ],
    },
    {
      heading: "No software to install",
      paragraphs: [
        "Everything happens in this browser tab: no desktop program, no browser extension, and no account. Open the page, add the PDF, and the split pages are ready to download a few seconds later.",
      ],
    },
  ],
  faq: [
    {
      question: "Can I download just one page instead of all of them?",
      answer: "Yes - each page gets its own download button, so you only need to save the ones you want.",
    },
    {
      question: "What happens to a one-page PDF?",
      answer: "The tool won't split it - there's only one page, so a single-page PDF is already as separated as it can be.",
    },
    {
      question: "Why are the split-out files bigger in total than my original PDF?",
      answer: "Each page becomes its own complete PDF file, with its own header and file table. In our own test, a 1,274-byte 3-page PDF split into 3 files of roughly 858 bytes each.",
    },
    {
      question: "Can I split a password-protected PDF?",
      answer: "Not directly - remove the password first, using whichever program applied it, then split the unlocked file here.",
    },
    {
      question: "How many pages of a long PDF will this handle?",
      answer: "Up to 200 pages. Anything past that isn't read or split out - that cap matches this site's other PDF-reading tools, but not Merge PDF, which has none.",
    },
  ],
  updated: "2026-12-25",
};

export default content;
