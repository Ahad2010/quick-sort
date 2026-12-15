import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "pdf-to-markdown",
  title: "PDF to Markdown: convert a PDF to .md - Quick Sort",
  metaDescription:
    "Convert a PDF to a .md file, free in your browser. Clean page headings, ready for a README, notes app or static site - copy or download.",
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
    {
      heading: "Good for a README, notes app or static site",
      paragraphs: [
        "A .md file with clean page headings drops straight into a README, a notes app like Obsidian, or a static site generator - anywhere that reads plain Markdown. It's text-first, so there's nothing to reformat beyond adding your own headings or structure on top if you need it.",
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
      question: "Can I use the result in Obsidian or a static site?",
      answer: "Yes - it's plain Markdown with a heading per page, so it opens cleanly in any Markdown-based notes app, README or static site generator.",
    },
    {
      question: "Does this work on a scanned PDF?",
      answer: "No - it reads the PDF's existing text layer. A scanned page with no text behind it has nothing to extract.",
    },
    {
      question: "Is my PDF uploaded to a server?",
      answer: "No. Everything happens in your browser using pdf.js - nothing is sent anywhere.",
    },
  ],
};

export default content;
