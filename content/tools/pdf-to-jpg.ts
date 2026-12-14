import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "pdf-to-jpg",
  title: "PDF to JPG - Convert Each Page to an Image | Quick Sort",
  metaDescription:
    "Convert a PDF into JPG images, one per page, free and right in your browser. Download each page alone, or all of them as one ZIP file.",
  h1: "PDF to JPG",
  intro:
    "Turn each page of a PDF into its own JPG image, right in your browser. Download pages one at a time, or all together as a ZIP.",
  quickAnswer:
    "Drop in a PDF and every page is rendered as its own JPG image. One page gives you a single download; more than one page also gets a ZIP of all of them. Nothing is uploaded - the PDF is rendered entirely in your browser.",
  howTo: [
    "Drag & drop or choose your PDF file.",
    "Each page is converted to a JPG automatically.",
    "Hold to download a single page, or the whole ZIP for a multi-page PDF.",
  ],
  features: [
    "Runs fully in your browser - your PDF is never uploaded anywhere.",
    "Every page becomes its own JPG image, at 2x resolution for a sharp result.",
    "A ZIP download when the PDF has more than one page.",
  ],
  limits: [
    "Up to 200 pages are processed per PDF.",
    "A scanned or image-only PDF still converts fine (it's rendered as a picture either way).",
    "Up to 50 MB per file.",
  ],
  guideSections: [
    {
      heading: "How the conversion works",
      paragraphs: [
        "Each page of the PDF is rendered onto a canvas at twice its normal size (for a sharper result than a 1:1 render), then saved as a JPG image - the same way a PDF viewer draws a page on screen, just captured as a picture instead of shown on a page.",
      ],
    },
  ],
  faq: [
    {
      question: "Can I convert just one page?",
      answer: "The tool converts every page - for a single page you want, split that page out of the PDF first, or simply download that one JPG from the results and ignore the rest.",
    },
    {
      question: "Why is the JPG bigger than I expected?",
      answer: "Pages are rendered at 2x resolution for sharpness, which produces a larger image than the PDF's own point size - crop or resize it afterward if you need an exact size.",
    },
    {
      question: "Is my PDF uploaded to a server?",
      answer: "No. Every page is rendered entirely in your browser using pdf.js - nothing is sent anywhere.",
    },
  ],
};

export default content;
