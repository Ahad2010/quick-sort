import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "excel-to-json",
  title: "Excel to JSON Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Turn the first sheet of an Excel .xlsx file into a clean JSON array for an app, script or API - free, instant, nothing uploads to a server.",
  h1: "Excel to JSON Converter",
  intro:
    "A spreadsheet of product data, user records or survey results is easy to build in Excel, but the app or script that needs to use it almost always wants JSON.",
  quickAnswer:
    "Choose or drag in one Excel file, then select Convert. Your browser reads the first sheet, treats its top row as column headers, and builds a JSON array with one object per row. Hold Download to save it. Nothing is uploaded - the conversion happens on your own device, and the file can be up to 50 MB.",
  howTo: [
    "Choose your Excel file, or drag it into the box.",
    "Select Convert - your browser builds the JSON right there, with no upload.",
    "Hold the Download button to save the .json file to your device.",
  ],
  features: [
    "Runs fully in your browser - your spreadsheet is never uploaded anywhere.",
    "The first row becomes the object keys, and every row after it becomes one JSON object with those keys.",
    "Checks that the file is really an Excel workbook before converting.",
    "Produces clean, properly indented JSON.",
  ],
  limits: [
    "Converts one file at a time, up to 50 MB.",
    "Only the first sheet of a multi-sheet workbook is read - other sheets in the same file are ignored.",
    "A formula cell is read as its last calculated value, not the formula itself - the JSON has no way to represent a live formula.",
  ],
  guideSections: [
    {
      heading: "How does this converter turn spreadsheet rows into JSON?",
      paragraphs: [
        "Add your Excel file by dragging it into the box or choosing it from your device, then select Convert. Your browser opens the first sheet of the workbook, reads its top row as the column headers, and builds one JSON object per row after that, using those headers as keys. A sheet with headers \"name\" and \"email\" and three data rows below them comes out as a JSON array of three objects, each with a name and email key.",
      ],
    },
    {
      heading: "Why does only the first sheet get converted?",
      paragraphs: [
        "A workbook can hold several sheets, but JSON's array-of-objects shape doesn't have a natural way to represent more than one table at once without you deciding how they should relate to each other. Rather than guess, this tool converts the first sheet only - the one that's active when you open the file in Excel. If you need another sheet, open the workbook, move the sheet you want to the front (or save it as its own file), and convert again.",
      ],
    },
    {
      heading: "What happens to formulas and formatting?",
      paragraphs: [
        "A cell containing a formula - like =SUM(A1:A10) - is read by its last calculated value, the number or text Excel was showing when the file was saved, not the formula text itself. JSON has no concept of a live formula, so there's nothing to preserve there. Cell formatting - bold text, colours, number formats like currency or percentages - also doesn't carry over, since JSON only stores plain values, not how they were displayed.",
      ],
    },
    {
      heading: "A practical example",
      paragraphs: [
        "Say you maintain a product catalogue in Excel - name, price, stock count - and need that same data inside a web app that only reads JSON. Upload the .xlsx file, convert, and hold the Download button - you get a JSON array with one object per product, ready to import directly, with the price and stock values carried over as whatever Excel was last showing for each cell.",
      ],
    },
    {
      heading: "What are the common problems, and how do you fix them?",
      paragraphs: [
        "If the file is rejected, the message above the box explains why - usually that it isn't really an Excel workbook, or that it's over the 50 MB limit. If a column you expected is missing from the JSON, check that its header cell in row one isn't blank; a column with no header text has nothing to use as its JSON key. To go the other direction - building an Excel file from JSON data - there's no direct tool for that yet, but the [JSON to CSV](/json-to-csv/) converter followed by the [CSV to Excel](/csv-to-excel/) converter gets you there in two steps.",
      ],
    },
  ],
  faq: [
    {
      question: "Why does this only convert the first sheet of my workbook?",
      answer:
        "JSON doesn't have a built-in way to represent several spreadsheet tables at once, so this converts the sheet that's active when the file opens - usually the first one. Move or save the sheet you need to the front and convert again for a different one.",
    },
    {
      question: "What becomes the JSON keys for each object?",
      answer:
        "The first row of the sheet is used as column headers, and those header values become the keys of every resulting JSON object. A blank header cell means that column has no key and won't appear in the output.",
    },
    {
      question: "Will a formula in my spreadsheet show up as a formula in the JSON?",
      answer:
        "No - a formula cell is converted using its last calculated value (the number or text it was displaying), since JSON has no way to store a live formula. The result reflects what Excel showed when the file was saved.",
    },
    {
      question: "Can I convert more than one Excel file at once?",
      answer:
        "No - this tool handles one file per conversion, not a batch. Run it again for each additional workbook; there's no limit on how many times you can use it.",
    },
    {
      question: "Is my spreadsheet uploaded to a server when I convert it?",
      answer:
        "No. The whole conversion - reading the workbook and building the JSON - runs in your own browser tab. Your data is never sent anywhere, even over the internet.",
    },
  ],
  updated: "2026-12-14",
};

export default content;
