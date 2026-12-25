import type { GuideContent } from "./types";

const content: GuideContent = {
  slug: "how-to-turn-photos-into-one-pdf",
  title: "Turn Photos Into One PDF: free, step-by-step - Quick Sort",
  metaDescription:
    "Combine JPG, PNG or other photos into a single PDF, free and in your browser. Each page matches its photo - no sign-up, no upload, no watermark.",
  h1: "How to Turn Photos Into One PDF",
  summary: "Combine up to 3 photos into a single PDF, one photo per page, free and in your browser.",
  quickAnswer:
    "Open Image to PDF, add up to 3 photos (JPG, PNG, WEBP, GIF or BMP, mixed formats are fine), select Convert, and download one PDF with each photo on its own page - sized to match that photo.",
  steps: [
    "Open Image to PDF and add up to 3 photos by dragging them in or choosing them from your device.",
    "Select Convert - each photo becomes its own page, sized to that photo's own dimensions.",
    "Download the combined PDF.",
    "Have more than 3 photos, or need to reorder the pages afterwards? Repeat in a second batch, then use Merge PDF to combine the results in the order you want.",
  ],
  tools: ["image-to-pdf", "jpg-to-pdf", "merge-pdf"],
  faq: [
    {
      question: "Can I mix JPG and PNG photos in one PDF?",
      answer: "Yes - Image to PDF accepts a mix of JPG, PNG, WEBP, GIF and BMP in the same batch. We tested a transparent PNG and a JPG together: a 2,384-byte PNG and a 980-byte JPG combined into a 4,517-byte, 2-page PDF.",
    },
    {
      question: "What happens to a transparent PNG?",
      answer: "Its transparency is kept, not filled with white - we checked the actual PDF file this tool produces and confirmed the image's alpha channel is embedded, not flattened. Most PDF viewers show a plain white page behind it, simply because an empty page has nothing else drawn there.",
    },
    {
      question: "Will my photos be resized to a standard paper size like A4?",
      answer: "No - each page is sized to match its own photo's pixel dimensions, so nothing is cropped or stretched.",
    },
    {
      question: "I have more than 3 photos - what do I do?",
      answer: "Convert in a few batches of up to 3, then use Merge PDF to combine the resulting PDFs into one, in the order you choose.",
    },
  ],
  relatedGuide: "how-to-merge-pdf-files",
  updated: "2026-12-25",
};

export default content;
