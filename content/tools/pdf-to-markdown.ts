import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "pdf-to-markdown",
  title: "PDF to Markdown - Convert a PDF to .md | Quick Sort",
  metaDescription:
    "Convert a PDF file into Markdown, free and right in your browser. Headings and paragraphs come through cleanly - download the .md file or copy the text.",
  h1: "PDF to Markdown",
  intro:
    "Turn a PDF's text into Markdown - one heading per page - ready for a README, a notes app or a static site.",
  quickAnswer:
    "Drop in a PDF and its text is extracted and organized into Markdown with a '## Page N' heading per page, right in your browser. Download the .md file or copy it directly.",
  howTo: [
    "Drag & drop or choose your PDF file.",
    "The text on every page is extracted and formatted as Markdown automatically.",
    "Copy the Markdown or hold to download it as a .md file.",
  ],
  features: [
    "Runs fully in your browser - your PDF is never uploaded anywhere.",
    "Each page gets its own '## Page N' heading, so long documents stay easy to navigate.",
    "A copy button for quick pasting, plus a .md download.",
    "Clearly marks any page with no extractable text instead of silently skipping it.",
  ],
  limits: [
    "Up to 200 pages are processed per PDF.",
    "Keeps text content only - tables, images and exact formatting from the PDF are not reproduced as Markdown syntax.",
    "Up to 50 MB per file.",
  ],
  guideSections: [
    {
      heading: "Why page headings?",
      paragraphs: [
        "Splitting the Markdown into a '## Page N' section per page keeps long PDFs scannable and makes it easy to tell where content came from if you only need part of the document.",
      ],
    },
  ],
  faq: [
    {
      question: "Does it detect headings, bold or lists from the PDF?",
      answer: "No - it extracts plain text per page under a page heading. It doesn't try to guess at the PDF's original formatting as Markdown syntax.",
    },
    {
      question: "What happens on a page with no text?",
      answer: "That page's section is marked as having no extractable text rather than being left blank or skipped.",
    },
    {
      question: "Is my PDF uploaded to a server?",
      answer: "No. Everything happens in your browser using pdf.js - nothing is sent anywhere.",
    },
  ],
};

export default content;
