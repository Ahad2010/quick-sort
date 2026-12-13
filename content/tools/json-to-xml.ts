import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "json-to-xml",
  title: "JSON to XML Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert JSON to XML for free, right in your browser. Paste or upload your JSON, get valid, readable XML back, then copy or download it instantly.",
  h1: "JSON to XML Converter",
  intro: "Paste JSON and get well-formed XML back - instantly, with nothing uploaded anywhere.",
  quickAnswer:
    "Paste your JSON into the box and select Convert. Your browser builds valid, formatted XML from it, ready to copy or download as a .xml file. Nothing leaves your device.",
  howTo: [
    "Paste your JSON into the input box.",
    "Select Convert to build the matching XML.",
    "Copy the result or download it as a .xml file.",
  ],
  features: [
    "Runs fully in your browser - your data is never uploaded anywhere.",
    "Produces nicely indented, readable XML.",
    "A clear error message if the JSON isn't valid.",
  ],
  limits: [
    "JSON arrays at the root level need a single wrapping object, since XML requires one root element.",
    "Very large JSON objects may be slow to convert in the browser.",
  ],
  guideSections: [
    {
      heading: "Why does my JSON need a single root key?",
      paragraphs: [
        "XML documents always have exactly one root element, so the outermost JSON object needs a single key wrapping everything else - for example {\"root\": {...}} rather than a bare array or multiple top-level keys.",
      ],
    },
  ],
  faq: [
    {
      question: "Why do I get an error converting my JSON array?",
      answer: "XML needs a single root element, so wrap your data in one top-level object key before converting, for example {\"items\": [...]}.",
    },
    {
      question: "Is my data uploaded anywhere?",
      answer: "No. The JSON is converted entirely in your browser - nothing is sent anywhere.",
    },
  ],
};

export default content;
