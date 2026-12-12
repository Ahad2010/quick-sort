import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "avif-to-png",
  title: "AVIF to PNG Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert AVIF to PNG free, up to 3 files at a time, 50 MB each. Runs in your browser - nothing uploads to a server. No sign up, no watermark.",
  h1: "AVIF to PNG Converter",
  intro:
    "Turn an AVIF image into a PNG that keeps transparency and opens everywhere. Add up to 3 images, convert, and download.",
  quickAnswer:
    "Drop up to 3 AVIF files into the box above, or choose them from your device, then select Convert. Your browser decodes the AVIF and saves each file as a PNG, keeping any transparency exactly as it was. Nothing is uploaded, no account is needed, and each file can be up to 50 MB.",
  howTo: [
    "Add up to 3 AVIF images by dragging them into the box or choosing them from your device.",
    "Select Convert and let your browser do the work - no file ever leaves your device.",
    "Download the PNG, or all of them together as a ZIP if you converted more than one.",
  ],
  features: [
    "Runs fully in your browser - your images are never uploaded anywhere.",
    "PNG opens in essentially every app, browser and editor, unlike AVIF, which some older software still can't read.",
    "Transparency in the AVIF is kept, not filled in.",
    "Converts up to 3 files at once, each up to 50 MB.",
  ],
  limits: [
    "Up to 3 files per batch, 50 MB per file.",
    "PNG files are usually larger than AVIF for the same picture, since AVIF compresses more efficiently.",
    "This tool depends on your browser being able to open AVIF files - current Chrome, Firefox and Edge all can; older browsers may not.",
  ],
  comparisonTable: {
    caption: "AVIF compared with PNG",
    columns: ["Aspect", "AVIF (before)", "PNG (after)"],
    rows: [
      { label: "Transparency", values: ["Supported", "Kept"] },
      { label: "Compression", values: ["Very efficient, lossy or lossless", "Lossless, less efficient than AVIF"] },
      { label: "Opens in", values: ["Recent browsers and apps", "Essentially everything"] },
    ],
  },
  guideSections: [
    {
      heading: "How this AVIF to PNG converter works",
      paragraphs: [
        "Add your AVIF files by dragging them into the drop zone or clicking to browse your device - both work the same way. Each file is checked against its real content, not just its name, before conversion starts. Once you select Convert, your browser decodes the AVIF, draws it onto a canvas, and re-encodes it as a PNG, entirely on your own device, with nothing ever sent anywhere else.",
      ],
    },
    {
      heading: "What changes when an AVIF becomes a PNG",
      paragraphs: [
        "AVIF is a newer, very efficient format that can be lossy or lossless and supports transparency. PNG is older and always lossless, storing every pixel exactly, with no quality loss at all - but that comes at the cost of a larger file for the same picture, since PNG's compression isn't as efficient as AVIF's. Any transparent pixels in the AVIF are kept transparent in the PNG, with nothing filled in.",
      ],
    },
    {
      heading: "When to convert, and when to keep the AVIF",
      paragraphs: [
        "Convert to PNG when the AVIF needs to go somewhere that doesn't support it yet - some older devices, certain apps, and software built before AVIF became common, especially when transparency needs to be kept exactly. Keep the AVIF if it's for a modern website or app, since current browsers display it directly and it's typically the smaller, more efficient file by a wide margin.",
      ],
    },
    {
      heading: "Browser support: why this matters more here",
      paragraphs: [
        "Unlike JPG or PNG, AVIF decoding isn't guaranteed in every browser - current versions of Chrome, Firefox and Edge can open AVIF files, but older browser versions may not. If a file is rejected here, it's worth confirming the file really is a valid AVIF rather than assuming your browser is the problem, since this tool checks the file's real content before attempting to decode it.",
      ],
    },
    {
      heading: "Why PNG files often end up larger",
      paragraphs: [
        "PNG stores every pixel losslessly with no loss of detail at all, which is great for sharpness but means it can't shrink a file the way AVIF's modern compression can. Don't be surprised if a PNG converted here is noticeably bigger than the AVIF you started with - that's expected, and not a sign anything went wrong during conversion. A photo-heavy image tends to grow the most in this direction, while a simple graphic with flat colours and transparency grows less.",
      ],
    },
    {
      heading: "A practical example",
      paragraphs: [
        "Say a camera app or design tool exported three logos as AVIF with transparent backgrounds, and an older online form only accepts JPG or PNG uploads. Drop all three into the box, convert, and download a ZIP with all three PNGs ready to submit, each one keeping its see-through background intact rather than filling it in with a solid colour. Open one of the PNGs afterwards to confirm the edges still look crisp before sending it off.",
      ],
    },
    {
      heading: "Common problems and fixes",
      paragraphs: [
        "If a file is rejected, the message above the drop zone explains why - usually that the file isn't really an AVIF, or that it's over the 50 MB limit. To convert more than 3 files, run the tool again for the next batch. If nothing happens when you add a file, try a recent version of Chrome, Firefox or Edge - very old browser versions may not be able to open AVIF files at all.",
      ],
    },
  ],
  faq: [
    {
      question: "What happens to transparent parts of my AVIF?",
      answer:
        "Nothing changes. PNG supports transparency the same way AVIF does, so any transparent pixels in your AVIF stay transparent in the converted PNG, with no fill added behind them at all.",
    },
    {
      question: "Will the PNG be smaller than the AVIF?",
      answer:
        "Usually not. AVIF is a more efficient, modern format than PNG, so converting often increases the file size noticeably, even though PNG keeps every pixel without any quality loss at all.",
    },
    {
      question: "Why would I convert AVIF to PNG at all?",
      answer:
        "Mainly for compatibility and transparency together - PNG opens in essentially any app, browser or editor, while keeping a see-through background exactly as the AVIF had it, unlike converting to JPG.",
    },
    {
      question: "Can I convert more than one AVIF at a time?",
      answer:
        "Yes, up to 3 files in one batch, each up to 50 MB. Convert them together and download a ZIP with all the PNGs inside, or run the tool again for further files.",
    },
    {
      question: "Are my images uploaded to a server?",
      answer:
        "No. Every conversion happens inside your own browser tab, on your device. Your AVIF files are never sent anywhere, and the tool keeps working offline once the page has first loaded in your browser.",
    },
    {
      question: "Does this tool work in every browser?",
      answer:
        "The conversion itself runs anywhere, but your browser also needs to be able to open AVIF files to begin with. Current versions of Chrome, Firefox and Edge support this; older browser versions may not.",
    },
  ],
};

export default content;
