import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "webp-to-jpg",
  title: "WEBP to JPG: free, in your browser - Quick Sort",
  metaDescription:
    "Change WEBP images to JPG for older programs and forms. Clear areas turn white, batches of three, no watermark.",
  h1: "WEBP to JPG Converter",
  intro: "Turn WEBP pictures into JPGs for the programs and forms that still won't take WEBP.",
  quickAnswer: "Add as many as three WEBP images, press Convert and download the JPGs singly or zipped. See-through areas turn white and an animation is reduced to its opening frame. The JPG is often the larger file, which is normal. The work is done by your browser, without sending the images anywhere.",
  screenshot: {
    "src": "/screenshots/webp-to-jpg.png",
    "alt": "WEBP to JPG results for two files showing old size, new size and pixel dimensions",
    "width": 1344,
    "height": 1116,
    "caption": "A photo-like picture and a transparent badge, converted together."
  },
  howTo: [
    "Drop WEBP files on the box, or paste one with Ctrl+V.",
    "Leave Convert to on JPG and press Convert.",
    "Hold a download button to save, or grab the ZIP."
  ],
  features: [
    "Each row shows the size change and the pixel dimensions.",
    "A dropdown switches the output to PNG, BMP or PDF without leaving the page."
  ],
  limits: [
    "A batch is capped at three files of 50 MB.",
    "JPG quality is set at 92 and cannot be adjusted.",
    "Files are accepted by their name and type, so a mislabelled picture can slip through."
  ],
  guideSections: [
    {
      "heading": "Don't be alarmed by the size",
      "paragraphs": [
        "Our 186 KB WEBP landscape came out as a 505 KB JPG with identical dimensions. Nothing went wrong: WEBP packs the same picture more tightly, and writing it as a high quality JPG takes more room. If the JPG must be small, run it through the [image compressor](/image-compressor/) and pick the setting yourself."
      ]
    },
    {
      "heading": "Transparency and movement",
      "paragraphs": [
        "We made a WEBP badge with a clear background and a half transparent centre. In the JPG the background was solid white and the centre had blended with the red circle behind it. We also converted a two frame animation that switches from green to red: the JPG was green. There is no way to choose another frame here."
      ]
    },
    {
      "heading": "When the extension lies",
      "paragraphs": [
        "We renamed a JPG to end in .webp and the page converted it without complaint. No harm done in that case, but it means a successful conversion does not prove your source was really a WEBP."
      ]
    },
    {
      "heading": "JPG, or something else?",
      "paragraphs": [
        "Pick JPG for photographs headed to a printer, a government form or old software. Pick [WEBP to PNG](/webp-to-png/) for logos, screenshots and anything with a clear background. If the destination is a website you control, you probably do not need to convert at all, since current browsers show WEBP natively."
      ]
    }
  ],
  faq: [
    {
      "question": "Why is my JPG nearly three times heavier?",
      "answer": "The source format is simply more efficient. Our landscape grew by 171 percent. You have traded file size for a picture that older programs can open."
    },
    {
      "question": "Can I keep the transparent background?",
      "answer": "Not in a JPG, which has no way to store it. Switch the dropdown to PNG, or use the PNG page, and the clear areas stay clear."
    },
    {
      "question": "Which frame of an animation do I get?",
      "answer": "The first one. In our two frame test that was the green frame, and the red one was dropped. Use a video or GIF editor if you need a later moment."
    },
    {
      "question": "Is there a quality option?",
      "answer": "No, every conversion uses 92. For finer control, convert first and then compress the JPG, or compress the WEBP straight to JPG with the compressor's slider."
    },
    {
      "question": "Do the pixel dimensions change?",
      "answer": "They do not. Both of our test files kept their width and height, so layouts built around the original sizes keep working."
    }
  ],
  updated: "2026-12-25",
};

export default content;
