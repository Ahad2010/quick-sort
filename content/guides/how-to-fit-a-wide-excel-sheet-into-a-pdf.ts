import type { GuideContent } from "./types";

const content: GuideContent = {
  slug: "how-to-fit-a-wide-excel-sheet-into-a-pdf",
  title: "Wide Excel Sheet to PDF: stop cut-off columns - Quick Sort",
  metaDescription:
    "Columns spilling onto extra pages? Trim the sheet, turn the page sideways and repeat the header row so a wide spreadsheet reads well as a PDF.",
  h1: "How to Fit a Wide Excel Sheet Into a PDF",
  summary: "Get a many-column spreadsheet onto pages that still make sense to read.",
  quickAnswer:
    "Hide the columns your reader does not need, save the workbook, then convert it with the page set to Landscape and the first row repeating. If there are still too many columns, they continue in a second block rather than being cut off.",
  steps: [
    "In your spreadsheet program, hide or delete working columns and save a copy for sharing.",
    "Shorten long headings, since the widest text in a column sets its width.",
    "Open Excel to PDF, add the copy, and choose Landscape.",
    "Choose a Length if you have a page limit, keep Repeat first row ticked, convert and check the last page.",
  ],
  tools: ["excel-to-pdf", "excel-to-csv"],
  faq: [
    {
      question: "Can I force everything onto a single page?",
      answer:
        "Yes, if there is not too much of it: set Length to Fit on 1 page. Text shrinks to no less than 60 percent of normal size, and you are told when one page is not enough. Excel's own Scale to Fit can go smaller.",
    },
    {
      question: "Do hidden columns still print?",
      answer:
        "Hidden sheets are skipped, but hidden columns inside a visible sheet may still be read. Delete them in your sharing copy if their contents must not appear in the PDF.",
    },
    {
      question: "How do I save an Excel file as PDF without Excel?",
      answer:
        "Open Excel to PDF in any current browser, add the .xlsx or .xls file and convert it. No Office licence or account is needed, and the workbook stays on your computer or phone.",
    },
    {
      question: "Will pictures and logos in the sheet appear?",
      answer:
        "Pictures stored in an .xlsx file are printed below the table of their sheet. Charts are not included, so take a screenshot of a chart and insert it as a picture if the reader needs to see it.",
    },
  ],
  relatedGuide: "how-to-open-a-csv-file-in-excel",
  updated: "2026-12-26",
};

export default content;
