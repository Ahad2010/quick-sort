import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "webp-to-jpg",
  title: "WEBP to JPG Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert WEBP to JPG free, up to 3 files at a time, 50 MB each. Runs in your browser - nothing uploads to a server. No sign up, no watermark.",
  h1: "WEBP to JPG Converter",
  intro:
    "Turn a WEBP image into a JPG that opens anywhere. Add up to 3 images, convert, and download.",
  quickAnswer:
    "Drop up to 3 WEBP files into the box above, or choose them from your device, then select Convert. Your browser flattens any transparent areas to white and saves each file as a JPG, ready to download right away. Nothing is uploaded, no account is needed, and each file can be up to 50 MB.",
  howTo: [
    "Add up to 3 WEBP images by dragging them into the box or choosing them from your device.",
    "Select Convert and let your browser do the work - no file ever leaves your device.",
    "Download the JPG, or all of them together as a ZIP if you converted more than one.",
  ],
  features: [
    "Runs fully in your browser - your images are never uploaded anywhere.",
    "JPG opens in almost every app, browser and printer, unlike some older software that can't read WEBP.",
    "Converts up to 3 files at once, each up to 50 MB.",
    "Works on both desktop and mobile browsers.",
  ],
  limits: [
    "Up to 3 files per batch, 50 MB per file.",
    "JPG has no transparency - any transparent area in the WEBP is filled with white.",
    "An animated WEBP is read as a still image - only its first frame is converted.",
  ],
  comparisonTable: {
    caption: "WEBP compared with JPG",
    columns: ["Aspect", "WEBP (before)", "JPG (after)"],
    rows: [
      { label: "Transparency", values: ["Supported", "Gone - filled with white"] },
      { label: "Animation", values: ["Can be animated", "Always a single still image"] },
      { label: "Opens in", values: ["Modern browsers and apps", "Essentially everything"] },
    ],
  },
  guideSections: [
    {
      heading: "How this WEBP to JPG converter works",
      paragraphs: [
        "Add your WEBP files by dragging them into the drop zone or by clicking to browse - both work the same way. Each file is checked against its real content (the WEBP container's actual bytes, not just the file name), so a mislabelled file is caught before anything is converted. Once you select Convert, your browser decodes the image, draws it onto a canvas, and re-encodes it as a JPG. The file never leaves your device.",
      ],
    },
    {
      heading: "What changes when a WEBP becomes a JPG",
      paragraphs: [
        "WEBP is a flexible format: it can be saved either lossy or lossless, and it supports transparency and animation. JPG is simpler - always lossy, never transparent, never animated. Converting here does two things at once: it flattens any transparent pixels to plain white, and if the WEBP was animated, it keeps only the first frame as a still picture. Neither change is subtle, so check the result if your WEBP had either of those features.",
      ],
    },
    {
      heading: "When to convert, and when to keep the WEBP",
      paragraphs: [
        "Convert to JPG when you need a file format that's guaranteed to open everywhere - older software, some printers and plenty of apps still don't read WEBP. Keep the WEBP if you're using it on a website, since current browsers display WEBP directly and it's often a smaller file than an equivalent JPG at the same visual quality. If the image needs a transparent background, JPG can't help either way - WEBP to PNG keeps the transparency instead.",
      ],
    },
    {
      heading: "Quality: why there's no slider",
      paragraphs: [
        "This tool encodes every JPG at one fixed, sensible quality level rather than offering a slider, so there's one less setting to think about before downloading. It's built for a fast, reliable conversion rather than fine-tuned compression control, which a dedicated photo editor is better suited for.",
      ],
    },
    {
      heading: "Using your JPG afterwards",
      paragraphs: [
        "A JPG opens in virtually any photo viewer, phone gallery, email client or upload form, which is the main reason to convert away from WEBP in the first place. If you'd rather have a PNG or a single-page PDF instead, the \"Convert to\" option in the workspace above offers those too, using the same real-content format check. There's no way back to an animated WEBP from the JPG - once only the first frame is kept, the rest of the animation is gone for good.",
      ],
    },
    {
      heading: "A practical example",
      paragraphs: [
        "Say a supplier sends you product photos as WEBP files, and the print shop you're using only accepts JPG. Drop up to 3 of them into the box, convert, and download a ZIP with all the JPGs ready to send on. If any of the originals had a transparent background - a cut-out product shot, say - check the converted JPG first, since the white fill behind the subject will now be visible and may need cropping or a different background before printing.",
      ],
    },
    {
      heading: "Common problems and fixes",
      paragraphs: [
        "If a file is rejected, the message above the drop zone explains why - usually that the file isn't really a WEBP, or that it's over the 50 MB limit. To convert more than 3 files, run the tool again for the next batch. If your source was an animated WEBP and the JPG looks like the wrong moment of the animation, that's expected - only the first frame is ever read; you'll need a frame-export tool if you specifically need a later frame.",
      ],
    },
  ],
  faq: [
    {
      question: "What happens to transparent parts of my WEBP?",
      answer:
        "JPG cannot store transparency, so any transparent pixels are filled with plain white before the file is saved. If your WEBP has no transparent areas, nothing changes in this step.",
    },
    {
      question: "What happens if my WEBP is animated?",
      answer:
        "Only the first frame is converted. JPG can't store animation, so the rest of the frames are not included in the output - the result is always a single still image.",
    },
    {
      question: "Will the JPG look worse than the WEBP?",
      answer:
        "There can be a small quality difference since JPG is lossy, but at this tool's fixed quality setting it's usually hard to notice, especially on photos rather than flat graphics.",
    },
    {
      question: "Can I convert more than one WEBP at a time?",
      answer:
        "Yes, up to 3 files in one batch, each up to 50 MB. Convert them together and download a ZIP with all the JPGs inside, or run the tool again for further files.",
    },
    {
      question: "Are my images uploaded to a server?",
      answer:
        "No. Every conversion happens inside your own browser tab, on your device. Your WEBP files are never sent anywhere, and the page works without an internet connection once it has loaded.",
    },
    {
      question: "Why would I convert to JPG instead of PNG?",
      answer:
        "Choose JPG for photos where a smaller file matters and you don't need transparency. Choose PNG instead - via the \"Convert to\" option - if the image has a transparent background you want to keep.",
    },
  ],
};

export default content;
