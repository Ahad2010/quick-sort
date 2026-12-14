import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "txt-to-html",
  title: "TXT to HTML Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Turn plain text into a complete, ready-to-open HTML page - paragraphs and line breaks kept, nothing uploaded. Free and runs in your browser.",
  h1: "TXT to HTML Converter",
  intro:
    "Got a plain .txt file or a block of unformatted text that needs to become a real web page? This wraps it in a complete HTML document, not just a snippet of tags.",
  quickAnswer:
    "Paste your plain text into the box and select Convert. Your browser builds a full, standalone HTML document - DOCTYPE, head and body included - with a <p> tag per paragraph and a <br> for each single line break inside one. Copy the result or download it as a .html file. Nothing you paste leaves your device.",
  howTo: [
    "Paste your plain text into the input box.",
    "Select Convert to wrap it in a complete HTML page.",
    "Copy the result or download it as a .html file.",
  ],
  features: [
    "Runs fully in your browser - your text is never uploaded anywhere.",
    "Produces a complete, standalone HTML document - you can open the downloaded file directly in a browser, not just paste it into another page.",
    "Blank lines become new paragraphs; a single line break inside one becomes a <br>.",
    "Special characters like < and & are safely escaped so the markup stays valid.",
  ],
  limits: [
    "Produces plain, unstyled paragraphs - there's no CSS added, so the page looks like default browser text until you style it.",
    "Converts one paste at a time - there's no file upload or batch mode on this page.",
  ],
  guideSections: [
    {
      heading: "What do you actually get back from this converter?",
      paragraphs: [
        "Unlike a tool that just wraps your text in a single <p> tag fragment, this builds a complete, valid HTML document - a <!DOCTYPE html> declaration, a <head> with a basic title and character encoding, and your text in the <body> as real paragraphs. That means the downloaded .html file opens correctly as its own page in any browser straight away, rather than needing to be pasted into an existing page's body first.",
      ],
    },
    {
      heading: "How does it decide where one paragraph ends and the next starts?",
      paragraphs: [
        "A blank line - two line breaks in a row - marks the end of one paragraph and the start of the next, becoming a new <p> tag. A single line break inside a block of text, without a blank line, is treated as a line you want to keep but not a new paragraph, so it becomes a <br> tag instead, keeping the line break visible without starting a fresh paragraph block.",
      ],
    },
    {
      heading: "Why do special characters get escaped?",
      paragraphs: [
        "If your plain text happens to contain a character HTML treats specially - a literal < or & sign, for instance - writing it straight into the page could be read as the start of a tag rather than as text. This tool escapes those characters (< becomes &lt;, & becomes &amp;, and so on) automatically, so whatever you typed shows up exactly as written when the page renders, instead of being swallowed or breaking the markup.",
      ],
    },
    {
      heading: "A practical example",
      paragraphs: [
        "Say you have a plain-text announcement or a short story saved as a .txt file, and you want a quick web page to share the link to rather than attaching the raw file. Paste the text in, convert, and download - you get a ready-to-open .html file with each paragraph properly separated, which you can then drop onto any web host or open locally without writing a line of markup yourself.",
      ],
    },
    {
      heading: "What are the common problems, and how do you fix them?",
      paragraphs: [
        "If your paragraphs all run together into one block, check that there's a genuinely blank line (not just a single line break) between them in the original text - some text editors collapse multiple blank lines on save, which can merge paragraphs that used to be separate. If you need the opposite conversion - pulling plain text back out of existing HTML - the [HTML to TXT](/html-to-txt/) converter on this site does that.",
      ],
    },
  ],
  faq: [
    {
      question: "Does this produce a full web page or just an HTML snippet?",
      answer:
        "A full page - a complete <!DOCTYPE html> document with a head and body, not just a fragment. The downloaded .html file opens correctly on its own in any browser.",
    },
    {
      question: "How are my paragraphs detected in the plain text?",
      answer:
        "A blank line between lines of text marks a new paragraph. A single line break within a paragraph, with no blank line, becomes a <br> tag instead of starting a new paragraph.",
    },
    {
      question: "Will special characters like < or & break the HTML?",
      answer:
        "No - characters that have a special meaning in HTML are automatically escaped (< becomes &lt;, for example), so they display exactly as typed instead of being misread as markup.",
    },
    {
      question: "Can I style the HTML page this produces?",
      answer:
        "Yes - the output has no CSS of its own, so you can add a stylesheet or inline styles to the downloaded file afterwards to control fonts, colours and spacing however you like.",
    },
    {
      question: "Is my text uploaded anywhere when I convert it?",
      answer:
        "No. The whole conversion happens in your browser tab - nothing you paste is sent to a server, logged or stored anywhere.",
    },
  ],
  updated: "2026-12-14",
};

export default content;
