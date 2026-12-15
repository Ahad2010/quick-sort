import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "jpg-to-png",
  title: "JPG to PNG: free, in your browser - Quick Sort",
  metaDescription:
    "Convert JPG images to PNG for free, up to 3 at once. Nothing uploads to a server - the file is read and converted right in your browser.",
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
    "Keeps every pixel of fine detail, since PNG is a lossless format - a JPG has no transparency to begin with, so there's none lost.",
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
        "Add your JPG files by dragging them into the drop zone, clicking to browse your device, or pasting straight from your clipboard with Ctrl+V - whichever is quickest at the time. Each file is checked against its real content, not just its name, before conversion starts, so a renamed file that isn't truly a JPG is caught early with a clear message instead of a confusing failure later. Once you select Convert, your browser decodes each JPG, draws it onto a canvas, and re-encodes it as a lossless PNG, entirely on your own device, with nothing uploaded at any point in the process.",
      ],
    },
    {
      heading: "Why convert JPG to PNG",
      paragraphs: [
        "PNG is lossless, so once a JPG is converted, no further detail is lost on repeated edits or re-saves - every pixel is stored exactly, instead of being approximated the way JPG's compression works. PNG also supports transparency, which JPG cannot store at all, so it's the better choice for logos, screenshots and graphics that need a see-through background added later in an editor.",
      ],
    },
    {
      heading: "What changes when a JPG becomes a PNG",
      paragraphs: [
        "A JPG's compression already discarded some fine detail the moment it was first saved, and converting to PNG cannot bring that detail back - it simply stops any further loss from happening on top of it. The resulting PNG file is usually larger than the original JPG, since lossless storage takes more space than JPG's lossy compression, which is expected and not a sign anything went wrong with the file or the conversion itself.",
      ],
    },
    {
      heading: "When PNG is the better format, and when JPG still wins",
      paragraphs: [
        "PNG suits screenshots, logos, line art and any image with flat colours or text, since lossless storage keeps sharp edges crisp instead of introducing the soft blur JPG compression can cause around fine lines. JPG remains the better choice for ordinary photos meant for sharing, since its smaller file size matters more there than pixel-perfect storage does. Converting a photo-heavy JPG to PNG mainly makes sense when a lossless archive copy, or added transparency, is actually needed for what comes next, rather than for everyday sharing.",
      ],
    },
    {
      heading: "A practical example",
      paragraphs: [
        "Say a screenshot was saved as a JPG by a tool that only offers that format, and it now needs to go into a document or presentation where soft, blurry edges around text would be distracting. Converting it to PNG here keeps every edge and letterform sharp, since PNG doesn't apply the same lossy compression that caused the blur in the first place, and the document reader never sees the softened text that the original JPG introduced into every screenshot it saved.",
      ],
    },
    {
      heading: "Common problems and fixes",
      paragraphs: [
        "If a file is rejected, the message above the drop zone explains why - usually that it isn't really a JPG, or that it's over the 50 MB limit for a single file. If the resulting PNG looks larger than expected, that's normal: PNG trades file size for keeping every pixel exactly as it was, unlike JPG's smaller, lossy files. Converting the same JPG twice always produces the same PNG, since nothing about the process depends on your device or browser beyond basic image decoding, which every modern browser handles identically.",
      ],
    },
  ],
  faq: [
    {
      question: "Does converting a JPG to PNG lose quality?",
      answer:
        "No. PNG is lossless, so the pixels from your JPG are kept exactly as they were at the moment of conversion. The file size usually grows, since PNG doesn't compress photos as tightly as JPG does.",
    },
    {
      question: "Is my photo uploaded anywhere?",
      answer:
        "No. The conversion happens on your own device, inside this browser tab, from start to finish. The file never leaves your computer at any point during or after the process.",
    },
    {
      question: "Can I convert more than 3 files at once?",
      answer:
        "Not in a single batch - batches are limited to 3 files so the page stays fast and responsive for everyone. Run the tool again right after for any further files you need converted.",
    },
    {
      question: "Does the JPG get its lost detail back as a PNG?",
      answer:
        "No. JPG already discarded some detail when it was first saved and compressed, and converting to PNG only locks in what's left from that point - it keeps every pixel going forward, but can't restore detail JPG removed earlier on.",
    },
    {
      question: "Are my images uploaded to a server?",
      answer:
        "No. Every conversion happens inside your own browser tab, on your own device. Your JPG files are never sent anywhere else, before, during or after the conversion runs, and the tool keeps working even offline once loaded.",
    },
    {
      question: "Why would I want a larger PNG instead of my smaller JPG?",
      answer:
        "Mainly for lossless quality or transparency - a PNG won't degrade further on repeated edits, and it can hold a see-through background, which JPG can never do regardless of how it's saved.",
    },
  ],
};

export default content;
