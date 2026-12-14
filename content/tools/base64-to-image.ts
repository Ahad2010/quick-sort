import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "base64-to-image",
  title: "Base64 to Image Converter, Free & Private | Quick Sort",
  metaDescription:
    "Paste a Base64 string or data URI and get back a real, downloadable image - free, right in your browser, with nothing uploaded anywhere.",
  h1: "Base64 to Image Converter",
  intro:
    "Paste a Base64 data URI or raw Base64 text and turn it back into a real image file you can preview and download.",
  quickAnswer:
    "Paste a data:image/...;base64,... string, or just the raw Base64 text, into the box above. Your browser decodes it right there, shows a preview, and gives you a Download button for the actual image file. Nothing is uploaded, and invalid Base64 text is rejected with a clear message instead of a blank result.",
  howTo: [
    "Copy the Base64 string - either a full data:image/...;base64,... URI, or just the raw Base64 text.",
    "Paste it into the box on this page. Your browser decodes it immediately and shows a preview.",
    "Press Download to save the result as a real image file on your device.",
  ],
  features: [
    "Accepts a full data URI or plain raw Base64 text - either works.",
    "Shows an image preview straight away, so you can confirm it decoded correctly before downloading.",
    "Runs fully in your browser - the text you paste is never uploaded anywhere.",
    "Clear error messages when the pasted text isn't valid Base64 or isn't an image.",
  ],
  limits: [
    "Works on one Base64 string at a time.",
    "The output format matches whatever type is encoded in the string (or is assumed to be PNG for raw Base64 with no type given).",
    "Extremely long Base64 strings from very large images can take a moment longer to decode.",
  ],
  guideSections: [
    {
      heading: "How this Base64 to image converter works",
      paragraphs: [
        "Paste the Base64 text into the box - either a complete data URI starting with data:image/ or just the raw Base64 characters on their own, with no prefix at all. Your browser decodes the text back into the original image bytes, builds a preview straight away so you can check it looks right, and prepares a real downloadable file, all without sending the text to a server or anywhere else outside this page. The whole process typically takes well under a second for an ordinary icon or photo.",
      ],
    },
    {
      heading: "Data URI or raw Base64 - both work",
      paragraphs: [
        "A full data URI includes the image type right in the string, like data:image/png;base64, followed by the encoded bytes, so the tool knows exactly what kind of file to rebuild and how to name it. Raw Base64 text with no such prefix is also accepted and works just as well - it's decoded the same way and saved as a PNG by default, since there's no type information embedded in plain Base64 text alone, only the encoded bytes themselves.",
      ],
    },
    {
      heading: "Where this Base64 text usually comes from",
      paragraphs: [
        "Base64-encoded images often turn up embedded in a CSS file, inside an HTML page's source code, inside a JSON API response sent between a server and an app, or saved from the companion Image to Base64 tool on this site. Whenever an image needs to be pulled back out as a normal, shareable file instead of staying buried in a block of text, this tool reverses that encoding and hands back a usable file again.",
      ],
    },
    {
      heading: "Checking the result before downloading",
      paragraphs: [
        "Once the text decodes successfully, a preview of the image appears immediately, so it's easy to confirm the right picture came through correctly before saving it to your device. If the preview looks wrong, is blank, or doesn't appear at all, the pasted text likely wasn't a complete or valid Base64-encoded image to begin with, and re-copying it from the original source is usually the fastest fix.",
      ],
    },
    {
      heading: "A practical example",
      paragraphs: [
        "Say a stylesheet or a saved API response has an icon embedded as a long Base64 string, and that icon now needs to become a normal file for a design tool, a slide deck, or an upload form that only accepts regular images. Paste the string into this tool, confirm the preview matches the icon expected, and download it as a real file - ready to drop straight into whatever needs an ordinary image rather than a block of encoded text. This is often faster than opening a code editor just to extract and decode one embedded image by hand.",
      ],
    },
    {
      heading: "Common problems and fixes",
      paragraphs: [
        "A message appears if the pasted text isn't valid Base64, or if it's valid Base64 but doesn't decode into a readable image - usually this means part of the string was cut off while copying, or extra characters (like quotes or line breaks) were pasted along with it. Copying the full string in one clean pass, with no extra text before or after it, fixes the most common case of this happening. Opening the source in a plain text view first, rather than a formatted one, often avoids the issue entirely, since formatted views sometimes insert invisible line breaks mid-string.",
      ],
    },
  ],
  faq: [
    {
      question: "Do I need the full data:image/...;base64, prefix?",
      answer:
        "No. A full data URI works, and so does just the raw Base64 text on its own. Without the prefix, the tool assumes PNG when saving the decoded result, since raw Base64 carries no type information.",
    },
    {
      question: "Why does it say the text isn't valid?",
      answer:
        "Usually part of the string was cut off while copying, or extra characters like quotes or line breaks were pasted in along with it. Copy the complete string in one pass and paste it in cleanly to fix this.",
    },
    {
      question: "What image format do I get back?",
      answer:
        "Whatever type the data URI specifies - PNG, JPG, WEBP and others are all supported. For raw Base64 text with no type prefix, the result is saved as a PNG.",
    },
    {
      question: "Is my pasted text uploaded anywhere?",
      answer:
        "No. Decoding happens entirely inside your browser tab, on your device. The Base64 text you paste in and the resulting image file are never sent to a server anywhere, before or after decoding.",
    },
    {
      question: "Can I go the other way, from an image to Base64?",
      answer:
        "Yes - use the separate Image to Base64 tool on this site. Drop in an image and it gives you back the matching Base64 data URI text, ready to copy and use elsewhere.",
    },
  ],
};

export default content;
