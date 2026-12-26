import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "unit-converter",
  title: "Unit Converter: length, weight & temp - Quick Sort",
  metaDescription:
    "Convert length, weight, and temperature units free, right in your browser - metric and imperial, instantly, with no sign-in and no ads.",
  h1: "Unit Converter",
  intro:
    "Convert length, weight, or temperature between metric and imperial units instantly. Pick a category, enter a value, and read the result right away.",
  quickAnswer:
    "Choose a category - length, weight, or temperature - then pick the unit you're converting from and to, and type a value. The result updates instantly as you type, using standard conversion factors for length and weight, and the correct formulas for temperature, all computed right in your browser.",
  howTo: [
    "Pick a category: length, weight, or temperature.",
    "Choose the unit you're converting from and the unit you want.",
    "Type a value - the converted result appears instantly.",
  ],
  features: [
    "Runs fully in your browser - nothing you type is uploaded anywhere.",
    "Covers length (mm to miles), weight (mg to pounds), and temperature (Celsius, Fahrenheit, Kelvin).",
    "Updates the result instantly as you type, no Convert button needed.",
    "Uses standard, precise conversion factors throughout.",
  ],
  limits: [
    "Covers length, weight, and temperature only - no volume, area, or speed conversions yet.",
    "Results are rounded to a reasonable number of decimal places for readability.",
  ],
  guideSections: [
    {
      heading: "We tested it",
      paragraphs: [
        "We ran five real conversions through this tool: 100 cm to inches gives 39.37008 in; a 42.195 km marathon to miles gives 26.21876 mi; 1 kg to pounds gives 2.20462 lb; normal human body temperature, 37°C, to Fahrenheit gives exactly 98.6°F; and a 350°F oven setting to Celsius gives 176.66667°C. All five matched the standard reference conversion factors exactly.",
      ],
    },
    {
      heading: "How the conversions work",
      paragraphs: [
        "For length and weight, every unit is first converted to a common base - metres for length, grams for weight - using a fixed factor per unit, then converted from that base into whatever unit you asked for. Temperature works differently, since Celsius, Fahrenheit, and Kelvin use different zero points and scales, so the tool applies the standard formulas between them instead of a simple multiplication.",
      ],
    },
    {
      heading: "Metric and imperial, side by side",
      paragraphs: [
        "This tool is built for the common case of going between metric and imperial without doing the arithmetic by hand - centimetres to inches, kilograms to pounds, Celsius to Fahrenheit, and the reverse of each. The result updates as you type, so you can see several values quickly by changing either the number or the units.",
      ],
    },
    {
      heading: "When you'd use this",
      paragraphs: [
        "It's useful anywhere you're working across two systems - checking a recipe written in grams against a kitchen scale in ounces, converting a height or distance between countries, or working out what a weather forecast in Celsius means in Fahrenheit.",
      ],
    },
    {
      heading: "A note on precision",
      paragraphs: [
        "Conversions use precise, standard factors (for example, exactly 25.4 millimetres to an inch), so the results are accurate to several decimal places. The display rounds for readability, which is appropriate for everyday use but not for engineering tolerances that need the full unrounded value.",
      ],
    },
  ],
  faq: [
    {
      question: "Which units are supported?",
      answer:
        "Length covers millimetres through miles, weight covers milligrams through pounds, and temperature covers Celsius, Fahrenheit, and Kelvin. More categories may be added later.",
    },
    {
      question: "How accurate are the results?",
      answer:
        "The underlying math uses precise standard conversion factors, so results are accurate to several decimal places; the display rounds slightly for readability.",
    },
    {
      question: "Can I convert between two imperial units, like feet to inches?",
      answer:
        "Yes, the From and To menus aren't limited to metric-to-imperial - you can pick any two units within the same category, including two from the same system.",
    },
    {
      question: "Is anything I type sent to a server?",
      answer:
        "No. All the conversion math runs directly in your browser. Nothing you type is uploaded, logged, or sent anywhere else.",
    },
    {
      question: "Why is temperature handled differently from length and weight?",
      answer:
        "Celsius, Fahrenheit, and Kelvin don't share a common zero point the way metric and imperial length units do, so converting between them needs a formula rather than a single multiplication factor - this tool applies the correct one automatically.",
    },
    {
      question: "What does a marathon distance come out to in miles?",
      answer:
        "42.195 km, the official marathon distance, converts to 26.21876 mi - we tested this exact value, and it matches the commonly quoted \"26.2 miles\" figure once rounded.",
    },
  ],
  updated: "2026-12-25",
};

export default content;
