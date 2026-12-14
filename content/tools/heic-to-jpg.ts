import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "heic-to-jpg",
  title: "HEIC to JPG Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert iPhone HEIC photos to JPG for free, up to 3 at once. Nothing uploads to a server - the file is read and converted right in your browser.",
  h1: "HEIC to JPG Converter",
  intro:
    "Turn an iPhone HEIC photo into a JPG that opens everywhere - Windows, Android, old apps, anywhere JPG works. Add up to 3 photos, convert, and download.",
  quickAnswer:
    "Drop up to 3 HEIC files into the box above, or choose them from your device, then select Convert. Your browser decodes each HEIC photo and re-encodes it as a JPG, ready to download right away. Nothing is uploaded, no account is needed, and each file can be up to 50 MB.",
  howTo: [
    "Add up to 3 HEIC photos by dragging them into the box or choosing them from your device.",
    "Select Convert and let your browser do the work - no file ever leaves your device.",
    "Download the JPG, or all of them together as a ZIP if you converted more than one.",
  ],
  features: [
    "Runs fully in your browser - your photos are never uploaded anywhere.",
    "JPG opens on virtually every device, app and website, unlike HEIC.",
    "Converts up to 3 files at once, each up to 50 MB.",
    "Works on both desktop and mobile browsers.",
  ],
  limits: [
    "Up to 3 files per batch, 50 MB per file.",
    "HEIC files that contain multiple images (a Live Photo, a burst) convert only the primary photo.",
    "JPG is a lossy format, so very fine detail can soften slightly compared with the original HEIC.",
  ],
  guideSections: [
    {
      heading: "Why iPhones save photos as HEIC",
      paragraphs: [
        "HEIC is Apple's modern photo format - it stores high-quality images at roughly half the file size of an equivalent JPG, which is why iPhones use it by default. The tradeoff is that a lot of software outside Apple's own ecosystem, especially on Windows and many websites, still doesn't open HEIC directly, which is exactly the gap this converter closes.",
      ],
    },
    {
      heading: "How this HEIC to JPG converter works",
      paragraphs: [
        "Add your HEIC files by dragging them into the drop zone or choosing them from your device. Each file is checked by its real content, not just its name, before conversion starts. Once you select Convert, your browser decodes the HEIC image and re-encodes it as a standard JPG, entirely on your own device - nothing is uploaded at any point in the process.",
      ],
    },
  ],
  faq: [
    {
      question: "Why won't my iPhone photo open on my Windows PC?",
      answer:
        "iPhones save photos as HEIC by default, and many Windows apps and websites don't support that format directly. Converting to JPG here fixes that instantly.",
    },
    {
      question: "Will I lose photo quality converting HEIC to JPG?",
      answer:
        "JPG is a lossy format, so there's a very slight quality tradeoff, but at the quality level used here it's not noticeable to the eye for a typical photo.",
    },
    {
      question: "Is my photo uploaded anywhere?",
      answer:
        "No. The conversion happens entirely on your own device, inside this browser tab, from start to finish.",
    },
    {
      question: "Can I convert more than 3 files at once?",
      answer:
        "Yes, up to 3 files in one batch, each up to 50 MB. Convert them together and download a ZIP with all the JPG files inside.",
    },
  ],
};

export default content;
