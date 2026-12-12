import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "text-to-pdf",
  title: "Text to PDF Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Turn plain text into a PDF, free, right in your browser. Paste text or upload a .txt file - nothing is uploaded to a server.",
  h1: "Text to PDF Converter",
  intro:
    "Turn plain text into a clean, readable PDF. Paste your text or upload a .txt file, convert, and download - across as many pages as it needs.",
  quickAnswer:
    "Paste your text into the box, or upload a .txt file, then select Convert to PDF. Your browser lays the text out on US Letter-sized pages, wrapping lines and adding new pages as needed, and the finished PDF is ready to download right away. Nothing is uploaded, no account is needed.",
  howTo: [
    "Paste your text into the box, or click \"Upload a file instead\" to load a .txt file.",
    "Select Convert to PDF - your browser lays the text out across as many pages as it needs.",
    "Download the finished PDF.",
  ],
  features: [
    "Runs fully in your browser - your text is never uploaded anywhere.",
    "Automatically wraps long lines and adds new pages as needed.",
    "Paste text directly or upload a .txt file.",
    "Produces a real, selectable-text PDF - not an image of your text.",
  ],
  limits: [
    "Supports basic Latin text (the built-in PDF font's character set) - unusual symbols or non-Latin scripts may show as a \"?\".",
    "Plain formatting only - no custom fonts, colours, or page size options.",
  ],
  guideSections: [
    {
      heading: "How this tool builds the PDF",
      paragraphs: [
        "Your text is measured and wrapped to fit a standard US Letter page width, line by line, using a real embedded font - so the result is a genuine, selectable-text PDF, not a picture of your text. Once a page fills up, the tool starts a new one automatically, so a long document spreads across as many pages as it needs.",
      ],
    },
    {
      heading: "Why the text stays selectable",
      paragraphs: [
        "Some simple text-to-PDF approaches render your words as an image, which looks right but can't be selected, searched, or copied back out. This tool draws real text objects onto the PDF page instead, using pdf-lib, so the result behaves like a normal document - you can select and copy text straight out of the finished PDF.",
      ],
    },
    {
      heading: "A note on supported characters",
      paragraphs: [
        "The PDF's built-in font supports basic Latin text and common punctuation. A character outside that set - certain accented letters, emoji, or non-Latin scripts - is shown as a \"?\" instead of being dropped silently, so you can see exactly where that happened if you check the result.",
      ],
    },
    {
      heading: "When you'd use this",
      paragraphs: [
        "This is handy for turning notes, a draft, or any plain text into a document you can send, print, or archive as a PDF, without opening a word processor. Paste from anywhere - an email, a text editor, a chat - or upload a .txt file directly.",
      ],
    },
  ],
  faq: [
    {
      question: "Is the text in the PDF selectable, or is it an image?",
      answer:
        "It's real, selectable text - this tool draws actual text objects onto the page using pdf-lib, so you can select, search, and copy the text straight out of the result.",
    },
    {
      question: "Can I upload a file instead of pasting text?",
      answer:
        "Yes, click \"Upload a file instead\" and choose a .txt file - its contents load into the text box, ready to convert.",
    },
    {
      question: "What happens to very long text?",
      answer:
        "It spreads automatically across as many pages as needed - there's no length limit built into the layout itself.",
    },
    {
      question: "Why does a character show up as a question mark?",
      answer:
        "The built-in PDF font only supports basic Latin text. A character outside that set - certain symbols, emoji, or non-Latin scripts - is shown as \"?\" rather than silently dropped.",
    },
    {
      question: "Is my text uploaded to a server?",
      answer:
        "No. The entire PDF is built in your browser using pdf-lib. Nothing you type or upload here is sent anywhere else.",
    },
  ],
};

export default content;
