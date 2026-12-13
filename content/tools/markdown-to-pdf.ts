import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "markdown-to-pdf",
  title: "Markdown to PDF Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Turn Markdown into a formatted, editable PDF, free, right in your browser. Load your Markdown into a Word-like editor, adjust it, then convert.",
  h1: "Markdown to PDF Converter",
  intro:
    "Paste or upload Markdown, load it into a Word-like editor to check or adjust the formatting, then turn it into a clean PDF with selectable text.",
  quickAnswer:
    "Paste your Markdown into the box, or upload a .md file, then select Load into editor. Headings, bold, italic, and bullet or numbered lists render as real formatting in a live A4 editor, where you can adjust fonts, colors, alignment and more before converting. Select Convert to PDF to lay it out across as many A4 pages as needed, with your formatting kept intact, then download. Nothing is uploaded, no account is needed.",
  howTo: [
    "Paste your Markdown into the box, or click \"Upload a file instead\" to load a .md file.",
    "Select Load into editor - headings, bold, italic, and lists render as real formatting in the editor below.",
    "Adjust fonts, colors, alignment, or anything else with the same toolbar as Text to PDF, then select Convert to PDF.",
    "Download the finished PDF.",
  ],
  features: [
    "Runs fully in your browser - your Markdown is never uploaded anywhere.",
    "Markdown is parsed into real formatting (headings, bold, italic, bullet and numbered lists) in a Word-like editor, not just plain text.",
    "The same formatting toolbar as Text to PDF: fonts, sizes, colors, highlight, alignment, line spacing and more, so you can adjust the result before converting.",
    "A live A4 page preview that updates as you edit, with page-break guides.",
    "Produces a real, selectable-text PDF with your formatting carried over - not an image of your document.",
  ],
  limits: [
    "Tables, code blocks, and images in the Markdown aren't laid out specially - they come through as plain text.",
    "Uses the PDF format's built-in fonts (no custom font uploads) - choose from a Helvetica, Times New Roman or Courier New style for each piece of text.",
  ],
  guideSections: [
    {
      heading: "What this tool keeps from your Markdown",
      paragraphs: [
        "Your Markdown is parsed into real formatting, not just a plain-text reader: headings (one to six # characters) become actual headings, **bold** and *italic* become real bold and italic text, and - or * or numbered list items become real bullet or numbered lists - all editable in the same Word-like editor Text to PDF uses, before you convert.",
      ],
    },
    {
      heading: "Why you can adjust it before converting",
      paragraphs: [
        "Loading your Markdown into the editor, rather than converting it straight away, means you can fix anything that didn't come through the way you wanted, change fonts or colors, fix alignment, or add a line before the PDF is built - using the same toolbar as Text to PDF: font family and size, color and highlight, bold, italic, underline, strikethrough, alignment, lists, and line spacing.",
      ],
    },
    {
      heading: "Why the text stays selectable",
      paragraphs: [
        "The PDF is built using the PDF format's own built-in fonts, drawing real text objects onto each page rather than rendering your document as an image. That means the result is a genuine document you can select, search, and copy text out of, the same as any other PDF.",
      ],
    },
    {
      heading: "When you'd use this",
      paragraphs: [
        "This suits notes, a README, or a simple write-up where you want headings, emphasis, and lists to come through properly, with a chance to tidy up the formatting before turning it into a PDF you can send or print.",
      ],
    },
  ],
  faq: [
    {
      question: "Does this support tables or code blocks?",
      answer:
        "Not specially - headings, bold, italic, and simple lists render as real formatting, while tables and code blocks come through as plain paragraph text.",
    },
    {
      question: "Can I change the formatting after loading my Markdown?",
      answer:
        "Yes - once it's loaded into the editor, use the same toolbar as Text to PDF to change fonts, colors, alignment, line spacing or anything else before converting.",
    },
    {
      question: "Can I upload a .md file instead of pasting?",
      answer:
        "Yes, click \"Upload a file instead\" and choose a .md file - its contents load into the box, ready to load into the editor.",
    },
    {
      question: "Is the text in the PDF selectable, or is it an image?",
      answer:
        "It's real, selectable text - you can select, search, and copy the text straight out of the result, formatting included.",
    },
    {
      question: "Is my Markdown uploaded to a server?",
      answer:
        "No. The entire PDF is built in your browser. Nothing you type or upload here is sent anywhere else.",
    },
  ],
};

export default content;
