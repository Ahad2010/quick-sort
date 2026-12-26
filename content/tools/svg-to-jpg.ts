import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "svg-to-jpg",
  title: "SVG to JPG: free, in your browser - Quick Sort",
  metaDescription:
    "Convert SVG to JPG free, up to 3 files at a time, 50 MB each. Runs in your browser - nothing uploads to a server. No sign up, no watermark.",
  h1: "SVG to JPG Converter",
  intro:
    "Turn a vector SVG into a flat JPG photo file that opens everywhere. Add up to 3 files, convert, and download.",
  quickAnswer:
    "Drop up to 3 SVG files into the box above, or choose them from your device, then select Convert. Your browser draws the vector artwork onto a canvas, fills any transparent area with white, and saves it as a JPG, ready to download. Nothing is uploaded, and each file can be up to 50 MB.",
  howTo: [
    "Add up to 3 SVG files by dragging them into the box or choosing them from your device.",
    "Select Convert and let your browser rasterize the vector artwork - no file ever leaves your device.",
    "Download the JPG, or all of them together as a ZIP if you converted more than one.",
  ],
  features: [
    "Runs fully in your browser - your SVG files are never uploaded anywhere.",
    "JPG opens in essentially every app, browser and printer, unlike vector SVGs some tools can't read.",
    "Converts up to 3 files at once, each up to 50 MB.",
    "Works on both desktop and mobile browsers.",
  ],
  limits: [
    "Up to 3 files per batch, 50 MB per file.",
    "JPG has no transparency, so any transparent area in the SVG is filled with white.",
    "The SVG is rasterized at the size it would render at in a browser - one with no set width or height falls back to a default size.",
  ],
  comparisonTable: {
    caption: "SVG compared with JPG",
    columns: ["Aspect", "SVG (before)", "JPG (after)"],
    rows: [
      { label: "Type", values: ["Vector, scales to any size", "Fixed pixel grid"] },
      { label: "Transparency", values: ["Supported", "Gone - filled with white"] },
      { label: "Opens in", values: ["Browsers and vector editors", "Essentially everything"] },
    ],
  },
  guideSections: [
    {
      heading: "A practical example first",
      paragraphs: [
        "Say an icon or illustration was exported as SVG, but a print shop's upload form only accepts JPG files. Drop the SVG in, convert, and download a JPG with a plain white background filling in where the transparent areas used to be, ready to submit without the form rejecting it for the wrong file type.",
      ],
    },
    {
      heading: "We tested it",
      paragraphs: [
        "We converted the same 288-byte sample SVG used in our SVG to PNG test through this tool instead. The JPG came out at 300x150 pixels and 4,594 bytes - smaller than the PNG version of the same artwork (6,384 bytes), which matches what JPG's lossy compression is built for: smaller files, at the cost of transparency and a little sharpness.",
      ],
    },
    {
      heading: "Sizing: how the output dimensions are chosen",
      paragraphs: [
        "If the SVG has a width and height, or a viewBox, set on its root element, the JPG comes out at that size. If none of those are set, the browser falls back to its own default size for an SVG with no declared dimensions, the same size it would use if that SVG were simply placed on a web page with no extra sizing applied.",
      ],
    },
    {
      heading: "What changes when an SVG becomes a JPG",
      paragraphs: [
        "An SVG is a set of drawing instructions a browser redraws fresh every time, so it scales to any size with no loss of sharpness. A JPG is a fixed grid of pixels at one size, always lossy, with no transparency at all. Converting here locks the artwork in at one size and fills any transparent pixels with plain white before saving, and the shapes inside the SVG can no longer be edited as vector data afterwards - only the flattened pixels remain.",
      ],
    },
    {
      heading: "When JPG makes sense instead of PNG",
      paragraphs: [
        "Choose JPG when the destination expects a plain photo-style file and doesn't need a transparent background - a print form, an older upload box, or a place that specifically rejects PNGs. If the SVG has a transparent background that matters, converting to [PNG](/svg-to-png/) instead keeps that transparency rather than filling it with white.",
      ],
    },
    {
      heading: "A note on SVGs that link outside themselves",
      paragraphs: [
        "An SVG file is loaded here the same safe way a browser normally displays one: as an image, so any script tags inside it never run. If the SVG itself references an outside image, font or stylesheet by address, your browser may still try to fetch that one outside address while rendering it, exactly as it would on any web page containing that SVG.",
      ],
    },
    {
      heading: "Common problems and fixes",
      paragraphs: [
        "If a file is rejected, the message above the drop zone explains why - usually that the file isn't really an SVG, or that it's over the 50 MB limit. If white edges appear around artwork that used to look clean, that's the transparency fill at work - converting to PNG instead will keep those edges transparent.",
      ],
    },
  ],
  faq: [
    {
      question: "What happens to transparent parts of my SVG?",
      answer:
        "JPG cannot store transparency, so any transparent pixels in your SVG are filled with plain white before the file is saved. If your artwork has no transparency, nothing visibly changes in this step.",
    },
    {
      question: "What size will the JPG come out at?",
      answer:
        "Whatever size the SVG would render at in a normal browser tab - usually the width and height set on the file itself. If none are set, a sensible default size is used instead.",
    },
    {
      question: "Do scripts inside an SVG run during conversion?",
      answer:
        "No. The SVG is loaded the same safe way a browser displays any image, which never executes scripts embedded inside the file, regardless of what the SVG itself contains or where it came from.",
    },
    {
      question: "Can I convert more than one SVG at a time?",
      answer:
        "Yes, up to 3 files in one batch, each up to 50 MB. Convert them together and download a ZIP with all the JPGs inside, or run the tool again for further files.",
    },
    {
      question: "Are my files uploaded to a server?",
      answer:
        "No. Every conversion happens inside your own browser tab, on your device. Your SVG files are never sent anywhere.",
    },
    {
      question: "Should I use PNG instead for a logo with a see-through background?",
      answer:
        "Yes. JPG always fills transparency with white, so a logo meant to sit over other content will show a white box around it. Convert to PNG instead to keep the see-through background.",
    },
    {
      question: "Is the JPG really smaller than converting the same SVG to PNG?",
      answer:
        "Usually, yes - we tested the same sample SVG both ways and got a 4,594-byte JPG against a 6,384-byte PNG. JPG's lossy compression trades a little sharpness and all transparency for a smaller file.",
    },
  ],
  updated: "2026-12-25",
};

export default content;
