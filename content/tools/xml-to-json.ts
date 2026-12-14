import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "xml-to-json",
  title: "XML to JSON Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Paste XML - from an RSS feed, a SOAP response or a config file - and get clean, indented JSON back instantly. Free, runs fully in your browser.",
  h1: "XML to JSON Converter",
  intro:
    "Most modern scripts and APIs expect JSON, but a lot of real-world data - RSS feeds, old SOAP APIs, Android resource files - still comes as XML. This tool bridges the two without a command-line parser.",
  quickAnswer:
    "Paste your XML into the box and select Convert. Your browser parses every element and attribute and builds matching, indented JSON, with attributes carried over under an \"@_\" prefix so they stay distinct from child elements. Copy the result or download it as a .json file. Nothing you paste ever leaves your device.",
  howTo: [
    "Paste your XML into the input box.",
    "Select Convert to parse it into JSON.",
    "Copy the result or download it as a .json file.",
  ],
  features: [
    "Runs fully in your browser - your data is never uploaded anywhere.",
    "Produces nicely indented, readable JSON.",
    "Keeps XML attributes, not just child elements, carried over with an \"@_\" prefix.",
    "A clear error message if the XML isn't valid.",
  ],
  limits: [
    "Very large or deeply nested XML may be slow to parse in the browser.",
    "XML comments and processing instructions aren't carried over to the JSON output.",
    "Converts one paste at a time - there's no file upload or batch mode on this page.",
  ],
  guideSections: [
    {
      heading: "Why would you need to convert XML to JSON?",
      paragraphs: [
        "A lot of data that predates modern web APIs is still stuck in XML: RSS and Atom feeds, SOAP web service responses, Android string resources, old enterprise exports. Most scripting languages and front-end code work with JSON far more naturally than XML, so turning that older data into JSON once is usually easier than writing an XML parser into whatever you're building.",
      ],
    },
    {
      heading: "How are XML attributes represented in the JSON?",
      paragraphs: [
        "XML elements can carry attributes as well as child content - <item id=\"5\">Hello</item> has both an id attribute and text content. This converter keeps both: the attribute shows up in the JSON as \"@_id\": \"5\", with the \"@_\" prefix marking it as an attribute rather than a nested element of the same name. Without that prefix, an attribute and a child element called the same thing would be impossible to tell apart in the output.",
      ],
    },
    {
      heading: "What happens to repeated elements and nested structure?",
      paragraphs: [
        "When the same tag appears more than once at the same level - several <item> elements inside a <list>, for example - the parser collects them into a JSON array automatically, in the order they appeared. Elements nested inside other elements become nested JSON objects the same way, so the shape of your JSON generally mirrors the shape of your XML, just without the opening and closing tags.",
      ],
    },
    {
      heading: "A practical example",
      paragraphs: [
        "Say you're pulling items out of an RSS feed, which is just XML with <item> elements for each post. Paste a few <item><title>...</title><link>...</link></item> blocks in and convert: you get a JSON array where each entry has a title and link key, ready to loop over in a script instead of writing XML-specific parsing code for a one-off task.",
      ],
    },
    {
      heading: "What are the common problems, and how do you fix them?",
      paragraphs: [
        "A parsing error almost always means the XML itself isn't well-formed - a tag that opens but never closes, or two tags that overlap instead of nesting properly (<a><b></a></b>, which isn't valid XML). Check that every tag has a matching closing tag and that tags close in the reverse order they opened. If you need the result the other way around afterwards, the [JSON to XML](/json-to-xml/) converter on this site reverses the process.",
      ],
    },
  ],
  faq: [
    {
      question: "Why does my JSON output have '@_' prefixed keys?",
      answer:
        "Those are XML attributes carried over into the JSON. The \"@_\" prefix keeps an attribute like id distinct from a child element that happens to share the same name.",
    },
    {
      question: "Can this convert a SOAP XML response to JSON?",
      answer:
        "Yes, as long as the XML is well-formed. SOAP envelopes are just XML with their own namespaced tags, so the same element and attribute rules apply - you'll get a JSON structure with the envelope and body nested as objects.",
    },
    {
      question: "Why do repeated XML tags become a JSON array?",
      answer:
        "When several elements with the same tag name appear at the same level, treating them as an array (rather than overwriting one key repeatedly) is the only way to keep all of them in the JSON output.",
    },
    {
      question: "Does this converter keep XML comments?",
      answer:
        "No - comments and processing instructions are stripped out, since JSON has no equivalent for them. Only the actual element, attribute and text data carries over.",
    },
    {
      question: "Is my XML data uploaded to a server when I convert it?",
      answer:
        "No. Parsing and conversion both happen in your browser tab on your own device - nothing you paste is sent anywhere, logged or stored.",
    },
  ],
  updated: "2026-12-14",
};

export default content;
