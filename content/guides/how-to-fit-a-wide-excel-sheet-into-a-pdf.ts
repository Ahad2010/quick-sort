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
    "Keep Repeat first row ticked, convert, and check the last page before sending.",
  ],
  tools: ["excel-to-pdf", "excel-to-csv"],
  faq: [
    {
      question: "Can I force everything onto a single page?",
      answer:
        "Not with this converter; it keeps the type readable instead of shrinking it. In Excel itself, Page Layout has Scale to Fit options that squeeze a sheet onto one page, at the cost of very small text.",
    },
    {
      question: "Do hidden columns still print?",
      answer:
        "Hidden sheets are skipped, but hidden columns inside a visible sheet may still be read. Delete them in your sharing copy if their contents must not appear in the PDF.",
    },
  ],
  relatedGuide: "how-to-open-a-csv-file-in-excel",
  updated: "2026-12-26",
};

export default content;
