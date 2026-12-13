import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "yaml-to-json",
  title: "YAML to JSON Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert YAML to JSON for free, right in your browser. Paste or upload your YAML, get clean, structured JSON back, then copy or download it instantly.",
  h1: "YAML to JSON Converter",
  intro: "Paste YAML and get valid, formatted JSON back - instantly, with nothing uploaded anywhere.",
  quickAnswer:
    "Paste your YAML into the box and select Convert. Your browser parses it and produces formatted JSON, ready to copy or download as a .json file. Nothing leaves your device.",
  howTo: [
    "Paste your YAML into the input box.",
    "Select Convert to parse it into JSON.",
    "Copy the result or download it as a .json file.",
  ],
  features: [
    "Runs fully in your browser - your data is never uploaded anywhere.",
    "Produces nicely indented, readable JSON.",
    "A clear error message if the YAML isn't valid.",
  ],
  limits: [
    "YAML anchors and references are resolved, but very unusual YAML features may not convert exactly as expected.",
  ],
  guideSections: [
    {
      heading: "Common uses for this converter",
      paragraphs: [
        "YAML is popular for config files (CI pipelines, Docker Compose, Kubernetes manifests), while JSON is what most APIs and scripts expect - this converter bridges the two without needing a command-line tool installed.",
      ],
    },
  ],
  faq: [
    {
      question: "Why convert YAML to JSON?",
      answer: "Many APIs, scripts and libraries expect JSON rather than YAML - converting here lets you reuse a YAML config wherever JSON is needed.",
    },
    {
      question: "Is my data uploaded anywhere?",
      answer: "No. The YAML is parsed entirely in your browser - nothing is sent anywhere.",
    },
  ],
};

export default content;
