import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "json-to-yaml",
  title: "JSON to YAML Converter - Free, in Your Browser | Quick Sort",
  metaDescription:
    "Convert JSON to YAML for free, right in your browser. Paste or upload your JSON, get clean, indented YAML back, then copy or download it instantly.",
  h1: "JSON to YAML Converter",
  intro: "Paste JSON and get clean, readable YAML back - instantly, with nothing uploaded anywhere.",
  quickAnswer:
    "Paste your JSON into the box and select Convert. Your browser builds the matching YAML, ready to copy or download as a .yaml file. Nothing leaves your device.",
  howTo: [
    "Paste your JSON into the input box.",
    "Select Convert to build the matching YAML.",
    "Copy the result or download it as a .yaml file.",
  ],
  features: [
    "Runs fully in your browser - your data is never uploaded anywhere.",
    "Produces clean, properly indented YAML.",
    "A clear error message if the JSON isn't valid.",
  ],
  limits: [
    "Very large JSON objects may be slow to convert in the browser.",
  ],
  guideSections: [
    {
      heading: "Common uses for this converter",
      paragraphs: [
        "YAML is the format most config files use (CI pipelines, Docker Compose, Kubernetes manifests), so converting JSON data to YAML is handy when adapting existing JSON for one of those config formats.",
      ],
    },
  ],
  faq: [
    {
      question: "Why convert JSON to YAML?",
      answer: "Many configuration files - CI pipelines, Docker Compose, Kubernetes - use YAML, so this makes it easy to turn existing JSON data into that format.",
    },
    {
      question: "Is my data uploaded anywhere?",
      answer: "No. The JSON is converted entirely in your browser - nothing is sent anywhere.",
    },
  ],
};

export default content;
