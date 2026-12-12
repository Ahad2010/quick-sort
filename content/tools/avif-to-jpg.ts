import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "avif-to-jpg",
  title: "AVIF to JPG Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert AVIF to JPG free, up to 3 files at a time, 50 MB each. Runs in your browser - nothing uploads to a server. No sign up, no watermark.",
  h1: "AVIF to JPG Converter",
  intro:
    "Turn an AVIF image into a JPG that opens everywhere. Add up to 3 images, convert, and download.",
  quickAnswer:
    "Drop up to 3 AVIF files into the box above, or choose them from your device, then select Convert. Your browser flattens any transparent areas to white and saves each file as a JPG, ready to download right away. Nothing is uploaded, no account is needed, and each file can be up to 50 MB.",
  howTo: [
    "Add up to 3 AVIF images by dragging them into the box or choosing them from your device.",
    "Select Convert and let your browser do the work - no file ever leaves your device.",
    "Download the JPG, or all of them together as a ZIP if you converted more than one.",
  ],
  features: [
    "Runs fully in your browser - your images are never uploaded anywhere.",
    "JPG opens in essentially every app, browser and printer, unlike AVIF, which some older software still can't read.",
    "Converts up to 3 files at once, each up to 50 MB.",
    "Works on both desktop and mobile browsers.",
  ],
  limits: [
    "Up to 3 files per batch, 50 MB per file.",
    "JPG has no transparency - any transparent area in the AVIF is filled with white.",
    "This tool depends on your browser being able to open AVIF files - current Chrome, Firefox and Edge all can; older browsers may not.",
  ],
  comparisonTable: {
    caption: "AVIF compared with JPG",
    columns: ["Aspect", "AVIF (before)", "JPG (after)"],
    rows: [
      { label: "Transparency", values: ["Supported", "Gone - filled with white"] },
      { label: "Compression", values: ["Very efficient, lossy or lossless", "Lossy, less efficient than AVIF"] },
      { label: "Opens in", values: ["Recent browsers and apps", "Essentially everything"] },
    ],
  },
  guideSections: [
    {
      heading: "How this AVIF to JPG converter works",
      paragraphs: [
        "Add your AVIF files by dragging them into the drop zone or clicking to browse your device - both work the same way. Each file is checked against its real content, not just its name, before conversion starts. Once you select Convert, your browser decodes the AVIF, draws it onto a canvas, and re-encodes it as a JPG, entirely on your own device.",
      ],
    },
    {
      heading: "What changes when an AVIF becomes a JPG",
      paragraphs: [
        "AVIF is a newer, very efficient format - it can be lossy or lossless, supports transparency, and typically produces smaller files than JPG at a similar visual quality. JPG is older and simpler: always lossy, and with no transparency at all. Converting here fills any transparent pixels with plain white before saving, and the result will usually be a larger file than the AVIF was, since JPG's compression isn't as efficient.",
      ],
    },
    {
      heading: "When to convert, and when to keep the AVIF",
      paragraphs: [
        "Convert to JPG when the AVIF needs to go somewhere that doesn't support it yet - some older devices, certain apps, and software built before AVIF became common. Keep the AVIF if it's for a modern website or app, since current browsers display it directly and it's typically the smaller, more efficient file. If you specifically need transparency kept, JPG can't help either way - converting AVIF to PNG instead keeps it.",
      ],
    },
    {
      heading: "Browser support: why this matters more here",
      paragraphs: [
        "Unlike JPG or PNG, AVIF decoding isn't guaranteed in every browser - current versions of Chrome, Firefox and Edge can open AVIF files, but older browser versions may not. If a file is rejected here, it's worth confirming the file really is a valid AVIF rather than assuming your browser is the problem, since this tool checks the file's real content before attempting to decode it.",
      ],
    },
    {
      heading: "Quality: why there's no slider",
      paragraphs: [
        "This tool saves every JPG at one fixed, sensible quality setting rather than offering a slider, keeping the conversion to a single click. It's built for a quick, reliable result rather than fine-grained compression control - a dedicated photo editor is the better tool if you need to tune the exact quality level yourself. Because AVIF already compresses well, don't be surprised if the resulting JPG, even at a sensible quality setting, ends up larger than the file you started with.",
      ],
    },
    {
      heading: "A practical example",
      paragraphs: [
        "Say a camera app or design tool exported three photos as AVIF, and an older online form only accepts JPG or PNG uploads. Drop all three into the box, convert, and download a ZIP with all three JPGs ready to submit. If one of the originals has a transparent background - a logo or a cut-out graphic rather than a plain photo - check the converted JPG afterwards, since the white fill behind it will now be visible.",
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
        "JPG cannot store transparency, so any transparent pixels in your AVIF are filled with plain white before the file is saved. If your image has no transparency, nothing changes in this step.",
    },
    {
      question: "Will the JPG be smaller than the AVIF?",
      answer:
        "Usually not. AVIF is a more efficient format than JPG, so converting often increases the file size for the same visual quality, even though JPG is itself a lossy format.",
    },
    {
      question: "Why would I convert AVIF to JPG at all?",
      answer:
        "Mainly for compatibility - JPG opens in essentially any app, browser, printer or editor you'll come across, while some older software and devices still can't open AVIF files directly at all.",
    },
    {
      question: "Can I convert more than one AVIF at a time?",
      answer:
        "Yes, up to 3 files in one batch, each up to 50 MB. Convert them together and download a ZIP with all the JPGs inside, or run the tool again for further files.",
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
