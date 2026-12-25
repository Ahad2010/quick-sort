import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "image-to-text",
  title: "Image to Text (OCR): free, in your browser - Quick Sort",
  metaDescription:
    "Extract text from a photo or scanned image free, using on-device OCR in your browser. English text only - nothing uploads to a server.",
  h1: "Image to Text (OCR)",
  intro: "Upload a photo or screenshot and get the text inside it - extracted right in your browser using OCR.",
  quickAnswer:
    "Upload an image and select Extract Text. Your browser runs on-device optical character recognition and shows you the text it finds, ready to copy. Nothing is uploaded, no account is needed.",
  howTo: [
    "Choose your image or drag it into the box.",
    "Select Extract Text and wait while it reads the image.",
    "Copy the extracted text.",
  ],
  features: [
    "Runs fully in your browser - your image is never uploaded to a server for processing.",
    "Shows live progress while reading the image.",
    "Accepts photos, screenshots and pictures of scanned pages.",
  ],
  limits: [
    "English text only.",
    "Up to 50 MB per file.",
    "The first run downloads an English language data file before it can read anything.",
  ],
  guideSections: [
    {
      heading: "What's actually running",
      paragraphs: [
        "This tool runs Tesseract.js, an open-source OCR engine, as a WebAssembly worker inside your browser tab. There is no server API behind it. On first use it downloads an English language data file from a public CDN (jsDelivr). Your image itself is not sent with that request.",
      ],
    },
    {
      heading: "Also works on a scanned PDF page",
      paragraphs: [
        "If a PDF won't give you text with this site's PDF to Text tool, it may be a scan - a photo of a page with no real text behind it. Save or screenshot that page as an image first, then run it through this tool, which reads from the picture itself.",
      ],
    },
  ],
  faq: [
    {
      question: "Is my image uploaded to a server?",
      answer: "No. The text recognition runs entirely on your own device, inside this browser tab - your image is never uploaded anywhere.",
    },
    {
      question: "Why does the first run need a download?",
      answer: "The OCR engine needs an English language data file before it can recognise anything, and it fetches that the first time you use the tool.",
    },
    {
      question: "Does this support languages other than English?",
      answer: "Not currently - recognition is set up for English text only.",
    },
    {
      question: "Can I use this on a scanned PDF page instead of a photo?",
      answer: "Yes - save or screenshot the page as an image first, then upload that here. PDF to Text only works on PDFs with real, selectable text already in them.",
    },
    {
      question: "What OCR software does this use?",
      answer: "Tesseract.js, an open-source text-recognition engine that runs in your browser tab.",
    },
  ],
  updated: "2026-12-25",
};

export default content;
