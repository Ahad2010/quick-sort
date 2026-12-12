import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "case-converter",
  title: "Case Converter - UPPER, lower, camelCase, snake_case | Quick Sort",
  metaDescription:
    "Convert text between UPPER CASE, lower case, Title Case, Sentence case, camelCase, PascalCase, snake_case and kebab-case free, right in your browser.",
  h1: "Case Converter",
  intro:
    "Type or paste text and get it back in eight common cases at once - UPPER, lower, Title, Sentence, camelCase, PascalCase, snake_case and kebab-case - each with its own copy button.",
  quickAnswer:
    "Type your text into the box and all eight case styles update instantly below it. Click the copy icon on the one you need. Everything runs in your browser - nothing you type is uploaded.",
  howTo: [
    "Type or paste your text into the box.",
    "All eight case styles update instantly underneath.",
    "Click the copy icon on the result you need.",
  ],
  features: [
    "Runs fully in your browser - nothing you type is uploaded anywhere.",
    "Eight case styles at once: UPPER, lower, Title, Sentence, camelCase, PascalCase, snake_case, kebab-case.",
    "Each result has its own one-click copy button.",
    "Works on multiple words, existing camelCase/snake_case/kebab-case input, and full sentences.",
  ],
  limits: [
    "Sentence case splits on `.`, `!` and `?` followed by a space - unusual punctuation may not split exactly where expected.",
    "Very long pastes are supported but the live update may feel a beat slower on older devices.",
  ],
  guideSections: [
    {
      heading: "Why so many cases",
      paragraphs: [
        "Different places expect different case styles: camelCase and PascalCase are common in code (variable and class names), snake_case shows up in Python and database columns, kebab-case is common in URLs and CSS classes, and Title Case or Sentence case suit headings and prose. Rather than convert by hand each time, this tool gives you all eight from one input.",
      ],
    },
    {
      heading: "How the conversion works",
      paragraphs: [
        "The tool first splits your text into individual words - breaking on spaces, underscores, hyphens, and the humps in camelCase or PascalCase input - then rejoins those words using the rules for whichever case you're reading. That's why pasting already-camelCased or snake_cased text still converts correctly to any of the other styles.",
      ],
    },
  ],
  faq: [
    {
      question: "Can I paste text that's already in camelCase or snake_case?",
      answer:
        "Yes. The tool splits on camelCase humps, underscores and hyphens before rebuilding each style, so converting from one code-style case to another works the same as from plain text.",
    },
    {
      question: "Does Sentence case handle multiple sentences?",
      answer:
        "Yes - it capitalizes the first letter after the start of the text and after `.`, `!` or `?` followed by a space, lowercasing everything else.",
    },
    {
      question: "Is my text sent to a server?",
      answer: "No. Every conversion runs in plain JavaScript in your browser - nothing you type is uploaded or logged.",
    },
    {
      question: "Can I copy more than one result at a time?",
      answer: "Each of the eight results has its own copy button, so copy as many as you need, one click per result.",
    },
  ],
};

export default content;
