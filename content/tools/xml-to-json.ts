import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "xml-to-json",
  title: "XML to JSON Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert XML to JSON for free, right in your browser. Paste or upload your XML, get clean, structured JSON back, then copy or download it instantly.",
  h1: "XML to JSON Converter",
  intro: "Paste XML and get valid, readable JSON back - instantly, with nothing uploaded anywhere.",
  quickAnswer:
    "Paste your XML into the box and select Convert. Your browser parses it and produces formatted JSON, ready to copy or download as a .json file. Nothing leaves your device.",
  howTo: [
    "Paste your XML into the input box.",
    "Select Convert to parse it into JSON.",
    "Copy the result or download it as a .json file.",
  ],
  features: [
    "Runs fully in your browser - your data is never uploaded anywhere.",
    "Produces nicely indented, readable JSON.",
    "Handles XML attributes as well as nested elements.",
    "A clear error message if the XML isn't valid.",
  ],
  limits: [
    "Very large or deeply nested XML may be slow to parse in the browser.",
    "XML comments and processing instructions are not carried over to the JSON output.",
  ],
  guideSections: [
    {
      heading: "How XML attributes are represented",
      paragraphs: [
        "XML attributes are included in the JSON output with an '@_' prefix on their key, so they stay distinguishable from child elements with the same name.",
      ],
    },
  ],
  faq: [
    {
      question: "Why does my JSON output have '@_' prefixed keys?",
      answer: "Those are XML attributes carried over into the JSON - the prefix keeps them distinct from regular child elements.",
    },
    {
      question: "Is my data uploaded anywhere?",
      answer: "No. The XML is parsed entirely in your browser - nothing is sent anywhere.",
    },
  ],
};

export default content;
