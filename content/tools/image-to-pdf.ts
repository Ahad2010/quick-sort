import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "image-to-pdf",
  title: "Image to PDF Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Combine up to 3 images (JPG, PNG, WEBP, GIF, BMP and more) into one PDF, free, right in your browser. No sign-up, no watermark, no upload.",
  h1: "Image to PDF Converter",
  intro:
    "Turn any mix of photos or images into one PDF, one image per page, in the order you add them. Add up to 3 images, convert, and download.",
  quickAnswer:
    "Drop up to 3 images - any common format, mixed together is fine - into the box above, or choose them from your device, then select Convert. Your browser places each image on its own PDF page, full size, and combines them into one file ready to download right away. Nothing is uploaded, no account is needed, and each file can be up to 50 MB.",
  howTo: [
    "Add up to 3 images, in any common format, by dragging them into the box or choosing them from your device.",
    "Check the order - images become PDF pages in the order you add them.",
    "Select Convert and download the one combined PDF.",
  ],
  features: [
    "Runs fully in your browser - your images are never uploaded anywhere.",
    "Accepts a mix of formats - JPG, PNG, WEBP, GIF, BMP - in the same batch.",
    "Each page is sized to match its image, so nothing gets cropped or stretched.",
    "Works on both desktop and mobile browsers.",
  ],
  limits: [
    "Up to 3 files per batch, 50 MB per file.",
    "Transparent areas in a PNG, WEBP or GIF are filled with white on the PDF page.",
    "Pages aren't resized to a standard paper size - each page matches its image's own pixel dimensions.",
  ],
  guideSections: [
    {
      heading: "How this converter handles mixed formats",
      paragraphs: [
        "Unlike a format-specific converter, this tool accepts any common image format in the same batch - a JPG photo and a PNG screenshot can go into the same PDF together. Each file is checked against its real content, decoded, and placed on its own page, so the mix of formats never matters to the final result.",
      ],
    },
    {
      heading: "How the conversion works",
      paragraphs: [
        "Once you select Convert, your browser decodes each image, places it onto its own PDF page sized to that image's exact pixel dimensions, and combines all the pages into a single PDF file - entirely on your device, with nothing sent anywhere.",
      ],
    },
    {
      heading: "What happens to transparency",
      paragraphs: [
        "A PDF page is opaque, so any transparent areas in a PNG, WEBP, or GIF are filled with white once placed on the page. This is standard behaviour for flattening a transparent image onto paper and applies the same way regardless of which format the original image was in.",
      ],
    },
    {
      heading: "Common problems and fixes",
      paragraphs: [
        "If a file is rejected, the message above the drop zone explains why - usually that it isn't a readable image, or that it's over the 50 MB limit. To change page order, remove the images and re-add them in the order you want, since pages follow the order images were added.",
      ],
    },
  ],
  faq: [
    {
      question: "Can I mix JPG, PNG, and other formats in one PDF?",
      answer:
        "Yes. This tool accepts any common image format in the same batch, and each one becomes a page in your combined PDF regardless of its original format.",
    },
    {
      question: "Do my images get combined into one PDF, or separate files?",
      answer:
        "One combined PDF, with each image as its own page in the order you added them - not separate PDFs per image.",
    },
    {
      question: "What happens to a transparent background?",
      answer:
        "It's filled with white once placed on the PDF page, since a PDF page can't represent transparency the way an image file can.",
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
