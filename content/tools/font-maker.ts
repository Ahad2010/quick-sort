import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "font-maker",
  title: "Font Maker - Preview a Font File Free | Quick Sort",
  metaDescription:
    "Upload a .ttf, .otf, .woff or .woff2 font file and preview it with your own text at multiple sizes free, right in your browser.",
  h1: "Font Maker",
  intro:
    "Upload a font file and see it rendered with your own sample text at several sizes at once, so you can judge how it actually looks before using it.",
  quickAnswer:
    "Upload a .ttf, .otf, .woff or .woff2 font file, and it's loaded straight into the page for preview - type your own sample text and see it rendered at six sizes from 16px to 96px. Nothing is uploaded to a server; the font file is only read in your browser tab.",
  howTo: [
    "Drag & drop or choose a font file (.ttf, .otf, .woff or .woff2).",
    "Edit the sample text if you want to check specific words or characters.",
    "Compare how it looks at each of the six preview sizes.",
  ],
  features: [
    "Runs fully in your browser - your font file is never uploaded anywhere.",
    "Supports .ttf, .otf, .woff and .woff2 files.",
    "Editable sample text, so you can check your own words, not just a fixed phrase.",
    "Six preview sizes at once (16px to 96px) to judge a font at a glance.",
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
      question: "Why does my font file show an error?",
      answer:
        "The file may be corrupted, password-protected, or not actually one of the supported formats despite its extension - try re-exporting or re-downloading the font file.",
    },
  ],
};

export default content;
