import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "split-pdf",
  title: "Split PDF: separate pages, free online - Quick Sort",
  metaDescription:
    "Split a PDF into separate pages, free in your browser, no software to install. Works on PDFs up to 200 pages - no sign-up, no watermark.",
  h1: "Split PDF",
  intro: "Turn every page of a PDF into its own single-page PDF file - right in your browser, with nothing uploaded.",
  quickAnswer:
    "Upload your PDF and select Split PDF. Your browser creates one single-page PDF per page, then downloads each page or all of them together as a ZIP. Nothing is uploaded, no account is needed.",
  howTo: [
    "Choose your PDF file or drag it into the box.",
    "Select Split PDF to separate every page.",
    "Download an individual page, or hold to download the ZIP of all pages.",
  ],
  features: [
    "Runs fully in your browser - your PDF is never uploaded anywhere.",
    "Every page becomes its own single-page PDF, in full quality.",
    "A ZIP download with all the split pages included.",
  ],
  limits: [
    "Up to 200 pages are processed per PDF.",
    "A one-page PDF has nothing to split.",
    "Up to 50 MB per file.",
  ],
  guideSections: [
    {
      heading: "Why split a PDF into separate pages",
      paragraphs: [
        "Splitting is useful when only certain pages of a longer document are needed - a signed page, a specific form, or a chapter - without sending the whole file to someone who only needs one part of it.",
      ],
    },
    {
      heading: "No software to install",
      paragraphs: [
        "Everything happens in this browser tab: no desktop program, no browser extension, and no account. Open the page, add the PDF, and the split pages are ready to download a few seconds later - the same result as a desktop splitter, without installing anything.",
      ],
    },
  ],
  faq: [
    {
      question: "Can I download just one page instead of all of them?",
      answer: "Yes - each page gets its own download button, so you only need to save the ones you want.",
    },
    {
      question: "What happens to a one-page PDF?",
      answer: "There's nothing to split - a single-page PDF is already as separated as it can be.",
    },
    {
      question: "Do I need to install anything to split a PDF this way?",
      answer: "No - the whole process runs in this browser tab. There's no program to download and no account to create.",
    },
    {
      question: "Can I split a password-protected PDF?",
      answer: "Not directly - remove the password first, using whichever program applied it, then split the unlocked file here.",
    },
    {
      question: "Is my PDF uploaded to a server?",
      answer: "No. The file is split entirely in your browser - nothing is sent anywhere.",
    },
  ],
};

export default content;
