import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "jpg-to-webp",
  title: "JPG to WEBP Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert JPG images to WEBP for free, up to 3 at once. Nothing uploads to a server - the file is read and converted right in your browser.",
  h1: "JPG to WEBP Converter",
  intro:
    "Turn a JPG photo into a WEBP file for use on websites. Add up to 3 images, convert, and download.",
  quickAnswer:
    "Drop up to 3 JPG files into the box above, or choose them from your device, then select Convert. Your browser re-encodes each one as a WEBP file, ready to download right away. Nothing is uploaded, no account is needed, and each file can be up to 50 MB.",
  howTo: [
    "Add up to 3 JPG images by dragging them into the box or choosing them from your device.",
    "Select Convert and let your browser do the work - no file ever leaves your device.",
    "Download the WEBP, or all of them together as a ZIP if you converted more than one.",
  ],
  features: [
    "Runs fully in your browser - your photos are never uploaded anywhere.",
    "WEBP is a modern format built for the web, supported by every current browser.",
    "Converts up to 3 files at once, each up to 50 MB.",
    "Works on both desktop and mobile browsers.",
  ],
  limits: [
    "Up to 3 files per batch, 50 MB per file.",
    "A small number of older apps and email clients don't display WEBP images.",
    "WEBP is a lossy format here, so very fine detail can soften slightly, the same as JPG.",
  ],
  comparisonTable: {
    caption: "JPG compared with WEBP",
    columns: ["Aspect", "JPG", "WEBP"],
    rows: [
      { label: "Transparency", values: ["Not supported", "Supported"] },
      { label: "Browser support", values: ["Universal, including very old software", "All current browsers"] },
      { label: "Best for", values: ["Sharing anywhere, email, printing", "Websites and modern apps"] },
    ],
  },
  guideSections: [
    {
      heading: "How this JPG to WEBP converter works",
      paragraphs: [
        "Add your JPG files by dragging them into the drop zone, clicking to browse your device, or pasting straight from your clipboard with Ctrl+V - whichever is quickest at the time. Each file is checked against its real content, not just its name, before conversion starts, so a renamed file that isn't truly a JPG is caught early with a clear message instead of a confusing failure later on. Once you select Convert, your browser decodes each JPG, draws it onto a canvas, and re-encodes it as a WEBP file, entirely on your own device, with nothing uploaded at any point in the process.",
      ],
    },
    {
      heading: "Why convert JPG to WEBP",
      paragraphs: [
        "WEBP is a newer image format built specifically for the web, and every current browser displays it without any extra plugin or configuration needed on the visitor's side. It typically produces noticeably smaller files than JPG at a similar visual quality, which means faster-loading pages and less data used, without the picture looking visibly worse to a typical viewer browsing on an ordinary screen or a mobile connection.",
      ],
    },
    {
      heading: "What changes when a JPG becomes a WEBP",
      paragraphs: [
        "Both JPG and WEBP use lossy compression here, meaning some fine detail is discarded to keep file sizes down, but WEBP's compression is generally more efficient, so it can reach a smaller file at a similar quality level to the original JPG, or a similar file size at noticeably better quality. Unlike JPG, WEBP also supports transparency, so if an editor adds a see-through background to the image afterwards, saving it back out as WEBP keeps that transparency rather than losing it the way a JPG save always would, with no exceptions.",
      ],
    },
    {
      heading: "When WEBP is the better choice, and when JPG still wins",
      paragraphs: [
        "WEBP suits images destined for a website or modern app, where smaller file size speeds up page loading and every visitor's browser already supports the format without issue. JPG remains the safer pick for sharing a photo by email, printing it, or sending it to software that might not recognise WEBP yet - a small but real group of older tools and email clients still don't display it correctly, if at all, even today, despite WEBP being well over a decade old by now.",
      ],
    },
    {
      heading: "A practical example",
      paragraphs: [
        "Say a set of product photos saved as JPG are being uploaded to a website, and page load speed matters for how quickly visitors see the page. Converting them to WEBP here typically shrinks each file noticeably with little visible difference in quality, which adds up across many images on one page into a real, measurable improvement in how fast that page loads for every visitor who views it on any device.",
      ],
    },
    {
      heading: "Common problems and fixes",
      paragraphs: [
        "If a file is rejected, the message above the drop zone explains why - usually that it isn't really a JPG, or that it's over the 50 MB limit for a single file. If a WEBP file doesn't display somewhere it's used, that destination likely doesn't support the format yet - keeping the original JPG alongside it as a fallback avoids that problem entirely, without needing to abandon WEBP everywhere else it already works fine and loads noticeably faster for everyone else.",
      ],
    },
  ],
  faq: [
    {
      question: "Why convert JPG to WEBP?",
      answer:
        "WEBP is a newer image format made for the web, and most sites and image tools accept it today. It's a useful alternative to JPG when a site or app asks for it.",
    },
    {
      question: "Will WEBP work everywhere I use the image?",
      answer:
        "All modern browsers and most current apps support WEBP without trouble. If you need to share the file with very old software or hardware, keeping a JPG copy alongside it is the safer option.",
    },
    {
      question: "Is my photo uploaded anywhere?",
      answer:
        "No. The conversion happens entirely on your own device, inside this browser tab, from start to finish. The file never leaves your computer at any point during or after the process runs.",
    },
    {
      question: "Can I convert more than 3 files at once?",
      answer:
        "Yes, up to 3 files in one batch, each up to 50 MB. Convert them together and download a ZIP with all the WEBP files inside, or run the tool again right after for further files.",
    },
    {
      question: "Are my images uploaded to a server?",
      answer:
        "No. Every conversion happens inside your own browser tab, on your own device. Your JPG files are never sent anywhere else, before, during or after the conversion, and it keeps working offline too.",
    },
  ],
};

export default content;
