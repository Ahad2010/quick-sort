import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "excel-to-pdf",
  title: "Excel to PDF: every sheet as a neat table - Quick Sort",
  metaDescription:
    "Turn XLSX or XLS workbooks into a PDF with selectable text. Wide sheets go landscape, the header row repeats on each page and hidden sheets stay out.",
  h1: "Excel to PDF Converter",
  intro: "Print a workbook to PDF without opening Excel.",
  quickAnswer:
    "Add an .xlsx or .xls file, check the preview of the first sheet, choose portrait, landscape or Auto, then select Convert to PDF. Each visible sheet starts on a new page as a bordered table, and the first row can repeat at the top of every following page.",
  screenshot: {
    src: "/screenshots/excel-to-pdf.png",
    alt: "First page of the PDF made from a sales workbook, showing a bordered table with order numbers, customers, quantities and totals",
    width: 1287,
    height: 910,
    caption: "Page one of a 120-row sales sheet, printed landscape.",
  },
  howTo: [
    "Choose your workbook. The file is opened and its sheet names and row counts are listed.",
    "Set the page direction, and decide whether to repeat the first row and print sheet names.",
    "Select Convert to PDF, then hold the download button.",
  ],
  features: [
    "Reads .xlsx and the older .xls format",
    "Keeps cell text as Excel formats it, so 001001 stays 001001",
    "Right-aligns numbers and leaves words on the left",
    "Splits a sheet that is too wide into blocks of columns",
  ],
  limits: [
    "Colours, fonts, merged cells, charts and pictures are not reproduced",
    "Column widths are worked out from the content, not copied from Excel",
    "Password-protected workbooks are not supported",
    "Up to 50 MB and 200 PDF pages per workbook",
  ],
  guideSections: [
    {
      heading: "What a 120-row sales workbook turned into",
      paragraphs: [
        "Our test file had three sheets: 120 orders, a two-month summary and one hidden sheet. It became a 41 KB, seven-page PDF. The hidden sheet was left out, and the column headings appeared again at the top of each new page.",
        "Saving the same data as .xls gave the same seven pages, so the older format needs no extra step.",
      ],
    },
    {
      heading: "Sheets that are wider than the paper",
      paragraphs: [
        "Auto turns a page sideways once the columns clearly will not fit upright. Past that point, the columns are printed in blocks: a 26-column test sheet showed columns 1 to 15 first, then 16 to 26 underneath.",
        "If you would rather keep each record on one line, hide the columns you do not need in Excel and save before converting the file.",
      ],
    },
    {
      heading: "Formulas, dates and totals",
      paragraphs: [
        "A formula is printed as the value Excel last saved for it, not as the formula itself. Nothing is recalculated here, so open and save the workbook first if the figures may be stale.",
        "Dates follow the format stored in the file. If a date prints as 3/2/26 and you want 2 March 2026, change the cell format in Excel.",
      ],
    },
    {
      heading: "Urdu, Arabic and other scripts",
      paragraphs: [
        "The PDF uses built-in fonts that cover English and Western European text. Urdu, Arabic, Chinese and emoji show as a question mark, and the page tells you how many characters were affected before you download.",
      ],
    },
    {
      heading: "Where your workbook goes",
      paragraphs: [
        "Nowhere. Your browser reads the file and writes the PDF on the same device, which matters when a sheet holds salaries or customer numbers. To move data rather than print it, use [Excel to CSV](/excel-to-csv/).",
      ],
    },
  ],
  faq: [
    {
      question: "Can I convert only one sheet?",
      answer:
        "Every visible sheet is included. To leave one out, right-click its tab in Excel, choose Hide, save the workbook and add it again. Hidden sheets are skipped, so the original data stays in your file.",
    },
    {
      question: "Why does my PDF look plainer than the spreadsheet?",
      answer:
        "Only the values and their number formats are carried over. Cell colours, custom fonts, merged headings and charts are dropped. If the design matters, use Save as PDF inside Excel or another spreadsheet program instead.",
    },
    {
      question: "Is the text in the PDF searchable?",
      answer:
        "Yes. Cells are written as real text rather than a picture of the sheet, so you can search for a customer name, select a column of figures and copy it out of the finished document.",
    },
    {
      question: "My file is a CSV. Will this work?",
      answer:
        "Not directly, because the tool checks for a real Excel workbook. Turn the CSV into .xlsx with the CSV to Excel converter first, then add that file here and convert it in the usual way.",
    },
    {
      question: "How do I stop the header row repeating?",
      answer:
        "Untick Repeat first row on every page before converting. Leave it ticked when row one holds column names, and untick it when the sheet starts straight away with data or with a title.",
    },
  ],
  updated: "2026-12-26",
};

export default content;
