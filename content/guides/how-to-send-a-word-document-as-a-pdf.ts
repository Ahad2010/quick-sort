import type { GuideContent } from "./types";

const content: GuideContent = {
  slug: "how-to-send-a-word-document-as-a-pdf",
  title: "Send a Word Document as PDF: a short checklist - Quick Sort",
  metaDescription:
    "Before emailing a CV, letter or report as a PDF: accept tracked changes, use heading styles, convert, then check the pages and the file name.",
  h1: "How to Send a Word Document as a PDF",
  summary: "Prepare a .docx so the PDF your reader opens has no surprises.",
  quickAnswer:
    "Accept tracked changes and delete comments, apply Word's heading styles, then convert the .docx to PDF. Open the PDF and read it once through, give the file a clear name, and attach that rather than the editable document.",
  steps: [
    "In your editor, accept or reject tracked changes and remove comments, then save as .docx.",
    "Use Heading 1 and Heading 2 for titles instead of just making the text bigger.",
    "Convert with Word to PDF. For a designed layout, export from your editor instead.",
    "If there is a page limit, choose Fit on 1, 2 or 3 pages before converting.",
    "Read the PDF, rename it something like Name-CV.pdf, and attach it.",
  ],
  tools: ["word-to-pdf", "merge-pdf"],
  faq: [
    {
      question: "Why send a PDF rather than the Word file?",
      answer:
        "A PDF looks the same on the reader's device and is not edited by accident. A Word file can reflow when fonts are missing and may carry revision history you did not mean to share.",
    },
    {
      question: "How do I attach a certificate to the same file?",
      answer:
        "Convert each item to PDF, then join them with Merge PDF, putting your letter first. One attachment is easier for the reader to keep together than several.",
    },
    {
      question: "How do I make my CV fit on one page?",
      answer:
        "Choose Fit on 1 page in Word to PDF. It shrinks text, spacing and pictures, but not below 60 percent of normal size. If that is not enough, cut older entries rather than making the type smaller.",
    },
    {
      question: "Can I convert a Word file to PDF on my phone?",
      answer:
        "Yes. Open Word to PDF in your mobile browser, pick the .docx from your files or email downloads, convert it and hold the download button. No app is needed.",
    },
  ],
  relatedGuide: "how-to-merge-pdf-files",
  updated: "2026-12-26",
};

export default content;
