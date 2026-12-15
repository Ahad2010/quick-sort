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
    "Works on photos, screenshots and scanned documents with clear text.",
  ],
  limits: [
    "English text only.",
    "Works best on clear, well-lit, horizontal text - handwriting and heavily stylized fonts are less reliable.",
    "Up to 50 MB per file.",
    "The first run downloads a small language model, so it may take a few seconds longer than later runs.",
  ],
  guideSections: [
    {
      heading: "Tips for better OCR results",
      paragraphs: [
        "Clear, well-lit photos with the text held straight (not at an angle) and in sharp focus give the most accurate results. A screenshot of digital text almost always reads perfectly, while a blurry or low-contrast photo of printed text can produce mistakes.",
      ],
    },
    {
      heading: "Also works on a scanned PDF page",
      paragraphs: [
        "If a PDF won't give you text with this site's PDF to Text tool, it's almost certainly a scan - a photo of a page with no real text behind it. Save or screenshot that page as an image first, then run it through this tool: it reads the words out of the picture itself, which is exactly the case PDF to Text can't handle.",
      ],
    },
  ],
  faq: [
    {
      question: "Does this work on handwriting?",
      answer: "It can sometimes read neat handwriting, but it's built and tuned for printed text - results on handwriting are less reliable.",
    },
    {
      question: "Is my image uploaded to a server?",
      answer: "No. The text recognition runs entirely on your own device, inside this browser tab - your image is never uploaded anywhere.",
    },
    {
      question: "Why does the first run feel slower?",
      answer: "The first time you use this tool, your browser downloads a small language model needed for recognition. After that, it runs faster since the model is already loaded.",
    },
    {
      question: "Does this support languages other than English?",
      answer: "Not currently - recognition is set up for English text only, so results on other languages won't be reliable.",
    },
    {
      question: "Can I use this on a scanned PDF page instead of a photo?",
      answer: "Yes - save or screenshot the page as an image first, then upload that here. This is the right tool for a scan; PDF to Text only works on PDFs with real, selectable text already in them.",
    },
  ],
};

export default content;
