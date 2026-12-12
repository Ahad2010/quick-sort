import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "png-to-webp",
  title: "PNG to WEBP Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert PNG to WEBP free, up to 3 files at a time, 50 MB each. Keeps transparency. Runs in your browser - nothing uploads to a server.",
  h1: "PNG to WEBP Converter",
  intro:
    "Turn a PNG image into a smaller WEBP file for the web, with transparency kept. Add up to 3 images, convert, and download.",
  quickAnswer:
    "Drop up to 3 PNG files into the box above, or choose them from your device, then select Convert. Your browser re-encodes each one as a WEBP, keeping any transparent areas, and the result is ready to download right away. Nothing is uploaded, no account is needed, and each file can be up to 50 MB.",
  howTo: [
    "Add up to 3 PNG images by dragging them into the box or choosing them from your device.",
    "Select Convert and let your browser do the work - no file ever leaves your device.",
    "Download the WEBP, or all of them together as a ZIP if you converted more than one.",
  ],
  features: [
    "Runs fully in your browser - your images are never uploaded anywhere.",
    "Keeps transparency - WEBP supports it the same way PNG does.",
    "Converts up to 3 files at once, each up to 50 MB.",
    "Works on both desktop and mobile browsers.",
  ],
  limits: [
    "Up to 3 files per batch, 50 MB per file.",
    "A small number of older apps and email clients don't display WEBP images.",
    "This tool encodes with a fixed, lossy quality setting - there's no lossless WEBP option here.",
  ],
  comparisonTable: {
    caption: "PNG compared with WEBP",
    columns: ["Aspect", "PNG (before)", "WEBP (after)"],
    rows: [
      { label: "Transparency", values: ["Kept", "Kept"] },
      { label: "Compression", values: ["Lossless, pixel-perfect", "Lossy, built for the web"] },
      { label: "Opens in", values: ["Essentially everything", "All current browsers"] },
    ],
  },
  guideSections: [
    {
      heading: "How this PNG to WEBP converter works",
      paragraphs: [
        "Add your PNG files by dragging them into the drop zone or clicking to browse your device. Each one is checked against its real file content, not its name, before anything happens. Once you select Convert, your browser decodes the PNG, draws it onto a canvas, and re-encodes it as a WEBP - entirely on your device, with nothing sent anywhere.",
      ],
    },
    {
      heading: "What changes when a PNG becomes a WEBP",
      paragraphs: [
        "This is one of the more forgiving conversions: WEBP supports transparency the same way PNG does, so anything transparent in your PNG stays transparent in the WEBP - unlike converting to JPG, nothing gets filled with white here. The main change is compression. PNG is lossless, so every pixel is kept exactly; this tool's WEBP output uses a fixed lossy setting, which usually produces a notably smaller file at a quality that's hard to tell apart from the original on screen.",
      ],
    },
    {
      heading: "When to convert, and when to keep the PNG",
      paragraphs: [
        "WEBP is a strong choice for images going on a website, since every current browser displays it and it tends to load faster than an equivalent PNG. Keep the PNG instead if you're sending the file to software that might not open WEBP - some older image editors, print workflows and a handful of apps still expect PNG or JPG specifically. If in doubt about compatibility, WEBP to PNG converts back easily.",
      ],
    },
    {
      heading: "Quality: why there's no slider",
      paragraphs: [
        "There's no quality slider here - every file is encoded at one fixed setting chosen to look good without an oversized file. That keeps the tool to a single click rather than a setting to tune, which fits a quick web-image conversion. If you need an exact compression ratio for a specific pipeline, a dedicated image tool will give you that control, with separate sliders for quality and for choosing a lossless mode instead.",
      ],
    },
    {
      heading: "Using your WEBP afterwards",
      paragraphs: [
        "Upload the WEBP directly to a website, a content management system, or anywhere else that accepts modern image formats - it'll usually be lighter than the PNG was. If you instead need a JPG or want to re-embed the image in a single-page PDF, the \"Convert to\" option in the workspace above switches the target without re-uploading the file, reading its real format first either way.",
      ],
    },
    {
      heading: "A practical example",
      paragraphs: [
        "Say you've exported three PNG icons from a design tool to add to a web page, and the page feels slow to load. Drop all three into the box, convert, and download a ZIP with all three WEBP versions - each one keeping its transparent background, so they'll still sit correctly over any page colour. Open one in a browser tab afterwards to confirm the edges and any fine detail still look right before publishing.",
      ],
    },
    {
      heading: "Common problems and fixes",
      paragraphs: [
        "If a file is rejected, the message above the drop zone explains why - usually that it isn't really a PNG, or that it's over the 50 MB limit. To convert more than 3 files, run the tool again for the next batch. If a very old email client or app shows a broken image instead of your WEBP, that software likely doesn't support WEBP yet - keep a PNG or JPG copy for that audience.",
      ],
    },
  ],
  faq: [
    {
      question: "Does my PNG keep its transparent background?",
      answer:
        "Yes. WEBP supports transparency just like PNG does, so any transparent areas in your original file stay transparent in the converted WEBP - nothing is filled in with a solid colour at any point.",
    },
    {
      question: "Will converting to WEBP make the file smaller?",
      answer:
        "Usually, yes. This tool encodes WEBP with a lossy setting, which typically produces a smaller file than the original lossless PNG, though the exact size depends on the image itself.",
    },
    {
      question: "Will anyone be unable to open my WEBP file?",
      answer:
        "All current browsers display WEBP without issue. A small number of older apps, some email clients and older software may not, so keep a PNG copy if you need to share with unknown or older systems.",
    },
    {
      question: "Can I convert more than one PNG at a time?",
      answer:
        "Yes, up to 3 files in one batch, each up to 50 MB. Convert them together and download a ZIP with all the WEBP files inside, or run the tool again for further files.",
    },
    {
      question: "Are my images uploaded to a server?",
      answer:
        "No. Every conversion happens inside your own browser tab, on your device. Your PNG files are never sent anywhere, and the tool keeps working offline once the page has first loaded in your browser.",
    },
    {
      question: "Can I get a lossless WEBP instead?",
      answer:
        "Not with this tool - it uses a fixed lossy setting chosen for a good balance of size and quality. For a specific lossless requirement, a dedicated image editor with WEBP export will give you that option.",
    },
  ],
};

export default content;
