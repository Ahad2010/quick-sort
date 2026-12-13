import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "excel-to-json",
  title: "Excel to JSON Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert an Excel .xlsx file to structured JSON for free, right in your browser. Up to 3 files at once, 50 MB each, nothing uploads to a server.",
  h1: "Excel to JSON Converter",
  intro: "Turn an Excel spreadsheet into structured JSON - instantly, with nothing uploaded anywhere.",
  quickAnswer:
    "Upload your .xlsx file and select Convert. Your browser reads the first sheet and builds a JSON array of row objects, ready to download right away. Nothing is uploaded, no account is needed.",
  howTo: [
    "Choose your Excel file or drag it into the box.",
    "Select Convert to build the JSON.",
    "Hold to download the .json file.",
  ],
  features: [
    "Runs fully in your browser - your spreadsheet is never uploaded anywhere.",
    "The first row becomes the object keys, each following row becomes one JSON object.",
    "Produces clean, formatted JSON.",
  ],
  limits: [
    "Only the first sheet of a multi-sheet workbook is converted.",
    "Formulas are converted to their calculated values, not kept as formulas.",
    "Up to 50 MB per file.",
  ],
  guideSections: [
    {
      heading: "How rows become JSON",
      paragraphs: [
        "The first row of the sheet is treated as column headers, and every row after that becomes one JSON object with those headers as keys - the same structure most APIs and scripts expect for tabular data.",
      ],
    },
  ],
  faq: [
    {
      question: "What becomes the JSON keys?",
      answer: "The first row of your spreadsheet is used as the column headers, which become the keys of each resulting JSON object.",
    },
    {
      question: "Is my spreadsheet uploaded anywhere?",
      answer: "No. The file is converted entirely in your browser - nothing is sent anywhere.",
    },
  ],
};

export default content;
