import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "base64-encoder-decoder",
  title: "Base64 Encoder/Decoder - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Encode text to base64 or decode base64 back to plain text, free, right in your browser. Works both ways, updates live as you type, nothing is uploaded.",
  h1: "Base64 Encoder/Decoder",
  intro:
    "Turn any text into base64, or turn base64 back into readable text. Paste, convert, and copy the result - nothing leaves your browser.",
  quickAnswer:
    "Paste your text or base64 string into the box, then choose Encode or Decode. Encoding turns plain text into a base64 string using your browser's own text encoder; decoding reverses it. The result appears below with a Copy button, and nothing you type is ever sent anywhere.",
  howTo: [
    "Paste or type the text you want to encode, or the base64 string you want to decode.",
    "Select Encode or Decode - the conversion runs instantly in your browser.",
    "Copy the result with the Copy button, or edit the text and convert again.",
  ],
  features: [
    "Runs fully in your browser - nothing you type is uploaded anywhere.",
    "Handles full Unicode text, not just plain ASCII.",
    "Clear error messages when a base64 string isn't valid.",
    "One click to copy the result to your clipboard.",
  ],
  limits: [
    "This is a plain base64 encoder, not an encryption tool - don't use it to hide sensitive data.",
    "Very long text may be slower to encode on an older device, though this is rare in practice.",
  ],
  guideSections: [
    {
      heading: "What base64 actually does",
      paragraphs: [
        "Base64 turns any bytes - text, an image, a file - into a string made only of letters, digits, and a few symbols, which is safe to put inside places that only expect plain text, like a URL, a JSON field, or an email attachment header. It is not encryption and does not protect your data; anyone can decode it back just as easily as this tool encodes it.",
      ],
    },
    {
      heading: "How this tool encodes and decodes",
      paragraphs: [
        "Encoding reads your text as UTF-8 bytes and converts those bytes to base64 using the browser's own, well-tested encoding routines - the same approach used across the web platform. Decoding reverses this: it reads the base64 string back into bytes and interprets them as UTF-8 text, so round-tripping text through encode then decode gives back exactly what you started with.",
      ],
    },
    {
      heading: "When you'd use this",
      paragraphs: [
        "Developers often need to base64-encode a short string to embed in a config file, an API header, or a data URI, or decode a base64 value they've received to see what it actually says. This tool is built for exactly that quick, one-off check - paste it in, see the real text, done.",
      ],
    },
    {
      heading: "Common problems and fixes",
      paragraphs: [
        "If decoding fails, the message explains why - usually that the text isn't valid base64 at all, or that it contains characters outside the standard base64 alphabet. Stray whitespace or a partially-copied string is the most common cause; try copying the base64 value again from its original source.",
      ],
    },
  ],
  faq: [
    {
      question: "Is base64 the same as encryption?",
      answer:
        "No. Base64 only changes how data is represented, not whether it's readable - anyone can decode it instantly. If you need to keep something secret, use actual encryption, not base64 encoding.",
    },
    {
      question: "Can I encode emoji or non-English text?",
      answer:
        "Yes. This tool reads your text as full UTF-8, so emoji, accented letters, and non-Latin scripts all encode and decode correctly, round-tripping back to exactly what you typed.",
    },
    {
      question: "Why did decoding fail on my string?",
      answer:
        "Usually because the text isn't valid base64 - it may be missing characters, have extra spaces, or come from something other than text (like an image) that needs a different kind of decoder.",
    },
    {
      question: "Is anything I type sent to a server?",
      answer:
        "No. The encoding and decoding both run in your browser using built-in JavaScript functions. Your text never leaves your device or gets logged anywhere.",
    },
    {
      question: "Can I encode a whole file, not just text?",
      answer:
        "This tool is for text. To base64-encode an image file specifically, use the Image to Base64 converter, which reads the file's real bytes rather than typed text.",
    },
  ],
};

export default content;
