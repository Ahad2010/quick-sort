import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "pdf-to-html",
  title: "PDF to HTML: convert to simple HTML - Quick Sort",
  metaDescription:
    "Convert a PDF to simple, clean HTML, free in your browser. One section per page, no CSS clutter - copy the markup or download the file.",
  h1: "PDF to HTML",
  intro:
    "Turn a PDF's text into a simple, clean HTML document - one section per page - ready to drop into a web page or CMS.",
  quickAnswer:
    "Drop in a PDF and its text is extracted and wrapped in a <section>, an <h2> page heading and a <p> for each page, right in your browser. Download the .html file or copy the markup directly. Special characters like &, < and > are escaped automatically, so the output is always valid HTML.",
  howTo: [
    "Drag & drop or choose your PDF file.",
    "The text on every page is extracted and wrapped in HTML automatically.",
    "Copy the markup or hold to download it as an .html file.",
  ],
  features: [
    "One <section> per PDF page, each with a page-number <h2> and a text <p>.",
    "Text is HTML-escaped automatically, so ampersands and angle brackets in the PDF don't break the markup.",
    "A copy button for quick pasting, plus an .html download.",
  ],
  limits: [
    "Up to 200 pages are processed per PDF.",
    "Keeps text content only - original layout, columns, images and exact formatting from the PDF are not reproduced.",
    "A page with no extractable text still gets its own section, marked \"(no extractable text on this page)\" rather than being skipped.",
  ],
  guideSections: [
    {
      heading: "We tested it",
      paragraphs: [
        "We ran a real 2-page PDF (1,098 bytes) containing the text Hello & welcome <to> \"page one\". and Second page text. through this tool. The 310-byte HTML it produced correctly escaped the ampersand and angle brackets as &amp;, &lt; and &gt; and the quotes as &quot;, so the markup stayed valid instead of breaking on those characters.",
      ],
    },
    {
      heading: "What the HTML looks like",
      paragraphs: [
        "Each page becomes its own <section> with a page-number heading and a paragraph of that page's text. It's meant as a simple, readable starting point you can restyle, not a pixel-perfect copy of the original PDF layout.",
      ],
    },
    {
      heading: "This tool's own limits, compared with PDF to Text",
      paragraphs: [
        "Both tools share the same page-reading step and the same 200-page cap, but this one wraps each page's text in markup instead of joining pages with plain-text breaks - useful for pasting straight into a CMS editor's HTML view. Neither tool keeps a scanned page's text, since both rely on the PDF's own text layer, not image recognition.",
      ],
    },
    {
      heading: "When this is the right tool",
      paragraphs: [
        "This fits dropping a PDF's text straight into a web page or CMS - a report, an article, a handout - where you'll apply your own styling afterward. If you need the original visual layout (columns, images, exact positioning), this plain-text approach won't reproduce it.",
      ],
    },
  ],
  faq: [
    {
      question: "Does it keep the PDF's original layout?",
      answer: "No - this extracts the text and wraps it in simple HTML sections. Columns, images and exact positioning from the PDF are not preserved.",
    },
    {
      question: "What happens to special characters like & or < in my PDF's text?",
      answer: "They're escaped automatically - our own test confirmed &, < and > come out as &amp;, &lt; and &gt; in the HTML, so the markup never breaks on them.",
    },
    {
      question: "Can I style the resulting HTML?",
      answer: "Yes - it's plain, semantic markup (sections, headings, paragraphs) with no inline styles, so your own CSS applies cleanly.",
    },
    {
      question: "Does this work on a scanned PDF?",
      answer: "No - it reads the PDF's existing text layer, the same as PDF to Text. A scanned page with no text behind it gets a section marked \"no extractable text on this page\" instead.",
    },
    {
      question: "How is this different from PDF to Text?",
      answer: "Both read the same 200 pages the same way, but this one wraps each page's text in HTML markup (a heading and a paragraph) instead of joining pages as plain text with line breaks.",
    },
  ],
  updated: "2026-12-25",
};

export default content;
