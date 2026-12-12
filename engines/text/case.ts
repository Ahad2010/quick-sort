export type CaseId =
  | "upper"
  | "lower"
  | "title"
  | "sentence"
  | "camel"
  | "pascal"
  | "snake"
  | "kebab";

export const CASE_OPTIONS: { id: CaseId; label: string }[] = [
  { id: "upper", label: "UPPER CASE" },
  { id: "lower", label: "lower case" },
  { id: "title", label: "Title Case" },
  { id: "sentence", label: "Sentence case" },
  { id: "camel", label: "camelCase" },
  { id: "pascal", label: "PascalCase" },
  { id: "snake", label: "snake_case" },
  { id: "kebab", label: "kebab-case" },
];

/** Splits on whitespace and common separators (_, -, camel/Pascal humps) into plain words. */
function words(input: string): string[] {
  return input
    .trim()
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .split(/[\s_-]+/)
    .filter(Boolean);
}

export function convertCase(input: string, id: CaseId): string {
  if (!input.trim()) return "";
  const parts = words(input);

  switch (id) {
    case "upper":
      return input.toUpperCase();
    case "lower":
      return input.toLowerCase();
    case "title":
      return parts.map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase()).join(" ");
    case "sentence": {
      const lower = input.toLowerCase();
      return lower.replace(/(^\s*\w|[.!?]\s+\w)/g, (m) => m.toUpperCase());
    }
    case "camel":
      return parts
        .map((w, i) => (i === 0 ? w.toLowerCase() : w[0].toUpperCase() + w.slice(1).toLowerCase()))
        .join("");
    case "pascal":
      return parts.map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase()).join("");
    case "snake":
      return parts.map((w) => w.toLowerCase()).join("_");
    case "kebab":
      return parts.map((w) => w.toLowerCase()).join("-");
  }
}
