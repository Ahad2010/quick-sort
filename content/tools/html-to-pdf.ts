import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "html-to-pdf",
  title: "HTML to PDF - Convert HTML to a PDF File | Quick Sort",
  metaDescription:
    "Paste HTML and get a PDF file, free and right in your browser. No upload, no server rendering.",
  h1: "HTML to PDF",
  intro:
    "Paste in HTML and get a clean, readable PDF out - right in your browser, with no server involved.",
  quickAnswer:
    "Paste or upload your HTML and it's converted into a PDF document, right in your browser. Hold to download the result - nothing is uploaded anywhere.",
  howTo: [
    "Paste your HTML into the box, or upload an .html file.",
    "The HTML's text content is converted into a PDF automatically.",
    "Hold the download button to save the PDF.",
  ],
  features: [
    "Runs fully in your browser - your HTML is never uploaded anywhere.",
    "Accepts pasted HTML or an uploaded .html file.",
    "Keeps paragraph breaks from block elements like <p>, <div> and <li> so the text stays readable.",
    "A large, clear hold-to-download button once the PDF is ready.",
  ],
  limits: [
    "Converts text content, not a pixel-perfect render - CSS styling, images and exact layout from the HTML are not reproduced.",
    "Best for text-heavy HTML like articles, emails or notes rather than complex visual pages.",
    "Up to 50 MB of HTML input.",
  ],
  guideSections: [
    {
      heading: "What this tool is good for",
      paragraphs: [
        "It's built for turning text-based HTML - an article, an email, exported notes - into a PDF you can share or archive, not for pixel-matching a styled web page. If you need an exact visual copy of a web page, a browser's own \"Print to PDF\" will capture the full rendered layout instead.",
      ],
    },
  ],
  faq: [
    {
      question: "Will my CSS styling show up in the PDF?",
      answer: "No - this tool extracts the text content from your HTML and lays it out as a plain, readable PDF. Colors, fonts and custom styling from your CSS are not applied.",
    },
    {
      question: "Can I paste a full HTML page, including <head> and <style>?",
      answer: "Yes - only the visible text content is used, so extra markup like <head>, <script> and <style> is simply ignored.",
    },
    {
      question: "Is my HTML uploaded to a server?",
      answer: "No. The conversion happens entirely in your browser - nothing is sent anywhere.",
    },
  ],
};

export default content;
