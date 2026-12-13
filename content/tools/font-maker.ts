import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "font-maker",
  title: "Font Maker - Preview a Font File or a Google Font Free | Quick Sort",
  metaDescription:
    "Upload a .ttf, .otf, .woff or .woff2 font file, or pick a Google Font, and preview it free with your own text, sizes, weight, spacing and colors.",
  h1: "Font Maker",
  intro:
    "Upload a font file, or pick one of 30+ Google Fonts, and preview it with your own sample text - adjust size, weight, letter spacing, line height, alignment and color, then copy the CSS to use it.",
  quickAnswer:
    "Upload a .ttf, .otf, .woff or .woff2 font file, or search and pick a Google Font from the list - either way it's loaded for preview right away. Type your own sample text, adjust size, weight, letter spacing, line height, alignment and colors, and compare it at eight preset sizes at once. For a Google Font, a ready-to-copy CSS snippet is included. Nothing is uploaded to a server.",
  howTo: [
    "Drag & drop your own font file, or search and pick a Google Font from the list.",
    "Edit the sample text and adjust size, weight, letter spacing, line height, alignment and colors.",
    "Compare the eight preset preview sizes, and copy the CSS snippet if you picked a Google Font.",
  ],
  features: [
    "Runs fully in your browser - your font file is never uploaded anywhere.",
    "Supports .ttf, .otf, .woff and .woff2 files.",
    "Or skip uploading and pick one of 30+ popular Google Fonts, searchable by name.",
    "Editable sample text, so you can check your own words, not just a fixed phrase.",
    "Eight preview sizes at once (12px to 64px), plus a large adjustable main preview.",
    "Weight, letter spacing, line height, alignment and text/background color controls.",
    "A ready-to-copy CSS snippet (stylesheet link + font-family rule) for the Google Font you picked.",
  ],
  limits: [
    "This tool only previews a font - it doesn't convert between font formats or extract fonts from other files.",
    "A corrupted or unsupported font file is rejected with a clear message instead of a blank preview.",
  ],
  guideSections: [
    {
      heading: "Why preview before using a font",
      paragraphs: [
        "A font can look very different at small body-text sizes versus large headings, and some fonts are missing certain characters or render oddly with specific punctuation. Previewing your own real text at several sizes catches these issues before you commit to a font in a design or a document.",
      ],
    },
    {
      heading: "How the preview works",
      paragraphs: [
        "The tool reads your uploaded font file and registers it with the browser's own font-loading API, purely for this page - the same way a website loads a custom web font, just without a server involved. It's removed again if you upload a different file or leave the page.",
      ],
    },
  ],
  faq: [
    {
      question: "Which font file formats are supported?",
      answer: "TrueType (.ttf), OpenType (.otf), and both WOFF web font formats (.woff, .woff2).",
    },
    {
      question: "Is my font file uploaded to a server?",
      answer: "No. The file is read and loaded for preview entirely in your browser tab - it's never sent anywhere.",
    },
    {
      question: "Can I use this to convert a font to a different format?",
      answer: "No, this tool only previews a font as-is. It doesn't convert between font file formats.",
    },
    {
      question: "Where do the Google Fonts come from?",
      answer:
        "They're loaded on demand straight from Google's own font stylesheet service when you pick one - the same way any website loads a web font. Only the curated list of names shown here lives on Quick Sort.",
    },
    {
      question: "Why does my font file show an error?",
      answer:
        "The file may be corrupted, password-protected, or not actually one of the supported formats despite its extension - try re-exporting or re-downloading the font file.",
    },
  ],
};

export default content;
