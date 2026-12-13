import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "html-to-image",
  title: "HTML to Image Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert HTML to a PNG image for free, right in your browser. Paste your HTML, get a real rendered image, download it.",
  h1: "HTML to Image Converter",
  intro: "Paste HTML and get a real, rendered PNG image back - instantly, with nothing uploaded anywhere.",
  quickAnswer:
    "Paste your HTML into the box and select Convert to Image. Your browser renders it visually and captures it as a PNG, ready to hold-to-download. Nothing leaves your device.",
  howTo: [
    "Paste your HTML into the input box.",
    "Select Convert to Image to render it.",
    "Hold to download the resulting PNG.",
  ],
  features: [
    "Runs fully in your browser - your HTML is never uploaded anywhere.",
    "Captures a real visual render of the HTML, including basic inline and embedded CSS.",
    "Produces a standard PNG image.",
  ],
  limits: [
    "Rendering happens in a plain browser container - fonts, external stylesheets and some advanced CSS may not render exactly as they would with full page context.",
    "Best for self-contained HTML snippets with inline styling.",
  ],
  guideSections: [
    {
      heading: "What renders best here",
      paragraphs: [
        "HTML with inline styles, or a <style> block included in the pasted snippet, renders most reliably. External stylesheets and web fonts that aren't already loaded in the browser may not appear in the captured image.",
      ],
    },
  ],
  faq: [
    {
      question: "Will external CSS files or fonts show up?",
      answer: "Not reliably - this renders the HTML in isolation. Inline styles or a <style> block included in your pasted HTML work best.",
    },
    {
      question: "Is my HTML uploaded anywhere?",
      answer: "No. The rendering happens entirely in your browser - nothing is sent anywhere.",
    },
  ],
};

export default content;
