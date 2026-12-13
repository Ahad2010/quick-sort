import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "png-to-pdf",
  title: "PNG to PDF Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Combine up to 3 PNG images into one PDF, free, right in your browser, in the order you choose. No sign-up, no watermark, nothing uploaded.",
  h1: "PNG to PDF Converter",
  intro:
    "Turn your PNG images into one PDF, one image per page, in the order you add them. Add up to 3 images, convert, and download.",
  quickAnswer:
    "Drop up to 3 PNG files into the box above, or choose them from your device, then select Convert. Your browser places each image on its own PDF page, full size, and combines them into one file ready to download right away. Nothing is uploaded, no account is needed, and each file can be up to 50 MB.",
  howTo: [
    "Add up to 3 PNG images by dragging them into the box or choosing them from your device.",
    "Check the order - images become PDF pages in the order you add them.",
    "Select Convert and download the one combined PDF.",
  ],
  features: [
    "Runs fully in your browser - your images are never uploaded anywhere.",
    "Combines up to 3 PNGs into a single multi-page PDF.",
    "Each page is sized to match its image, so nothing gets cropped or stretched.",
    "Works on both desktop and mobile browsers.",
  ],
  limits: [
    "Up to 3 files per batch, 50 MB per file.",
    "Transparent areas in a PNG are filled with white on the PDF page, since a PDF page has no transparency.",
    "Pages aren't resized to a standard paper size - each page matches its image's own pixel dimensions.",
  ],
  guideSections: [
    {
      heading: "How this PNG to PDF converter works",
      paragraphs: [
        "Add your PNG images by dragging them into the drop zone or clicking to browse your device. Each one is checked against its real file content, not its name. Once you select Convert, your browser places each image onto its own PDF page, sized to that image's exact pixel dimensions, and combines all the pages into a single PDF file - entirely on your device.",
      ],
    },
    {
      heading: "What happens to transparency",
      paragraphs: [
        "A PDF page is opaque - it has no concept of a transparent background the way a PNG does. Any transparent or semi-transparent areas in your PNG are filled with white once placed on the page, which is the standard, honest behaviour for flattening a transparent image onto paper.",
      ],
    },
    {
      heading: "Why one PDF instead of several",
      paragraphs: [
        "A single multi-page PDF is usually what you actually want when turning images into a document - something you can send, print, or upload as one file rather than juggling several separate images. This tool builds exactly that: one PDF, one image per page, in the order you added them.",
      ],
    },
    {
      heading: "Common problems and fixes",
      paragraphs: [
        "If a file is rejected, the message above the drop zone explains why - usually that it isn't really a PNG, or that it's over the 50 MB limit. If a logo or icon with a transparent background looks odd with a white fill once on the page, that's expected - a PDF page can't keep transparency.",
      ],
    },
  ],
  faq: [
    {
      question: "Do my images get combined into one PDF, or separate files?",
      answer:
        "One combined PDF, with each image as its own page in the order you added them - not separate PDFs per image.",
    },
    {
      question: "What happens to a PNG's transparent background?",
      answer:
        "It's filled with white once placed on the PDF page, since a PDF page can't represent transparency the way a PNG file can.",
    },
    {
      question: "What order are the pages in?",
      answer:
        "The same order you added the images in. To change the order, remove the images and re-add them in the order you want before converting.",
    },
    {
      question: "Can I convert more than 3 images?",
      answer:
        "One batch handles up to 3 images in a single PDF. For more, run the tool again and merge the results with a PDF merge tool if you need them all in one file.",
    },
    {
      question: "Are my images uploaded to a server?",
      answer:
        "No. Every step - reading the images, building the PDF - happens inside your own browser tab on your device. Nothing is sent anywhere.",
    },
  ],
};

export default content;
