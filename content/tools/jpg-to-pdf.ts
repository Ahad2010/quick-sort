import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "jpg-to-pdf",
  title: "JPG to PDF Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Combine up to 3 JPG photos into one PDF, free, right in your browser, in the order you choose. No sign-up, no watermark, nothing uploaded.",
  h1: "JPG to PDF Converter",
  intro:
    "Turn your JPG photos into one PDF, one photo per page, in the order you add them. Add up to 3 images, convert, and download.",
  quickAnswer:
    "Drop up to 3 JPG photos into the box above, or choose them from your device, then select Convert. Your browser places each photo on its own PDF page, full size, and combines them into one file ready to download right away. Nothing is uploaded, no account is needed, and each file can be up to 50 MB.",
  howTo: [
    "Add up to 3 JPG photos by dragging them into the box or choosing them from your device.",
    "Check the order - photos become PDF pages in the order you add them.",
    "Select Convert and download the one combined PDF.",
  ],
  features: [
    "Runs fully in your browser - your photos are never uploaded anywhere.",
    "Combines up to 3 JPGs into a single multi-page PDF.",
    "Each page is sized to match its photo, so nothing gets cropped or stretched.",
    "Works on both desktop and mobile browsers.",
  ],
  limits: [
    "Up to 3 files per batch, 50 MB per file.",
    "Pages aren't resized to a standard paper size - each page matches its photo's own pixel dimensions.",
    "To reorder photos, remove and re-add them in the order you want.",
  ],
  guideSections: [
    {
      heading: "How this JPG to PDF converter works",
      paragraphs: [
        "Add your JPG photos by dragging them into the drop zone or clicking to browse your device. Each one is checked against its real file content, not its name. Once you select Convert, your browser places each photo onto its own PDF page, sized to that photo's exact pixel dimensions, and combines all the pages into a single PDF file - entirely on your device.",
      ],
    },
    {
      heading: "Why one PDF instead of several",
      paragraphs: [
        "A single multi-page PDF is usually what you actually want when turning photos into a document - something you can send, print, or upload as one file rather than juggling several separate images. This tool builds exactly that: one PDF, one photo per page, in the order you added them.",
      ],
    },
    {
      heading: "Page size and photo quality",
      paragraphs: [
        "Each page is sized to match its photo's own width and height in pixels, converted to points, so nothing is stretched, cropped, or squeezed to fit a fixed paper size. The photo itself keeps its original quality - this tool places it on the page rather than re-compressing it further.",
      ],
    },
    {
      heading: "Common problems and fixes",
      paragraphs: [
        "If a file is rejected, the message above the drop zone explains why - usually that it isn't really a JPG, or that it's over the 50 MB limit. To change the order of pages, remove the photos and add them again in the order you want, since pages follow the order photos were added. To convert more than 3 photos, run the tool again for the next batch.",
      ],
    },
  ],
  faq: [
    {
      question: "Do my photos get combined into one PDF, or separate files?",
      answer:
        "One combined PDF, with each photo as its own page in the order you added them - not separate PDFs per photo.",
    },
    {
      question: "What order are the pages in?",
      answer:
        "The same order you added the photos in. To change the order, remove the photos and re-add them in the order you want before converting.",
    },
    {
      question: "Does converting to PDF reduce my photo quality?",
      answer:
        "No. Each photo is placed on its page without any extra re-compression, so it keeps the same quality it had before you added it.",
    },
    {
      question: "Can I convert more than 3 photos?",
      answer:
        "One batch handles up to 3 photos in a single PDF. For more, run the tool again and merge the results with a PDF merge tool if you need them all in one file.",
    },
    {
      question: "Are my photos uploaded to a server?",
      answer:
        "No. Every step - reading the photos, building the PDF - happens inside your own browser tab on your device. Nothing is sent anywhere.",
    },
  ],
};

export default content;
