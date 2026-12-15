import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "image-compressor",
  title: "Image Compressor: shrink JPG & WEBP - Quick Sort",
  metaDescription:
    "Compress a JPG or WEBP without losing much quality - free, in your browser. Pick the quality yourself and see the new size before downloading.",
  h1: "Image Compressor",
  intro: "Shrink an image's file size by choosing the quality yourself - right in your browser, with nothing uploaded.",
  quickAnswer:
    "Upload your image, choose JPG or WEBP and a quality level, then select Compress. Your browser re-encodes the image at a smaller size, ready to hold-to-download, with the before/after size shown. Nothing is uploaded, no account is needed.",
  howTo: [
    "Choose your image or drag it into the box.",
    "Pick an output format (JPG or WEBP) and a quality level.",
    "Select Compress, then hold to download the smaller file.",
  ],
  features: [
    "Runs fully in your browser - your photo is never uploaded anywhere.",
    "Choose your own balance of quality versus file size with a slider.",
    "Shows the exact size before and after, so you can see what you gained.",
  ],
  limits: [
    "JPG output flattens transparency onto a white background; WEBP output keeps transparency, since WEBP supports it.",
    "Lower quality settings trade visible detail for a smaller file - there's no size reduction with no quality cost.",
    "Up to 50 MB per file.",
  ],
  guideSections: [
    {
      heading: "Choosing a quality level",
      paragraphs: [
        "A higher quality setting keeps more detail but produces a larger file; a lower setting shrinks the file further at the cost of some visible softening. For most everyday photos, a quality around 60-75% gives a good balance - try a couple of settings and compare the result before you commit.",
      ],
    },
    {
      heading: "JPG or WEBP output?",
      paragraphs: [
        "WEBP usually compresses more efficiently than JPG at the same visual quality, and it keeps transparency if your source image has any. JPG has no transparency at all - any see-through area is filled with white - but it's the safer pick if the destination needs a format that's guaranteed to open everywhere.",
      ],
    },
  ],
  faq: [
    {
      question: "Will I lose image quality?",
      answer: "Yes, to some degree - that's how file size comes down. You control exactly how much with the quality slider, and can compare before committing to a download.",
    },
    {
      question: "JPG or WEBP - which should I pick?",
      answer: "WEBP usually compresses more efficiently for the same visual quality and keeps transparency, but JPG is the safer choice if the image needs to open everywhere without exception.",
    },
    {
      question: "What happens to a transparent background?",
      answer: "It depends on the output format: WEBP keeps transparency, while JPG has none at all and fills any see-through area with white.",
    },
    {
      question: "What quality level should I use?",
      answer: "Around 60-75% is a good starting point for most photos - a sensible balance of size and visible quality. Try a couple of settings and compare the preview before downloading.",
    },
    {
      question: "Is my photo uploaded anywhere?",
      answer: "No. The compression happens entirely in your browser - nothing is sent anywhere.",
    },
  ],
};

export default content;
