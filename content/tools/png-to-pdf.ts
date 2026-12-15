import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "png-to-pdf",
  title: "PNG to PDF: free, in your browser - Quick Sort",
  metaDescription:
    "Combine up to 3 PNG images into one PDF free, right in your browser. Transparency is kept, not flattened - no sign-up, no watermark.",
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
    "A PNG's transparency is kept, not flattened to white - the page shows as blank/white behind it in most viewers simply because an empty PDF page has nothing else drawn there.",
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
        "Your PNG's alpha channel is embedded into the PDF, not flattened away - the image keeps its real transparency data. What you'll typically see in a viewer is a plain white page behind it, simply because an empty PDF page has nothing else painted there to show through.",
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
        "If a file is rejected, the message above the drop zone explains why - usually that it isn't really a PNG, or that it's over the 50 MB limit. A logo or icon with a transparent background keeps its transparency in the PDF - it just looks plain white against most viewers' blank page, the same as it would on white paper.",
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
        "It's kept, not flattened to white - the PDF embeds the real alpha channel. It typically looks white in a viewer only because an empty PDF page shows as blank white behind it.",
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
