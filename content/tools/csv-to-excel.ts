import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "csv-to-excel",
  title: "CSV to Excel Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert CSV to a real Excel .xlsx workbook, free and in your browser. Quoted fields and multi-line cells read correctly. Nothing uploads to a server.",
  h1: "CSV to Excel Converter",
  intro:
    "Turn a plain CSV file into a real Excel .xlsx workbook you can open, format and share - with nothing uploaded anywhere.",
  quickAnswer:
    "Choose or drag in one CSV file, then select Convert. Your browser reads the rows and builds a genuine .xlsx workbook, saved as a single sheet named Sheet1. Hold the Download button to save it. Nothing is uploaded - the whole conversion happens on your own device, and the file can be up to 50 MB.",
  howTo: [
    "Choose your CSV file, or drag it into the box.",
    "Select Convert - your browser builds the Excel workbook right there, with no upload.",
    "Hold the Download button to save the .xlsx file to your device.",
  ],
  features: [
    "Runs fully in your browser - your data is never uploaded anywhere.",
    "Produces a genuine .xlsx file that opens correctly in Excel, Google Sheets and LibreOffice Calc.",
    "Reads quoted fields and cells that contain a line break the same way a spreadsheet app would.",
    "Checks that the file is really a CSV before converting, not just its file name.",
  ],
  limits: [
    "Converts one file at a time, up to 50 MB.",
    "Produces a single sheet from the CSV data - no formulas, charts or extra sheets are added.",
    "Column widths and cell formatting (bold, colour, number formats) aren't part of a plain CSV, so the sheet comes out with Excel's default look.",
  ],
  comparisonTable: {
    caption: "CSV compared with the Excel file you get",
    columns: ["Aspect", "CSV (before)", "Excel .xlsx (after)"],
    rows: [
      { label: "File type", values: ["Plain text, comma-separated", "Real spreadsheet workbook"] },
      { label: "Sheets", values: ["None - just rows of text", "One sheet, named Sheet1"] },
      { label: "Opens natively in", values: ["Text editors, spreadsheet import", "Excel, Google Sheets, LibreOffice Calc"] },
    ],
  },
  guideSections: [
    {
      heading: "How does this CSV to Excel converter work?",
      paragraphs: [
        "Add your CSV file by dragging it into the box or clicking to choose it from your device - either way works the same. The tool checks that it's really a CSV, not just that the file ends in \".csv\", and rejects it with a clear message if it isn't. Once you select Convert, your browser parses every row - including fields wrapped in quotes and cells that contain a line break inside them - and writes the result straight into a real .xlsx workbook. All of this happens on your device; the file is never sent anywhere.",
      ],
    },
    {
      heading: "What do you actually get in the Excel file?",
      paragraphs: [
        "The output is one worksheet called \"Sheet1\" with your CSV's rows and columns carried across exactly as they were. This is a genuine .xlsx file - the same format Excel itself saves - so it opens correctly, sorts and filters normally, and you can add formulas, formatting or more sheets to it afterwards in Excel, Google Sheets or LibreOffice Calc. What it won't have on arrival is any of that extra formatting, since a plain CSV never stored it in the first place.",
      ],
    },
    {
      heading: "Why does this convert only one file at a time?",
      paragraphs: [
        "Unlike Quick Sort's image converters, this tool takes one CSV file per conversion rather than a batch of several, since a spreadsheet usually needs to be checked and used on its own rather than zipped together with others. If you have more than one CSV to turn into Excel, run the conversion again for each file - the page stays fast either way, and there's no limit on how many times you can use it. If you need to go the other direction afterwards, the [Excel to CSV](/excel-to-csv/) converter reads the workbook back out again.",
      ],
    },
    {
      heading: "What happens to quoted fields and multi-line cells?",
      paragraphs: [
        "A CSV value that itself contains a comma is usually wrapped in double quotes, and a cell can span more than one line inside those quotes - both are standard CSV rules that trip up a naive text-splitting approach. This converter parses the file properly rather than splitting on every comma, so an address field like \"Street, City\" lands in a single Excel cell instead of spilling into the next column, and a multi-line note stays together in one cell too.",
      ],
    },
    {
      heading: "When should you convert, and when is CSV already enough?",
      paragraphs: [
        "Convert to Excel when you need to hand the data to someone who expects a spreadsheet, want to add formulas or formatting, or are importing it into a tool that only accepts .xlsx. If you're only moving data between two systems that both read CSV directly - a script, a database import, or working with the data as [JSON](/csv-to-json/) instead - converting to Excel first adds an extra step for no benefit, so keep the CSV as it is.",
      ],
    },
    {
      heading: "A practical example",
      paragraphs: [
        "Say your bank, payment processor or analytics tool exported a CSV of transactions, and you need to email it to someone who only works in Excel, or want to format totals and add a chart yourself. Drop the CSV in, convert, and hold the Download button - you get a ready-to-open workbook with every row intact, including any amount field that had a comma inside quotes.",
      ],
    },
    {
      heading: "What are the common problems, and how do you fix them?",
      paragraphs: [
        "If the file is rejected, the message above the box explains why - usually that it isn't really a CSV (checked by its content, not just the \".csv\" name) or that it's over the 50 MB limit. If the workbook looks wrong after converting, check the original CSV in a text editor first: a file saved with the wrong delimiter, or missing a closing quote around a field, can confuse any CSV parser, not just this one. Use Start over to clear the page and try again with a different file.",
      ],
    },
  ],
  faq: [
    {
      question: "Can I convert more than one CSV file at once?",
      answer:
        "No - this tool takes one CSV file per conversion, not a batch. Run it again for each additional file; there's no limit on how many times you can use it.",
    },
    {
      question: "Will my Excel file have more than one sheet?",
      answer:
        "No. The CSV becomes a single worksheet named Sheet1. You can add more sheets, formulas or formatting yourself once the file is open in Excel, Google Sheets or LibreOffice.",
    },
    {
      question: "Does converting CSV to Excel keep commas inside quoted fields together?",
      answer:
        "Yes. A CSV field wrapped in quotes - including one with a comma or a line break inside it - is parsed as a single value and lands in one Excel cell, not split across columns.",
    },
    {
      question: "Why was my CSV file rejected before converting to Excel?",
      answer:
        "The tool checks the file's real content, not just its name, so a file that isn't actually CSV-formatted - or one over the 50 MB limit - is flagged with a clear message before anything converts.",
    },
    {
      question: "Is my CSV data uploaded to a server when I convert it?",
      answer:
        "No. The whole conversion - reading the CSV and building the .xlsx file - runs in your own browser tab. Your data is never sent anywhere, even over the internet.",
    },
    {
      question: "Can I open the Excel file this makes in Google Sheets instead of Microsoft Excel?",
      answer:
        "Yes. The output is a standard .xlsx file, the same format Excel saves, so Google Sheets, LibreOffice Calc and any other spreadsheet app that reads .xlsx will open it correctly.",
    },
  ],
  updated: "2026-12-14",
};

export default content;
