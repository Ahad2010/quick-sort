import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "json-to-csv",
  title: "JSON to CSV Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert JSON to CSV for free, right in your browser. Paste your JSON array or object, get clean, spreadsheet-ready CSV, then copy or download it.",
  h1: "JSON to CSV Converter",
  intro: "Paste a JSON array of objects and get a clean CSV back - instantly, with nothing uploaded anywhere.",
  quickAnswer:
    "Paste a JSON array of objects into the box and select Convert. Your browser builds a CSV with one row per object, ready to copy or download as a .csv file. Nothing leaves your device.",
  howTo: [
    "Paste your JSON array into the input box, for example [{\"name\": \"Alice\"}].",
    "Select Convert to build the CSV.",
    "Copy the result or download it as a .csv file.",
  ],
  features: [
    "Runs fully in your browser - your data is never uploaded anywhere.",
    "Object keys automatically become CSV column headers.",
    "A clear error message if the JSON isn't an array of objects.",
  ],
  limits: [
    "The JSON needs to be an array of objects - a single object or other shape won't convert.",
  ],
  guideSections: [
    {
      heading: "What JSON shape is expected",
      paragraphs: [
        "This expects a JSON array where each item is an object, like [{\"name\": \"Alice\", \"age\": 30}, {\"name\": \"Bob\", \"age\": 25}] - each object becomes one CSV row, with its keys as the column headers.",
      ],
    },
  ],
  faq: [
    {
      question: "Why do I get an error converting my JSON?",
      answer: "This tool expects a JSON array of objects, like [{\"name\": \"Alice\"}]. A single object or a different structure won't convert directly.",
    },
    {
      question: "Is my data uploaded anywhere?",
      answer: "No. The JSON is converted entirely in your browser - nothing is sent anywhere.",
    },
  ],
};

export default content;
