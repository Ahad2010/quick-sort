import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "jpg-to-webp",
  title: "JPG to WEBP Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert JPG images to WEBP for free. Nothing uploads to a server - the file is read and converted right in your browser.",
  h1: "JPG to WEBP Converter",
  intro:
    "Turn a JPG photo into a WEBP file for use on websites. Add up to 3 images, convert, and download.",
  quickAnswer:
    "Drop up to 3 JPG files into the box above, or choose them from your device, then select Convert. Your browser re-encodes each one as a WEBP file, ready to download right away. Nothing is uploaded, no account is needed, and each file can be up to 50 MB.",
  howTo: [
    "Add up to 3 JPG images by dragging them into the box or choosing them from your device.",
    "Select Convert and let your browser do the work - no file ever leaves your device.",
    "Download the WEBP, or all of them together as a ZIP if you converted more than one.",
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
  guideSections: [
    {
      heading: "How this JPG to WEBP converter works",
      paragraphs: [
        "Placeholder guide text - this tool is next in line for the full content pass (docs/CONTENT-BLUEPRINT.md), after png-to-jpg is approved. Add your JPG files, select Convert, and your browser decodes and re-encodes each one as a WEBP on your own device - nothing is uploaded.",
      ],
    },
    {
      heading: "Why convert JPG to WEBP",
      paragraphs: [
        "WEBP is a newer format built for the web, and current browsers display it without any extra plugin. This section will be expanded to the full 500-700 word guide in the next content batch.",
      ],
    },
  ],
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
    {
      question: "Can I convert more than 3 files at once?",
      answer:
        "Yes, up to 3 files in one batch, each up to 50 MB. Convert them together and download a ZIP with all the WEBP files inside, or run the tool again for further files.",
    },
    {
      question: "Are my images uploaded to a server?",
      answer:
        "No. Every conversion happens inside your own browser tab, on your device. Your JPG files are never sent anywhere.",
    },
  ],
};

export default content;
