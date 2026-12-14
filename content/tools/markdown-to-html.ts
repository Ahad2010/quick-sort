import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "markdown-to-html",
  title: "Markdown to HTML Converter - Free & Private | Quick Sort",
  metaDescription:
    "Paste Markdown and get clean, standard HTML markup back instantly - headings, lists, links, tables and code blocks included. Free, in your browser.",
  h1: "Markdown to HTML Converter",
  intro:
    "Paste Markdown and get clean HTML markup back - instantly, with nothing uploaded anywhere.",
  quickAnswer:
    "Paste your Markdown into the box and select Convert. Your browser renders headings, bold and italic text, links, lists, tables and code blocks into their standard HTML equivalents, ready to copy or download as a .html file. The result is plain markup with no stylesheet attached. Nothing you paste is sent anywhere.",
  howTo: [
    "Paste your Markdown into the input box.",
    "Select Convert to render it into HTML.",
    "Copy the result or download it as a .html file.",
  ],
  features: [
    "Runs fully in your browser - your text is never uploaded anywhere.",
    "Supports headings, bold and italic text, links, images, ordered and unordered lists, blockquotes, inline code and code blocks, and tables.",
    "Produces clean, standard HTML tags with no inline styling or extra markup mixed in.",
    "One click to copy the HTML, or download it as a .html file.",
  ],
  limits: [
    "Produces HTML markup only, without a stylesheet - your own CSS applies the visual design.",
    "Any raw HTML tags already inside your Markdown pass straight through unchanged, so avoid pasting Markdown from a source you don't trust.",
    "A single line break inside a paragraph is ignored, the same as standard Markdown - leave a blank line to start a new paragraph.",
  ],
  guideSections: [
    {
      heading: "What Markdown does this converter turn into HTML?",
      paragraphs: [
        "Headings (# through ######) become <h1> through <h6>, **bold** and *italic* become <strong> and <em>, [links](url) and ![images](url) become <a> and <img> tags, and both ordered (1.) and unordered (- or *) lists become <ol>/<ul> with <li> items. Blockquotes (>), inline `code`, fenced code blocks, and tables written with the standard pipe syntax are all supported too - these cover the Markdown most people actually write day to day.",
      ],
    },
    {
      heading: "Why does the output have no styling?",
      paragraphs: [
        "The HTML you get back is plain, semantic markup - tags with no colour, font or spacing attached. That's deliberate: HTML and CSS are two separate jobs, and mixing styling into the markup here would make it harder to drop the result into a page that already has its own design system. If you want the heading to look a certain size or the code block to have a background, that comes from whatever stylesheet the page using this HTML already has, or one you write to match it.",
      ],
    },
    {
      heading: "What happens to raw HTML inside your Markdown?",
      paragraphs: [
        "Markdown has always allowed raw HTML tags mixed into the text, and this tool keeps that behaviour: anything that's already an HTML tag in your input - a <br>, a <div>, an inline <span style=\"...\"> - is passed through to the output unchanged rather than being escaped or stripped. This is useful when you need one small piece of markup Markdown itself can't express, but it also means you shouldn't paste Markdown from a source you don't trust, since any script or tag in it would carry straight into the HTML you download.",
      ],
    },
    {
      heading: "Why do single line breaks inside a paragraph get ignored?",
      paragraphs: [
        "Markdown treats a blank line as the signal to start a new paragraph - a single line break inside a block of text is ignored and the lines are joined together in the output, which is standard Markdown behaviour, not a bug. If you want text to visibly break onto a new line without starting a new paragraph, end that line with two trailing spaces, or use an explicit <br> tag, which (per the note above) is kept as-is.",
      ],
    },
    {
      heading: "A practical example",
      paragraphs: [
        "Say you've written release notes in Markdown - a heading, a short intro paragraph, and a bulleted list of changes - and need to paste that content into a CMS or email tool that only accepts HTML. Paste the Markdown in, convert, and copy the result: you get an <h2>, a <p>, and a <ul> with one <li> per bullet, ready to drop straight into the destination without retyping any of it by hand. If you'd rather turn the same notes into a PDF instead of HTML, the [Markdown to PDF](/markdown-to-pdf/) converter handles that.",
      ],
    },
    {
      heading: "What are common problems, and how do you fix them?",
      paragraphs: [
        "If a table doesn't render as a table, check that it uses the standard pipe syntax with a header-separator row (a line of --- under the headers) - without that separator row, the text is treated as a plain paragraph instead. If a list doesn't look right, make sure there's a blank line before it starts; Markdown can otherwise read list markers as part of the previous paragraph. For plain text instead of Markdown, the [TXT to HTML](/txt-to-html/) converter skips the Markdown rules entirely and just wraps your lines in paragraph tags.",
      ],
    },
  ],
  faq: [
    {
      question: "Will my converted HTML have any visual styling applied?",
      answer:
        "No - this produces plain, semantic HTML markup without any CSS. Headings, lists and other tags come through correctly, but how they look depends entirely on your own stylesheet.",
    },
    {
      question: "Does this Markdown to HTML converter support tables?",
      answer:
        "Yes, using the standard pipe syntax with a header-separator row (a line of dashes under the header). Without that separator row, a table-like block is treated as plain text instead.",
    },
    {
      question: "Why did an HTML tag I typed show up unchanged in the result?",
      answer:
        "Markdown allows raw HTML mixed into the text, and this tool keeps that behaviour rather than stripping or escaping it. Only paste Markdown from a source you trust, since any tag inside it carries through as-is.",
    },
    {
      question: "Why isn't a single line break showing up as a new line in the HTML?",
      answer:
        "Standard Markdown only starts a new paragraph on a blank line; a single line break inside a block of text is ignored. End a line with two trailing spaces, or use a <br> tag, if you need a visible break without a new paragraph.",
    },
    {
      question: "Can I upload a .md file instead of pasting the text?",
      answer:
        "Not on this page - it works from pasted text only, with Copy and Download buttons for the HTML you get back. Open your .md file in a text editor first and paste its contents in.",
    },
    {
      question: "Is my Markdown text uploaded anywhere when I convert it?",
      answer:
        "No. The conversion runs entirely in your browser tab - nothing you paste is sent to a server, logged or stored anywhere.",
    },
  ],
  updated: "2026-12-14",
};

export default content;
