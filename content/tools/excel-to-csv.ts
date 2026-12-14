import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "excel-to-csv",
  title: "Excel to CSV Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Turn the first sheet of an Excel .xlsx file into a plain, universal CSV file, quoted fields handled correctly - free, instant, nothing uploads to a server.",
  h1: "Excel to CSV Converter",
  intro:
    "An accounting tool, a database import, or an older script often refuses an .xlsx file outright but accepts a plain CSV without complaint.",
  quickAnswer:
    "Choose or drag in one Excel file, then select Convert. Your browser reads the first sheet and writes its rows and columns out as plain, comma-separated CSV text. Hold the Download button to save it. Nothing is uploaded - the whole conversion happens on your own device, and the file can be up to 50 MB.",
  howTo: [
    "Choose your Excel file, or drag it into the box.",
    "Select Convert - your browser builds the CSV right there, with no upload.",
    "Hold the Download button to save the .csv file to your device.",
  ],
  features: [
    "Runs fully in your browser - your spreadsheet is never uploaded anywhere.",
    "Produces a plain, universally readable CSV file that almost any tool or script can open.",
    "Checks that the file is really an Excel workbook before converting.",
    "A value containing a comma is automatically wrapped in quotes, so it stays one column in the CSV.",
  ],
  limits: [
    "Converts one file at a time, up to 50 MB.",
    "Only the first sheet of a multi-sheet workbook is read - other sheets in the same file are ignored.",
    "Cell formatting (bold, colours, number formats like currency) is dropped - CSV is plain text with no formatting of its own.",
  ],
  guideSections: [
    {
      heading: "How does this converter turn a spreadsheet into CSV?",
      paragraphs: [
        "Add your Excel file by dragging it into the box or choosing it from your device, then select Convert. Your browser opens the first sheet of the workbook and writes out every row as one line of comma-separated text, with each cell becoming one field. If a cell's value already contains a comma, that field is wrapped in double quotes automatically, so it's still read as one value rather than being split in two by whatever opens the CSV afterwards.",
      ],
    },
    {
      heading: "Why does only the first sheet convert?",
      paragraphs: [
        "CSV is a single flat table - there's no way for one .csv file to hold more than one sheet's worth of data at once. This tool converts the sheet that's active when the workbook opens, usually the first one. If you need a different sheet, open the file in Excel, move that sheet to the front (or save it on its own), and convert again.",
      ],
    },
    {
      heading: "What happens to formulas, dates and formatting?",
      paragraphs: [
        "A formula cell is written out using its last calculated value, not the formula itself - a CSV has no way to store a live calculation. Dates and numbers come through as Excel was displaying them; formatting choices like bold text, cell colours or a currency symbol applied through Excel's number formatting don't carry over, since CSV is plain, unformatted text by definition.",
      ],
    },
    {
      heading: "A practical example",
      paragraphs: [
        "Say your bank's software or an older accounting system only accepts transaction imports as CSV, but you've been keeping records in an Excel workbook. Upload the .xlsx file here, convert, and hold the Download button - you get a plain CSV with every row intact, including an address or note field that had a comma inside it, ready to import without the system rejecting the file format.",
      ],
    },
    {
      heading: "What are the common problems, and how do you fix them?",
      paragraphs: [
        "If the file is rejected, the message above the box explains why - usually that it isn't really an Excel workbook (checked by its real content, not just the file name), or that it's over the 50 MB limit. If a column looks shifted after converting, check the original sheet for merged cells; a CSV has no concept of a merged cell, so its content lands in only one column while the ones it used to span come through empty. To go the other way, the [CSV to Excel](/csv-to-excel/) converter on this site turns a CSV back into a real workbook.",
      ],
    },
  ],
  faq: [
    {
      question: "Why does this only convert the first sheet of my Excel file?",
      answer:
        "A CSV file can only hold one flat table, so there's no way to fit several sheets into one output file. This converts the sheet that's active when the workbook opens - move the sheet you need to the front and convert again for a different one.",
    },
    {
      question: "What happens to a comma that's already inside one of my cells?",
      answer:
        "That field is automatically wrapped in double quotes in the CSV output, which is the standard way to keep a comma inside a value without it being read as a new column.",
    },
    {
      question: "Will a formula in my spreadsheet be kept as a formula in the CSV?",
      answer:
        "No - a formula cell is converted to its last calculated value, since CSV is plain text with no way to store a live calculation. The CSV shows whatever number or text Excel had on screen when the file was saved.",
    },
    {
      question: "Can I convert more than one Excel file to CSV at once?",
      answer:
        "No - this tool handles one file per conversion, not a batch. Run it again for each additional workbook; there's no limit on how many times you can use it.",
    },
    {
      question: "Is my spreadsheet uploaded to a server when I convert it?",
      answer:
        "No. The whole conversion - reading the workbook and building the CSV - runs in your own browser tab. Your data is never sent anywhere, even over the internet.",
    },
  ],
  updated: "2026-12-14",
};

export default content;
