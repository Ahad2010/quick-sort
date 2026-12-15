import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "html-to-pdf",
  title: "HTML to PDF: convert HTML to PDF, free - Quick Sort",
  metaDescription:
    "Convert HTML to PDF with its formatting kept, free in your browser. Load it into an editor, adjust it, then download - no upload needed.",
  h1: "HTML to PDF",
  intro:
    "Paste in HTML, load it into a Word-like editor to check or tweak the formatting, then turn it into a clean PDF with selectable text.",
  quickAnswer:
    "Paste or upload your HTML and select Load into editor. Headings, bold, italic, colors, and lists render as real formatting in a live A4 editor, where you can adjust fonts, colors, alignment and more before converting. Select Convert to PDF to lay it out across as many A4 pages as needed, then download - nothing is uploaded anywhere.",
  howTo: [
    "Paste your HTML into the box, or upload an .html file.",
    "Select Load into editor - the HTML's formatting (headings, bold, italic, colors, lists) carries into a live A4 editor.",
    "Adjust fonts, colors, alignment, or anything else with the same toolbar as Text to PDF, then select Convert to PDF.",
    "Hold the download button to save the PDF.",
  ],
  features: [
    "Runs fully in your browser - your HTML is never uploaded anywhere.",
    "Accepts pasted HTML or an uploaded .html file.",
    "Loads into the same Word-like editor as Text to PDF: headings, bold, italic, text color, highlight and lists carry over as real formatting, not just plain text.",
    "The same formatting toolbar as Text to PDF, so you can adjust the result before converting.",
    "A large, clear hold-to-download button once the PDF is ready.",
  ],
  limits: [
    "Carries over text-level formatting (headings, bold, italic, colors, highlight, lists, alignment), not a pixel-perfect render - page layout, images and advanced CSS from the HTML are not reproduced.",
    "Best for text-heavy HTML like articles, emails or notes rather than complex visual pages.",
    "Up to 50 MB of HTML input.",
  ],
  guideSections: [
    {
      heading: "What this tool is good for",
      paragraphs: [
        "It's built for turning formatted, text-based HTML - an article, an email, exported notes - into an editable document and then a PDF, not for pixel-matching a styled web page. If you need an exact visual copy of a web page, a browser's own \"Print to PDF\" will capture the full rendered layout instead.",
      ],
    },
    {
      heading: "Why you load it into an editor first",
      paragraphs: [
        "Rather than converting straight away, your HTML's formatting - headings, bold, italic, text color, highlight, lists - loads into the same Word-like editor Text to PDF uses, so you can see it, adjust anything that didn't come through quite right, and change fonts, colors or alignment before the PDF is built.",
      ],
    },
  ],
  faq: [
    {
      question: "Will my CSS styling show up in the PDF?",
      answer:
        "Text-level formatting carries over - headings, bold, italic, text color, highlight, lists and alignment - but page layout, custom fonts, images and advanced CSS positioning are not reproduced.",
    },
    {
      question: "Can I adjust the formatting after loading my HTML?",
      answer:
        "Yes - once it's loaded into the editor, use the same toolbar as Text to PDF to change fonts, colors, alignment, line spacing or anything else before converting.",
    },
    {
      question: "Can I paste a full HTML page, including <head> and <style>?",
      answer:
        "Yes - script and style tags are stripped out before loading, so only the visible, formatted content ends up in the editor.",
    },
    {
      question: "Is my HTML uploaded to a server?",
      answer: "No. The conversion happens entirely in your browser - nothing is sent anywhere.",
    },
  ],
};

export default content;
