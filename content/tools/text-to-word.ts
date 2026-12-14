import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "text-to-word",
  title: "Text to Word Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Turn plain notes or a .txt file into a real Word .docx document, split into paragraphs - free, instant, nothing uploads to a server.",
  h1: "Text to Word Converter",
  intro:
    "Sometimes a reader just won't accept plain text and wants an actual Word file. This turns your notes into a genuine .docx without opening Microsoft Word.",
  quickAnswer:
    "Paste your text, or select \"Upload a file instead\" for a .txt file, then select Convert to Word. Your browser builds a genuine .docx document, splitting it into separate paragraphs wherever there was a blank line. Hold the download button to save it. Nothing you type or upload leaves your device.",
  howTo: [
    "Paste your text into the box, or upload a .txt file.",
    "Select Convert to Word.",
    "Hold the download button to save the .docx file.",
  ],
  features: [
    "Runs fully in your browser - your text is never uploaded anywhere.",
    "Produces a genuine .docx file that opens correctly in Microsoft Word, Google Docs and LibreOffice Writer.",
    "A blank line starts a new paragraph; the lines within one paragraph are joined into a single line of text.",
    "Works from pasted text or an uploaded .txt file, up to 50 MB.",
  ],
  limits: [
    "Produces plain paragraphs only - no headings, bold text, bullet points or other formatting is added automatically.",
    "A single line break inside a paragraph (without a blank line) is joined into the same line, not kept as a visible break - unlike the [TXT to HTML](/txt-to-html/) converter, which keeps it as a <br>.",
    "Converts one piece of text at a time - there's no batch mode for several files.",
  ],
  guideSections: [
    {
      heading: "How does this decide where one paragraph ends and another begins?",
      paragraphs: [
        "A blank line in your text - two line breaks in a row - marks the boundary between one Word paragraph and the next. Within a single paragraph, any line breaks are joined back into one continuous line of text rather than kept as visible breaks, since a Word paragraph is normally one flowing block of text rather than several short fixed lines.",
      ],
    },
    {
      heading: "What does the resulting Word document actually contain?",
      paragraphs: [
        "The output is a genuine .docx file - the same file format Word itself saves, built with the same open specification Word, Google Docs and LibreOffice Writer all read. It contains plain paragraphs with no special formatting: no bold, no headings, no bullet points, just your text split sensibly into paragraphs. You can select all and apply a style, font or heading structure once it's open in your word processor.",
      ],
    },
    {
      heading: "Pasting text versus uploading a .txt file",
      paragraphs: [
        "Either works the same way under the hood - \"Upload a file instead\" reads a .txt file's contents straight into the same text box pasting would fill, up to 50 MB. Uploading is faster for a file you already have saved; pasting is quicker for text you just copied from somewhere else, like an email or a notes app.",
      ],
    },
    {
      heading: "A practical example",
      paragraphs: [
        "Say you took meeting notes in a plain-text app, and the person you need to send them to only works in Word and expects a .docx attachment. Paste the notes in (or upload the .txt file if you saved it), convert, and hold the download button - you get a Word document with each of your original paragraphs kept intact, ready to attach to an email.",
      ],
    },
    {
      heading: "What are the common problems, and how do you fix them?",
      paragraphs: [
        "If your paragraphs all merge into one giant block in the Word file, check your original text for genuinely blank lines between paragraphs - some text editors or copy-paste operations can collapse multiple blank lines into none. If the Convert button stays disabled, make sure there's actual text in the box; an empty paste or an empty .txt file has nothing to build a document from.",
      ],
    },
  ],
  faq: [
    {
      question: "Will my Word document have any formatting like bold or headings?",
      answer:
        "No - it's plain paragraphs only, split wherever there's a blank line in your text. You can add bold text, headings or any other formatting yourself once the file is open in Word or Google Docs.",
    },
    {
      question: "Does a single line break inside a paragraph show up as a line break in Word?",
      answer:
        "No - lines within the same paragraph (no blank line between them) are joined into one continuous line of text, since that's how a normal Word paragraph is written, rather than being kept as separate fixed lines.",
    },
    {
      question: "Can I upload a .txt file instead of pasting the text?",
      answer:
        "Yes - use the \"Upload a file instead\" option above the text box to load a .txt file up to 50 MB directly, instead of pasting the text by hand.",
    },
    {
      question: "Will the .docx file open correctly in Google Docs, not just Microsoft Word?",
      answer:
        "Yes - the output is a standard .docx file, the same format Word saves, so Google Docs, LibreOffice Writer and any other app that reads .docx will open it correctly.",
    },
    {
      question: "Is my text uploaded anywhere when I convert it?",
      answer:
        "No. The document is built entirely in your browser - nothing you paste or upload is sent to a server, logged or stored anywhere.",
    },
  ],
  updated: "2026-12-14",
};

export default content;
