import type { GuideContent } from "./types";

const content: GuideContent = {
  slug: "how-to-shrink-photos-for-email",
  title: "Shrink Photos for Email: free, in your browser - Quick Sort",
  metaDescription:
    "A photo too big to email or upload? Shrink it to JPG or WEBP at the quality you pick, free and in your browser - no sign-up, no upload to a server.",
  h1: "How to Shrink Photos for Email or Upload Forms",
  summary: "Pick a quality level and re-encode a photo as a smaller JPG or WEBP, right in your browser.",
  quickAnswer:
    "Open Image Compressor, add your photo, choose JPG or WEBP as the output format, pick a quality level with the slider, then select Compress. You'll see the size before and after, then hold to download.",
  steps: [
    "Open Image Compressor and add your photo (up to 50 MB).",
    "Choose JPG for the smallest file, or WEBP if the site or form you're uploading to supports it.",
    "Drag the quality slider - around 60-75% is a good starting point for most photos - and compare the size shown before and after.",
    "Select Compress, then hold to download the smaller file.",
  ],
  tools: ["image-compressor", "jpg-to-webp", "heic-to-jpg"],
  faq: [
    {
      question: "Will compressing lose photo quality?",
      answer:
        "Yes, to some degree - a lower quality setting shrinks the file further at the cost of some visible softening. Around 60-75% quality is usually unnoticeable for everyday photos.",
    },
    {
      question: "Should I pick JPG or WEBP?",
      answer: "JPG is the safest choice since every site and app opens it. WEBP often compresses a little smaller for the same quality, if the destination accepts it.",
    },
    {
      question: "What happens to a transparent photo?",
      answer: "Both JPG and WEBP output here flatten any transparency onto a white background.",
    },
    {
      question: "My photo is a HEIC file from an iPhone - can I compress that directly?",
      answer: "Convert it to JPG first with HEIC to JPG, then compress the JPG if it still needs to be smaller.",
    },
  ],
  relatedGuide: "how-to-open-heic-photos-on-windows",
  updated: "2026-12-14",
};

export default content;
