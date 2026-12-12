import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "bmp-to-jpg",
  title: "BMP to JPG Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert BMP to JPG free, up to 3 files at a time, 50 MB each. Runs in your browser - nothing uploads to a server. No sign up, no watermark.",
  h1: "BMP to JPG Converter",
  intro:
    "Turn a BMP bitmap into a small, shareable JPG. Add up to 3 images, convert, and download.",
  quickAnswer:
    "Drop up to 3 BMP files into the box above, or choose them from your device, then select Convert. Your browser flattens any transparent areas to white and saves each file as a JPG, usually much smaller than the original BMP. Nothing is uploaded, no account is needed, and each file can be up to 50 MB.",
  howTo: [
    "Add up to 3 BMP images by dragging them into the box or choosing them from your device.",
    "Select Convert and let your browser do the work - no file ever leaves your device.",
    "Download the JPG, or all of them together as a ZIP if you converted more than one.",
  ],
  features: [
    "Runs fully in your browser - your images are never uploaded anywhere.",
    "JPG is far smaller than BMP for the same picture, since BMP stores pixels with little or no compression.",
    "Converts up to 3 files at once, each up to 50 MB.",
    "Works on both desktop and mobile browsers.",
  ],
  limits: [
    "Up to 3 files per batch, 50 MB per file.",
    "JPG has no transparency - any transparent area in the BMP is filled with white.",
    "JPG is lossy, so very fine detail can look slightly softer than in an uncompressed BMP.",
  ],
  comparisonTable: {
    caption: "BMP compared with JPG",
    columns: ["Aspect", "BMP (before)", "JPG (after)"],
    rows: [
      { label: "File size", values: ["Large, little compression", "Much smaller"] },
      { label: "Compression", values: ["None or very light", "Lossy"] },
      { label: "Opens in", values: ["Mostly Windows tools", "Essentially everything"] },
    ],
  },
  guideSections: [
    {
      heading: "How this BMP to JPG converter works",
      paragraphs: [
        "Add your BMP files by dragging them into the drop zone or clicking to browse your device - both work the same way. Each file is checked against its real content, not just its name, before conversion starts. Once you select Convert, your browser decodes the BMP, draws it onto a canvas, and re-encodes it as a JPG, entirely on your own device, with nothing ever sent anywhere else.",
      ],
    },
    {
      heading: "What changes when a BMP becomes a JPG",
      paragraphs: [
        "BMP is one of the oldest common image formats, and most BMP files store every pixel with little or no compression, which makes them large. JPG compresses the picture to save space, at the cost of some fine detail you usually won't notice at normal viewing sizes. Converting here fills any transparent pixels with plain white before saving, since JPG doesn't support transparency at all, unlike some other formats.",
      ],
    },
    {
      heading: "Why the file size usually drops so much",
      paragraphs: [
        "A typical BMP stores every single pixel's colour directly, with no attempt to shrink the file. JPG instead looks for patterns in the image and throws away detail the eye is less likely to notice, which is why a BMP that's several megabytes can often become a JPG a fraction of that size, while still looking essentially the same on screen. The exact saving depends on the picture itself - a simple graphic with large flat areas of colour tends to shrink the most, while a busy, highly detailed photo shrinks somewhat less.",
      ],
    },
    {
      heading: "When to keep the BMP instead",
      paragraphs: [
        "Keep the original BMP if you specifically need a pixel-for-pixel, uncompressed copy of the image - some older software, scanners and specialized tools still expect BMP. For everyday sharing, emailing, or posting online, JPG is almost always the better choice: smaller, faster to load, and supported by every device and browser in common use today. Keep a copy of the original BMP somewhere safe too, since the conversion here never touches or deletes it.",
      ],
    },
    {
      heading: "Quality: why there's no slider",
      paragraphs: [
        "This tool saves every JPG at one fixed, sensible quality setting rather than offering a slider, keeping the conversion to a single click. It's built for a quick, reliable result rather than fine-grained compression control - a dedicated photo editor is the better tool if you need to tune the exact quality level yourself for a specific project or print job.",
      ],
    },
    {
      heading: "A practical example",
      paragraphs: [
        "Say an old screenshot tool or a scanner saved several images as BMP, and you want to email them or upload them to a website that doesn't accept BMP at all. Drop up to 3 of them into the box, convert, and download a ZIP with all three JPGs, each far smaller and ready to attach or upload right away, without needing any extra software installed.",
      ],
    },
    {
      heading: "Common problems and fixes",
      paragraphs: [
        "If a file is rejected, the message above the drop zone explains why - usually that the file isn't really a BMP, or that it's over the 50 MB limit. To convert more than 3 files, run the tool again for the next batch. If a BMP has a transparent background, check the converted JPG afterwards, since the white fill behind it will now be clearly visible across the whole image.",
      ],
    },
  ],
  faq: [
    {
      question: "Why is my BMP file so much bigger than other images?",
      answer:
        "BMP typically stores every pixel directly, with little or no compression, unlike JPG or PNG. That's exactly why converting to JPG here usually shrinks the file by a large amount.",
    },
    {
      question: "What happens to transparent parts of my BMP?",
      answer:
        "JPG cannot store transparency, so any transparent pixels in your BMP are filled with plain white before the file is saved. Most BMP files have no transparency to begin with.",
    },
    {
      question: "Will the JPG look exactly the same as the BMP?",
      answer:
        "Very close, but JPG is a lossy format, so some extremely fine detail can look slightly softer than in the original. At normal viewing sizes on a screen, the difference is rarely noticeable to the eye.",
    },
    {
      question: "Can I convert more than one BMP at a time?",
      answer:
        "Yes, up to 3 files in one batch, each up to 50 MB. Convert them together and download a ZIP with all the JPGs inside, or run the tool again for further files.",
    },
    {
      question: "Are my images uploaded to a server?",
      answer:
        "No. Every conversion happens inside your own browser tab, on your device. Your BMP files are never sent anywhere, and the tool keeps working offline once the page has first loaded in your browser.",
    },
    {
      question: "Is JPG a good choice for sharing BMP screenshots?",
      answer:
        "Usually yes. JPG is far smaller and opens everywhere, which makes it a practical choice for sharing or emailing screenshots, as long as you don't need a transparent background kept.",
    },
  ],
};

export default content;
