import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "image-converter",
  title: "Image Converter - Any Format to JPG, PNG, WEBP or PDF | Quick Sort",
  metaDescription:
    "Convert any image - JPG, PNG, WEBP, GIF, BMP, AVIF or SVG - to JPG, PNG, WEBP or PDF free, right in your browser. The format is detected automatically.",
  h1: "Image Converter",
  intro:
    "Drop in any image - whatever format it's actually in - and this tool detects it for you, then converts it to JPG, PNG, WEBP or PDF. No need to find the exact matching tool for your file first.",
  quickAnswer:
    "Add your image file - JPG, PNG, WEBP, GIF, BMP, AVIF or SVG all work - and the tool reads its first bytes to detect the real format, not just the file name. Pick JPG, PNG, WEBP or PDF as the output and convert. Everything runs in your browser, so the file is never uploaded.",
  howTo: [
    "Drag & drop or choose any image file - its real format is detected automatically.",
    "Pick JPG, PNG, WEBP or PDF as the output format.",
    "Click Convert, then hold the download button to save the result.",
  ],
  features: [
    "Runs fully in your browser - your images are never uploaded anywhere.",
    "Auto-detects the real file format from its bytes, not just the file name or extension.",
    "Accepts JPG, PNG, WEBP, GIF, BMP, AVIF and SVG as input.",
    "Converts to JPG, PNG, WEBP or PDF.",
    "Up to 3 files per batch, each able to be a different input format, all converted to the same output format.",
    "A ZIP download when converting more than one file at once.",
  ],
  limits: [
    "All files in one batch convert to the same output format - run the tool again for a different output.",
    "Up to 3 files per batch, 50 MB per file.",
    "A file whose real format can't be detected (not actually a supported image type) is rejected with a clear message.",
  ],
  guideSections: [
    {
      heading: "Why auto-detect the format",
      paragraphs: [
        "A file's name or extension doesn't always match what it actually is - a screenshot tool might save a PNG with a .jpg name, or a download might lose its extension entirely. Rather than ask you to know and pick the exact input format first, this tool reads the first few bytes of the file (its real \"magic number\") to work out what it actually is, then converts from there.",
      ],
    },
    {
      heading: "When to use this instead of a specific converter",
      paragraphs: [
        "If you already know you have a JPG and want it as a PNG, a dedicated JPG to PNG tool works the same way. This tool is for when you're not sure what format a file is, when you have a mixed batch of different formats you want all converted the same way, or when you just want one tool that handles anything.",
      ],
    },
  ],
  faq: [
    {
      question: "What image formats can I upload?",
      answer: "JPG, PNG, WEBP, GIF, BMP, AVIF and SVG are all detected and accepted as input.",
    },
    {
      question: "Can I convert a mixed batch - some JPGs, some PNGs - at once?",
      answer:
        "Yes. Each file's real format is detected on its own, and all of them convert to whichever single output format you pick.",
    },
    {
      question: "What if the tool can't tell what format my file is?",
      answer:
        "If the file's bytes don't match a supported image format, it's marked with a clear error instead of being silently skipped or guessed at.",
    },
    {
      question: "Are my images uploaded to a server?",
      answer: "No. Detection and conversion both happen entirely in your browser - nothing is sent anywhere.",
    },
  ],
};

export default content;
