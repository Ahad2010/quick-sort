import type { GuideContent } from "./types";

const content: GuideContent = {
  slug: "how-to-open-a-csv-file-in-excel",
  title: "How to Open a CSV File in Excel (as a Real Workbook) | Quick Sort",
  metaDescription:
    "Turn a plain CSV file into a real Excel .xlsx workbook, free and in your browser. Also covers going back the other way. No sign-up, no upload.",
  h1: "How to Open a CSV File in Excel",
  summary: "Convert a CSV into a genuine .xlsx workbook so it opens, formats and sorts like a normal Excel file.",
  quickAnswer:
    "A CSV already opens in Excel by double-clicking it, but it isn't a real workbook until you save it as one. Open CSV to Excel, add your CSV file, select Convert, and download a genuine .xlsx file that opens correctly in Excel, Google Sheets or LibreOffice Calc.",
  steps: [
    "Open CSV to Excel and add your CSV file (up to 50 MB).",
    "Select Convert - your browser reads the rows, including quoted fields and any cell with a line break, and builds a real .xlsx workbook.",
    "Hold the Download button to save the file.",
    "Need to go the other way - an app that only accepts CSV? Use Excel to CSV on the .xlsx file instead.",
  ],
  tools: ["csv-to-excel", "excel-to-csv", "json-to-csv"],
  faq: [
    {
      question: "Why isn't double-clicking a CSV enough?",
      answer:
        "Excel can open a CSV directly, but the file itself stays plain text - no real sheet, no saved formatting. Converting it builds an actual .xlsx workbook you can format, sort and share as a normal spreadsheet.",
    },
    {
      question: "Will my commas inside a field cause problems?",
      answer: "No - quoted fields and cells with a line break are read the same way a spreadsheet app would.",
    },
    {
      question: "Does the converted file keep any formulas or formatting?",
      answer: "No - CSV has no formulas or formatting to begin with, so the sheet comes out with Excel's default look, in a single sheet named Sheet1.",
    },
    {
      question: "Can I convert an Excel file back to CSV?",
      answer: "Yes, with Excel to CSV - it reads the first sheet of the workbook and writes it out as plain CSV text.",
    },
  ],
  relatedGuide: "how-to-merge-pdf-files",
  updated: "2026-12-14",
};

export default content;
