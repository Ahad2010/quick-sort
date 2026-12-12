import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "webp-to-png",
  title: "WEBP to PNG Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert WEBP to PNG free, up to 3 files at a time, 50 MB each. Keeps transparency and full quality. Runs in your browser, nothing uploads.",
  h1: "WEBP to PNG Converter",
  intro:
    "Turn a WEBP image into a lossless PNG that opens in older software too. Add up to 3 images, convert, and download.",
  quickAnswer:
    "Drop up to 3 WEBP files into the box above, or choose them from your device, then select Convert. Your browser re-encodes each one as a lossless PNG, keeping any transparent areas, ready to download right away. Nothing is uploaded, no account is needed, and each file can be up to 50 MB.",
  howTo: [
    "Add up to 3 WEBP images by dragging them into the box or choosing them from your device.",
    "Select Convert and let your browser do the work - no file ever leaves your device.",
    "Download the PNG, or all of them together as a ZIP if you converted more than one.",
  ],
  features: [
    "Runs fully in your browser - your images are never uploaded anywhere.",
    "Keeps transparency, since both WEBP and PNG support it.",
    "Converts up to 3 files at once, each up to 50 MB.",
    "Works on both desktop and mobile browsers.",
  ],
  limits: [
    "Up to 3 files per batch, 50 MB per file.",
    "An animated WEBP is read as a still image - only its first frame is converted.",
    "PNG files are usually larger than an equivalent WEBP - that's expected with a lossless format.",
  ],
  comparisonTable: {
    caption: "WEBP compared with PNG",
    columns: ["Aspect", "WEBP (before)", "PNG (after)"],
    rows: [
      { label: "Transparency", values: ["Supported", "Supported"] },
      { label: "Animation", values: ["Can be animated", "Always a single still image"] },
      { label: "Opens in", values: ["Modern browsers and apps", "Essentially everything"] },
    ],
  },
  guideSections: [
    {
      heading: "How this WEBP to PNG converter works",
      paragraphs: [
        "Add your WEBP files by dragging them into the drop zone or clicking to browse your device. Each file is checked against its real content - the WEBP container's actual bytes - before conversion starts, catching a mislabelled file early. Selecting Convert decodes the image in your browser, draws it to a canvas, and re-encodes it as a PNG, with nothing ever sent to a server.",
      ],
    },
    {
      heading: "What changes when a WEBP becomes a PNG",
      paragraphs: [
        "Transparency survives this conversion without any change - both formats support it the same way, so a WEBP with a see-through background stays see-through as a PNG. The bigger shift is compression and animation. PNG is lossless, so the pixels are kept exactly from here on, usually at the cost of a larger file than the WEBP was. If the source WEBP was animated, only its first frame carries over, since PNG has no concept of animation either.",
      ],
    },
    {
      heading: "When to convert, and when to keep the WEBP",
      paragraphs: [
        "PNG is the safer choice when the file is going somewhere that might not recognise WEBP - certain older image editors, some print software, and a handful of apps still expect PNG or JPG. It's also the better pick before further lossless editing, since no extra compression is applied on the way in. If the destination is a modern website instead, there's often no need to convert at all; WEBP already displays fine there and is usually the smaller file.",
      ],
    },
    {
      heading: "Quality: nothing to lose going this direction",
      paragraphs: [
        "Unlike converting to JPG, there's no quality setting to think about here - PNG is lossless, so whatever detail made it through the original WEBP is kept exactly in the output. If the WEBP itself was saved with lossy compression, that earlier loss is already baked into the pixels and converting to PNG can't recover it, but nothing further is lost in this step.",
      ],
    },
    {
      heading: "Using your PNG afterwards",
      paragraphs: [
        "A PNG opens in practically any image viewer, editor or upload form, which is usually the reason to convert away from WEBP. The \"Convert to\" option in the workspace above also lets you pick JPG or a single-page PDF instead, reading the file's real format first so it always starts from the right place. Converting a PNG back to WEBP later is straightforward with the PNG to WEBP tool, though a fresh lossy pass will apply at that point.",
      ],
    },
    {
      heading: "A practical example",
      paragraphs: [
        "Say a colleague sends over three WEBP graphics for a print job, and the design software you're using only imports PNG or JPG reliably. Drop all three into the box, convert, and download a ZIP with all three PNGs, each with its transparency intact so they'll drop cleanly onto any background in the layout. Check one of them at full size afterwards - if the original WEBP was animated, confirm the still frame you got is the one you actually wanted.",
      ],
    },
    {
      heading: "Common problems and fixes",
      paragraphs: [
        "If a file is rejected, the message above the drop zone explains why - usually that it isn't really a WEBP, or that it's over the 50 MB limit. To convert more than 3 files, run the tool again for the next batch. If the PNG you get is larger than expected, that's normal: lossless formats compress photos less aggressively than WEBP does, especially for busy, photographic images rather than flat graphics.",
      ],
    },
  ],
  faq: [
    {
      question: "Does my WEBP keep its transparent background?",
      answer:
        "Yes. PNG supports transparency the same way WEBP does, so any transparent pixels in your original file carry over unchanged to the converted PNG, with no loss of detail around the transparent edges.",
    },
    {
      question: "What happens if my WEBP is animated?",
      answer:
        "Only the first frame is converted. PNG has no animation support, so the rest of the frames aren't included in the output - the result is always a single still image, not a shortened version of the animation.",
    },
    {
      question: "Will the PNG look better than the WEBP?",
      answer:
        "The PNG won't lose any further detail in this step, but it can't restore detail the WEBP already discarded if it was saved with lossy compression originally - the conversion is a copy, not a quality upgrade.",
    },
    {
      question: "Can I convert more than one WEBP at a time?",
      answer:
        "Yes, up to 3 files in one batch, each up to 50 MB. Convert them together and download a ZIP with all the PNGs inside, or run the tool again for further files.",
    },
    {
      question: "Are my images uploaded to a server?",
      answer:
        "No. Every conversion happens inside your own browser tab, on your device. Your WEBP files are never sent anywhere, and the tool keeps working offline once the page has first loaded in your browser.",
    },
    {
      question: "Why is my PNG bigger than the original WEBP?",
      answer:
        "PNG is lossless and WEBP usually isn't, so the PNG often ends up larger for the same image. That's expected and not a sign anything went wrong in the conversion.",
    },
  ],
};

export default content;
