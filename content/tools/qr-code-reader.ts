import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "qr-code-reader",
  title: "QR Code Reader - Decode a QR Code from an Image | Quick Sort",
  metaDescription:
    "Upload a photo or screenshot of a QR code and read its content free, right in your browser. No app to install, no camera permission needed.",
  h1: "QR Code Reader",
  intro:
    "Upload any image that contains a QR code - a photo or a screenshot - and read its decoded text instantly, with one click to copy it.",
  quickAnswer:
    "Drag and drop or choose an image that has a QR code in it, and the decoded text appears right below, with a copy button. If it's a URL, it's shown as a clickable link too. Everything happens in your browser - the image is never uploaded.",
  howTo: [
    "Drag & drop or choose an image that contains a QR code.",
    "The decoded text appears automatically.",
    "Click Copy result, or click the link directly if it's a URL.",
  ],
  features: [
    "Runs fully in your browser - your image is never uploaded anywhere.",
    "Reads QR codes from a photo or a screenshot.",
    "Shows the result as a clickable link automatically when it's a URL.",
    "One click to copy the decoded text.",
  ],
  limits: [
    "The QR code needs to be reasonably clear and not too small or blurry in the image to decode reliably.",
    "Only QR codes are supported - other barcode types (like 1D barcodes) aren't read by this tool.",
  ],
  guideSections: [
    {
      heading: "Tips for a reliable scan",
      paragraphs: [
        "A photo taken straight-on, in good light, with the whole QR code visible and in focus, decodes most reliably. A very small, blurry, or heavily cropped QR code in the image may fail to decode - try a clearer photo or crop closer to just the code if that happens.",
      ],
    },
    {
      heading: "What happens to my image",
      paragraphs: [
        "The uploaded image is decoded with a canvas and a QR-reading library entirely inside your browser tab. It's never sent to a server, so nothing about the photo or its contents leaves your device.",
      ],
    },
  ],
  faq: [
    {
      question: "Can I scan with my camera directly, instead of uploading a photo?",
      answer:
        "Not currently - this tool reads an uploaded image file. Take a photo with your phone's camera app first, then upload it here.",
    },
    {
      question: "What if the tool can't find a QR code in my image?",
      answer:
        "Try a clearer, less cropped, or better-lit photo of the same code - the most common cause is the code being too small, blurry, or partly cut off.",
    },
    {
      question: "Is my photo uploaded anywhere?",
      answer: "No. Decoding happens entirely in your browser - the image file never leaves your device.",
    },
    {
      question: "Does it work with other barcode types, like a UPC barcode?",
      answer: "No, only QR codes are supported right now.",
    },
  ],
};

export default content;
