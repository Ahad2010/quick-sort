import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "image-to-base64",
  title: "Image to Base64 Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Turn an image into a Base64 data URI free, in your browser. Copy the text straight into your CSS, HTML or JSON. Nothing is uploaded.",
  h1: "Image to Base64 Converter",
  intro:
    "Turn an image into Base64 text you can paste straight into CSS, HTML or JSON, with no separate image file to host.",
  quickAnswer:
    "Drop an image into the box above and your browser reads it and shows a data:image/...;base64,... text string, ready to copy. Paste that string anywhere an image URL would normally go - a CSS background-image, an HTML img src, or a JSON field - and the image displays with no separate file needed. Nothing is uploaded.",
  howTo: [
    "Add your image. Drag it into the box, or choose it with the Select images button, or paste it with Ctrl+V.",
    "Your browser reads the file and shows the full Base64 data URI in a text box right away.",
    "Press Copy to clipboard, then paste the text wherever an image source is expected.",
  ],
  features: [
    "Works with any image your browser can read - PNG, JPG, WEBP, GIF, BMP, SVG and more.",
    "Shows the ready-to-use data:image/...;base64,... string, not just the raw Base64 digits.",
    "One click copies the whole string to your clipboard.",
    "Runs fully in your browser - your image is never uploaded anywhere.",
  ],
  limits: [
    "Base64 text is about a third larger than the original file, so very large images make a very long string.",
    "Works on one image at a time, since the result is a single text string to copy.",
    "Best for small images like icons and logos - embedding a large photo this way bloats whatever file the text is pasted into.",
  ],
  guideSections: [
    {
      heading: "How this image to Base64 converter works",
      paragraphs: [
        "Add an image by dragging it into the box, clicking to browse, or pasting it straight from your clipboard with Ctrl+V - whichever is easiest at the time. Your browser reads the raw file and encodes it as a data URI - a text string starting with data:image/png;base64, (or the matching type for your file) followed by the image's bytes written out as Base64 text. The result appears immediately in a read-only box, ready to copy, with nothing sent to a server at any point in the process.",
      ],
    },
    {
      heading: "What a Base64 data URI is for",
      paragraphs: [
        "Normally an image lives in its own file and a web page or document points to it by URL, which means a separate network request and a separate file to keep track of. A data URI instead carries the whole image's bytes as text, embedded directly inside the HTML, CSS or JSON that uses it. That means one less file to host or manage - useful for a small icon, a logo, or any image that should travel together with the code referencing it rather than as a separate upload sitting on its own.",
      ],
    },
    {
      heading: "Where to paste the result",
      paragraphs: [
        "The copied string works anywhere a normal image URL would: as the src attribute of an HTML <img> tag, as the value of a CSS background-image: url(...) rule, or as a text field inside a JSON document sent between an app and a server. Most browsers and tools treat a data URI exactly like a regular image link, decoding it automatically wherever it appears, with no special handling required on the reading end.",
      ],
    },
    {
      heading: "When Base64 is a good fit, and when it isn't",
      paragraphs: [
        "Base64 embedding suits small, simple images - icons, logos, tiny UI graphics - where avoiding an extra network request matters more than the resulting file size. It's a poor fit for large photos, since the text is roughly a third bigger than the original file and bloats whatever document it's pasted into, slowing that document down rather than speeding it up. For anything larger than a small icon, hosting the image as its own separate file is usually the better choice overall.",
      ],
    },
    {
      heading: "A practical example",
      paragraphs: [
        "Say a small site icon or logo needs to live inside a single CSS stylesheet, with no separate image file to upload alongside it - common for a self-contained component or a one-file email template. Drop the icon into this tool, copy the resulting data URI, and paste it directly into a background-image rule. The icon now travels with the stylesheet itself, with nothing extra to host or keep in sync.",
      ],
    },
    {
      heading: "Common problems and fixes",
      paragraphs: [
        "If nothing appears after adding a file, check the message above the drop zone - it explains why a file was rejected, usually that it isn't a real image or is over the size limit allowed. If Copy to clipboard doesn't seem to work, most browsers require a direct user click to allow clipboard access, which this tool's button already provides, so simply pressing it again, directly, usually resolves a one-off failure without needing anything else changed. Selecting the text in the box manually and copying it the usual way always works too, as a fallback.",
      ],
    },
  ],
  faq: [
    {
      question: "What does the result text look like?",
      answer:
        "A string starting with data:image/ followed by the image's type and ;base64, then a long run of letters, numbers and symbols representing the image's bytes. It can be pasted anywhere an image URL is expected.",
    },
    {
      question: "Which image types can I convert?",
      answer:
        "Any image your browser can read, including PNG, JPG, WEBP, GIF, BMP and SVG. The tool reads the file exactly as your browser sees it and encodes those bytes as text.",
    },
    {
      question: "Why is the Base64 text so much longer than the image file?",
      answer:
        "Base64 encoding turns binary data into text using only a limited set of characters, which takes roughly a third more space than the original bytes. This is normal and expected for any Base64-encoded file, not a mistake.",
    },
    {
      question: "Is this good for large photos?",
      answer:
        "Not really. Base64 is best for small icons and logos. A large photo turns into a very long string that bloats whatever CSS, HTML or JSON file it's pasted into, so hosting it as a separate file usually works better.",
    },
    {
      question: "Can I decode a Base64 string back into an image?",
      answer:
        "Yes - use the separate Base64 to Image tool. Paste the data URI or raw Base64 text in, and it decodes back into a downloadable image file in your browser.",
    },
    {
      question: "Is my image uploaded to a server?",
      answer:
        "No. The file is read and encoded entirely inside your browser tab. Nothing is uploaded, and the Base64 text stays on your device until you choose to copy and paste it somewhere.",
    },
  ],
};

export default content;
