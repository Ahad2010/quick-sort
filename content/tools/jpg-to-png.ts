import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "jpg-to-png",
  title: "JPG to PNG Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert JPG images to PNG for free. Nothing uploads to a server - the file is read and converted right in your browser.",
  h1: "JPG to PNG Converter",
  intro:
    "Turn a JPG photo into a lossless PNG. Add up to 3 images, convert, and download - all without leaving this page.",
  howTo: [
    "Add up to 3 JPG images by dragging them in or choosing them from your device.",
    "Check the file list - remove anything that doesn't belong.",
    "Select Convert and wait a moment while your browser does the work.",
    "Download the PNG file, or all of them together as a ZIP.",
  ],
  features: [
    "Runs fully in your browser - your photos are never uploaded anywhere.",
    "Keeps transparency and fine detail, since PNG is a lossless format.",
    "Converts up to 3 files at once, each up to 50 MB.",
    "Works on both desktop and mobile browsers.",
  ],
  limits: [
    "Up to 3 files per batch, 50 MB per file.",
    "PNG files are usually larger than the original JPG - that's expected with a lossless format.",
    "Very large photos may take a few seconds longer to convert on older devices.",
  ],
  comparisonTable: {
    caption: "JPG compared with PNG",
    columns: ["Aspect", "JPG (before)", "PNG (after)"],
    rows: [
      { label: "Transparency", values: ["Not supported", "Supported"] },
      { label: "Compression", values: ["Lossy, detail is discarded", "Lossless, pixel-perfect"] },
      { label: "Best for", values: ["Photos, large images for sharing", "Screenshots, logos, line art"] },
    ],
  },
  faq: [
    {
      question: "Does converting a JPG to PNG lose quality?",
      answer:
        "No. PNG is lossless, so the pixels from your JPG are kept exactly. The file size usually grows, since PNG doesn't compress photos as tightly as JPG.",
    },
    {
      question: "Is my photo uploaded anywhere?",
      answer:
        "No. The conversion happens on your own device, inside this browser tab. The file never leaves your computer.",
    },
    {
      question: "Can I convert more than 3 files at once?",
      answer:
        "Not right now - batches are limited to 3 files so the page stays fast for everyone. Run the tool again for more files.",
    },
  ],
};

export default content;
