import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "text-to-word",
  title: "Text to Word Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert plain text to a Word .docx document for free, right in your browser. Keeps your line breaks and paragraphs. Nothing uploads to a server.",
  h1: "Text to Word Converter",
  intro: "Paste or upload plain text and get a real Word .docx document - instantly, with nothing uploaded anywhere.",
  quickAnswer:
    "Paste your text or upload a .txt file, then select Convert to Word. Your browser builds a genuine .docx document, split into paragraphs, ready to hold-to-download. Nothing is uploaded, no account is needed.",
  howTo: [
    "Paste your text into the box, or upload a .txt file.",
    "Select Convert to Word.",
    "Hold the download button to save the .docx file.",
  ],
  features: [
    "Runs fully in your browser - your text is never uploaded anywhere.",
    "Produces a genuine .docx file that opens correctly in Word, Google Docs and LibreOffice.",
    "Blank lines become new paragraphs, keeping the structure readable.",
  ],
  limits: [
    "Produces plain paragraphs only - no headings, bold text or other formatting is added automatically.",
    "Up to 50 MB of text input.",
  ],
  guideSections: [
    {
      heading: "What this tool is good for",
      paragraphs: [
        "It's built for turning plain notes or exported text into a real Word document quickly, without opening a desktop app - useful for a draft you'll format further, or for sharing plain text in a format a reader expects as a Word file.",
      ],
    },
  ],
  faq: [
    {
      question: "Will my Word document have any special formatting?",
      answer: "No - it's plain paragraphs, split wherever there's a blank line in your text. You can add formatting afterwards in Word or Google Docs.",
    },
    {
      question: "Is my text uploaded anywhere?",
      answer: "No. The document is built entirely in your browser - nothing is sent anywhere.",
    },
  ],
};

export default content;
