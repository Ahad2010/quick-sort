import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "png-to-jpg",
  title: "PNG to JPG Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert PNG to JPG free, up to 3 files at a time, 50 MB each. Runs in your browser - nothing uploads to a server. No sign up, no watermark.",
  h1: "PNG to JPG Converter",
  intro:
    "Turn a PNG image into a JPG for smaller files and wider compatibility. Add up to 3 images, convert, and download.",
  quickAnswer:
    "Drop up to 3 PNG files into the box above, or choose them from your device, then select Convert. Your browser flattens any transparent areas to white and saves each file as a JPG, ready to download straight away. Nothing is uploaded, no account is needed, and each file can be up to 50 MB.",
  howTo: [
    "Add up to 3 PNG images by dragging them into the box or choosing them from your device.",
    "Select Convert and let your browser do the work - no file ever leaves your device.",
    "Download the JPG, or all of them together as a ZIP if you converted more than one.",
  ],
  features: [
    "Runs fully in your browser - your images are never uploaded anywhere.",
    "JPG uses lossy compression, so the file is usually smaller than the PNG.",
    "Converts up to 3 files at once, each up to 50 MB.",
    "Works on both desktop and mobile browsers.",
  ],
  limits: [
    "Up to 3 files per batch, 50 MB per file.",
    "JPG has no transparency - any transparent area is filled with white.",
    "JPG is a lossy format, so converting back and forth will lose a little quality each time.",
  ],
  comparisonTable: {
    caption: "PNG compared with JPG",
    columns: ["Aspect", "PNG (before)", "JPG (after)"],
    rows: [
      { label: "Transparency", values: ["Kept", "Gone - filled with white"] },
      { label: "Compression", values: ["Lossless, pixel-perfect", "Lossy, detail is discarded"] },
      { label: "Best for", values: ["Screenshots, logos, line art", "Photos, large images for sharing"] },
    ],
  },
  guideSections: [
    {
      heading: "How this PNG to JPG converter works",
      paragraphs: [
        "Add your PNG files by dragging them into the drop zone or by clicking to browse your device - both work the same way, so a keyboard or a mouse gets you to the same result. Each file is checked against its real content, not just its name, so a renamed file that isn't actually a PNG is caught and flagged before anything is converted. Once you select Convert, your browser decodes each image, draws it onto a canvas, and re-encodes it as a JPG. The file never leaves your device at any point in that process.",
      ],
    },
    {
      heading: "What changes when a PNG becomes a JPG",
      paragraphs: [
        "PNG stores every pixel exactly as it was saved, which is why screenshots and line art stay perfectly sharp. JPG instead compresses the image by discarding detail the eye is less likely to notice, which is how it reaches a smaller file. The one change every PNG goes through here is transparency: JPG has no way to store a transparent pixel, so any transparent area in your PNG is filled with plain white before the file is saved. If your PNG has no transparency to begin with - a photo you saved as PNG, for example - this step changes nothing visible.",
      ],
    },
    {
      heading: "When to convert, and when to keep the PNG",
      paragraphs: [
        "JPG is the better choice when you're sending a photo by email, uploading it to a form, or posting it somewhere that expects a smaller file and doesn't need a transparent background. Keep the PNG instead when transparency matters - a logo that needs to sit on different colours, an icon, or a screenshot with sharp text and flat colour areas, where JPG's compression can introduce faint blotching around hard edges. If you later need to go the other way, the JPG to PNG converter handles that direction.",
      ],
    },
    {
      heading: "Quality: why there's no slider",
      paragraphs: [
        "This tool doesn't show a quality slider. It encodes every JPG at a single, fixed quality level chosen to look good on screen without producing an unnecessarily large file, so there's one less decision to make before you can download your file. If you need fine control over the exact compression level for a specific use case, a dedicated photo editor will give you that; this tool is built for a quick, no-fuss conversion instead.",
      ],
    },
    {
      heading: "Using your JPG afterwards",
      paragraphs: [
        "A JPG opens in essentially every photo viewer, phone gallery, email client and website upload form, which is the main reason to convert in the first place. The workspace above also has a \"Convert to\" option if you decide you'd rather have a WEBP or a single-page PDF instead of a JPG - it reads your file's real format first, so it always knows what it's starting from. If you convert a JPG back to PNG later for further editing, remember that the detail JPG discarded on the way there doesn't come back.",
      ],
    },
    {
      heading: "A practical example",
      paragraphs: [
        "Say you have three PNG screenshots you took for a report and the form you're uploading to only accepts JPG files under a certain size. Drop all three into the box, select Convert, and you'll get a ZIP containing all three JPGs once the conversion finishes - no need to run the tool three separate times. Because the screenshots likely have a plain white or light background already, filling any transparent area with white won't be noticeable; if one of them is a logo on a transparent background, check it after converting, since that's exactly the case where white filling shows up.",
      ],
    },
    {
      heading: "Common problems and fixes",
      paragraphs: [
        "If a file is rejected, the message above the drop zone says why - usually that the file isn't really a PNG (the tool checks the actual file content, not just its extension), or that it's over the 50 MB limit. If you need to convert more than 3 files, run the tool again for the next batch; this keeps the page fast for everyone. If the Convert button stays disabled, check the file list for a file still showing an error and remove it before trying again.",
      ],
    },
  ],
  faq: [
    {
      question: "What happens to transparent parts of my PNG?",
      answer:
        "JPG cannot store transparency, so any transparent pixels in your PNG are filled with plain white before the file is saved. If your image has no transparent areas, nothing about it changes in this step.",
    },
    {
      question: "Will the JPG look worse than the PNG?",
      answer:
        "JPG uses lossy compression, so there can be a very small quality difference, but at this tool's fixed quality setting it's usually impossible to notice on screen, especially for photos.",
    },
    {
      question: "Is JPEG the same thing as JPG?",
      answer:
        "Yes. JPEG and JPG are the same image format - JPG is just the shorter, three-letter file extension that older Windows systems required, and it stuck around as the common name.",
    },
    {
      question: "Can I convert more than one PNG at a time?",
      answer:
        "Yes, up to 3 files in one batch, each up to 50 MB. Convert them together and download a ZIP with all the JPGs inside, or run the tool again for further files.",
    },
    {
      question: "Are my images uploaded to a server?",
      answer:
        "No. Every conversion happens inside your own browser tab, on your device. Your PNG files are never sent anywhere, which also means this works without an internet connection once the page has loaded.",
    },
    {
      question: "Why is my converted JPG larger than I expected?",
      answer:
        "JPG usually shrinks photos well, but a PNG with large flat colour areas or very few colours can sometimes compress to a similar size either way - compression depends on the image itself, not just the format.",
    },
  ],
};

export default content;
