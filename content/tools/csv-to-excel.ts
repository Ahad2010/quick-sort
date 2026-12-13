import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "csv-to-excel",
  title: "CSV to Excel Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert a CSV file into an Excel .xlsx spreadsheet for free, right in your browser. Up to 3 files at once, 50 MB each, nothing uploads to a server.",
  h1: "CSV to Excel Converter",
  intro: "Turn a CSV file into a real Excel .xlsx spreadsheet - instantly, with nothing uploaded anywhere.",
  quickAnswer:
    "Upload your CSV file and select Convert. Your browser builds a real .xlsx workbook from the data, ready to download right away. Nothing is uploaded, no account is needed.",
  howTo: [
    "Choose your CSV file or drag it into the box.",
    "Select Convert to build the Excel workbook.",
    "Hold to download the .xlsx file.",
  ],
  features: [
    "Runs fully in your browser - your data is never uploaded anywhere.",
    "Produces a genuine .xlsx file that opens correctly in Excel, Google Sheets and LibreOffice.",
    "Handles commas, quoted fields and multi-line cells the same way a spreadsheet app would.",
  ],
  limits: [
    "Produces a single sheet from the CSV data.",
    "Very large CSV files may take a moment to process in the browser.",
    "Up to 50 MB per file.",
  ],
  guideSections: [
    {
      heading: "Why convert CSV to Excel",
      paragraphs: [
        "CSV is a plain text format that many tools export, but it loses formatting and doesn't open with column widths or multiple sheets the way a native spreadsheet does. Converting to .xlsx here gives you a real Excel file to open, format and share further.",
      ],
    },
  ],
  faq: [
    {
      question: "Will this open correctly in Excel and Google Sheets?",
      answer: "Yes - the output is a genuine .xlsx file, the same format Excel itself saves, so it opens correctly in Excel, Google Sheets and LibreOffice Calc.",
    },
    {
      question: "Is my data uploaded anywhere?",
      answer: "No. The file is converted entirely in your browser - nothing is sent anywhere.",
    },
  ],
};

export default content;
