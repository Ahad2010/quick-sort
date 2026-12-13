import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "html-to-txt",
  title: "HTML to TXT Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert HTML to plain text for free, right in your browser. Paste your markup, get readable text with the tags stripped out, then copy or download it.",
  h1: "HTML to TXT Converter",
  intro: "Paste HTML and get the plain, readable text back - instantly, with nothing uploaded anywhere.",
  quickAnswer:
    "Paste your HTML into the box and select Convert. Your browser strips the markup down to plain text, keeping paragraph breaks, ready to copy or download as a .txt file. Nothing leaves your device.",
  howTo: [
    "Paste your HTML into the input box.",
    "Select Convert to extract the plain text.",
    "Copy the result or download it as a .txt file.",
  ],
  features: [
    "Runs fully in your browser - your HTML is never uploaded anywhere.",
    "Keeps paragraph and line breaks from block elements, so the text stays readable.",
    "Ignores <script> and <style> content, keeping only visible text.",
  ],
  limits: [
    "Strips all markup, links and styling - only the visible text content remains.",
  ],
  guideSections: [
    {
      heading: "What gets kept and what doesn't",
      paragraphs: [
        "Visible text content is kept, with paragraph breaks preserved at block elements like <p>, <div> and <li>. Tags themselves, inline styling, and the contents of <script> and <style> elements are all discarded.",
      ],
    },
  ],
  faq: [
    {
      question: "Does it keep links or formatting?",
      answer: "No - only the visible text is kept. Links, bold/italic styling and other markup are removed.",
    },
    {
      question: "Is my HTML uploaded anywhere?",
      answer: "No. The conversion happens entirely in your browser - nothing is sent anywhere.",
    },
  ],
};

export default content;
