import type { CategoryContent } from "./types";

const content: CategoryContent = {
  category: "document",
  title: "Document Converters - CSV, JSON, HTML and Word | Quick Sort",
  metaDescription:
    "Convert between CSV, Excel, JSON, XML, YAML, Markdown, HTML, plain text and Word documents - free, right in your browser, with nothing uploaded.",
  h1: "Document Converters",
  intro:
    "Thirteen free document and data converters: move data between CSV, Excel and JSON, translate config and markup between XML, YAML and JSON, and turn plain text, Markdown or HTML into each other or into a Word document - all processed right in your browser.",
  problemSections: [
    {
      heading: "You're moving spreadsheet data between formats",
      paragraph:
        "CSV to Excel and Excel to CSV move data between the two most common spreadsheet formats, one file at a time. CSV to JSON and JSON to CSV cover the same ground for a web API or script, and Excel to JSON turns a spreadsheet's first sheet straight into JSON.",
      tools: ["csv-to-excel", "excel-to-csv", "csv-to-json", "json-to-csv", "excel-to-json"],
    },
    {
      heading: "You're working with config files or structured data",
      paragraph:
        "XML to JSON and JSON to XML translate between the format many SOAP APIs and Android resources use and the format most JavaScript code expects. YAML to JSON and JSON to YAML do the same for the format Docker Compose, Kubernetes and most CI pipelines are written in.",
      tools: ["xml-to-json", "json-to-xml", "yaml-to-json", "json-to-yaml"],
    },
    {
      heading: "You're turning plain writing into a formatted document, or back",
      paragraph:
        "Markdown to HTML renders headings, lists and links from Markdown into an HTML fragment. TXT to HTML wraps plain text into a full standalone HTML page, and HTML to TXT strips a page down to its readable text. Text to Word turns plain text - typed, pasted, or uploaded as a .txt file - into a .docx document you can open in Word or Google Docs.",
      tools: ["markdown-to-html", "txt-to-html", "html-to-txt", "text-to-word"],
    },
  ],
  faq: [
    {
      question: "Can I convert more than one sheet from an Excel file to CSV or JSON?",
      answer:
        "No - Excel to CSV and Excel to JSON both read only the first sheet of the workbook you upload. If your data is split across several sheets, save or copy each one to its own file first.",
    },
    {
      question: "Will converting Excel to CSV or JSON keep my formulas?",
      answer:
        "No. Both tools read the calculated value a formula currently shows, not the formula itself, so a cell showing \"42\" converts as the number 42, with no way to get the original formula back afterward.",
    },
    {
      question: "What's the difference between Markdown to HTML and TXT to HTML?",
      answer:
        "Markdown to HTML understands Markdown syntax (headings, bold, links, lists) and outputs just the HTML fragment for that content. TXT to HTML treats every line as plain text with no special syntax, and wraps it into a complete, standalone HTML document with its own head and body.",
    },
    {
      question: "Do these document tools upload my file anywhere?",
      answer:
        "No. Every conversion runs in your browser - file-based tools like CSV to Excel process the file locally, and the paste-based tools (XML to JSON, Markdown to HTML, and similar) never leave the page at all.",
    },
  ],
  updated: "2026-12-14",
};

export default content;
