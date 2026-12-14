import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "qr-code-generator",
  title: "QR Code Generator - Free, No Sign-Up Needed | Quick Sort",
  metaDescription:
    "Generate a QR code from any text or URL free, right in your browser. Pick size, error correction and colors, then download as PNG or SVG.",
  h1: "QR Code Generator",
  intro:
    "Type or paste any text or URL and get a QR code instantly, with your own size, colors and error correction level. Download it as PNG or SVG.",
  quickAnswer:
    "Type or paste text (a URL, a message, anything) into the box and a QR code appears instantly below it. Adjust the size, error correction level and colors if you like, then hold the download button to save it as a PNG or SVG. Nothing you type is uploaded - the QR code is generated entirely in your browser.",
  howTo: [
    "Type or paste the text or URL you want to encode.",
    "Optionally adjust size, error correction level, and foreground/background colors.",
    "Hold the download button to save the result as PNG or SVG.",
  ],
  features: [
    "Runs fully in your browser - what you type is never uploaded anywhere.",
    "Three sizes (256, 512, 1024px) and four error correction levels (Low to High).",
    "Custom foreground and background colors.",
    "Download as a PNG (raster) or SVG (scalable, crisp at any size).",
  ],
  limits: [
    "Very long text needs a higher error correction level or larger size to stay scannable - if a code looks too dense, try the High level or a bigger size.",
    "Colors with too little contrast between foreground and background may not scan reliably on some scanners.",
  ],
  guideSections: [
    {
      heading: "What error correction level to pick",
      paragraphs: [
        "Error correction lets a QR code still scan even if part of it is damaged, dirty or covered by a logo. Low (7%) packs the most data into the smallest code; High (30%) tolerates the most damage but needs a bit more space for the same content. Medium is a safe default for most uses.",
      ],
    },
    {
      heading: "PNG or SVG?",
      paragraphs: [
        "PNG is a fixed-pixel image - simplest for pasting into a document or chat. SVG is vector-based, so it stays perfectly sharp no matter how large you print it (a poster, a banner) - pick SVG if the code needs to be large or professionally printed.",
      ],
    },
  ],
  faq: [
    {
      question: "Can I put a URL in the QR code?",
      answer: "Yes - any text works, including a URL, which most phone cameras will offer to open directly after scanning.",
    },
    {
      question: "Is there a limit to how much text I can encode?",
      answer:
        "QR codes can hold a few thousand characters, but very long text makes a denser, harder-to-scan code - shorter text (like a URL) scans more reliably.",
    },
    {
      question: "Is my text sent to a server to generate the code?",
      answer: "No. The QR code is generated entirely in your browser using plain JavaScript - nothing is uploaded.",
    },
    {
      question: "Which format should I download - PNG or SVG?",
      answer: "PNG for everyday use (documents, chat, social); SVG if you need it sharp at a large printed size.",
    },
  ],
};

export default content;
