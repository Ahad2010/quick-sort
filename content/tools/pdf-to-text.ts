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
    "Drop in a PDF and its text is extracted page by page, right in your browser. Copy it straight from the box or download it as a .txt file. A scanned PDF with no real text layer won't have anything to extract.",
  howTo: [
    "Drag & drop or choose your PDF file.",
    "The text on every page is extracted automatically.",
    "Copy the text or hold to download it as a .txt file.",
  ],
  features: [
    "Runs fully in your browser - your PDF is never uploaded anywhere.",
    "Pulls real text, not an image of the page.",
    "A copy button for quick pasting, plus a .txt download.",
    "Pages are joined with clear breaks so the order stays readable.",
  ],
  limits: [
    "Up to 200 pages are processed per PDF.",
    "Works only on PDFs with a real text layer - a scanned page with no text behind it has nothing to extract (see Image to Text for that case).",
    "Up to 50 MB per file.",
  ],
  guideSections: [
    {
      heading: "Why might my PDF have no extractable text?",
      paragraphs: [
        "Some PDFs are just a photo or scan of a page saved as a PDF - there's no actual text behind the image, only pixels. Those need OCR (optical character recognition) to turn the picture of the words into real text, which this tool doesn't do.",
      ],
    },
    {
      heading: "Scanned PDF? Use Image to Text instead",
      paragraphs: [
        "If this tool gives you an empty result, your PDF is almost certainly a scan - a photo of a page saved as a PDF rather than real text. Our Image to Text (OCR) tool reads the words out of an image, including a scanned page, so it's the right tool for that case; this one only ever pulls out text that was already stored as text in the file.",
      ],
    },
  ],
  faq: [
    {
      question: "Why is my output text empty?",
      answer: "That usually means the PDF is a scanned image with no real text layer behind it, so there's nothing to extract directly - try Image to Text (OCR) instead for that case.",
    },
    {
      question: "Does it keep the original formatting?",
      answer: "No - this extracts plain text only, without fonts, columns or layout. Use PDF to HTML if you want the text wrapped in simple markup.",
    },
    {
      question: "Does this work on a scanned PDF, with OCR?",
      answer: "No - this tool only reads text that's already stored in the PDF's text layer. For a scanned or photographed page, use Image to Text (OCR), which reads the words out of the image itself.",
    },
    {
      question: "How many pages can I extract text from?",
      answer: "Up to 200 pages per PDF, each one's text joined together with a clear break so the page order stays readable.",
    },
    {
      question: "Is my PDF uploaded to a server?",
      answer: "No. The text is extracted entirely in your browser using pdf.js - nothing is sent anywhere.",
    },
  ],
};

export default content;
