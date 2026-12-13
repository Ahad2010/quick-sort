import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "excel-to-csv",
  title: "Excel to CSV Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert an Excel .xlsx file to a clean CSV file for free, right in your browser. Up to 3 files at once, 50 MB each, nothing uploads to a server.",
  h1: "Excel to CSV Converter",
  intro: "Turn an Excel spreadsheet into a plain CSV file - instantly, with nothing uploaded anywhere.",
  quickAnswer:
    "Upload your .xlsx file and select Convert. Your browser reads the first sheet and builds a CSV file, ready to download right away. Nothing is uploaded, no account is needed.",
  howTo: [
    "Choose your Excel file or drag it into the box.",
    "Select Convert to build the CSV.",
    "Hold to download the .csv file.",
  ],
  features: [
    "Runs fully in your browser - your spreadsheet is never uploaded anywhere.",
    "Produces a standard, widely compatible CSV file.",
    "Handles text, numbers and dates the way Excel itself would.",
  ],
  limits: [
    "Only the first sheet of a multi-sheet workbook is converted.",
    "Formulas are converted to their calculated values, not kept as formulas.",
    "Up to 50 MB per file.",
  ],
  guideSections: [
    {
      heading: "Why convert Excel to CSV",
      paragraphs: [
        "CSV is a simple, universal text format that almost every tool and script can read, unlike the more complex .xlsx format. Converting here gives you a plain CSV ready for import into another system, a database, or a script.",
      ],
    },
  ],
  faq: [
    {
      question: "What happens to multiple sheets in my workbook?",
      answer: "Only the first sheet is converted. If you need other sheets, save them as separate files first and convert each one.",
    },
    {
      question: "Is my spreadsheet uploaded anywhere?",
      answer: "No. The file is converted entirely in your browser - nothing is sent anywhere.",
    },
  ],
};

export default content;
