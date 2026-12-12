import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "markdown-to-pdf",
  title: "Markdown to PDF Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Turn Markdown into a formatted PDF, free, right in your browser. Headings and lists keep their structure - nothing is uploaded.",
  h1: "Markdown to PDF Converter",
  intro:
    "Turn Markdown into a readable PDF, with headings and lists kept structured. Paste your Markdown or upload a .md file, convert, and download.",
  quickAnswer:
    "Paste your Markdown into the box, or upload a .md file, then select Convert to PDF. Your browser reads each line, turns # headings into larger bold text and - or * list items into bullet points, strips bold/italic/link markup down to plain readable text, and lays everything out across as many pages as it needs.",
  howTo: [
    "Paste your Markdown into the box, or click \"Upload a file instead\" to load a .md file.",
    "Select Convert to PDF - headings and list items keep their structure in the result.",
    "Download the finished PDF.",
  ],
  features: [
    "Runs fully in your browser - your Markdown is never uploaded anywhere.",
    "Headings (# through ######) render larger and bold, in a visible hierarchy.",
    "List items (- * +) render as bullet points.",
    "Produces a real, selectable-text PDF, not an image of your document.",
    "Optional color panel: set the body text, main heading, other heading, and page background colors before converting.",
  ],
  limits: [
    "This is a structural reader, not a full CommonMark renderer - tables, nested lists, code blocks, and images aren't laid out specially.",
    "Bold, italic, inline code, and link markup are stripped down to plain text rather than styled.",
    "Supports basic Latin text - unusual symbols or non-Latin scripts may show as a \"?\".",
  ],
  guideSections: [
    {
      heading: "What this tool actually keeps from your Markdown",
      paragraphs: [
        "This isn't a full CommonMark renderer - it's a line-by-line reader that recognises the structure that matters most for a readable document: headings (marked with one to six # characters) become larger, bold text, and list items (starting with -, *, or +) become bullet points. Everything else is treated as a plain paragraph.",
      ],
    },
    {
      heading: "What happens to bold, italic, and links",
      paragraphs: [
        "Inline markup like **bold**, *italic*, `code`, and [link text](url) is stripped down to its plain text - so **important** becomes important, and a link shows its label without the underlying URL. The words stay readable, but the visual styling and the link target itself aren't carried into the PDF.",
      ],
    },
    {
      heading: "Why the text stays selectable",
      paragraphs: [
        "The PDF is built with pdf-lib, drawing real text objects onto each page rather than rendering your document as an image. That means the result is a genuine document you can select, search, and copy text out of, the same as any other PDF.",
      ],
    },
    {
      heading: "When you'd use this",
      paragraphs: [
        "This suits notes, a README, or a simple write-up where you mainly want headings and lists to stand out, turned into a PDF you can send or print. For a document with tables, code blocks, or images that need to look exactly right, a dedicated Markdown renderer with PDF export will give you more control.",
      ],
    },
  ],
  faq: [
    {
      question: "Does this support tables or code blocks?",
      answer:
        "Not specially - this tool recognises headings and simple list items, and treats everything else, including tables and code blocks, as plain paragraph text.",
    },
    {
      question: "What happens to **bold** and *italic* text?",
      answer:
        "The markup is removed and the words are kept as plain text, so **bold** becomes bold without the heavier weight carried into the PDF.",
    },
    {
      question: "Can I upload a .md file instead of pasting?",
      answer:
        "Yes, click \"Upload a file instead\" and choose a .md file - its contents load into the text box, ready to convert.",
    },
    {
      question: "Is the text in the PDF selectable, or is it an image?",
      answer:
        "It's real, selectable text, drawn with pdf-lib - you can select, search, and copy the text straight out of the result.",
    },
    {
      question: "Is my Markdown uploaded to a server?",
      answer:
        "No. The entire PDF is built in your browser. Nothing you type or upload here is sent anywhere else.",
    },
  ],
};

export default content;
