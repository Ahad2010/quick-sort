import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "png-to-jpg",
  title: "PNG to JPG Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert PNG images to JPG for free. Nothing uploads to a server - the file is read and converted right in your browser.",
  h1: "PNG to JPG Converter",
  intro:
    "Turn a PNG image into a JPG. Add up to 3 images, convert, and download - all without leaving this page.",
  howTo: [
    "Add up to 3 PNG images by dragging them in or choosing them from your device.",
    "Check the file list - remove anything that doesn't belong.",
    "Select Convert and wait a moment while your browser does the work.",
    "Download the JPG file, or all of them together as a ZIP.",
  ],
  features: [
    "Runs fully in your browser - your images are never uploaded anywhere.",
    "JPG uses lossy compression, so the file is usually smaller than the PNG.",
    "Converts up to 3 files at once, each up to 50 MB.",
    "Works on both desktop and mobile browsers.",
  ],
  limits: [
    "Up to 3 files per batch, 50 MB per file.",
    "JPG has no transparency - any transparent area is filled with white.",
    "JPG is a lossy format, so converting back and forth will lose a little quality each time.",
  ],
  comparisonTable: {
    caption: "PNG compared with JPG",
    columns: ["Aspect", "PNG (before)", "JPG (after)"],
    rows: [
      { label: "Transparency", values: ["Kept", "Gone - filled with white"] },
      { label: "Compression", values: ["Lossless, pixel-perfect", "Lossy, detail is discarded"] },
      { label: "Best for", values: ["Screenshots, logos, line art", "Photos, large images for sharing"] },
    ],
  },
  faq: [
    {
      question: "What happens to transparent parts of my PNG?",
      answer:
        "JPG cannot store transparency, so any transparent pixels are filled with white before the image is saved.",
    },
    {
      question: "Will the JPG look worse than the PNG?",
      answer:
        "JPG uses lossy compression, so there can be a very small quality difference, but at the default quality it's usually impossible to notice.",
    },
    {
      question: "Is my image uploaded anywhere?",
      answer:
        "No. The conversion happens on your own device, inside this browser tab. The file never leaves your computer.",
    },
  ],
};

export default content;
