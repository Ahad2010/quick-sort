import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "url-encoder-decoder",
  title: "URL Encoder/Decoder - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Percent-encode text for a safe URL, or decode a percent-encoded string back to plain text, free, right in your browser, updating live as you type.",
  h1: "URL Encoder/Decoder",
  intro:
    "Turn text into a URL-safe, percent-encoded string, or decode a percent-encoded string back into plain text. Nothing leaves your browser.",
  quickAnswer:
    "Paste your text or URL into the box and choose Encode or Decode. Encoding replaces spaces, symbols, and other characters a URL can't carry directly with their percent-encoded form, so the result is safe inside a link. Decoding reverses it, turning %20 and similar codes back into normal text instantly.",
  howTo: [
    "Paste or type the text or URL you want to encode, or the percent-encoded string you want to decode.",
    "Select Encode or Decode - the conversion runs instantly in your browser.",
    "Copy the result with the Copy button for use in a link, query string, or form.",
  ],
  features: [
    "Runs fully in your browser - nothing you type is uploaded anywhere.",
    "Uses the same encodeURIComponent/decodeURIComponent rules browsers use internally.",
    "Clear error messages when a percent-encoded string is malformed.",
    "One click to copy the result to your clipboard.",
  ],
  limits: [
    "Encodes component-style (query values, path segments) - it doesn't preserve URL structure characters like `?` or `&` as-is.",
    "A malformed percent-encoded string (like a stray `%` not followed by two hex digits) will show a decode error rather than guess at a result.",
  ],
  guideSections: [
    {
      heading: "What percent-encoding is for",
      paragraphs: [
        "URLs can only safely contain a limited set of characters. Spaces, accented letters, symbols like `&` or `#`, and anything outside basic ASCII need to be percent-encoded - replaced with a `%` followed by two hex digits - so a link doesn't break or get cut off partway through. A search for \"café & bar\" becomes `caf%C3%A9%20%26%20bar` once encoded.",
      ],
    },
    {
      heading: "How this tool encodes and decodes",
      paragraphs: [
        "Encoding uses the browser's built-in `encodeURIComponent`, the same function used across web apps to safely build query strings and path segments. Decoding uses `decodeURIComponent` to reverse it. Both run instantly in your browser, with no part of your text sent anywhere else.",
      ],
    },
    {
      heading: "When you'd use this",
      paragraphs: [
        "This is handy when building a link by hand - adding a search term, an email address, or any value with spaces or symbols into a query string - or when you've been handed a percent-encoded URL and want to read what it actually says before clicking it.",
      ],
    },
    {
      heading: "Common problems and fixes",
      paragraphs: [
        "If decoding fails, it's usually because the string has a `%` that isn't followed by two valid hex digits, often from a URL that was copied incompletely. Re-copy the full string from its source and try again; if it's a whole URL rather than one value, decode just the part after the domain name for a cleaner result.",
      ],
    },
  ],
  faq: [
    {
      question: "What's the difference between encoding a URL and encoding a component?",
      answer:
        "Component encoding (what this tool does) also encodes characters like `&`, `?`, and `/`, since those would otherwise be mistaken for URL structure. Use it for a single value you're inserting into a link, not a complete URL.",
    },
    {
      question: "Why does a space become %20 instead of a plus sign?",
      answer:
        "%20 is the standard percent-encoding for a space. Some older form submissions use `+` instead, but %20 is correct everywhere and is what this tool and modern browsers use.",
    },
    {
      question: "Can I decode an entire URL, not just one value?",
      answer:
        "Yes, pasting a full URL and decoding it will reveal any percent-encoded parts within it, though the `http://`, `?`, and `&` structure itself won't be re-encoded or changed.",
    },
    {
      question: "Is anything I type sent to a server?",
      answer:
        "No. Both encoding and decoding run entirely in your browser using built-in JavaScript functions. Nothing you paste here is uploaded or logged.",
    },
    {
      question: "Why did my string fail to decode?",
      answer:
        "Most often because it contains an incomplete or invalid percent-encoded sequence, such as a lone `%` not followed by two hex digits - usually from a URL copied partway. Re-copy the full value and try again.",
    },
  ],
};

export default content;
