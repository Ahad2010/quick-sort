import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "csv-to-json",
  title: "CSV to JSON Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert CSV to JSON for free, right in your browser. Paste or upload your CSV, get clean, nested JSON back, then copy or download it instantly.",
  h1: "CSV to JSON Converter",
  intro: "Paste CSV and get a clean JSON array back - instantly, with nothing uploaded anywhere.",
  quickAnswer:
    "Paste your CSV into the box and select Convert. Your browser treats the first row as headers and builds a JSON array of row objects, ready to copy or download as a .json file. Nothing leaves your device.",
  howTo: [
    "Paste your CSV into the input box, including a header row.",
    "Select Convert to build the JSON.",
    "Copy the result or download it as a .json file.",
  ],
  features: [
    "Runs fully in your browser - your data is never uploaded anywhere.",
    "The first row becomes the object keys automatically.",
    "Produces clean, formatted JSON.",
  ],
  limits: [
    "The first line of your CSV is always treated as the header row.",
  ],
  guideSections: [
    {
      heading: "How CSV rows become JSON",
      paragraphs: [
        "The first line of your CSV is treated as column headers, and each line after that becomes one JSON object using those headers as keys - the structure most APIs and scripts expect for tabular data.",
      ],
    },
  ],
  faq: [
    {
      question: "Does my CSV need a header row?",
      answer: "Yes - the first line is always used as the column headers that become the JSON keys.",
    },
    {
      question: "Is my data uploaded anywhere?",
      answer: "No. The CSV is parsed entirely in your browser - nothing is sent anywhere.",
    },
  ],
};

export default content;
