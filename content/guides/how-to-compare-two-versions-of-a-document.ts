import type { GuideContent } from "./types";

const content: GuideContent = {
  slug: "how-to-compare-two-versions-of-a-document",
  title: "Compare Two Document Versions: spot every edit - Quick Sort",
  metaDescription:
    "Got a revised contract or draft back? Extract the text from both copies, compare them line by line and confirm no quiet changes slipped in.",
  h1: "How to Compare Two Versions of a Document",
  summary: "Check a revised draft or contract against the copy you sent.",
  quickAnswer:
    "Get plain text from both versions, paste the older one on the left and the newer on the right of a diff checker, then read every highlighted line. Figures, dates and words such as not or may deserve a second look.",
  steps: [
    "For PDFs, run both copies through PDF to Text. For Word files, select all and copy.",
    "Paste them into Text Diff Checker, older version on the left.",
    "Turn on Ignore extra spaces to hide copying noise, then tick Show changed lines only.",
    "Download the .diff file if you need a record of what was different.",
  ],
  tools: ["text-diff-checker", "pdf-to-text"],
  faq: [
    {
      question: "Will this catch formatting changes?",
      answer:
        "No. Plain text carries no bold, font or layout information. Compare documents inside your word processor if a change in styling would matter to you.",
    },
    {
      question: "What if one copy is a scanned picture?",
      answer:
        "Extract its text with Image to Text first, and proofread the result, because character recognition can misread digits and show differences that are not really there.",
    },
    {
      question: "Is it safe to compare a confidential contract online?",
      answer:
        "With this checker the comparison runs inside your own browser tab, so the two texts are not sent to a server. With any other site, check its privacy notes before pasting anything sensitive.",
    },
    {
      question: "How can I see only what changed?",
      answer:
        "After comparing, tick Show changed lines only. Unchanged lines are hidden, which makes a long document with a few edits much quicker to review.",
    },
  ],
  relatedGuide: "how-to-send-a-word-document-as-a-pdf",
  updated: "2026-12-26",
};

export default content;
