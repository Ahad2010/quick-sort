import type { CategoryContent } from "./types";

const content: CategoryContent = {
  category: "pdf",
  title: "PDF Tools - Convert, Merge and Split PDF Free | Quick Sort",
  metaDescription:
    "Turn images, text, Markdown or HTML into a PDF, pull pages back out as images or text, and merge or split PDF files - free, right in your browser.",
  h1: "PDF Tools",
  intro:
    "Thirteen free PDF tools that run entirely in your browser: turn a photo, text file, Markdown note or HTML page into a PDF, pull the pages back out as images, text or Markdown, or combine and split PDF files. Nothing you open here is ever uploaded to a server.",
  problemSections: [
    {
      heading: "You have a photo, document or note and need a PDF",
      paragraph:
        "If you're starting from a photo, pick the tool that matches the format - JPG to PDF or PNG to PDF for a single image, or Image to PDF when your files are mixed or you'd rather not think about the format. Writing from scratch, use Text to PDF for plain notes, Markdown to PDF when your text already has headings and lists, or HTML to PDF for a page you've built or copied.",
      tools: ["jpg-to-pdf", "png-to-pdf", "image-to-pdf", "text-to-pdf", "markdown-to-pdf", "html-to-pdf"],
    },
    {
      heading: "You need to get content back out of a PDF",
      paragraph:
        "Need the pages as pictures to drop into a slide deck or a chat? Use PDF to JPG or PDF to PNG. Need the words themselves - to paste into an email, index for search, or edit as a webpage - use PDF to Text, PDF to HTML or PDF to Markdown depending on how much formatting you want to keep.",
      tools: ["pdf-to-jpg", "pdf-to-png", "pdf-to-text", "pdf-to-html", "pdf-to-markdown"],
    },
    {
      heading: "You're combining or breaking apart PDF files",
      paragraph:
        "Merge PDF stitches up to 3 PDF files together in the order you set, keeping every page from every file with no page-count limit. Split PDF goes the other way: it turns every page of one PDF into its own single-page PDF file, downloadable one at a time or together as a ZIP.",
      tools: ["merge-pdf", "split-pdf"],
    },
  ],
  faq: [
    {
      question: "Which Quick Sort tool turns a scanned PDF into editable text?",
      answer:
        "PDF to Text pulls the text layer straight out of a PDF - fast, but it only reads text that's already selectable in the PDF, not text inside a scanned image. For a PDF made of scanned photos, use PDF to JPG first, then Image to Text (OCR) on the result.",
    },
    {
      question: "Can I merge several PDFs and then split the result back apart later?",
      answer:
        "Yes. Merge PDF combines up to 3 files in the page order you choose, and Split PDF can then turn every page of that merged file - or any other PDF - into its own single-page PDF whenever you need to.",
    },
    {
      question: "How big a PDF can I use with these tools?",
      answer:
        "Each file can be up to 50 MB, and up to 3 files at once where a tool supports batches. PDF to JPG, PDF to PNG, PDF to Text, PDF to HTML and PDF to Markdown process up to 200 pages per file; Merge PDF has no page-count cap of its own.",
    },
    {
      question: "Is my PDF uploaded to a server when I use these tools?",
      answer:
        "No. Every PDF tool on this page runs the conversion in your browser using JavaScript libraries, so the file itself never leaves your device while you convert, merge or split it.",
    },
  ],
  updated: "2026-12-14",
};

export default content;
