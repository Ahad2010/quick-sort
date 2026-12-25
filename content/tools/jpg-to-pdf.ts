import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "jpg-to-pdf",
  title: "JPG to PDF: free, in your browser - Quick Sort",
  metaDescription:
    "Put up to three JPG photos into one PDF, a page each, portrait or landscape. Nothing to install and no account needed.",
  h1: "JPG to PDF Converter",
  intro: "Turn up to three JPG photos into one PDF, a page for each, in the order you add them.",
  quickAnswer: "Add up to three JPG photos in the order you want the pages, press Convert and hold to save one PDF. Each page takes the shape of its photo, portrait or landscape. Expect the PDF to be several times heavier than the pictures you started with. Your photos are assembled locally, not on a server.",
  screenshot: {
    "src": "/screenshots/jpg-to-pdf.png",
    "alt": "JPG to PDF result saying the two page PDF is ready, 2220 KB",
    "width": 1344,
    "height": 508,
    "caption": "Two photos of about 150 KB each became one 2220 KB PDF."
  },
  howTo: [
    "Add the photos one after another, in page order.",
    "Remove any wrong one with its cross, then press Convert.",
    "Hold the button to download quicksort-images.pdf."
  ],
  features: [
    "Portrait and landscape photos can share one document.",
    "Photo pixels are stored without a second round of lossy compression."
  ],
  limits: [
    "Three photos per PDF, each under 50 MB.",
    "No paper size, margin or rotation settings.",
    "Order can only be changed by removing and adding again."
  ],
  guideSections: [
    {
      "heading": "Why the PDF is so much heavier",
      "paragraphs": [
        "This is the thing to know before you email it. A single 614 KB photo gave us a 4010 KB PDF. The converter decodes your JPG and places it inside the document in a lossless form, which protects every pixel but throws away the JPG's compact packing. Compressing the photo first helps only a little: after shrinking it to 252 KB, the PDF was still 3449 KB."
      ]
    },
    {
      "heading": "Keeping it under an attachment limit",
      "paragraphs": [
        "What controls the weight is the number of pixels. Crop or scale down large phone photos before converting if the PDF has to pass an upload limit. Two 1600 by 1200 pictures made a 2220 KB file in our test, comfortably small for email. For more than three pages, make several PDFs and join them with [Merge PDF](/merge-pdf/)."
      ]
    },
    {
      "heading": "Page dimensions and printing",
      "paragraphs": [
        "A page measures one point per pixel, so a 3024 by 2268 photo makes a sheet 42 by 31.5 inches on paper terms. Screens do not care. When printing, choose Fit to page in the print dialog and the picture scales down to A4 or Letter. With a different aspect ratio you will see white bands on two sides."
      ]
    },
    {
      "heading": "Sideways phone shots",
      "paragraphs": [
        "Phones often store a portrait photo lying on its side with a note saying how to turn it. We tested one of those: the page came out upright. If a picture is genuinely sideways, rotate it in the [image editor](/image-editor/) before adding it."
      ]
    }
  ],
  faq: [
    {
      "question": "Is the picture degraded inside the PDF?",
      "answer": "No. The page holds the same number of pixels as your photo, stored losslessly. That is also the reason the document weighs far more than the original files did."
    },
    {
      "question": "How do I change which photo comes first?",
      "answer": "Pages follow the order in the list. There are no move buttons, so remove the photos with the small cross and add them again, first page first."
    },
    {
      "question": "Can I set A4 with margins?",
      "answer": "Not here. Each page is cut to the photo's own dimensions. Your print dialog can place it on A4 with Fit to page, which adds white space where the shapes differ."
    },
    {
      "question": "Will a PNG work too?",
      "answer": "The box accepted other image types in the same way, although this page is meant for JPGs. For mixed sets, [Image to PDF](/image-to-pdf/) says so openly."
    },
    {
      "question": "Why was one of my files refused?",
      "answer": "The converter looks inside the file. A text document renamed to .jpg was rejected in our test with a note that it does not look like a supported image."
    }
  ],
  updated: "2026-12-25",
};

export default content;
