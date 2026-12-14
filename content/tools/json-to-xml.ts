import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "json-to-xml",
  title: "JSON to XML Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Turn JSON into well-formed, indented XML for a legacy system, SOAP call or config file that needs it - free, instant, and fully in your browser.",
  h1: "JSON to XML Converter",
  intro:
    "Some systems - older enterprise software, certain SOAP APIs, some config formats - still only accept XML, even when the data you have on hand is JSON. This converts it without you hand-writing tags.",
  quickAnswer:
    "Paste your JSON into the box and select Convert. Your browser builds well-formed, indented XML from it, wrapping each key as a tag and any \"@_\"-prefixed key as an attribute on its parent. Copy the result or download it as a .xml file. Nothing you paste is sent anywhere.",
  howTo: [
    "Paste your JSON into the input box.",
    "Select Convert to build the matching XML.",
    "Copy the result or download it as a .xml file.",
  ],
  features: [
    "Runs fully in your browser - your data is never uploaded anywhere.",
    "Produces properly indented, readable XML.",
    "A key starting with \"@_\" becomes an XML attribute instead of a child element.",
    "A clear error message if the JSON isn't valid.",
  ],
  limits: [
    "JSON needs a single top-level object - XML requires exactly one root element, so a bare array or several top-level keys won't convert on their own.",
    "Very large JSON objects may be slow to convert in the browser.",
    "Converts one paste at a time - there's no file upload or batch mode on this page.",
  ],
  guideSections: [
    {
      heading: "Why does my JSON need a single root key?",
      paragraphs: [
        "Every valid XML document has exactly one outermost element - there's no such thing as two sibling root tags. JSON doesn't have that restriction, so if your JSON is a bare array like [1, 2, 3] or has several top-level keys like {\"a\": 1, \"b\": 2} with no shared wrapper, wrap it in one object first: {\"root\": {\"a\": 1, \"b\": 2}}. That outer \"root\" key becomes the single XML root element everything else nests inside.",
      ],
    },
    {
      heading: "How do you make a key become an XML attribute instead of a tag?",
      paragraphs: [
        "Prefix the key with \"@_\" and it's written as an attribute on its parent tag rather than as its own nested element - {\"item\": {\"@_id\": \"5\", \"#text\": \"Hello\"}} produces <item id=\"5\">Hello</item>. This matches the same convention the [XML to JSON](/xml-to-json/) converter on this site uses when reading attributes out of XML, so round-tripping data between the two tools keeps attributes as attributes rather than turning them into extra child tags.",
      ],
    },
    {
      heading: "What does the output actually look like?",
      paragraphs: [
        "Each JSON key becomes an opening and closing tag with the same name, and the value inside becomes either more nested tags (for an object), repeated tags (for an array - one tag per item), or plain text (for a string, number or boolean). The result is indented for readability, matching how most XML is written by hand or by other tools.",
      ],
    },
    {
      heading: "A practical example",
      paragraphs: [
        "Say an older system needs a product feed in XML, but your product data lives in a JSON file. Wrap it as {\"products\": {\"product\": [{\"name\": \"Mug\", \"price\": 10}, {\"name\": \"Pen\", \"price\": 2}]}}, paste that in, and convert - you get a <products> root with a <product> tag per item, ready to hand to the system that only reads XML.",
      ],
    },
    {
      heading: "What are the common problems, and how do you fix them?",
      paragraphs: [
        "If Convert refuses your JSON outright, it's a plain parsing error - check for a missing comma or an unclosed bracket. If the JSON parses fine but nothing happens the way you expect, check that it's wrapped in a single root object rather than being a bare array or several keys with no shared parent - that's the one extra rule XML has that JSON doesn't.",
      ],
    },
  ],
  faq: [
    {
      question: "Why do I get an error converting my JSON array to XML?",
      answer:
        "XML needs exactly one root element, so a bare array or several top-level keys has to be wrapped in one object key first, for example {\"items\": [...]}, before it can become valid XML.",
    },
    {
      question: "How do I add an XML attribute instead of a nested tag?",
      answer:
        "Prefix the JSON key with \"@_\" - a key like \"@_id\" on an object becomes an attribute (id=\"...\") on that object's tag rather than its own child element.",
    },
    {
      question: "Does a JSON array become repeated XML tags?",
      answer:
        "Yes - each item in an array is written as its own tag with the array's key as the tag name, repeated once per item, which is the standard way to represent a list in XML.",
    },
    {
      question: "Can I use this to build XML for a SOAP request?",
      answer:
        "You can build the XML body this way, though a real SOAP call also needs the envelope and namespace tags a specific service expects - build those into your JSON's structure before converting.",
    },
    {
      question: "Is my JSON data uploaded anywhere when I convert it?",
      answer:
        "No. The conversion runs entirely in your browser tab - nothing you paste is sent to a server, logged or stored anywhere.",
    },
  ],
  updated: "2026-12-14",
};

export default content;
