import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "pdf-to-text",
  title: "PDF to Text: extract text from a PDF - Quick Sort",
  metaDescription:
    "Extract text from a PDF free, right in your browser. Copy it or download a .txt file - works on real text PDFs, not scanned images.",
  h1: "PDF to Text",
  intro:
    "Extract the plain text from a PDF - no formatting, just the words - ready to copy, search or paste into another document.",
  quickAnswer:
    "Drop in a PDF and its text is pulled out page by page, right in your browser, using the same pdf.js engine behind Firefox's built-in PDF viewer. Copy it straight from the box or download it as a .txt file. A scanned PDF with no real text layer won't have anything to extract - see Image to Text for that case.",
  howTo: [
    "Drag & drop or choose your PDF file.",
    "The text on every page is extracted automatically.",
    "Copy the text or hold to download it as a .txt file.",
  ],
  features: [
    "Pulls real text out of the file, not a picture of the page.",
    "Joins multi-line sentences back into readable runs of text, per page.",
    "A copy button for quick pasting, plus a .txt download.",
  ],
  limits: [
    "Up to 200 pages are processed per PDF.",
    "Works only on PDFs with a real text layer - a scanned page with no text behind it throws an error with nothing to extract.",
    "Column layouts, tables and multi-line paragraphs come out as one run of text per page, not preserved as columns or rows.",
  ],
  guideSections: [
    {
      heading: "We tested it",
      paragraphs: [
        "We ran a real 2-page PDF (1,109 bytes) with the sentences \"Hello from page one.\" and \"Hello from page two, with numbers 12345.\" through this tool. The result: 62 characters of clean text, the two sentences joined with a blank line between them, in the same order as the pages - no missing words, no stray formatting characters.",
      ],
    },
    {
      heading: "Why might my PDF have no extractable text?",
      paragraphs: [
        "Some PDFs are just a photo or scan of a page saved as a PDF - there's no actual text behind the image, only pixels. Those need OCR (optical character recognition) to turn the picture of the words into real text, which this tool doesn't do.",
      ],
    },
    {
      heading: "Scanned PDF? Use Image to Text instead",
      paragraphs: [
        "If this tool gives you an empty-result error, your PDF is almost certainly a scan. Our [Image to Text](/image-to-text/) (OCR) tool reads the words out of an image, including a scanned page saved as an image first, so it's the right tool for that case.",
      ],
    },
    {
      heading: "This tool's own limits",
      paragraphs: [
        "Two things set this apart from PDF to HTML, which shares the same page-reading step: this one strips out all structure and joins each page's words into one plain run of text, while HTML wraps the same per-page text in a heading and paragraph tag; and the 200-page cap here applies to how many pages get their text pulled, not to file size directly - a 50 MB file with 400 pages still only yields the first 200.",
      ],
    },
  ],
  faq: [
    {
      question: "Why is my output text empty?",
      answer: "That usually means the PDF is a scanned image with no real text layer behind it, so there's nothing to extract directly - try Image to Text (OCR) instead for that case.",
    },
    {
      question: "Does it keep the original formatting, like columns or tables?",
      answer: "No - each page comes out as one run of plain text, with no columns, tables or font information. Use PDF to HTML if you want that text wrapped in simple per-page markup instead.",
    },
    {
      question: "What did a real test file look like after conversion?",
      answer: "A 2-page, 1,109-byte sample PDF came back as 62 characters of plain text, the two pages' sentences separated by a blank line, in page order.",
    },
    {
      question: "How many pages can I extract text from?",
      answer: "Up to 200 pages per PDF. A longer file still opens, but only the first 200 pages' text is pulled out.",
    },
    {
      question: "Which PDF-reading engine does this use?",
      answer: "pdf.js, the same open-source engine Firefox uses for its built-in PDF viewer - it reads the PDF's own text layer, it doesn't scan the page visually.",
    },
  ],
  updated: "2026-12-25",
};

export default content;
