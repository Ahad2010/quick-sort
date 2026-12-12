import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "gif-to-png",
  title: "GIF to PNG Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert GIF to PNG free, up to 3 files at a time, 50 MB each. Runs in your browser - nothing uploads to a server. No sign up, no watermark.",
  h1: "GIF to PNG Converter",
  intro:
    "Turn a GIF image into a sharp, lossless PNG. Add up to 3 images, convert, and download.",
  quickAnswer:
    "Drop up to 3 GIF files into the box above, or choose them from your device, then select Convert. Your browser saves each one as a PNG, keeping any transparency, ready to download right away. Nothing is uploaded, no account is needed, and each file can be up to 50 MB.",
  howTo: [
    "Add up to 3 GIF images by dragging them into the box or choosing them from your device.",
    "Select Convert and let your browser do the work - no file ever leaves your device.",
    "Download the PNG, or all of them together as a ZIP if you converted more than one.",
  ],
  features: [
    "Runs fully in your browser - your images are never uploaded anywhere.",
    "PNG supports far more colours than GIF, so flat art and screenshots look cleaner.",
    "Converts up to 3 files at once, each up to 50 MB.",
    "Works on both desktop and mobile browsers.",
  ],
  limits: [
    "Up to 3 files per batch, 50 MB per file.",
    "Only the first frame of an animated GIF is converted - the animation itself is not kept.",
    "GIF's colour count is limited to begin with, so the PNG won't add detail the original GIF never had.",
  ],
  comparisonTable: {
    caption: "GIF compared with PNG",
    columns: ["Aspect", "GIF (before)", "PNG (after)"],
    rows: [
      { label: "Colours", values: ["Up to 256", "Millions"] },
      { label: "Animation", values: ["Can be animated", "Always a single still image"] },
      { label: "Transparency", values: ["Simple on/off transparency", "Full transparency support"] },
    ],
  },
  guideSections: [
    {
      heading: "How this GIF to PNG converter works",
      paragraphs: [
        "Add your GIF files by dragging them into the drop zone or clicking to browse your device. Each one is checked against its real file content before anything happens, so a mislabelled file gets caught early. Once you select Convert, your browser decodes the image, draws it onto a canvas, and saves it as a PNG - all on your own device, with nothing sent anywhere.",
      ],
    },
    {
      heading: "The one thing to know first: animated GIFs",
      paragraphs: [
        "This is the detail that matters most for GIF conversions: if your file is an animated GIF, only its very first frame is read and saved. PNG has no way to store animation, so the rest of the frames are simply not part of the output - the result is always a single still picture, not a shorter version of the animation. A static (non-animated) GIF converts with nothing lost in this respect.",
      ],
    },
    {
      heading: "What changes when a GIF becomes a PNG",
      paragraphs: [
        "GIF is limited to a palette of at most 256 colours, which is why gradients and photographic GIFs can show visible banding. PNG has no such limit, so the converted file can represent far more shades, though it obviously can't add detail the original GIF never captured. Transparency carries over, though GIF's version is simpler - a pixel is either fully see-through or fully opaque, with no soft, partial edges - while PNG supports both.",
      ],
    },
    {
      heading: "When to convert, and when to keep the GIF",
      paragraphs: [
        "Convert a static GIF to PNG when you need cleaner colour in flat art, icons or screenshots, or when a tool you're using doesn't accept GIF. If the file is animated and you need to keep the animation, converting here isn't the right tool - it will only give you the first frame as a still image; you'd need a GIF-to-video or frame-extraction tool instead to keep the motion.",
      ],
    },
    {
      heading: "Using your PNG afterwards",
      paragraphs: [
        "A PNG opens in essentially any image viewer, editor or upload form, which is usually the whole point of converting away from GIF. If you'd rather have a JPG or a single-page PDF instead, the \"Convert to\" option in the workspace above offers those, checking the file's real format first either way.",
      ],
    },
    {
      heading: "A practical example",
      paragraphs: [
        "Say you have three small GIF icons saved from an old project, none of them animated, and a form you're filling in only accepts PNG or JPG uploads. Drop all three into the box, convert, and download a ZIP with all three PNGs - the flat colours will look just as crisp, likely a touch cleaner, since PNG isn't limited to GIF's 256-colour palette. If one of the three turns out to be an animated GIF you forgot about, the result will quietly be just its opening frame, so it's worth a quick look afterwards.",
      ],
    },
    {
      heading: "Common problems and fixes",
      paragraphs: [
        "If a file is rejected, the message above the drop zone explains why - usually that it isn't really a GIF, or that it's over the 50 MB limit. To convert more than 3 files, run the tool again for the next batch. If the PNG looks like a single frozen moment rather than the whole animation you expected, that's the expected behaviour for this tool, not an error - see the animated-GIF note above.",
      ],
    },
  ],
  faq: [
    {
      question: "What happens to an animated GIF?",
      answer:
        "Only its first frame is converted. PNG can't store animation, so the rest of the frames aren't included in the output - you'll get one still image, not a shortened animation.",
    },
    {
      question: "Will my GIF's transparency carry over?",
      answer:
        "Yes. GIF's simple on/off transparency is kept in the PNG, which also supports transparency. The edges stay exactly as hard as they were in the original - GIF has no soft, partially transparent pixels to lose.",
    },
    {
      question: "Will the colours look better in the PNG?",
      answer:
        "They can look cleaner, since PNG isn't limited to GIF's 256-colour palette, but the PNG can't add detail that the original GIF's limited palette never captured in the first place.",
    },
    {
      question: "Can I convert more than one GIF at a time?",
      answer:
        "Yes, up to 3 files in one batch, each up to 50 MB. Convert them together and download a ZIP with all the PNGs inside, or run the tool again for further files.",
    },
    {
      question: "Are my images uploaded to a server?",
      answer:
        "No. Every conversion happens inside your own browser tab, on your device. Your GIF files are never sent anywhere, and the tool keeps working offline once the page has first loaded in your browser.",
    },
    {
      question: "How do I keep the animation from my GIF?",
      answer:
        "This tool only keeps the first frame, since PNG can't store motion. To keep the animation, you'd need a different tool that exports to a video format or an animated format, not a PNG converter.",
    },
  ],
};

export default content;
