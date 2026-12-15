import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "png-to-bmp",
  title: "PNG to BMP: free, in your browser - Quick Sort",
  metaDescription:
    "Convert PNG images to uncompressed BMP for free. Nothing uploads to a server - the file is read and converted right in your browser.",
  h1: "PNG to BMP Converter",
  intro:
    "Turn a PNG image into an uncompressed BMP file, the format many older Windows tools and legacy software expect. Add up to 3 images, convert, and download.",
  quickAnswer:
    "Drop up to 3 PNG files into the box above, or choose them from your device, then select Convert. Your browser re-encodes each one as an uncompressed BMP file, ready to download right away. Nothing is uploaded, no account is needed, and each file can be up to 50 MB.",
  howTo: [
    "Add up to 3 PNG images by dragging them into the box or choosing them from your device.",
    "Select Convert and let your browser do the work - no file ever leaves your device.",
    "Download the BMP, or all of them together as a ZIP if you converted more than one.",
  ],
  features: [
    "Runs fully in your browser - your images are never uploaded anywhere.",
    "Produces a standard uncompressed 24-bit BMP that opens in virtually any image tool.",
    "Converts up to 3 files at once, each up to 50 MB.",
    "Works on both desktop and mobile browsers.",
  ],
  limits: [
    "Up to 3 files per batch, 50 MB per file.",
    "BMP has no transparency - transparent areas in the PNG currently come out black rather than white, so check the result before using it if your PNG has a see-through background.",
    "BMP is uncompressed, so output files are usually much larger than the original PNG.",
  ],
  comparisonTable: {
    caption: "PNG compared with BMP",
    columns: ["Aspect", "PNG", "BMP"],
    rows: [
      { label: "Transparency", values: ["Supported", "Not supported"] },
      { label: "Compression", values: ["Lossless, smaller files", "None, large files"] },
      { label: "Best for", values: ["The web, screenshots, graphics", "Legacy software, pixel-perfect editing"] },
    ],
  },
  guideSections: [
    {
      heading: "How this PNG to BMP converter works",
      paragraphs: [
        "Add your PNG files by dragging them into the drop zone or choosing them from your device. Each file is checked against its real content, not just its name, so a renamed file that isn't truly a PNG is caught early with a clear message. Once you select Convert, your browser decodes each PNG, draws it onto a canvas, and builds a standard uncompressed 24-bit BMP file byte by byte, entirely on your own device - nothing is uploaded at any point.",
      ],
    },
    {
      heading: "What happens to transparency",
      paragraphs: [
        "BMP has no concept of transparency, so it can't be kept. Right now, a fully transparent area in your PNG comes out black in the BMP, not white - check the converted file before using it if your PNG has a see-through background, such as a logo on a transparent canvas.",
      ],
    },
  ],
  faq: [
    {
      question: "Why would I convert to BMP instead of keeping PNG?",
      answer:
        "Some older software or specific workflows expect an uncompressed BMP file rather than a compressed PNG. Converting here gives you that format without needing any desktop software.",
    },
    {
      question: "What happens to transparent areas in my PNG?",
      answer:
        "BMP doesn't support transparency. Right now a transparent area comes out black in the BMP, not white, so check the result first if your PNG has a see-through background.",
    },
    {
      question: "Is my image uploaded anywhere?",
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
