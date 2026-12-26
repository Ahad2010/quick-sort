import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "excel-to-pdf",
  title: "Excel to PDF: free converter with fit to 1 page - Quick Sort",
  metaDescription:
    "Convert Excel to PDF free, with no upload. Fit a workbook on 1, 2 or 3 pages, use landscape, repeat the header row and keep sheet pictures.",
  h1: "Excel to PDF Converter",
  intro: "Print a workbook to PDF without opening Excel.",
  quickAnswer:
    "Add an .xlsx or .xls file, choose a length (normal size, or fit on 1, 2 or 3 pages) and a page direction, then select Convert to PDF. Each visible sheet becomes a bordered table across the full page width, and the header row can repeat on every page.",
  screenshot: {
    src: "/screenshots/excel-to-pdf.png",
    alt: "First page of the PDF made from a sales workbook, showing a bordered table with order numbers, customers, quantities and totals",
    width: 1287,
    height: 910,
    caption: "Page one of a 120-row sales sheet, printed landscape.",
  },
  howTo: [
    "Choose your workbook. The file is opened and its sheet names and row counts are listed.",
    "Pick the length and page direction, and decide whether to repeat the first row and print sheet names.",
    "Select Convert to PDF, then hold the download button.",
  ],
  features: [
    "Reads .xlsx and the older .xls format",
    "Fits the workbook on 1, 2 or 3 pages when the text can stay readable",
    "Keeps pictures from .xlsx sheets",
    "Keeps cell text as Excel formats it, so 001001 stays 001001",
    "Right-aligns numbers and leaves words on the left",
    "Splits a sheet that is too wide into blocks of columns",
  ],
  limits: [
    "Pictures in .xlsx files are printed below their sheet table, not on top of cells",
    "Colours, fonts, merged cells and charts are not reproduced",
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
      heading: "How to fit an Excel sheet on one page",
      paragraphs: [
        "Set Length to Fit on 1 page before converting. Text and spacing are reduced until everything fits, sheets share the page instead of starting new ones, and Auto tries both portrait and landscape and keeps the one with larger text.",
        "Text never goes below 60 percent of normal size. Our 120-row test workbook cannot reach one or two pages at that size, so it produced three and the result screen said so. Fit on 3 pages gave the same three pages with larger text.",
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
      heading: "Pictures in your spreadsheet",
      paragraphs: [
        "Logos, product photos and other pictures stored in an .xlsx file are printed underneath the table of their sheet, in the order they appear from top to bottom. A sheet that holds only a picture is printed too. Charts are not pictures, so they are left out, and pictures in an old .xls file are not read.",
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
    {
      question: "Can I convert Excel to PDF on a phone?",
      answer:
        "Yes. Open this page in your mobile browser, pick the workbook from your files, choose the length and convert. Nothing needs installing. The press-and-hold download button works by touch, and the PDF is saved to your downloads.",
    },
  ],
  updated: "2026-12-26",
};

export default content;
