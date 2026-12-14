import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "html-to-image",
  title: "HTML to Image Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Turn a styled HTML snippet into a real PNG image - a quote card, a code block, a small layout - free, instant and fully in your browser.",
  h1: "HTML to Image Converter",
  intro:
    "Need a picture of a styled HTML snippet - a quote card, a highlighted code block, a small layout - rather than the markup itself? This renders it and captures a real PNG.",
  quickAnswer:
    "Paste HTML with inline styles or a <style> block into the box and select Convert to Image. Your browser actually renders that markup off-screen at a fixed 1024px width and photographs the result as a PNG. Hold the download button once it's ready. Nothing you paste leaves your device.",
  howTo: [
    "Paste your HTML into the input box.",
    "Select Convert to Image to render it.",
    "Hold to download the resulting PNG.",
  ],
  features: [
    "Runs fully in your browser - your HTML is never uploaded anywhere.",
    "Captures a genuine visual render, not a mockup - inline styles and a <style> block in your snippet are both respected.",
    "Produces a standard PNG you can drop straight into a chat, a slide or a social post.",
  ],
  limits: [
    "Renders at a fixed 1024px width every time - the snippet isn't resized to match a particular output size.",
    "Runs your HTML in an isolated off-screen container, not a full page - an external stylesheet or a web font that isn't already loaded in your browser usually won't appear in the captured image.",
    "Best for a self-contained snippet with its own inline or <style>-block styling, rather than a full, multi-section web page.",
  ],
  guideSections: [
    {
      heading: "What kind of HTML renders well here?",
      paragraphs: [
        "A self-contained snippet - a styled <div> with its own inline styles, or a small block with a <style> tag included right there in what you paste - renders reliably, because everything the browser needs to draw it is right there in the markup. A full page that expects to load an external stylesheet, a web font from a CDN, or JavaScript to run after load is a worse fit, since this tool renders the snippet in isolation rather than as part of a real page.",
      ],
    },
    {
      heading: "Why is the image always a fixed width?",
      paragraphs: [
        "The snippet is rendered inside an off-screen container set to exactly 1024 pixels wide before it's captured, so the output image is always that width regardless of how much or how little content you pasted - a short line of text and a full card layout both come out 1024px wide, just taller or shorter depending on the content's actual height.",
      ],
    },
    {
      heading: "Why might a font or colour look different from what I expected?",
      paragraphs: [
        "If your HTML references a web font (via a @font-face rule pointing at an external file, or a Google Fonts link) that isn't already loaded in your own browser tab, the render falls back to a default font instead, since nothing fetches that font file during the capture. The same applies to any external stylesheet - only CSS that's actually inline or inside a <style> block in your pasted snippet is guaranteed to apply.",
      ],
    },
    {
      heading: "A practical example",
      paragraphs: [
        "Say you want a shareable image of a short quote with a coloured background and a border, to post somewhere that only accepts images, not HTML. Write it as a small <div style=\"background:#...; padding:24px; border-radius:12px\">your quote</div>, paste it in, and convert - you get a PNG of exactly that styled box, ready to hold-download and share without opening a design tool.",
      ],
    },
    {
      heading: "What are the common problems, and how do you fix them?",
      paragraphs: [
        "If the captured image looks plain or unstyled, check whether your CSS was inline or in a <style> block in the pasted snippet itself, rather than linked from an external file - only the former is guaranteed to render. If nothing happens at all, the error message will say the HTML couldn't be rendered; try simplifying the snippet to isolate which part is causing the problem. To turn the same HTML into a PDF instead of an image, the [HTML to PDF](/html-to-pdf/) tool on this site is built for that.",
      ],
    },
  ],
  faq: [
    {
      question: "Will external CSS files or Google Fonts show up in the image?",
      answer:
        "Not reliably - the snippet renders in isolation, so a stylesheet link or a web font that isn't already loaded in your browser usually won't appear. Inline styles or a <style> block included in your pasted HTML work best.",
    },
    {
      question: "Why is the output image always the same width?",
      answer:
        "The snippet is captured from a fixed 1024px-wide container every time, so the image's width doesn't change based on your content - only its height does, depending on how tall the rendered snippet turns out to be.",
    },
    {
      question: "Can I convert a full web page, not just a small snippet?",
      answer:
        "You can paste one in, but a full page that depends on external stylesheets, fonts or scripts loading after the page opens usually won't render exactly as it does in a real browser tab - this works best for self-contained snippets.",
    },
    {
      question: "Does this support CSS animations or JavaScript in the HTML?",
      answer:
        "No - the output is a single still PNG captured at one moment, so animations and any script-driven behaviour have no effect on what gets captured.",
    },
    {
      question: "Is my HTML uploaded anywhere when I convert it?",
      answer:
        "No. The rendering and capture both happen entirely in your browser tab - nothing you paste is sent to a server, logged or stored anywhere.",
    },
  ],
  updated: "2026-12-14",
};

export default content;
