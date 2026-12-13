import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "txt-to-html",
  title: "TXT to HTML Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert plain text to HTML for free, right in your browser. Paste your text, get clean HTML paragraphs, copy or download it.",
  h1: "TXT to HTML Converter",
  intro: "Paste plain text and get it wrapped in clean HTML paragraphs - instantly, with nothing uploaded anywhere.",
  quickAnswer:
    "Paste your text into the box and select Convert. Your browser wraps each paragraph in HTML, ready to copy or download as a .html file. Nothing leaves your device.",
  howTo: [
    "Paste your plain text into the input box.",
    "Select Convert to wrap it in HTML paragraphs.",
    "Copy the result or download it as a .html file.",
  ],
  features: [
    "Runs fully in your browser - your text is never uploaded anywhere.",
    "Blank lines become new paragraphs, keeping the structure readable.",
    "Special characters are safely escaped so the markup stays valid.",
  ],
  limits: [
    "Produces plain paragraph HTML without any styling - your own CSS controls the look.",
  ],
  guideSections: [
    {
      heading: "How paragraphs are detected",
      paragraphs: [
        "A blank line in your text marks the end of one paragraph and the start of the next; a single line break within a paragraph becomes a <br> tag rather than a new paragraph.",
      ],
    },
  ],
  faq: [
    {
      question: "How are my paragraphs detected?",
      answer: "A blank line between lines of text marks a new paragraph - single line breaks within a paragraph become <br> tags instead.",
    },
    {
      question: "Is my text uploaded anywhere?",
      answer: "No. The conversion happens entirely in your browser - nothing is sent anywhere.",
    },
  ],
};

export default content;
