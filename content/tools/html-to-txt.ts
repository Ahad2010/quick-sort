import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "html-to-txt",
  title: "HTML to TXT Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Strip HTML markup down to clean, readable plain text - block breaks kept, scripts and styles removed. Free, instant, and fully in your browser.",
  h1: "HTML to TXT Converter",
  intro:
    "Copied HTML from an email, a CMS or a web page and just want the words, without the tags, tracking scripts or inline styling getting in the way? This strips it down to plain text.",
  quickAnswer:
    "Paste your HTML into the box and select Convert. Your browser drops <script> and <style> content entirely, and keeps every other visible word - including link text - with a blank line between each paragraph, heading or list item. Copy the result or download it as a .txt file. Nothing you paste leaves your device.",
  howTo: [
    "Paste your HTML into the input box.",
    "Select Convert to extract the plain text.",
    "Copy the result or download it as a .txt file.",
  ],
  features: [
    "Runs fully in your browser - your HTML is never uploaded anywhere.",
    "Keeps a blank line between block elements (paragraphs, list items, headings, table rows), so the text stays readable.",
    "Drops <script> and <style> content entirely - no leftover JavaScript or CSS text.",
    "Extra whitespace inside each block is collapsed to single spaces, so odd line wrapping in the source doesn't carry over.",
  ],
  limits: [
    "Removes the markup, but keeps a link's visible text - the href address itself is not kept, only the words you'd read on the page.",
    "Produces plain text only; bold, italics, colour and all other visual styling are gone, since plain text can't represent them.",
    "Converts one paste at a time - there's no file upload or batch mode on this page.",
  ],
  guideSections: [
    {
      heading: "What exactly gets kept, and what gets dropped?",
      paragraphs: [
        "Every visible word of text is kept, including the text inside a link, a bold tag or a heading - only the tags themselves disappear. The content of <script> and <style> elements is dropped completely, not just the tags around it, so you never end up with stray JavaScript or CSS text mixed into your plain text. A link's visible words stay in the output, but its href web address does not, since plain text has nowhere to put it.",
      ],
    },
    {
      heading: "How are line breaks and paragraphs decided?",
      paragraphs: [
        "Block-level elements - <p>, <div>, <li>, headings, table rows, blockquotes - each end with a blank line in the output, which is what separates one paragraph or list item from the next. Inside each of those blocks, any extra whitespace from the original HTML's indentation is collapsed down to single spaces, so a paragraph that was spread across several indented lines in the source comes out as one clean line of text.",
      ],
    },
    {
      heading: "Why keep a link's text but not its address?",
      paragraphs: [
        "Plain text has no concept of a clickable link, so there's nowhere to put the web address a link points to. What it can keep is the words you'd actually read - \"click here\" or a page title - so those stay in the output exactly where they appeared. If you need the actual URLs too, you'll need to look at the original HTML source rather than this converter's plain-text output.",
      ],
    },
    {
      heading: "A practical example",
      paragraphs: [
        "Say you copied a newsletter or a CMS article as HTML and want to paste just the words into a plain-text email, an SMS, or a document that doesn't support rich formatting. Paste the HTML in, convert, and you get the headline, paragraphs and list items as clean readable lines - with the tracking pixels, inline styles and script tags a newsletter usually carries all stripped out automatically.",
      ],
    },
    {
      heading: "What are the common problems, and how do you fix them?",
      paragraphs: [
        "If the result is empty, the HTML you pasted probably has no visible text at all - just images, scripts or empty containers - and there's nothing for this tool to extract. If paragraphs run together with no blank line between them, check that your original HTML actually used block elements like <p> or <div>; plain inline text with manual line breaks and no block tags won't be split the same way. To go the other direction - wrapping plain text back into paragraphs - use the [TXT to HTML](/txt-to-html/) converter on this site.",
      ],
    },
  ],
  faq: [
    {
      question: "Does this keep the text inside links, or remove it too?",
      answer:
        "It keeps the visible link text - just the clickable tag and the underlying web address are removed, not the words themselves. So \"Read more\" stays in the output as plain text.",
    },
    {
      question: "What happens to <script> and <style> content specifically?",
      answer:
        "That content is dropped entirely, not just the surrounding tags - so any JavaScript code or CSS rules in the pasted HTML never show up in your plain-text result.",
    },
    {
      question: "Why does my output have extra blank lines between some sections?",
      answer:
        "A blank line separates each block-level element - a paragraph, list item, heading or table row - from the next. If your HTML nested several block elements closely together, you'll see several blank lines in a row.",
    },
    {
      question: "Can this converter extract text from an entire web page I copied?",
      answer:
        "Yes, as long as what you paste is valid HTML - it parses the whole thing and pulls out every visible block of text, dropping navigation chrome only if that chrome itself was script- or style-only content.",
    },
    {
      question: "Is my HTML uploaded anywhere when I convert it?",
      answer:
        "No. The whole conversion happens in your browser tab - nothing you paste is sent to a server, logged or stored anywhere.",
    },
  ],
  updated: "2026-12-14",
};

export default content;
