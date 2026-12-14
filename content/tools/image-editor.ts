import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "image-editor",
  title: "Image Editor - Crop, Zoom & Adjust Photos | Quick Sort",
  metaDescription:
    "Crop, zoom, rotate and adjust any photo right in your browser, free, then export as an image or a PDF - nothing is ever uploaded anywhere.",
  h1: "Image Editor",
  intro:
    "Upload a photo, zoom in and crop it to the shape you need, straighten or flip it, adjust brightness and contrast, then export it as an image or a PDF.",
  quickAnswer:
    "Drop in a photo, drag and pinch-zoom to frame it, pick a crop shape like Square, Story (9:16) or Widescreen (16:9), rotate or flip if needed, and fine-tune brightness, contrast and saturation. Export as a PNG or JPG image, or wrap it straight into a PDF - all processed on your device, nothing uploaded.",
  howTo: [
    "Drag & drop a photo, or click Choose File to pick one.",
    "Drag the image and use the zoom slider to frame your crop; pick a shape (Free, Square, 4:5, 3:4, 9:16, 16:9) from the dropdown.",
    "Use the rotate and flip buttons, and the brightness, contrast and saturation sliders, to adjust the look.",
    "Click Export image to download it as PNG/JPG, or Export as PDF to get it as a PDF file.",
  ],
  features: [
    "Runs fully in your browser - your photo is never uploaded anywhere.",
    "Pinch-to-zoom and drag-to-frame, just like a phone's photo editor.",
    "Common crop shapes built in: Square, 4:5 and 3:4 portrait, 9:16 story, and 16:9 widescreen, plus a free-form crop.",
    "Rotate in 90-degree steps, flip horizontally or vertically.",
    "Brightness, contrast and saturation sliders for a quick basic edit.",
    "Export as a PNG or JPG image, or as a ready-to-share PDF.",
  ],
  limits: [
    "Very large images may take a moment to load into the cropper, depending on your device.",
    "Edits are basic (crop, zoom, rotate, flip, brightness/contrast/saturation) - this isn't a full photo-retouching tool.",
  ],
  guideSections: [
    {
      heading: "Framing your crop like a phone app",
      paragraphs: [
        "Drag the photo to reposition it and use the zoom slider (or pinch on a touchscreen) to get closer, the same way most phone camera apps let you frame a crop. The crop frame itself stays fixed in the middle - you move and zoom the photo behind it until it looks right.",
      ],
    },
    {
      heading: "Picking the right aspect ratio",
      paragraphs: [
        "Square (1:1) suits profile photos and social posts. 4:5 and 3:4 are common portrait shapes for feed posts. 9:16 is the tall \"story\" shape used by most phone and social apps. 16:9 is a standard widescreen shape for banners or video thumbnails. Pick Free if you'd rather drag the crop to any shape yourself.",
      ],
    },
    {
      heading: "Exporting as an image vs a PDF",
      paragraphs: [
        "Export image gives you back a PNG or JPG file of exactly what's inside the crop frame, at full quality. Export as PDF takes that same edited image and places it on a single PDF page, useful when you need to attach or print it as a document rather than a photo file.",
      ],
    },
  ],
  faq: [
    {
      question: "Is my photo uploaded anywhere?",
      answer:
        "No. Cropping, zooming, rotating and all the adjustments happen entirely in your browser using canvas. Nothing is sent to a server at any point.",
    },
    {
      question: "Can I crop to a custom shape, not just the presets?",
      answer:
        "Yes - choose \"Free\" from the crop shape dropdown and drag the crop frame to any size and shape you like.",
    },
    {
      question: "Does rotating or flipping lose quality?",
      answer:
        "No, rotation and flipping are done with the canvas at full resolution before the final crop is exported, so there's no extra quality loss beyond the export format you choose.",
    },
    {
      question: "What's the difference between Export image and Export as PDF?",
      answer:
        "Export image downloads your edited photo as a PNG or JPG file. Export as PDF takes that same result and places it on one PDF page instead, named quicksort-image.pdf, for when you need a document rather than an image file.",
    },
    {
      question: "Can I undo an adjustment?",
      answer:
        "Yes - every slider and button can simply be moved back or pressed again, and \"Start over\" resets everything and lets you load a different photo.",
    },
  ],
};

export default content;
