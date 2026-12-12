import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "gif-to-jpg",
  title: "GIF to JPG Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert GIF to JPG free, up to 3 files at a time, 50 MB each. Runs in your browser - nothing uploads to a server. No sign up, no watermark.",
  h1: "GIF to JPG Converter",
  intro:
    "Turn a GIF image into a JPG photo file that opens everywhere. Add up to 3 images, convert, and download.",
  quickAnswer:
    "Drop up to 3 GIF files into the box above, or choose them from your device, then select Convert. Your browser takes the first frame of the GIF, fills any transparent area with white, and saves it as a JPG. Nothing is uploaded, no account is needed, and each file can be up to 50 MB.",
  howTo: [
    "Add your GIF files. Drag them into the box, or choose them with the Select images button.",
    "Press Convert. Your browser keeps the first frame and saves it as a JPG.",
    "Download the JPG files. Take them one at a time, or all together as a ZIP.",
  ],
  features: [
    "Runs fully in your browser - your images are never uploaded anywhere.",
    "JPG opens in essentially every app, browser and printer, unlike some tools that struggle with GIF.",
    "Converts up to 3 files at once, each up to 50 MB.",
    "Works on both desktop and mobile browsers.",
  ],
  limits: [
    "Up to 3 files per batch, 50 MB per file.",
    "Only the first frame of an animated GIF converts - the result is always a single still image.",
    "JPG has no transparency - any transparent area in the GIF is filled with white.",
  ],
  comparisonTable: {
    caption: "GIF compared with JPG",
    columns: ["Aspect", "GIF (before)", "JPG (after)"],
    rows: [
      { label: "Animation", values: ["Supported (multiple frames)", "Gone - first frame only"] },
      { label: "Transparency", values: ["Supported", "Gone - filled with white"] },
      { label: "Colours", values: ["Limited to 256", "Full colour range"] },
    ],
  },
  guideSections: [
    {
      heading: "How this GIF to JPG converter works",
      paragraphs: [
        "Add your GIF files by dragging them into the drop zone or clicking to browse your device - both work the same way, and you can also paste an image straight from your clipboard. Each file is checked against its real content, not just its file name, before conversion starts, so a renamed file that isn't truly a GIF is caught early with a clear message. Once you select Convert, your browser decodes the GIF's first frame, draws it onto a canvas, and re-encodes it as a JPG, entirely on your own device, with nothing uploaded at any point in the process.",
      ],
    },
    {
      heading: "What changes when a GIF becomes a JPG",
      paragraphs: [
        "GIF is limited to 256 colours and can hold multiple frames to animate, while JPG supports the full colour range but is always a single still image. Converting here keeps only the first frame of the GIF and fills any transparent pixels with plain white, since JPG doesn't support transparency at all. The resulting JPG usually looks smoother than the GIF, since it isn't limited to a small colour palette, and gradients or shaded areas that looked slightly banded in the original GIF often render more evenly once converted.",
      ],
    },
    {
      heading: "Why only the first frame",
      paragraphs: [
        "A canvas, the browser tool this conversion relies on, can only draw one frame of an image at a time, so there's no way to keep an animated GIF's motion in a single JPG - JPG itself has no concept of animation either way, even if a tool somehow tried to preserve it. If the animation itself matters, keep the original GIF file as it is; this tool is specifically for the case where a single still picture pulled from it is what's actually needed, not the motion.",
      ],
    },
    {
      heading: "When to convert, and when to keep the GIF",
      paragraphs: [
        "Convert to JPG when only a still image is needed - a thumbnail, a photo pulled from a GIF, or a file for a form that doesn't accept GIF uploads at all. Keep the original GIF if the animation is the whole point of the file, since no conversion here can preserve that motion once it's gone. If transparency matters more than animation, converting to PNG instead keeps it rather than filling the transparent area with plain white, which is what happens with JPG.",
      ],
    },
    {
      heading: "A practical example",
      paragraphs: [
        "Say a short animated GIF was saved from a chat app or a screen recorder, and a single clear still from it is needed for a report or a print document. Drop the GIF in, convert, and download a JPG of its first frame, ready to paste into a document, attach to an email, or print, without needing separate screenshot software or opening an image editor just to grab one frame.",
      ],
    },
    {
      heading: "Common problems and fixes",
      paragraphs: [
        "If a file is rejected, the message above the drop zone explains why - usually that the file isn't really a GIF, or that it's over the 50 MB limit for a single file. If the converted JPG isn't the frame expected, that's because only the first frame of the GIF is ever used; there is no way to pick a different frame from this tool, so trimming or reordering the GIF beforehand in another app is the only way to change which frame comes out.",
      ],
    },
  ],
  faq: [
    {
      question: "Which frame of my GIF gets converted?",
      answer:
        "Always the first frame. A canvas can only draw one frame at a time, so there's no way to keep the animation or pick a different frame in a single JPG file.",
    },
    {
      question: "What happens to transparent parts of my GIF?",
      answer:
        "JPG cannot store transparency, so any transparent pixels in your GIF are filled with plain white before the file is saved. Most photo-style GIFs have no transparency to begin with.",
    },
    {
      question: "Can I keep the animation instead?",
      answer:
        "Not with this tool - JPG has no concept of animation at all. Keep the original GIF file if the motion itself is what matters, rather than a single still picture.",
    },
    {
      question: "Can I convert more than one GIF at a time?",
      answer:
        "Yes, up to 3 files in one batch, each up to 50 MB. Convert them together and download a ZIP with all the JPGs inside, or run the tool again for further files.",
    },
    {
      question: "Are my images uploaded to a server?",
      answer:
        "No. Every conversion happens inside your own browser tab, on your device. Your GIF files are never sent anywhere, and the tool keeps working offline once the page has first loaded in your browser.",
    },
    {
      question: "Will the colours look different in the JPG?",
      answer:
        "Usually a little smoother. GIF is limited to a palette of 256 colours, while JPG supports the full colour range, so gradients and photo-like areas can look cleaner and less banded after converting, especially in images with soft shading or blends.",
    },
  ],
};

export default content;
