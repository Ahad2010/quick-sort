import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "jpg-to-bmp",
  title: "JPG to BMP Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert JPG images to uncompressed BMP for free. Nothing uploads to a server - the file is read and converted right in your browser.",
  h1: "JPG to BMP Converter",
  intro:
    "Turn a JPG photo into an uncompressed BMP file, the format many older Windows tools and legacy software expect. Add up to 3 images, convert, and download.",
  quickAnswer:
    "Drop up to 3 JPG files into the box above, or choose them from your device, then select Convert. Your browser re-encodes each one as an uncompressed BMP file, ready to download right away. Nothing is uploaded, no account is needed, and each file can be up to 50 MB.",
  howTo: [
    "Add up to 3 JPG images by dragging them into the box or choosing them from your device.",
    "Select Convert and let your browser do the work - no file ever leaves your device.",
    "Download the BMP, or all of them together as a ZIP if you converted more than one.",
  ],
  features: [
    "Runs fully in your browser - your photos are never uploaded anywhere.",
    "Produces a standard uncompressed 24-bit BMP that opens in virtually any image tool.",
    "Converts up to 3 files at once, each up to 50 MB.",
    "Works on both desktop and mobile browsers.",
  ],
  limits: [
    "Up to 3 files per batch, 50 MB per file.",
    "BMP is uncompressed, so output files are much larger than the original JPG.",
    "No transparency - BMP has none, same as JPG.",
  ],
  comparisonTable: {
    caption: "JPG compared with BMP",
    columns: ["Aspect", "JPG", "BMP"],
    rows: [
      { label: "Compression", values: ["Lossy, small files", "None, large files"] },
      { label: "Best for", values: ["Sharing, printing, the web", "Legacy software, pixel-perfect editing"] },
      { label: "Browser support", values: ["Universal", "Universal, but rarely used online"] },
    ],
  },
  guideSections: [
    {
      heading: "How this JPG to BMP converter works",
      paragraphs: [
        "Add your JPG files by dragging them into the drop zone or choosing them from your device. Each file is checked against its real content, not just its name, so a renamed file that isn't truly a JPG is caught early with a clear message. Once you select Convert, your browser decodes each JPG, draws it onto a canvas, and builds a standard uncompressed 24-bit BMP file byte by byte, entirely on your own device - nothing is uploaded at any point.",
      ],
    },
    {
      heading: "Why convert JPG to BMP",
      paragraphs: [
        "BMP is an old, simple image format with no compression, which some older Windows applications, printing workflows and legacy systems still expect as input. Because nothing is compressed, a BMP keeps every pixel exactly as it was decoded, which is why it's still sometimes used where predictable, uncompressed pixel data matters more than file size.",
      ],
    },
  ],
  faq: [
    {
      question: "Why would I convert to BMP instead of keeping JPG?",
      answer:
        "Some older software or specific workflows expect an uncompressed BMP file rather than a compressed JPG. Converting here gives you that format without needing any desktop software.",
    },
    {
      question: "Why is the BMP file so much bigger than the original JPG?",
      answer:
        "BMP stores every pixel with no compression at all, while JPG compresses the image to save space. A BMP of the same photo will always be considerably larger.",
    },
    {
      question: "Is my photo uploaded anywhere?",
      answer:
        "No. The conversion happens entirely on your own device, inside this browser tab, from start to finish.",
    },
    {
      question: "Can I convert more than 3 files at once?",
      answer:
        "Yes, up to 3 files in one batch, each up to 50 MB. Convert them together and download a ZIP with all the BMP files inside.",
    },
  ],
};

export default content;
