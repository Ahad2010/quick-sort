import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "word-to-pdf",
  title: "Word to PDF: convert DOCX in your browser - Quick Sort",
  metaDescription:
    "Convert a .docx file to a PDF you can search and copy from. Headings, lists, tables and pictures carry over. See exactly what changes before you send it.",
  h1: "Word to PDF Converter",
  intro: "A clean, readable PDF from a .docx, with no Office install.",
  quickAnswer:
    "Choose a .docx file and look over the preview of what was read. Select Convert to PDF and you get an A4 document with your headings, paragraphs, bold and italic words, lists, tables, pictures and manual page breaks. Text colour, sizes and custom fonts are replaced with one plain style.",
  screenshot: {
    src: "/screenshots/word-to-pdf.png",
    alt: "PDF page made from a Word report with a heading, bulleted and numbered lists, a three-column table and a bar chart picture",
    width: 910,
    height: 708,
    caption: "The top of page one from our test report.",
  },
  comparisonTable: {
    caption: "What survived our test document",
    columns: ["Part", "In the Word file", "In the PDF"],
    rows: [
      { label: "Text", values: ["Headings, bold, italic, curly quotes", "Kept"] },
      { label: "Structure", values: ["Bulleted, numbered and indented lists", "Kept"] },
      { label: "Objects", values: ["Table, picture, page break", "Kept"] },
      { label: "Styling", values: ["Red, 24 pt, centred line", "Plain, left aligned"] },
    ],
  },
  howTo: [
    "Add your .docx file by dropping it on the box or choosing it.",
    "Skim the preview to confirm the right document was read.",
    "Press Convert to PDF and hold the button to save the result.",
  ],
  features: [
    "Selectable, searchable text on A4 pages",
    "Table cells wrap long sentences instead of cutting them",
    "Pictures are scaled to stay inside the margins",
    "Manual page breaks start a new page",
  ],
  limits: [
    "Headers, footers, columns and text boxes are not carried over",
    "Only .docx works; older .doc files must be saved as .docx first",
    "Latin-script text only; other characters show as a question mark",
    "Up to 50 MB and 200 PDF pages",
  ],
  guideSections: [
    {
      heading: "Good fits and poor fits",
      paragraphs: [
        "Reports, letters, notes, assignments and meeting minutes convert well, because their meaning is in the words and their order. A designed brochure, a two-column CV template or a form with text boxes will not look like the original.",
        "For those, open the file in Word, LibreOffice or Google Docs and export to PDF there. Those programs lay the page out exactly; this one rebuilds it from the content.",
      ],
    },
    {
      heading: "A quick check before you send it",
      paragraphs: [
        "Open the PDF and look at three places: the first page, any table, and the last page. Our test report ran to three pages at 23 KB, small enough for any email.",
        "If you see question marks, the document contains a script or symbol the built-in fonts cannot draw. The result screen counts them for you.",
      ],
    },
    {
      heading: "Privacy for contracts and CVs",
      paragraphs: [
        "Both the reading and the PDF writing happen inside this tab, so a CV or contract is never sent to a server. If you only have raw text rather than a Word file, [Text to PDF](/text-to-pdf/) gives you an editor with fonts and colours.",
      ],
    },
  ],
  faq: [
    {
      question: "Why did my centred title move to the left?",
      answer:
        "Alignment, colour and font size are not read from the file. Use Word's built-in Heading styles for titles, since those are recognised and printed larger and bold, even though they stay on the left.",
    },
    {
      question: "Can I open a password-protected document?",
      answer:
        "No. A locked file is turned away with a message. Open it in Word, remove the password under the file's protection settings, save a copy, and convert that copy instead.",
    },
    {
      question: "Will my numbered list keep its numbers?",
      answer:
        "Yes, numbers and bullets are both printed, including an indented second level. Letters and roman numerals become ordinary numbers, and a list interrupted by a normal paragraph starts again at one.",
    },
    {
      question: "What happens to pictures?",
      answer:
        "PNG and JPG pictures are placed where they sit in the text flow and shrunk if wider than the page. Some older Windows drawing formats cannot be shown by a browser, and you are told if any were left out.",
    },
    {
      question: "Does it work on a phone?",
      answer:
        "Yes, in a current mobile browser. Pick the document from your files app, convert it, then hold the download button. Very long documents take longer on a phone than on a computer.",
    },
  ],
  updated: "2026-12-26",
};

export default content;
