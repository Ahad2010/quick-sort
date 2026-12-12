import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "convert-image-to-300-dpi",
  title: "Convert Image to 300 DPI - Free Print-Ready PNG | Quick Sort",
  metaDescription:
    "Set any image's density to 300 DPI for printing, free, in your browser. Keeps every pixel unchanged - only the print metadata is set. Nothing is uploaded.",
  h1: "Convert Image to 300 DPI",
  intro:
    "Set an image's stored print density to 300 DPI, the setting most print shops and documents expect, without changing a single pixel.",
  quickAnswer:
    "Drop an image into the box above and press the button. Your browser writes a 300 DPI density value into the image's own metadata and gives you back a PNG with that setting saved - the pixels are untouched, so what you see on screen looks identical. This fixes the common \"resolution too low\" print warning.",
  howTo: [
    "Add your image. Drag it into the box, or choose it with the Select images button.",
    "Press Set to 300 DPI. Your browser writes the 300 DPI density into the image's metadata.",
    "Download the resulting PNG and use it in your print document or upload it to your print shop.",
  ],
  features: [
    "Sets the image's density metadata to 300 DPI - the standard most printers and print shops expect.",
    "Keeps every pixel exactly as it was - this doesn't resize, blur or re-sharpen your image.",
    "Runs fully in your browser - your image is never uploaded anywhere.",
    "Works with PNG, JPG, WEBP and other common image formats as the source.",
  ],
  limits: [
    "Up to 3 files per batch, 50 MB per file.",
    "This only sets stored metadata - it does not add detail to a low-resolution image, so a small or blurry source stays small or blurry.",
    "The result is always saved as a PNG, since that's the format this tool writes the density value into.",
  ],
  guideSections: [
    {
      heading: "How this 300 DPI converter works",
      paragraphs: [
        "Add your image by dragging it into the drop zone or clicking to browse your device - both work the same way, and the file is checked against its real content before processing starts. Once you press the button, your browser reads the image, then writes a density value of 300 pixels per inch directly into the file's own metadata - the part of an image file that tells a printer or document how large to print it - before saving it back out as a PNG, entirely on your own device, with nothing uploaded.",
      ],
    },
    {
      heading: "Why 300 DPI, and what DPI actually means",
      paragraphs: [
        "DPI stands for dots per inch, and it tells a printer how many of an image's pixels to pack into each physical inch of paper. 300 DPI is the long-standing standard for sharp, professional print output - magazines, brochures and most print-on-demand services expect it as a minimum, and many upload forms reject a file outright or show a resolution warning if that stored value is missing entirely or set lower than expected.",
      ],
    },
    {
      heading: "What changes, and what stays exactly the same",
      paragraphs: [
        "Only the stored density metadata changes - every pixel in your image stays byte-for-byte identical, so the picture looks exactly the same on screen before and after the conversion, with no visible difference whatsoever. What this tool cannot do is add detail that was never captured in the first place: a small or low-resolution photo set to 300 DPI will still look soft or blurry once printed at a large size, since no new pixels are invented or created anywhere in the process.",
      ],
    },
    {
      heading: "When this tool actually solves the problem",
      paragraphs: [
        "This is the right fix when an image already has enough pixels for the print size needed, but its file is simply missing a density value, or carries a lower one like 72 DPI (the common default baked into most web images). If a print shop or document specifically complains about resolution being \"too low\" on an image that already looks sharp on screen, that's usually a missing or wrong DPI tag rather than a genuine lack of pixel detail, and this tool fixes exactly that specific problem.",
      ],
    },
    {
      heading: "A practical example",
      paragraphs: [
        "Say a flyer or a business card design was exported from a design tool as a plain web image, and the print shop's upload form rejects it with a resolution warning even though it looks perfectly sharp on screen. Running that image through this tool sets the stored density to 300 DPI, matching what the print shop's system checks for, and the same file that was rejected a moment ago now uploads and prints without any further changes needed.",
      ],
    },
    {
      heading: "Common problems and fixes",
      paragraphs: [
        "If a file is rejected, the message above the drop zone explains why - usually that it isn't a real image file the browser can read, or that it's over the 50 MB limit for a single upload. If a print shop still rejects the image after this fix, check that the image actually has enough pixels for your chosen print size at 300 DPI - for example, an 8x10 inch print needs roughly 2400x3000 pixels - since this tool sets the density tag correctly but can't add missing pixel detail that simply was never captured.",
      ],
    },
  ],
  faq: [
    {
      question: "Does this make my image sharper or higher resolution?",
      answer:
        "No. It only sets the density metadata that tells a printer how to size the image - the actual pixels are untouched. If the source image was already soft or low-resolution, it stays that way.",
    },
    {
      question: "Why do print shops ask for 300 DPI specifically?",
      answer:
        "300 DPI is the long-standing standard for sharp print output. Many print services and document templates check for this value and warn or reject a file when it's missing or set lower, even if the image itself looks fine on screen.",
    },
    {
      question: "What image formats can I use as the source?",
      answer:
        "PNG, JPG, WEBP and other common formats your browser can read all work as input. The result is always saved as a PNG, since that's the format the density metadata is written into here.",
    },
    {
      question: "Will the image look different afterward?",
      answer:
        "No - visually it's identical. Every pixel stays exactly as it was; only the stored print-density value inside the file changes, which you can't see just by looking at the image on screen.",
    },
    {
      question: "My print shop still says the resolution is too low. What now?",
      answer:
        "This tool fixes a missing or wrong DPI tag, but can't add pixel detail a photo never had. Check that your image has enough actual pixels for the print size you need - a larger source image may be required.",
    },
    {
      question: "Is my image uploaded to a server?",
      answer:
        "No. The whole process, from reading the original image to writing the new density metadata into it, happens inside your own browser tab, on your own device. Your file is never sent anywhere else at any point.",
    },
  ],
};

export default content;
