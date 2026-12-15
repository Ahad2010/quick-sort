import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "pdf-to-png",
  title: "PDF to PNG: convert pages to images - Quick Sort",
  metaDescription:
    "Convert a PDF to sharp, 2x-resolution PNG images, one per page, free in your browser. Sharper than JPG for text and diagrams - no upload.",
  h1: "PDF to PNG",
  intro:
    "Turn each page of a PDF into its own PNG image, right in your browser - PNG's lossless compression keeps text, lines and diagrams sharper than JPG.",
  quickAnswer:
    "Drop in a PDF and every page is rendered as its own PNG image. One page gives you a single download; more than one page also gets a ZIP of all of them. Nothing is uploaded - the PDF is rendered entirely in your browser.",
  howTo: [
    "Drag & drop or choose your PDF file.",
    "Each page is converted to a PNG automatically.",
    "Hold to download a single page, or the whole ZIP for a multi-page PDF.",
  ],
  features: [
    "Runs fully in your browser - your PDF is never uploaded anywhere.",
    "Every page becomes its own PNG image, at 2x resolution for a sharp result.",
    "PNG's lossless compression keeps sharp text and lines cleaner than JPG.",
    "A ZIP download when the PDF has more than one page.",
  ],
  limits: [
    "Up to 200 pages are processed per PDF.",
    "PNG files are usually larger than JPG for the same page - use PDF to JPG instead if file size matters more than crispness.",
    "Up to 50 MB per file.",
  ],
  guideSections: [
    {
      heading: "PNG or JPG?",
      paragraphs: [
        "PNG is lossless, so sharp text, thin lines and diagrams stay crisp with no compression artifacts - better for a document you'll zoom into or print. JPG compresses more, giving a smaller file, which suits photos or pages where file size matters more than pixel-perfect sharpness.",
      ],
    },
    {
      heading: "A note on transparency",
      paragraphs: [
        "A PDF page itself has no transparency to keep - it's always a solid, opaque page, so every PNG comes out with a normal white (or whatever colour the page is) background, the same as the JPG version. PNG's advantage here is sharper text and lines, not a transparent background.",
      ],
    },
  ],
  faq: [
    {
      question: "Why choose PNG over JPG for a PDF page?",
      answer: "PNG has no compression artifacts, so text and fine lines stay sharp - a good fit for documents, diagrams and screenshots rather than photos.",
    },
    {
      question: "Can I convert just one page?",
      answer: "The tool converts every page - download just the one PNG you need from the results and ignore the rest.",
    },
    {
      question: "Will the PNG have a transparent background?",
      answer: "No - a PDF page is always opaque, so the PNG comes out with a solid background just like the JPG version would, just with sharper, lossless detail.",
    },
    {
      question: "How many pages can I convert at once?",
      answer: "Up to 200 pages per PDF, each one rendered as its own PNG and bundled into a ZIP if there's more than one.",
    },
    {
      question: "Is my PDF uploaded to a server?",
      answer: "No. Every page is rendered entirely in your browser using pdf.js - nothing is sent anywhere.",
    },
  ],
};

export default content;
