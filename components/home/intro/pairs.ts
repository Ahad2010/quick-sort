/**
 * Headline pairs for the hero pendulum wipe. Each pair must name a tool that
 * is actually published in tools/registry.ts (checked against the registry
 * below) - "Merge them right here" only ships because merge-pdf really is
 * published, same for heic-to-jpg and image-to-text (OCR). The last pair
 * makes a general claim (files never leave the browser) that holds for the
 * whole site rather than one tool.
 */
export type HeadlinePair = {
  question: string;
  answer: string;
};

export const HEADLINE_PAIRS: HeadlinePair[] = [
  { question: "Need JPG from PNG?", answer: "Converted in seconds." },
  { question: "Two PDFs, one file?", answer: "Merge them right here." },
  { question: "iPhone photo won't open?", answer: "HEIC to JPG, done." },
  { question: "Text stuck in an image?", answer: "Read it with OCR." },
  { question: "Worried about uploads?", answer: "Files stay on your device." },
];
