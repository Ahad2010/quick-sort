import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "text-to-pdf",
  title: "Text to PDF Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Write and format a document like Word, then turn it into a PDF, free, right in your browser. Live A4 preview, real formatting, nothing uploaded.",
  h1: "Text to PDF Converter",
  intro:
    "Write and format a document right in your browser, with a live A4 preview, then turn it into a clean PDF. Fonts, colors, headings and lists all carry over - and the text stays selectable.",
  quickAnswer:
    "Type or paste into the editor and format it with the toolbar - font, size, color, highlight, bold, italic, underline, strikethrough, headings, alignment, lists and line spacing. The page below updates as you type, matching the A4 layout the PDF will use. Select Convert to PDF to lay it out across as many A4 pages as needed, with your formatting and page breaks kept intact, then download. Nothing is uploaded, no account is needed.",
  howTo: [
    "Type or paste your document into the editor.",
    "Use the toolbar to format it - fonts, sizes, colors, headings, lists, alignment and line spacing - and watch the A4 page below update live.",
    "Select Convert to PDF - your browser lays the formatted document out across as many A4 pages as it needs.",
    "Download the finished PDF.",
  ],
  features: [
    "Runs fully in your browser - your text is never uploaded anywhere.",
    "A Word-like toolbar: font family and size, text color and highlight, bold, italic, underline, strikethrough, headings, alignment, bullet and numbered lists, line spacing, undo/redo and clear formatting.",
    "A live A4 page preview that updates as you type, with page-break guides.",
    "Produces a real, selectable-text PDF with your formatting and colors carried over - not an image of your document.",
    "On small screens, the toolbar scrolls and an Edit/Preview switch keeps editing comfortable.",
  ],
  limits: [
    "Uses the PDF format's built-in fonts (no custom font uploads) - choose from a Helvetica, Times New Roman or Courier New style for each piece of text.",
    "Very precise pixel-for-pixel matching between the on-screen preview and the PDF isn't guaranteed, since browsers and the PDF engine measure text slightly differently - layout and formatting match closely in practice.",
  ],
  guideSections: [
    {
      heading: "How this tool builds the PDF",
      paragraphs: [
        "As you type and format text in the editor, the tool reads the real formatting you applied - fonts, sizes, colors, highlights, alignment, lists and line spacing - and lays it out onto genuine A4 pages using the PDF format's own built-in fonts. Once a page fills up, a new one starts automatically, so a long, formatted document spreads across as many pages as it needs, with the text itself staying selectable and searchable rather than becoming a picture.",
      ],
    },
    {
      heading: "Why the text stays selectable",
      paragraphs: [
        "Some simple text-to-PDF approaches render your words as an image, which looks right but can't be selected, searched, or copied back out. This tool draws real text objects onto the PDF page instead, so the result behaves like a normal document - you can select, search and copy text straight out of the finished PDF, formatting included.",
      ],
    },
    {
      heading: "What the live preview shows",
      paragraphs: [
        "The editor itself is styled as an A4 page, so what you see while typing is already close to what the PDF will look like - the same fonts, sizes and colors, at the same page width. Dashed guide lines mark roughly where a page break will fall once it's converted, so you're never surprised by where one page ends and the next begins.",
      ],
    },
    {
      heading: "When you'd use this",
      paragraphs: [
        "This is handy for writing a formatted letter, notice, resume or short document straight in the browser and turning it into a PDF to send, print or archive, without opening a word processor. Paste a draft from anywhere and format it with the toolbar, or start from a blank page.",
      ],
    },
  ],
  faq: [
    {
      question: "Is the text in the PDF selectable, or is it an image?",
      answer:
        "It's real, selectable text - this tool draws actual text objects onto the page, so you can select, search, and copy the text straight out of the result, formatting included.",
    },
    {
      question: "Will the PDF look exactly like the preview?",
      answer:
        "Very closely - the preview uses the same fonts, sizes, colors and page width as the PDF. Small differences in line wrapping can happen because browsers and the PDF engine measure text slightly differently, but formatting, colors and page breaks all carry over.",
    },
    {
      question: "Can I change fonts, colors and add headings or lists?",
      answer:
        "Yes - the toolbar covers font family and size, text color and highlight, bold, italic, underline, strikethrough, headings, alignment, bullet and numbered lists, line spacing, undo/redo and clear formatting.",
    },
    {
      question: "What happens to a long document?",
      answer:
        "It spreads automatically across as many A4 pages as needed - there's no length limit built into the layout itself.",
    },
    {
      question: "Is my text uploaded to a server?",
      answer:
        "No. The entire PDF is built in your browser. Nothing you type here is sent anywhere else.",
    },
  ],
};

export default content;
