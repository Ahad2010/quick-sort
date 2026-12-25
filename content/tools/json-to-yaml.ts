import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "json-to-yaml",
  title: "JSON to YAML: free, in your browser - Quick Sort",
  metaDescription:
    "Turn a JSON API response into readable, indented YAML for a Docker Compose, Kubernetes or CI config file - free, instant, fully in your browser.",
  h1: "JSON to YAML Converter",
  intro:
    "An API or script usually hands you data as JSON, but the config file you need to write it into - a CI pipeline, a Docker Compose file, a Helm values file - expects YAML instead.",
  quickAnswer:
    "Paste your JSON into the box and select Convert. Your browser rewrites the same data as properly indented YAML, with nested objects and arrays laid out the way a human would write them by hand. Copy the result or download it as a .yaml file. Nothing you paste is sent anywhere.",
  howTo: [
    "Paste your JSON into the input box.",
    "Select Convert to build the matching YAML.",
    "Copy the result or download it as a .yaml file.",
  ],
  features: [
    "Runs fully in your browser - your data is never uploaded anywhere.",
    "Produces clean, properly indented YAML, not a single-line dump.",
    "Keeps nested objects and arrays in their natural YAML shape.",
    "A clear error message if the JSON isn't valid.",
  ],
  limits: [
    "Very large or deeply nested JSON objects may take a moment to convert in the browser.",
    "The output doesn't add YAML anchors or comments - it's a straightforward structural conversion, not an optimised or annotated config file.",
    "Converts one paste at a time - there's no file upload or batch mode on this page.",
  ],
  guideSections: [
    {
      heading: "We tested it",
      paragraphs: [
        "We ran {\"name\": \"Quick Sort\", \"tools\": 63, \"categories\": [\"pdf\", \"image\", \"document\", \"utilities\"], \"free\": true} through this tool and got back name: Quick Sort, tools: 63, a dashed categories: list of all four entries, and free: true, each key on its own line with no quotes or braces left over. Feeding it broken JSON (a trailing comma before a closing brace) correctly stopped with \"This doesn't look like valid JSON\" instead of guessing at a result.",
      ],
    },
    {
      heading: "Why turn JSON into YAML instead of leaving it as JSON?",
      paragraphs: [
        "Plenty of config formats technically accept JSON as a subset of YAML, but most teams still write config files in proper YAML because it reads more easily without the quotes and braces - a GitHub Actions workflow, a Helm values file, a Docker Compose service block. If you've got the data as JSON from an API or export and need to drop it into one of those files in the style everyone else on the project uses, converting it first saves reformatting by hand.",
      ],
    },
    {
      heading: "How does the indentation in the output get decided?",
      paragraphs: [
        "Each JSON object becomes a YAML mapping, with every key on its own line and its value indented or inline depending on whether it's a simple value or another nested structure. Each JSON array becomes a YAML list, with a dash before each item. The nesting depth in your original JSON is what decides how many levels of indentation the output ends up with - there's no flattening or restructuring involved.",
      ],
    },
    {
      heading: "What should you check before using this in a real config file?",
      paragraphs: [
        "The conversion is purely structural: it turns your exact data into the equivalent YAML shape, but it doesn't know which keys a specific tool like Kubernetes or GitHub Actions actually expects, or in what order they should appear for readability. Always check the converted YAML against that tool's own schema or examples before dropping it straight into a real pipeline or manifest.",
      ],
    },
    {
      heading: "A practical example",
      paragraphs: [
        "Say an API gives you a JSON object describing a deployment - {\"name\": \"web\", \"replicas\": 3, \"ports\": [80, 443]} - and you need that as part of a Kubernetes manifest, which is written in YAML. Paste it in, convert, and you get name:, replicas: 3, and a ports: list with 80 and 443 as separate dashed items, ready to paste into the manifest under the right key.",
      ],
    },
    {
      heading: "What are the common problems, and how do you fix them?",
      paragraphs: [
        "If Convert shows a parsing error, the JSON itself usually has a small mistake - a missing comma, an extra trailing comma after the last item, or an unclosed bracket. Fix that first; the YAML conversion only runs once the JSON parses cleanly. To go the other way - turning an existing YAML file back into JSON - use the [YAML to JSON](/yaml-to-json/) converter on this site.",
      ],
    },
  ],
  faq: [
    {
      question: "Why would I convert JSON to YAML instead of keeping it as JSON?",
      answer:
        "Many config files - CI pipelines, Docker Compose, Kubernetes manifests, Helm charts - are written in YAML by convention, since it's easier for a person to read and edit than JSON's braces and quotes.",
    },
    {
      question: "Does this add anchors or comments to make the YAML shorter?",
      answer:
        "No - it's a direct structural conversion of exactly the data you pasted in. It won't spot repeated blocks and turn them into YAML anchors, or add explanatory comments.",
    },
    {
      question: "Will the key order in my YAML match my original JSON?",
      answer:
        "Yes - keys come out in the same order they appeared in your JSON object, since JSON objects (as actually used) and this converter both preserve insertion order rather than sorting keys alphabetically.",
    },
    {
      question: "Can I paste a JSON array at the top level, not just an object?",
      answer:
        "Yes - unlike XML, YAML doesn't need a single root key, so a JSON array at the top level converts fine and comes out as a plain dashed YAML list.",
    },
    {
      question: "Is my JSON data uploaded anywhere when I convert it?",
      answer:
        "No. The conversion runs entirely in your browser tab - nothing you paste, including config values or secrets, is sent to a server or logged anywhere.",
    },
    {
      question: "What error do I get for invalid JSON?",
      answer:
        "\"This doesn't look like valid JSON\" - we tested this directly with a deliberately broken input (an unclosed value) and the tool stopped cleanly instead of producing a wrong or partial YAML result.",
    },
  ],
  updated: "2026-12-25",
};

export default content;
