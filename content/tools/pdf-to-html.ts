import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "pdf-to-html",
  title: "PDF to HTML - Convert a PDF to Simple HTML | Quick Sort",
  metaDescription:
    "Convert a PDF's text into a simple HTML document, free and right in your browser. Download the .html file, or copy the markup directly.",
  h1: "PDF to HTML",
  intro:
    "Turn a PDF's text into a simple, clean HTML document - one section per page - ready to drop into a web page or CMS.",
  quickAnswer:
    "Drop in a PDF and its text is extracted and wrapped in simple HTML, one section per page, right in your browser. Download the .html file or copy the markup directly.",
  howTo: [
    "Drag & drop or choose your PDF file.",
    "The text on every page is extracted and wrapped in HTML automatically.",
    "Copy the markup or hold to download it as an .html file.",
  ],
  features: [
    "Runs fully in your browser - your PDF is never uploaded anywhere.",
    "Produces clean, minimal HTML - a heading per page and a paragraph of text, no clutter.",
    "A copy button for quick pasting, plus an .html download.",
    "Safe against special characters - text is properly HTML-escaped.",
  ],
  limits: [
    "Up to 200 pages are processed per PDF.",
    "Keeps text content only - original layout, images and exact formatting from the PDF are not reproduced.",
    "Up to 50 MB per file.",
  ],
  guideSections: [
    {
      heading: "What the HTML looks like",
      paragraphs: [
        "Each page becomes its own <section> with a page-number heading and a paragraph of that page's text. It's meant as a simple, readable starting point you can restyle, not a pixel-perfect copy of the original PDF layout.",
      ],
    },
  ],
  faq: [
    {
      question: "Does it keep the PDF's original layout?",
      answer: "No - this extracts the text and wraps it in simple HTML sections. Columns, images and exact positioning from the PDF are not preserved.",
    },
    {
      question: "Can I style the resulting HTML?",
      answer: "Yes - it's plain, semantic markup (sections, headings, paragraphs) with no inline styles, so your own CSS applies cleanly.",
    },
    {
      question: "Is my PDF uploaded to a server?",
      answer: "No. Everything happens in your browser using pdf.js - nothing is sent anywhere.",
    },
  ],
};

export default content;
