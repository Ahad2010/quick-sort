import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "csv-to-json",
  title: "CSV to JSON Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Paste a CSV - a contact list, an export, a report - and get a clean JSON array of objects back instantly. Free, no sign-up, in your browser.",
  h1: "CSV to JSON Converter",
  intro:
    "A spreadsheet export is easy for a person to read, but most apps, databases and web forms want the same data as JSON before they'll accept it.",
  quickAnswer:
    "Paste your CSV into the box, including its header row, then select Convert. Your browser treats that first row as the column names and turns every row after it into one JSON object, with quoted fields and embedded commas handled correctly. Copy the result or download it as a .json file. Nothing you paste leaves your device.",
  howTo: [
    "Paste your CSV into the input box, including a header row.",
    "Select Convert to build the JSON.",
    "Copy the result or download it as a .json file.",
  ],
  features: [
    "Runs fully in your browser - your data is never uploaded anywhere.",
    "The first row becomes the object keys automatically, in the order the columns appear.",
    "Reads quoted fields and commas inside a quoted value correctly, not just by splitting on every comma.",
    "A clear error message if the pasted text isn't valid CSV.",
  ],
  limits: [
    "The first line of your CSV is always treated as the header row - there's no option to skip it or supply headers separately.",
    "Every value comes through as text in the JSON, even one that looks like a number; your code may need to convert it if you need an actual number type.",
    "Converts one paste at a time - there's no file upload or batch mode on this page.",
  ],
  guideSections: [
    {
      heading: "How does a row of CSV become one JSON object?",
      paragraphs: [
        "The very first line of your pasted CSV is read as the column headers - name, email, amount, whatever your columns are called - and every line after that becomes one JSON object, with those headers as its keys and that row's values filled in. A CSV with a header row and three data rows comes out as a JSON array with three objects, each shaped the same way.",
      ],
    },
    {
      heading: "What happens to commas and quotes inside a value?",
      paragraphs: [
        "CSV lets a value contain a comma by wrapping the whole field in double quotes, like \"Lahore, Pakistan\" as one address field. This converter parses that properly instead of splitting blindly on every comma, so a quoted field with a comma inside it lands as one complete value under its column's key, not split across two keys by mistake.",
      ],
    },
    {
      heading: "Why does every value come through as a text string?",
      paragraphs: [
        "CSV itself has no concept of data types - a cell showing 42 is just the two characters \"4\" and \"2\", with nothing marking it as a number rather than text. This tool keeps that as a JSON string (\"42\") rather than guessing which fields should become numbers or booleans, since guessing wrong would silently change your data. If your use of the JSON needs actual numbers, convert those specific fields in your own code afterwards.",
      ],
    },
    {
      heading: "A practical example",
      paragraphs: [
        "Say you exported a contact list from a spreadsheet or CRM as CSV, and the import tool for your new app or database only accepts JSON. Paste the CSV in - name, email, phone as columns - convert, and you get a JSON array with one object per contact, ready to feed into that import step without writing a parser yourself.",
      ],
    },
    {
      heading: "What are the common problems, and how do you fix them?",
      paragraphs: [
        "If Convert reports the text doesn't look like valid CSV, check that every row has the same number of commas as the header row - a row with an extra or missing comma (often from an unquoted value that itself contains one) is the most common cause. If you need to go the other direction, the [JSON to CSV](/json-to-csv/) converter on this site turns a JSON array of objects back into CSV.",
      ],
    },
  ],
  faq: [
    {
      question: "Does my CSV need a header row to convert correctly?",
      answer:
        "Yes - the first line is always read as the column headers, which become the JSON keys. A CSV with no header row will have its first data row mistaken for the headers.",
    },
    {
      question: "Will numbers in my CSV become JSON numbers or stay as text?",
      answer:
        "They stay as text strings, since CSV itself doesn't mark which values are numeric. If you need real number types, convert those fields in your own code after this step.",
    },
    {
      question: "Does this handle a CSV field that itself contains a comma?",
      answer:
        "Yes, as long as that field is wrapped in double quotes in the CSV, which is the standard way to include a comma inside a value. It's read as one complete field, not split into extra columns.",
    },
    {
      question: "Can I upload a .csv file instead of pasting the text?",
      answer:
        "Not on this page - it works from pasted text only, with a Copy and Download button for the JSON you get back. Open your CSV file in a text editor first and paste its contents in.",
    },
    {
      question: "Is my CSV data uploaded anywhere when I convert it?",
      answer:
        "No. Parsing and conversion both happen in your browser tab - nothing you paste is sent to a server, logged or stored anywhere.",
    },
  ],
  updated: "2026-12-14",
};

export default content;
