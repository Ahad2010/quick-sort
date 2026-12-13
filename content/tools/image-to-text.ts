import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "image-to-text",
  title: "Image to Text (OCR) - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Extract text from a photo or scanned image for free, right in your browser, using on-device OCR. Nothing uploads to a server, and no text is stored.",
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
  ],
};

export default content;
