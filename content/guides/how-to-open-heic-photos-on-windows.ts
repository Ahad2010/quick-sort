import type { GuideContent } from "./types";

const content: GuideContent = {
  slug: "how-to-open-heic-photos-on-windows",
  title: "How to Open iPhone HEIC Photos on Windows | Quick Sort",
  metaDescription:
    "iPhone photos won't open on Windows because they're saved as HEIC. Convert them to JPG or PNG for free, in your browser - no upload, no sign-up.",
  h1: "How to Open iPhone HEIC Photos on Windows",
  summary: "Convert iPhone HEIC photos to JPG or PNG so they open on Windows, Android or anywhere else.",
  quickAnswer:
    "iPhones save photos as HEIC by default, a format most Windows apps don't open directly. Open HEIC to JPG (or HEIC to PNG), add up to 3 photos, convert, and download files that open everywhere.",
  steps: [
    "Copy the HEIC photos from your iPhone to your Windows PC (AirDrop, cable, email, or a cloud folder).",
    "Open HEIC to JPG if you want the smallest file, or HEIC to PNG if you need no quality loss at all.",
    "Add up to 3 HEIC photos by dragging them in or choosing them from your device.",
    "Select Convert, then download the JPG or PNG files - or a ZIP if you converted more than one.",
  ],
  tools: ["heic-to-jpg", "heic-to-png", "image-to-pdf"],
  faq: [
    {
      question: "Why won't my iPhone photos open on my Windows PC?",
      answer:
        "iPhones save photos as HEIC by default, and many Windows apps and websites don't support that format directly. Converting to JPG or PNG fixes that instantly.",
    },
    {
      question: "Should I pick JPG or PNG?",
      answer:
        "JPG gives a smaller file with a very slight, usually unnoticeable quality tradeoff. PNG keeps every pixel exactly as-is but makes a larger file - use PNG only if you need that.",
    },
    {
      question: "Can I convert more than 3 HEIC photos at once?",
      answer: "Up to 3 per batch, each up to 50 MB. Run the tool again for more, or convert in a few batches.",
    },
    {
      question: "What happens to Live Photos or bursts saved as HEIC?",
      answer: "Only the primary photo converts - the motion or burst frames aren't included.",
    },
  ],
  relatedGuide: "how-to-shrink-photos-for-email",
  updated: "2026-12-14",
};

export default content;
