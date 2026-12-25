import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "yaml-to-json",
  title: "YAML to JSON: free, in your browser - Quick Sort",
  metaDescription:
    "Paste a YAML config - Docker Compose, Kubernetes, GitHub Actions - and get back the exact same data as JSON, free and fully in your browser.",
  h1: "YAML to JSON Converter",
  intro:
    "Docker Compose files, Kubernetes manifests and CI pipelines are almost always written in YAML, but the script or library reading that data back often wants plain JSON instead.",
  quickAnswer:
    "Paste your YAML into the box and select Convert. Your browser parses the indentation-based structure and produces the same data as formatted JSON, with lists and nested maps carried over correctly. Copy the result or download it as a .json file. Nothing you paste is sent anywhere.",
  howTo: [
    "Paste your YAML into the input box.",
    "Select Convert to parse it into JSON.",
    "Copy the result or download it as a .json file.",
  ],
  features: [
    "Runs fully in your browser - your data is never uploaded anywhere.",
    "Produces nicely indented, readable JSON.",
    "Reads nested maps and lists based on YAML's indentation, the same way a YAML-aware tool would.",
    "A clear error message if the YAML isn't valid.",
  ],
  limits: [
    "YAML anchors and aliases (& and *, used to reuse a block elsewhere in the file) are resolved into their expanded form in the JSON output, not kept as references.",
    "Comments in the YAML (lines starting with #) are dropped, since JSON has no equivalent for them.",
    "Converts one paste at a time - there's no file upload or batch mode on this page.",
  ],
  guideSections: [
    {
      heading: "Why does YAML need converting to JSON at all?",
      paragraphs: [
        "YAML is popular for anything a human edits directly - Docker Compose, Kubernetes manifests, GitHub Actions workflows - because indentation reads more naturally than JSON's braces and quotes. But once that configuration needs to be read by a script, passed to an API, or compared programmatically, JSON is usually the format the surrounding code actually expects. This tool does that one conversion without needing a YAML library installed locally.",
      ],
    },
    {
      heading: "How does indentation turn into JSON structure?",
      paragraphs: [
        "YAML uses indentation (spaces, never tabs) to show nesting - a key indented under another key becomes a nested object, and a list is written as lines starting with a dash at the same indent level. This converter reads that structure the same way any YAML parser does: each indent level becomes a nested JSON object, and each dash-prefixed block becomes one item in a JSON array.",
      ],
    },
    {
      heading: "What happens to anchors, aliases and comments?",
      paragraphs: [
        "YAML has a shorthand for reusing a block: mark it with &name once, then reference it elsewhere with *name to avoid repeating the same lines. JSON has no equivalent, so the output here has the referenced content expanded in full wherever it's used - the data is the same, just no longer sharing a single definition. Comments (anything after a #) are informational only and don't carry into JSON at all.",
      ],
    },
    {
      heading: "A practical example",
      paragraphs: [
        "Say you're writing a small script that needs to read settings out of a docker-compose.yml file, but the library you're using only understands JSON. Paste the relevant service block in - image, ports, environment variables and all - convert it, and you get the equivalent JSON object your script can load directly, with the same keys and values, just no YAML-specific syntax.",
      ],
    },
    {
      heading: "We tested it",
      paragraphs: [
        "We converted a sample YAML file to JSON, back to YAML, and to JSON again with the same parser this tool uses. Both YAML versions matched and both JSON versions matched: the name, the number, the four-item list and the true/false value kept their order and types.",
      ],
    },
    {
      heading: "What are the common problems, and how do you fix them?",
      paragraphs: [
        "YAML is strict about indentation - mixing tabs and spaces, or indenting a line by the wrong number of spaces, is the single most common cause of a parsing error. Check the problem line is lined up exactly with its siblings. If you need to go the other direction afterwards, the [JSON to YAML](/json-to-yaml/) converter on this site turns JSON back into readable YAML.",
      ],
    },
  ],
  faq: [
    {
      question: "Can I convert a Kubernetes manifest from YAML to JSON?",
      answer:
        "Yes - a Kubernetes manifest is just YAML, so the same indentation-to-structure rules apply. Paste the manifest in and you'll get the matching JSON, which several Kubernetes tools and APIs also accept directly.",
    },
    {
      question: "Why did my YAML anchor get expanded instead of kept as a reference?",
      answer:
        "JSON has no shorthand for reusing a block the way YAML's & and * anchors do, so the referenced content is written out in full wherever it was used. The data itself is unchanged - only the shared reference is gone.",
    },
    {
      question: "Why do I get a parsing error on YAML that looks fine to me?",
      answer:
        "YAML is strict about indentation - a tab character instead of spaces, or a line indented one space off from its siblings, is the most common cause. Check that related lines line up exactly.",
    },
    {
      question: "Does this keep YAML comments in the JSON output?",
      answer:
        "No - lines starting with # are comments meant for a human reading the YAML file, and JSON has no way to represent them, so they're dropped during conversion.",
    },
    {
      question: "Is my YAML config uploaded anywhere when I convert it?",
      answer:
        "No. Parsing happens entirely in your browser tab - nothing you paste, including secrets that might appear in a config file, is sent to a server or logged anywhere.",
    },
    {
      question: "Does converting YAML to JSON and back lose any data?",
      answer:
        "Not in our round-trip test - a simple sample came back unchanged after going YAML to JSON and back. Comments and anchors are the two exceptions noted above.",
    },
  ],
  updated: "2026-12-25",
};

export default content;
