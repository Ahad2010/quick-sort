import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "heic-to-png",
  title: "HEIC to PNG Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert iPhone HEIC photos to PNG for free, up to 3 at once. Nothing uploads to a server - the file is read and converted right in your browser.",
  h1: "HEIC to PNG Converter",
  intro:
    "Turn an iPhone HEIC photo into a lossless PNG that opens everywhere. Add up to 3 photos, convert, and download.",
  quickAnswer:
    "Drop up to 3 HEIC files into the box above, or choose them from your device, then select Convert. Your browser decodes each HEIC photo and re-encodes it as a PNG, ready to download right away. Nothing is uploaded, no account is needed, and each file can be up to 50 MB.",
  howTo: [
    "Add up to 3 HEIC photos by dragging them into the box or choosing them from your device.",
    "Select Convert and let your browser do the work - no file ever leaves your device.",
    "Download the PNG, or all of them together as a ZIP if you converted more than one.",
  ],
  features: [
    "Runs fully in your browser - your photos are never uploaded anywhere.",
    "PNG is lossless, so no detail is discarded during conversion the way a JPG output would.",
    "Converts up to 3 files at once, each up to 50 MB.",
    "Works on both desktop and mobile browsers.",
  ],
  limits: [
    "Up to 3 files per batch, 50 MB per file.",
    "PNG files are usually larger than an equivalent JPG - use HEIC to JPG instead if file size matters more.",
    "HEIC files that contain multiple images (a Live Photo, a burst) convert only the primary photo.",
  ],
  guideSections: [
    {
      heading: "PNG or JPG for a converted HEIC photo?",
      paragraphs: [
        "PNG keeps every pixel exactly as decoded with no compression artifacts, which suits a photo you'll edit further or need at maximum quality. JPG compresses more and gives a smaller file, which is usually the better pick for everyday sharing - use HEIC to JPG if that fits your need better.",
      ],
    },
  ],
  faq: [
    {
      question: "Why choose PNG instead of JPG for my iPhone photo?",
      answer:
        "PNG is lossless, so it keeps every detail from the decoded photo with no compression artifacts - useful if you plan to edit the image further.",
    },
    {
      question: "Is my photo uploaded anywhere?",
      answer:
        "No. The conversion happens entirely on your own device, inside this browser tab, from start to finish.",
    },
    {
      question: "Can I convert more than 3 files at once?",
      answer:
        "Yes, up to 3 files in one batch, each up to 50 MB. Convert them together and download a ZIP with all the PNG files inside.",
    },
  ],
};

export default content;
