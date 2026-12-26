import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "text-diff-checker",
  title: "Text Diff Checker: compare two texts online - Quick Sort",
  metaDescription:
    "Compare two texts online and see added, removed and edited lines side by side, with changed words marked. Free, private and no sign-up.",
  h1: "Text Diff Checker",
  intro: "Find exactly what changed between two versions.",
  quickAnswer:
    "Put the older version in the left box and the newer one in the right, then press Compare. Removed lines are marked with a minus, added lines with a plus, and inside an edited line the words that differ are highlighted. A count above the result shows how much changed.",
  screenshot: {
    src: "/screenshots/text-diff-checker.png",
    alt: "Side-by-side comparison of two meeting notes with the changed date, budget and wording highlighted",
    width: 1344,
    height: 208,
    caption: "The built-in example: three edited lines and one new one.",
  },
  howTo: [
    "Paste or upload the original on the left and the new version on the right.",
    "Press Compare and read down the marked lines.",
    "Copy the result, or download it as a .diff file.",
  ],
  features: [
    "Side by side on wide screens, stacked on phones",
    "Word-level highlights inside edited lines",
    "Optional matching that ignores capitals or extra spaces",
    "Swap button to reverse the direction",
  ],
  limits: [
    "Up to 10,000 lines on each side",
    "Uploaded text files can be up to 1 MB",
    "A paragraph moved elsewhere shows as removed and added",
    "Word and PDF files need their text extracted first",
  ],
  guideSections: [
    {
      heading: "Reading the marks",
      paragraphs: [
        "A line with a minus exists only in the old text. A plus means it is new. When a line was edited, both versions sit next to each other and the altered words are shaded, so a single changed figure in a long sentence is easy to spot.",
        "In the example, changing 4,000 to 4,500 highlights only the digits that moved, and the unchanged owner line stays plain.",
      ],
    },
    {
      heading: "How to compare two texts online",
      paragraphs: [
        "Paste the old draft on the left and the new one on the right, or upload two text files, then press Compare. Nothing is sent anywhere, so it is suitable for contracts, quotations and unpublished copy.",
        "Typical uses: checking what a client changed in a quotation, confirming that an edited article kept every paragraph, or finding the one setting that differs between two configuration files.",
      ],
    },
    {
      heading: "When the options help",
      paragraphs: [
        "Text copied from email or a PDF often picks up double spaces. Tick Ignore extra spaces and those lines stop counting as edits. Ignore capital letters does the same for headings retyped in a different case.",
        "Leave both off for code, configuration files or anything where a space or a capital changes the meaning.",
      ],
    },
    {
      heading: "Comparing documents rather than snippets",
      paragraphs: [
        "For a contract or essay held as a PDF, run each copy through [PDF to Text](/pdf-to-text/) and paste the two outputs here. Line breaks in extracted text may differ from the original layout, so read highlighted words more than line counts.",
      ],
    },
    {
      heading: "How fast it is on big input",
      paragraphs: [
        "Two 10,000-line texts with about two thousand edits compared in under a second on our test computer. When every single line differed, it took a little over four seconds.",
      ],
    },
    {
      heading: "Keeping drafts to yourself",
      paragraphs: [
        "Unreleased copy and private code stay in this tab: the comparison is worked out by your own browser, and closing the page discards both boxes.",
      ],
    },
  ],
  faq: [
    {
      question: "Can it compare code?",
      answer:
        "Yes. Indentation is preserved and the text uses a fixed-width font. There is no syntax colouring, and the comparison works on lines and words, so it does not understand that a renamed variable is one change.",
    },
    {
      question: "What is the .diff download for?",
      answer:
        "It is a unified patch, the format developers and code review tools use. It always describes the exact texts you entered, even if the screen view is ignoring capitals or spaces at that moment.",
    },
    {
      question: "Why does a whole line show as changed?",
      answer:
        "Usually an invisible difference: a trailing space, a tab instead of spaces, or a curly quote in place of a straight one. Tick Ignore extra spaces to rule out the first two.",
    },
    {
      question: "Can it check two files for being identical?",
      answer:
        "For text files, yes: upload both and press Compare. If they match line for line you will see No differences found. It is not meant for pictures, spreadsheets or other binary files.",
    },
    {
      question: "Does it check for plagiarism?",
      answer:
        "No. It only compares the two texts you provide with each other. It does not search the web or any database, so it cannot tell you whether writing was copied from somewhere else.",
    },
    {
      question: "How do I compare two Word documents?",
      answer:
        "Copy the text of each document and paste one into each box. Formatting such as bold or font is ignored, so only changes in wording show. For PDF copies, extract the text first with PDF to Text.",
    },
  ],
  updated: "2026-12-26",
};

export default content;
