import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "markdown-to-html",
  title: "Markdown to HTML Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert Markdown to HTML for free, right in your browser. Paste your Markdown, get clean HTML, copy or download it.",
  h1: "Markdown to HTML Converter",
  intro: "Paste Markdown and get clean HTML back - instantly, with nothing uploaded anywhere.",
  quickAnswer:
    "Paste your Markdown into the box and select Convert. Your browser renders it into HTML markup, ready to copy or download as a .html file. Nothing leaves your device.",
  howTo: [
    "Paste your Markdown into the input box.",
    "Select Convert to render it into HTML.",
    "Copy the result or download it as a .html file.",
  ],
  features: [
    "Runs fully in your browser - your text is never uploaded anywhere.",
    "Supports headings, bold, italics, links, lists, code blocks and more.",
    "Produces clean, standard HTML markup.",
  ],
  limits: [
    "Produces HTML markup only, without a stylesheet - your own CSS applies the visual design.",
  ],
  guideSections: [
    {
      heading: "What Markdown features are supported",
      paragraphs: [
        "Headings, bold and italic text, links, images, ordered and unordered lists, blockquotes, code blocks and inline code, and tables are all converted to their standard HTML equivalents.",
      ],
    },
  ],
  faq: [
    {
      question: "Will my HTML have any styling applied?",
      answer: "No - this produces plain, semantic HTML markup without any CSS. Your own stylesheet controls how it looks.",
    },
    {
      question: "Is my text uploaded anywhere?",
      answer: "No. The Markdown is rendered entirely in your browser - nothing is sent anywhere.",
    },
  ],
};

export default content;
