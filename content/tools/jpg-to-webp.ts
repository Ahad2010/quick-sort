import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "jpg-to-webp",
  title: "JPG to WEBP Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert JPG images to WEBP for free. Nothing uploads to a server - the file is read and converted right in your browser.",
  h1: "JPG to WEBP Converter",
  intro:
    "Turn a JPG photo into a WEBP file for use on websites. Add up to 3 images, convert, and download.",
  howTo: [
    "Add up to 3 JPG images by dragging them in or choosing them from your device.",
    "Check the file list - remove anything that doesn't belong.",
    "Select Convert and wait a moment while your browser does the work.",
    "Download the WEBP file, or all of them together as a ZIP.",
  ],
  features: [
    "Runs fully in your browser - your photos are never uploaded anywhere.",
    "WEBP is a modern format built for the web, supported by every current browser.",
    "Converts up to 3 files at once, each up to 50 MB.",
    "Works on both desktop and mobile browsers.",
  ],
  limits: [
    "Up to 3 files per batch, 50 MB per file.",
    "A small number of older apps and email clients don't display WEBP images.",
    "WEBP is a lossy format here, so very fine detail can soften slightly, the same as JPG.",
  ],
  comparisonTable: {
    caption: "JPG compared with WEBP",
    columns: ["Aspect", "JPG", "WEBP"],
    rows: [
      { label: "Transparency", values: ["Not supported", "Supported"] },
      { label: "Browser support", values: ["Universal, including very old software", "All current browsers"] },
      { label: "Best for", values: ["Sharing anywhere, email, printing", "Websites and modern apps"] },
    ],
  },
  faq: [
    {
      question: "Why convert JPG to WEBP?",
      answer:
        "WEBP is a newer image format made for the web, and most sites and image tools accept it today. It's a useful alternative to JPG when a site or app asks for it.",
    },
    {
      question: "Will WEBP work everywhere I use the image?",
      answer:
        "All modern browsers and most apps support WEBP. If you need to share the file with very old software, keep a JPG copy as well.",
    },
    {
      question: "Is my photo uploaded anywhere?",
      answer:
        "No. The conversion happens on your own device, inside this browser tab. The file never leaves your computer.",
    },
  ],
};

export default content;
