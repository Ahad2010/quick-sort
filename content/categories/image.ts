import type { CategoryContent } from "./types";

const content: CategoryContent = {
  category: "image",
  title: "Image Tools - Convert, Compress and Edit Photos | Quick Sort",
  metaDescription:
    "Convert JPG, PNG, WEBP, HEIC, AVIF, SVG, GIF and BMP, compress or crop a photo, and turn images into Base64 or ICO - free, right in your browser.",
  h1: "Image Tools",
  intro:
    "Twenty-seven free image tools that run in your browser: switch between JPG, PNG, WEBP, AVIF, SVG, GIF and BMP, bring in HEIC photos from an iPhone, crop or compress a picture, set its DPI, read text out of it, or turn it into Base64 text or an ICO icon.",
  problemSections: [
    {
      heading: "You need a different everyday image format",
      paragraph:
        "For the formats browsers and apps use most, pick the exact pair you need - JPG to PNG or PNG to JPG for the two oldest formats, and the WEBP pairs (JPG to WEBP, WEBP to JPG, PNG to WEBP, WEBP to PNG) when you're saving space for the web. If you're not sure what format a file will turn out to be, Image Converter auto-detects it and lets you pick the output.",
      tools: ["jpg-to-png", "png-to-jpg", "jpg-to-webp", "webp-to-jpg", "png-to-webp", "webp-to-png", "image-converter"],
    },
    {
      heading: "You're working with iPhone photos, vector art or older formats",
      paragraph:
        "iPhone photos often save as HEIC, which most non-Apple apps can't open - HEIC to JPG and HEIC to PNG fix that in one step. SVG to PNG and SVG to JPG turn vector icons or logos into a flat image, and BMP to JPG, GIF to PNG, GIF to JPG, JPG to BMP and PNG to BMP cover the older formats some scanners and tools still produce.",
      tools: ["heic-to-jpg", "heic-to-png", "svg-to-png", "svg-to-jpg", "bmp-to-jpg", "gif-to-png", "gif-to-jpg", "jpg-to-bmp", "png-to-bmp"],
    },
    {
      heading: "You need to edit, shrink or prepare an image for printing or code",
      paragraph:
        "Image Editor crops, zooms and makes basic adjustments before you export. Image Compressor re-encodes your image as JPG or WEBP at a quality level you choose, to shrink its file size. Convert Image to 300 DPI sets print-ready resolution, and Image to ICO makes a favicon or app icon. Image to Base64 and Base64 to Image turn a picture into text you can paste into CSS, HTML or JSON, and back again.",
      tools: ["image-editor", "image-compressor", "convert-image-to-300-dpi", "image-to-ico", "image-to-base64", "base64-to-image"],
    },
    {
      heading: "You need text out of an image, or an image out of HTML",
      paragraph:
        "Image to Text (OCR) reads printed text out of a photo or screenshot and gives you an editable copy. HTML to Image does the reverse of a screenshot tool: paste HTML and get back a PNG rendered from it.",
      tools: ["image-to-text", "html-to-image"],
    },
  ],
  faq: [
    {
      question: "Which Quick Sort tool should I use for iPhone photos that won't open?",
      answer:
        "HEIC to JPG or HEIC to PNG. iPhones save photos as HEIC by default, which many Windows apps and older tools can't read; converting once to JPG or PNG makes the photo open everywhere.",
    },
    {
      question: "What's the difference between Image Converter and the named pairs like JPG to PNG?",
      answer:
        "Image Converter auto-detects the file you drop and lets you pick any output format from one page, which is handy when you're not sure what format a file is in. The named pairs (JPG to PNG, PNG to WEBP, and so on) are a faster, more direct route when you already know both formats.",
    },
    {
      question: "Can I compress an image and change its format in one step?",
      answer:
        "Yes, if your target format is JPG or WEBP - Image Compressor lets you pick either as the output format while you set the quality level, so a PNG or other image going in can come out as a smaller JPG or WEBP in one step. For any other target format, use a named converter like PNG to WEBP first.",
    },
    {
      question: "How many images can I convert at once, and how big can they be?",
      answer:
        "The format converters (JPG to PNG, HEIC to JPG, and similar pairs) accept up to 3 files at once, each up to 50 MB. Image Editor, Image Compressor and Image to Text (OCR) work on one image at a time, since each needs your attention on that single result.",
    },
  ],
  updated: "2026-12-14",
};

export default content;
