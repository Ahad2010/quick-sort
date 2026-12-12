import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "jpg-to-png",
  title: "JPG to PNG Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert JPG images to PNG for free. Nothing uploads to a server - the file is read and converted right in your browser.",
  h1: "JPG to PNG Converter",
  intro:
    "Turn a JPG photo into a lossless PNG. Add up to 3 images, convert, and download - all without leaving this page.",
  quickAnswer:
    "Drop up to 3 JPG files into the box above, or choose them from your device, then select Convert. Your browser re-encodes each one as a lossless PNG, ready to download right away. Nothing is uploaded, no account is needed, and each file can be up to 50 MB.",
  howTo: [
    "Add up to 3 JPG images by dragging them into the box or choosing them from your device.",
    "Select Convert and let your browser do the work - no file ever leaves your device.",
    "Download the PNG, or all of them together as a ZIP if you converted more than one.",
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
  guideSections: [
    {
      heading: "How this JPG to PNG converter works",
      paragraphs: [
        "Placeholder guide text - this tool is next in line for the full content pass (docs/CONTENT-BLUEPRINT.md), after png-to-jpg is approved. Add your JPG files, select Convert, and your browser decodes and re-encodes each one as a PNG on your own device - nothing is uploaded.",
      ],
    },
    {
      heading: "Why convert JPG to PNG",
      paragraphs: [
        "PNG is lossless, so once a JPG is converted, no further detail is lost on repeated edits or re-saves, and PNG supports transparency if you add it afterwards in an editor. This section will be expanded to the full 500-700 word guide in the next content batch.",
      ],
    },
  ],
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
    {
      question: "Does the JPG get its lost detail back as a PNG?",
      answer:
        "No. JPG already discarded some detail when it was first saved, and converting to PNG only locks in what's left - it keeps every pixel from here on, but can't restore what JPG removed earlier.",
    },
    {
      question: "Are my images uploaded to a server?",
      answer:
        "No. Every conversion happens inside your own browser tab, on your device. Your JPG files are never sent anywhere.",
    },
  ],
};

export default content;
