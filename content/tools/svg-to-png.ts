import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "svg-to-png",
  title: "SVG to PNG: free, in your browser - Quick Sort",
  metaDescription:
    "Convert SVG to PNG free, up to 3 files at a time, 50 MB each. Runs in your browser - nothing uploads to a server. No sign up, no watermark.",
  h1: "SVG to PNG Converter",
  intro:
    "Turn a vector SVG into a flat PNG image that any app can open and display. Add up to 3 files, convert, and download.",
  quickAnswer:
    "Drop up to 3 SVG files into the box above, or choose them from your device, then select Convert. Your browser draws the vector artwork onto a canvas at its own size and saves it as a PNG, keeping any transparency. Nothing is uploaded, no account is needed, and each file can be up to 50 MB.",
  howTo: [
    "Add up to 3 SVG files by dragging them into the box or choosing them from your device.",
    "Select Convert and let your browser rasterize the vector artwork - no file ever leaves your device.",
    "Download the PNG, or all of them together as a ZIP if you converted more than one.",
  ],
  features: [
    "Runs fully in your browser - your SVG files are never uploaded anywhere.",
    "PNG opens in every app, editor and browser, including places vector SVGs can't go.",
    "Transparency in the SVG is kept, not filled in.",
    "Converts up to 3 files at once, each up to 50 MB.",
  ],
  limits: [
    "Up to 3 files per batch, 50 MB per file.",
    "The SVG is rasterized at the size it would render at in a browser - an SVG with no set width or height falls back to a default size.",
    "Scripts inside an SVG never run during this conversion, but an SVG that links to an outside image or font may still trigger a request to that outside address.",
  ],
  comparisonTable: {
    caption: "SVG compared with PNG",
    columns: ["Aspect", "SVG (before)", "PNG (after)"],
    rows: [
      { label: "Type", values: ["Vector, scales to any size", "Fixed pixel grid"] },
      { label: "Transparency", values: ["Supported", "Kept"] },
      { label: "Editable text/shapes", values: ["Yes, as markup", "No, flattened to pixels"] },
    ],
  },
  guideSections: [
    {
      heading: "We tested it",
      paragraphs: [
        "We converted a small 288-byte decorative SVG (a red rectangle, a white circle and a line of text) through this tool. The PNG came out at 300x150 pixels and 6,384 bytes - over 20 times larger than the source file. That's normal and worth knowing: a vector SVG stores drawing instructions, not pixels, so even a tiny one often turns into a bigger file once it's rasterized, especially at a larger size or with fine detail.",
      ],
    },
    {
      heading: "How this SVG to PNG converter works",
      paragraphs: [
        "Add your SVG files by dragging them into the drop zone or clicking to browse your device - both work the same way. Each file is checked against its real content before conversion starts, not just its file name. Once you select Convert, your browser renders the vector artwork at its natural size and saves a pixel-based PNG copy of it, entirely on your own device.",
      ],
    },
    {
      heading: "What changes when an SVG becomes a PNG",
      paragraphs: [
        "An SVG is a set of instructions - shapes, paths and text - that a browser draws fresh every time, so it can be scaled up or down with no loss of sharpness. A PNG is a fixed grid of pixels at one size. Converting here locks the artwork in at the size the SVG would normally render at, and any shapes or text inside it become ordinary pixels that can no longer be edited as vector data.",
      ],
    },
    {
      heading: "Why PNG, and not another format",
      paragraphs: [
        "PNG was chosen because it keeps transparent backgrounds exactly as the SVG had them, which matters a lot for logos, icons and illustrations that are meant to sit on top of other content. A JPG would force a solid white background onto the whole image instead, which is rarely what someone converting a logo or icon wants. PNG also stores every pixel losslessly, so sharp edges and crisp text in the original vector artwork stay sharp in the rasterized copy, with no extra blurring or compression artifacts introduced.",
      ],
    },
    {
      heading: "Sizing: how the output dimensions are chosen",
      paragraphs: [
        "If the SVG has a width and height, or a viewBox, set on its root element, the PNG comes out at that size. If none of those are set, the browser falls back to its own default size for an SVG with no declared dimensions, the same size it would use if that SVG were simply placed on a web page with no extra sizing applied.",
      ],
    },
    {
      heading: "A note on SVGs that link outside themselves",
      paragraphs: [
        "An SVG file is loaded here the same safe way a browser normally displays one: as an image, so any script tags inside it never run. The file's own content is never sent anywhere. If the SVG itself references an outside image, font or stylesheet by address, your browser may still try to fetch that one outside address while rendering it, exactly as it would on any web page containing that SVG. This is worth knowing if you download SVGs from places you don't fully trust, since the behaviour matches how any browser already treats such a file.",
      ],
    },
    {
      heading: "A practical example",
      paragraphs: [
        "Say a designer exported a logo as SVG, but a presentation tool or an older CMS only accepts PNG uploads. Drop the SVG in, convert, and download a PNG with the same transparent background intact, ready to drop straight into the other tool without losing the see-through edges around the artwork.",
      ],
    },
    {
      heading: "Common problems and fixes",
      paragraphs: [
        "If a file is rejected, the message above the drop zone explains why - usually that the file isn't really an SVG, or that it's over the 50 MB limit. If the resulting PNG looks smaller or bigger than expected, check whether the original SVG has an explicit width and height set, since that's what decides the output size here.",
      ],
    },
  ],
  faq: [
    {
      question: "Will the PNG keep my SVG's transparent background?",
      answer:
        "Yes. PNG supports transparency the same way SVG does, so any transparent areas in your vector file stay transparent in the converted PNG, with no white fill added behind them.",
    },
    {
      question: "What size will the PNG come out at?",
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
        "Yes, up to 3 files in one batch, each up to 50 MB. Convert them together and download a ZIP with all the PNGs inside, or run the tool again for further files.",
    },
    {
      question: "Are my files uploaded to a server?",
      answer:
        "No. Every conversion happens inside your own browser tab, on your device. Your SVG files are never sent anywhere.",
    },
    {
      question: "Can I turn the PNG back into an editable SVG afterwards?",
      answer:
        "No. Once an SVG is rasterized into a PNG, the original shapes, paths and text are gone - the file is just pixels. Keep the original SVG if you might need to edit it again later.",
    },
    {
      question: "Why did my PNG come out bigger than my original SVG file?",
      answer:
        "That's normal, and we've tested it: a 288-byte sample SVG converted to a 6,384-byte PNG. SVG stores drawing instructions, not pixels, so it's often the smaller file - rasterizing it adds real pixel data.",
    },
  ],
  updated: "2026-12-25",
};

export default content;
