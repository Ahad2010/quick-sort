import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "json-to-csv",
  title: "JSON to CSV Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Paste a JSON array of objects and get clean, spreadsheet-ready CSV back instantly. Runs fully in your browser - free, no sign-up, nothing uploaded.",
  h1: "JSON to CSV Converter",
  intro:
    "Paste a JSON array of objects and get a clean CSV back - instantly, with nothing uploaded anywhere.",
  quickAnswer:
    "Paste a JSON array of objects into the box, for example [{\"name\": \"Alice\"}], then select Convert. Your browser turns the keys of the first object into column headers and writes one CSV row per object. Copy the result or download it as a .csv file. Nothing you paste ever leaves your device.",
  howTo: [
    "Paste your JSON array into the input box, for example [{\"name\": \"Alice\"}].",
    "Select Convert to build the CSV.",
    "Copy the result or download it as a .csv file.",
  ],
  features: [
    "Runs fully in your browser - your data is never uploaded anywhere.",
    "Object keys automatically become CSV column headers, in the order they appear.",
    "A clear error message if the JSON isn't valid or isn't shaped as an array of objects.",
    "One click to copy the CSV, or download it as a real .csv file.",
  ],
  limits: [
    "The JSON must be an array of objects - a single object, or an array of plain values, won't convert.",
    "A nested object or array inside a field is written out as one raw value, not split into further columns.",
    "Converts one paste at a time - there's no file upload or batch mode on this page.",
  ],
  guideSections: [
    {
      heading: "What JSON shape does this converter expect?",
      paragraphs: [
        "Paste a JSON array where every item is an object, for example [{\"name\": \"Alice\", \"age\": 30}, {\"name\": \"Bob\", \"age\": 25}]. Each object becomes one row in the output, and its keys become the column headers - taken from the first object in the array, so every object in your data should use the same keys for a clean, lined-up table. A single object on its own, or an array of plain numbers or strings, isn't the shape this tool is built for, and it tells you so with a clear message instead of guessing.",
      ],
    },
    {
      heading: "How does the conversion actually run?",
      paragraphs: [
        "Paste your JSON into the box and select Convert. Your browser parses the text, checks that it's a valid array of objects, and builds a CSV from it right there in the page - there's no file to choose and nothing to upload, so the result appears the moment the parsing finishes. If the text isn't valid JSON at all, or isn't shaped as an array of objects, the error message says exactly which of those two problems it is, so you know what to fix before trying again.",
      ],
    },
    {
      heading: "What happens to nested objects or arrays?",
      paragraphs: [
        "CSV is a flat, row-and-column format, so it can't represent a value that's itself an object or an array the way JSON can. If one of your fields holds something like \"address\": {\"city\": \"Lahore\"}, that nested structure is written into its CSV cell as a single raw value rather than being split into separate \"address.city\" columns. For data like this to come out cleanly, flatten it to simple text, number or boolean fields before pasting it in - most JSON exports from spreadsheets and simple APIs are already shaped this way.",
      ],
    },
    {
      heading: "When is this tool the right fit?",
      paragraphs: [
        "This is for a quick, one-off job: you have some JSON - from an API response, a config export, or a script's output - and you want a spreadsheet-friendly table without writing a script yourself. It's not meant for huge files or JSON with deeply nested structures; for those, a script using the same idea (flatten, then one row per object) will give you more control over exactly how each field maps to a column.",
      ],
    },
    {
      heading: "A practical example",
      paragraphs: [
        "Say a web form or analytics tool gives you results as JSON, like [{\"email\": \"a@x.com\", \"plan\": \"free\"}, {\"email\": \"b@x.com\", \"plan\": \"pro\"}], and you need to open that list in a spreadsheet to sort or filter it. Paste it in, convert, and you get a two-column CSV with \"email\" and \"plan\" as headers and one row per person - ready to paste straight into Excel, Google Sheets or the [CSV to Excel](/csv-to-excel/) converter on this site.",
      ],
    },
    {
      heading: "What are the common problems, and how do you fix them?",
      paragraphs: [
        "If Convert shows an error about the JSON needing to be \"an array of objects\", check that your data starts with [ and ends with ], and that each item inside is wrapped in its own { }. A plain parsing error usually means a missing comma, an unclosed bracket, or a trailing comma after the last item - pasting the text into the [JSON to XML](/json-to-xml/) or [JSON to YAML](/json-to-yaml/) tool on this site can help spot exactly where valid JSON stops, since both tools report the same kind of parse error.",
      ],
    },
  ],
  faq: [
    {
      question: "Why do I get an error saying my JSON must be an array of objects?",
      answer:
        "This tool turns each object's keys into columns, so it only works on a JSON array where every item is an object, like [{\"name\": \"Alice\"}]. A single object, or an array of plain values, isn't shaped the right way to convert.",
    },
    {
      question: "What if my JSON objects don't all have the same keys?",
      answer:
        "Column headers come from the first object in the array. If a later object is missing a key the first one had, that cell comes out blank in the CSV; if it has an extra key the first one didn't, that extra value is dropped from the output.",
    },
    {
      question: "Can this JSON to CSV converter handle nested objects or arrays?",
      answer:
        "Not cleanly. CSV only has flat rows and columns, so a nested object or array inside a field is written out as one raw value rather than split into its own columns. Flatten nested data first for the cleanest result.",
    },
    {
      question: "Can I upload a .json file instead of pasting it?",
      answer:
        "Not on this page - it works from pasted text only, with a Copy and a Download button for the CSV you get back. If you'd rather start from a file, open it in a text editor first and paste its contents in.",
    },
    {
      question: "Is my pasted JSON data uploaded anywhere when I convert it?",
      answer:
        "No. Parsing and conversion both happen in your browser tab on your own device - nothing you paste is sent to a server, logged or stored anywhere.",
    },
    {
      question: "How do I convert a CSV file back into JSON?",
      answer:
        "Use the CSV to JSON tool on this site (linked above) - it reads a CSV's header row as object keys and turns each remaining row back into one JSON object, the reverse of what this page does.",
    },
  ],
  updated: "2026-12-14",
};

export default content;
