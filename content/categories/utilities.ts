import type { CategoryContent } from "./types";

const content: CategoryContent = {
  category: "utilities",
  title: "Utilities - Base64, Color, Units and More | Quick Sort",
  metaDescription:
    "Quick everyday tools: Base64 and URL encoding, color and unit conversion, timestamps, world clock, QR codes, case conversion and font preview - free.",
  h1: "Utilities",
  intro:
    "Ten small, fast tools for everyday text and code tasks: encode or decode Base64 and URLs, convert colors and units, work with timestamps and time zones, generate or read a QR code, change text case, and preview a font - all instant, in your browser, with nothing to upload.",
  problemSections: [
    {
      heading: "You're encoding or decoding text for code",
      paragraph:
        "Base64 Encoder/Decoder turns text into Base64 and back, the format emails and some APIs use to carry binary-safe data. URL Encoder/Decoder percent-encodes a string or URL so it's safe to put in a query string, and decodes one back to plain text.",
      tools: ["base64-encoder-decoder", "url-encoder-decoder"],
    },
    {
      heading: "You're converting a color, a unit, or checking the time",
      paragraph:
        "Color Converter moves a color between HEX, RGB and HSL with a live swatch. Unit Converter handles length, weight and temperature between metric and imperial. Timestamp Converter turns a Unix timestamp into a readable date and back, and World Clock shows Pakistan time as a fixed base and compares it live against any other countries you add.",
      tools: ["color-converter", "unit-converter", "timestamp-converter", "world-clock"],
    },
    {
      heading: "You need a QR code, a text-case fix, or a font preview",
      paragraph:
        "QR Code Generator makes a scannable QR code from text or a link, and QR Code Reader decodes one from an uploaded photo or screenshot. Case Converter shows your text in all 8 common cases at once - UPPER, lower, Title, Sentence, camelCase, PascalCase, snake_case and kebab-case - each with its own copy button, and Font Maker previews how your own text looks in different fonts before you use them elsewhere.",
      tools: ["qr-code-generator", "qr-code-reader", "case-converter", "font-maker"],
    },
  ],
  faq: [
    {
      question: "What's the difference between Base64 Encoder/Decoder and Image to Base64?",
      answer:
        "Base64 Encoder/Decoder works on text you type or paste. Image to Base64 (in Image Tools) works on an actual image file and gives you a data URI ready to paste into CSS, HTML or JSON - use that one when you're starting from a picture, not plain text.",
    },
    {
      question: "Can I read a QR code from a photo taken on my phone?",
      answer:
        "Yes - QR Code Reader accepts any image file that contains a QR code, including a photo or a screenshot, and decodes the text right in your browser without needing camera access.",
    },
    {
      question: "Does Timestamp Converter handle time zones?",
      answer:
        "Timestamp Converter itself converts between a Unix timestamp and your device's local time. World Clock covers time zones separately, comparing any countries you add against a fixed Pakistan-time base.",
    },
    {
      question: "Is anything I type into these tools sent anywhere?",
      answer:
        "No. Every utility on this page runs entirely in your browser - what you type, paste or upload is never sent to a server, logged or stored.",
    },
  ],
  updated: "2026-12-14",
};

export default content;
