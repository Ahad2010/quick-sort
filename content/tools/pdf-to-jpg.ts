import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "pdf-to-jpg",
  title: "PDF to JPG: convert pages to images - Quick Sort",
  metaDescription:
    "Save the pages of a PDF as JPG images at about 144 dpi, one by one or as a ZIP. Handles up to 200 pages in your browser.",
  h1: "PDF to JPG",
  intro: "Turn the pages of a PDF into separate JPG images you can send, post or drop into slides.",
  quickAnswer: "Choose a PDF and conversion starts by itself: you get one JPG for every page, each downloadable on its own, plus a ZIP of the set when there are several. Pages are drawn at twice their nominal size, about 144 dots per inch. The document stays on your device while this happens.",
  screenshot: {
    "src": "/screenshots/pdf-to-jpg.png",
    "alt": "PDF to JPG result listing three page images and a button to download them as a ZIP",
    "width": 1344,
    "height": 1008,
    "caption": "A three page sample report, one row per page."
  },
  howTo: [
    "Drop the PDF on the box.",
    "Wait for the list of pages to appear.",
    "Hold the button beside a page, or the ZIP button for all of them."
  ],
  features: [
    "Files are numbered by page, for example report-page-2.jpg.",
    "Portrait and landscape pages keep their own orientation."
  ],
  limits: [
    "One PDF of up to 50 MB per run.",
    "Only the first 200 pages are converted, and the rest are skipped without a warning.",
    "Password protected documents are refused."
  ],
  guideSections: [
    {
      "heading": "How big are the images?",
      "paragraphs": [
        "Our sample had A4 pages with headings, body text and a line of 6 point small print. Portrait pages became 1190 by 1684 pixels and the landscape page 1684 by 1190, each around 150 KB. The small print was still readable when viewed at full size. All three together made a ZIP of 448 KB."
      ]
    },
    {
      "heading": "Is that sharp enough?",
      "paragraphs": [
        "For slides, chat messages, web pages and on screen reading, yes. For high quality print it is on the low side, since printers usually aim for 300 dots per inch. There is no resolution setting. If you need print grade output, a desktop PDF program that lets you pick the export resolution is the better tool."
      ]
    },
    {
      "heading": "Images versus the original",
      "paragraphs": [
        "A JPG is a picture of the page: the text in it cannot be selected or searched. If what you actually want is the wording, [PDF to Text](/pdf-to-text/) is the shorter route. For charts or line drawings where JPG's soft edges bother you, [PDF to PNG](/pdf-to-png/) renders the same pages losslessly."
      ]
    },
    {
      "heading": "Long or locked documents",
      "paragraphs": [
        "Check the page count before relying on the output of a big file, because nothing tells you that pages after the two hundredth were left out. Split a longer document first. A locked PDF stops with a message that it may be corrupted or password protected; unlock it in your PDF reader, save a copy, and convert that."
      ]
    }
  ],
  faq: [
    {
      "question": "Can I pick just one page to convert?",
      "answer": "All pages are rendered, up to the limit, but each has its own download button. Take the one you want and ignore the others; nothing is saved unless you ask for it."
    },
    {
      "question": "Why can't I select the text in the JPG?",
      "answer": "An image holds coloured dots, not letters. Keep the PDF for copying and searching, or extract the words separately with a text tool before you share the picture."
    },
    {
      "question": "What background do transparent pages get?",
      "answer": "Each page is painted white before it is drawn, so anything without a background of its own shows up on white rather than black."
    },
    {
      "question": "How large will a long document be?",
      "answer": "Our plain text pages averaged about 150 KB each, so fifty similar pages would be several megabytes. Pages full of photographs will be considerably heavier than that."
    },
    {
      "question": "Do scanned documents work?",
      "answer": "A scan is already a picture on a page, and it is drawn like any other page. The result cannot be sharper than the scan you started from."
    }
  ],
  updated: "2026-12-25",
};

export default content;
