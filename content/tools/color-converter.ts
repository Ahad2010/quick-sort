import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "color-converter",
  title: "Color Converter: HEX to RGB and HSL - Quick Sort",
  metaDescription:
    "Paste a HEX, RGB or HSL value and copy the other formats. Includes a swatch, six harmony schemes and a WCAG contrast check.",
  h1: "Color Converter",
  intro:
    "Type a color as hex, rgb(), or hsl(), and get all three forms back instantly, with a live swatch to check it. Nothing leaves your browser.",
  quickAnswer:
    "Type a color in any of the three common formats - a hex code like #D7262B, an rgb() value, or an hsl() value - and the tool recognises which one it is and shows you the other two, plus a swatch so you can see the actual color. Everything updates instantly as you type, with no upload or sign-in needed.",
  howTo: [
    "Type or paste a color as a hex code, rgb(), or hsl() value into the box.",
    "The swatch and all three formats update instantly as you type.",
    "Click the copy icon next to the format you need to copy it to your clipboard.",
  ],
  features: [
    "Runs fully in your browser - nothing you type is uploaded anywhere.",
    "Recognises hex, rgb()/rgba(), and hsl()/hsla() input automatically.",
    "Live color swatch so you can check the result visually.",
    "One click to copy any of the three formats.",
    "A native color picker and a \"Random\" button, so you can also just pick or roll a color.",
    "Six color harmony schemes (complementary, analogous, triadic, tetradic, split complementary, monochromatic) generated from your color.",
    "A text contrast checker against WCAG 2 AA/AAA thresholds.",
  ],
  limits: [
    "Alpha/transparency values in rgba()/hsla() input are accepted but not shown separately in the output.",
    "Named CSS colors like \"red\" or \"tomato\" aren't recognised - use a hex, rgb(), or hsl() value instead.",
  ],
  guideSections: [
    {
      heading: "Why the same color has three formats",
      paragraphs: [
        "HEX, RGB, and HSL all describe the same colors, just with different numbers that suit different jobs. Hex (#D7262B) is compact and common in CSS and design tools. RGB (rgb(215, 38, 43)) spells out red, green, and blue values directly, which is useful when a tool or library expects separate channels. HSL (hsl(357, 70%, 50%)) describes hue, saturation, and lightness, which is often easier to reason about when you want \"the same color, but lighter\" or \"a bit less saturated.\"",
      ],
    },
    {
      heading: "How this tool converts between them",
      paragraphs: [
        "The tool first works out which format you typed, then converts internally to RGB as a common middle format, and from there computes the hex string and the HSL values using the standard RGB-to-HSL formulas. Converting back the other way follows the same path in reverse, so switching formats never shifts the actual color.",
      ],
    },
    {
      heading: "When you'd use this",
      paragraphs: [
        "Designers and developers often get a color in one format - a hex value from a design file, say - but need it in another for a specific tool, a CSS variable, or a style guide. Paste it here once and read off whichever format the next tool expects, instead of converting by hand.",
      ],
    },
    {
      heading: "Common problems and fixes",
      paragraphs: [
        "If the tool shows an error, the text usually isn't a recognised hex, rgb(), or hsl() value - check for a missing `#`, a typo in `rgb(`/`hsl(`, or a named color like \"red\", which isn't supported here. Pasting the value exactly as it appears in a CSS file or design tool usually works without any editing.",
      ],
    },
  ],
  faq: [
    {
      question: "Does this tool support named CSS colors like \"tomato\"?",
      answer:
        "Not directly - it recognises hex codes, rgb()/rgba(), and hsl()/hsla() values. If you have a named color, look up its hex equivalent first, or use your browser's dev tools, which usually show the computed hex for a named color.",
    },
    {
      question: "What happens to the alpha value in rgba() or hsla() input?",
      answer:
        "It's read and accepted so the color itself still converts correctly, but the current output focuses on hex, rgb, and hsl without a separate alpha channel shown in the result.",
    },
    {
      question: "Why does my hex code need exactly 3 or 6 digits?",
      answer:
        "Hex colors are written as either a 3-digit shorthand (#D7C, each digit doubled) or the full 6-digit form (#D7262B). Anything else isn't a valid hex color, so the tool will show an error until it matches one of those two lengths.",
    },
    {
      question: "Is anything I type sent to a server?",
      answer:
        "No. The entire conversion happens in your browser using plain JavaScript math - nothing you type is uploaded, logged, or sent anywhere else.",
    },
    {
      question: "Can I copy just one of the three formats?",
      answer:
        "Yes, each result - hex, RGB, and HSL - has its own copy button, so you can grab exactly the one you need without copying the others.",
    },
  ],
  updated: "2026-12-25",
};

export default content;
