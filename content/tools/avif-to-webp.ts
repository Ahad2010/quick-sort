import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "avif-to-webp",
  title: "AVIF to WEBP Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert AVIF to WEBP free, up to 3 files at a time, 50 MB each. Runs in your browser - nothing uploads to a server. No sign up, no watermark.",
  h1: "AVIF to WEBP Converter",
  intro:
    "Turn an AVIF image into a WEBP file for use on more websites and apps. Add up to 3 images, convert, and download.",
  quickAnswer:
    "Drop up to 3 AVIF files into the box above, or choose them from your device, then select Convert. Your browser decodes the AVIF and re-encodes each one as a WEBP file, keeping any transparency. Nothing is uploaded, no account is needed, and each file can be up to 50 MB.",
  howTo: [
    "Add up to 3 AVIF images by dragging them into the box or choosing them from your device.",
    "Select Convert and let your browser do the work - no file ever leaves your device.",
    "Download the WEBP, or all of them together as a ZIP if you converted more than one.",
  ],
  features: [
    "Runs fully in your browser - your images are never uploaded anywhere.",
    "WEBP is supported by every current browser and most modern apps, wider than AVIF support still is.",
    "Transparency in the AVIF is kept, not filled in.",
    "Converts up to 3 files at once, each up to 50 MB.",
  ],
  limits: [
    "Up to 3 files per batch, 50 MB per file.",
    "A small number of older apps and email clients don't display WEBP images.",
    "This tool depends on your browser being able to open AVIF files - current Chrome, Firefox and Edge all can; older browsers may not.",
  ],
  comparisonTable: {
    caption: "AVIF compared with WEBP",
    columns: ["Aspect", "AVIF (before)", "WEBP (after)"],
    rows: [
      { label: "Transparency", values: ["Supported", "Kept"] },
      { label: "Browser support", values: ["Recent browsers only", "Every current browser"] },
      { label: "Compression", values: ["Usually the most efficient", "Efficient, slightly larger than AVIF"] },
    ],
  },
  guideSections: [
    {
      heading: "How this AVIF to WEBP converter works",
      paragraphs: [
        "Add your AVIF files by dragging them into the drop zone or clicking to browse your device - both work the same way. Each file is checked against its real content, not just its name, before conversion starts. Once you select Convert, your browser decodes the AVIF, draws it onto a canvas, and re-encodes it as a WEBP file, entirely on your own device, with nothing ever sent anywhere else at any point in the process.",
      ],
    },
    {
      heading: "What changes when an AVIF becomes a WEBP",
      paragraphs: [
        "AVIF and WEBP are both modern, efficient formats that support transparency, which keeps this conversion fairly gentle compared with converting to an older format. AVIF is usually the more efficient of the two, so the resulting WEBP file is often a little larger than the AVIF was, though both tend to be much smaller than an equivalent PNG or JPG file for most ordinary photos and graphics.",
      ],
    },
    {
      heading: "Why convert AVIF to WEBP instead of keeping it",
      paragraphs: [
        "WEBP has been supported in every major browser for longer than AVIF has, and a wider range of apps, content management systems and image tools accept WEBP uploads today. If a website or platform rejects AVIF uploads specifically, converting to WEBP first is often the quickest fix, without needing to fall back to a much larger JPG or PNG that would also lose the transparent background.",
      ],
    },
    {
      heading: "Browser support: why this matters more here",
      paragraphs: [
        "Unlike JPG or PNG, AVIF decoding isn't guaranteed in every browser - current versions of Chrome, Firefox and Edge can open AVIF files, but older browser versions may not. If a file is rejected here, it's worth confirming the file really is a valid AVIF rather than assuming your browser is the problem, since this tool checks the file's real content before attempting to decode it, not just its name or extension.",
      ],
    },
    {
      heading: "Quality: why there's no slider",
      paragraphs: [
        "This tool saves every WEBP at one fixed, sensible quality setting rather than offering a slider, keeping the conversion to a single click. It's built for a quick, reliable result rather than fine-grained compression control - a dedicated photo editor is the better tool if you need to tune the exact quality level yourself for a specific project. For most everyday uses, the fixed setting strikes a sensible balance between file size and visual quality, with no extra steps required.",
      ],
    },
    {
      heading: "A practical example",
      paragraphs: [
        "Say a design tool exported a set of icons as AVIF with transparent backgrounds, but a website builder's media library only accepts WEBP, JPG or PNG. Drop the AVIF files in, convert, and download a ZIP with all the WEBPs ready to upload, each one keeping its see-through background intact and ready to drop straight into the site without any further editing needed.",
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
        "Nothing changes. WEBP supports transparency the same way AVIF does, so any transparent pixels in your AVIF stay transparent in the converted WEBP file, with nothing filled in behind them.",
    },
    {
      question: "Will the WEBP be smaller than the AVIF?",
      answer:
        "Usually a little larger, since AVIF is typically the more efficient of the two formats, though both are far smaller than an equivalent PNG or JPG file for most ordinary photos.",
    },
    {
      question: "Why would I convert AVIF to WEBP instead of a wider format?",
      answer:
        "WEBP keeps most of AVIF's efficiency and transparency while being supported by a wider range of browsers, apps and platforms that still don't accept AVIF uploads directly today at all.",
    },
    {
      question: "Can I convert more than one AVIF at a time?",
      answer:
        "Yes, up to 3 files in one batch, each up to 50 MB. Convert them together and download a ZIP with all the WEBPs inside, or run the tool again for further files.",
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
