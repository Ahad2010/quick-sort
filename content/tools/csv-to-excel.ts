import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "csv-to-excel",
  title: "CSV to Excel: free, in your browser - Quick Sort",
  metaDescription:
    "Make an .xlsx workbook from a CSV. Leading zeros and long IDs stay as written, and semicolon exports split into columns too.",
  h1: "CSV to Excel Converter",
  intro: "Turn a CSV export into an .xlsx workbook that keeps every value exactly as written.",
  quickAnswer: "Choose a .csv file and press Convert to get an .xlsx workbook with one sheet. Every value is written as text, exactly as typed in the CSV, so codes keep their leading zeros but numbers need converting before Excel will total them. The file is processed inside your browser and is not sent to a server.",
  screenshot: {
    "src": "/screenshots/csv-to-excel.png",
    "alt": "CSV to Excel result for orders.csv with hold to download and start over buttons",
    "width": 1344,
    "height": 268,
    "caption": "The finished state after converting our test file, orders.csv."
  },
  howTo: [
    "Pick the CSV with Choose File, or drag it onto the box.",
    "Press Convert to build the workbook.",
    "Press and hold the download button for about a second to save it."
  ],
  features: [
    "Comma and semicolon separated files were both split into columns in our tests.",
    "Line breaks inside a quoted value stay inside one cell."
  ],
  limits: [
    "One file per run, no larger than 50 MB.",
    "A file with a single column is refused.",
    "Numbers and dates are not typed: they arrive as text."
  ],
  comparisonTable: {
    "caption": "What landed in the cells",
    "columns": [
      "In the CSV",
      "In Excel"
    ],
    "rows": [
      {
        "label": "Zip code",
        "values": [
          "00420",
          "00420, zeros kept"
        ]
      },
      {
        "label": "Long ID",
        "values": [
          "12345678901234567",
          "Same 17 digits"
        ]
      },
      {
        "label": "Amount",
        "values": [
          "1250.50",
          "1250.50 as text"
        ]
      },
      {
        "label": "Formula",
        "values": [
          "=1+1",
          "The characters =1+1, not 2"
        ]
      }
    ]
  },
  guideSections: [
    {
      "heading": "Text in, text out",
      "paragraphs": [
        "We fed the converter a small order list with awkward values and opened the result cell by cell. Nothing was reinterpreted. A name containing a comma stayed in one cell, accented letters and a check mark survived, and a two line delivery note stayed two lines. The table shows the values that spreadsheet programs often mangle on import."
      ]
    },
    {
      "heading": "Getting totals to work",
      "paragraphs": [
        "Because amounts are stored as text, a SUM over the column will ignore them. In Excel, select the column, open Data, choose Text to Columns and click Finish; the cells are re-read as numbers. Do this only for real quantities. Leave phone numbers, postcodes and account numbers alone, or you lose the very zeros that were preserved."
      ]
    },
    {
      "heading": "Separators, gaps and encodings",
      "paragraphs": [
        "The separator is detected from the content, so a European export using semicolons works and keeps 1,50 as written. Rows with missing values get blank cells, and empty lines are skipped. The file is read as UTF-8. If names show odd symbols afterwards, save the CSV again as UTF-8 from the program that produced it."
      ]
    },
    {
      "heading": "Files that get turned away",
      "paragraphs": [
        "Two of our test files failed with 'This file could not be read as CSV': one had a quotation mark opened and never closed, the other was a plain list with just one column. For the single column case, add a second column header and a comma to each line, or paste the list straight into a spreadsheet."
      ]
    },
    {
      "heading": "The reverse trip",
      "paragraphs": [
        "To get a CSV back out of a workbook, use [Excel to CSV](/excel-to-csv/). It reads the first sheet only, so move the tab you want to the front before saving."
      ]
    }
  ],
  faq: [
    {
      "question": "Why does my SUM show zero?",
      "answer": "The amounts are text cells, so Excel skips them when adding. Select the column and run Data, Text to Columns, Finish to turn them into numbers, then the total will calculate."
    },
    {
      "question": "Are leading zeros kept?",
      "answer": "Yes. In our test 00420 and 0007 arrived unchanged, because nothing is treated as a number. Opening the same CSV directly in Excel typically strips them, which is a good reason to convert first."
    },
    {
      "question": "Could a formula hidden in the CSV run?",
      "answer": "Not from this conversion. A cell containing =1+1 was stored as those four characters. Be careful if you later convert the column or retype the cell, since Excel would then evaluate it."
    },
    {
      "question": "Can I add several CSV files as separate sheets?",
      "answer": "No. Each run takes one file and writes one sheet called Sheet1. Convert them one at a time, then copy the sheets into a single workbook in Excel."
    },
    {
      "question": "Does it work with a semicolon export?",
      "answer": "It did in our test. The semicolon file split into name and price columns, and the decimal commas stayed as they were, ready for you to convert according to your regional settings."
    }
  ],
  updated: "2026-12-25",
};

export default content;
