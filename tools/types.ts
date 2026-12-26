export type ToolCategory = "pdf" | "image" | "document" | "utilities";

export type ToolStatus =
  | "planned"
  | "development"
  | "testing"
  | "published"
  | "withdrawn";

export type WorkspaceTemplate =
  | "file-processing"
  | "pdf-page-editor"
  | "image-editor"
  | "converter"
  | "text-workspace"
  | "generator"
  | "advanced-workspace";

export type ImageFormat = "jpg" | "png" | "webp" | "avif" | "gif" | "bmp" | "svg";

/** What a tool's workspace actually does, so the page can pick the right engine and UI. */
export type ToolEngine =
  | { kind: "image-convert"; from: ImageFormat; to: ImageFormat }
  | { kind: "heic-convert"; to: "jpg" | "png" }
  | {
      kind: "text-convert";
      transform:
        | "xml-to-json"
        | "json-to-xml"
        | "yaml-to-json"
        | "json-to-yaml"
        | "markdown-to-html"
        | "txt-to-html"
        | "html-to-txt"
        | "csv-to-json"
        | "json-to-csv";
    }
  | { kind: "spreadsheet-file-convert"; transform: "csv-to-excel" | "excel-to-csv" | "excel-to-json" }
  | { kind: "text-to-word" }
  | { kind: "html-to-image" }
  | { kind: "image-to-text" }
  | { kind: "merge-pdf" }
  | { kind: "split-pdf" }
  | { kind: "image-compress" }
  | { kind: "image-to-ico" }
  | { kind: "images-to-pdf" }
  | { kind: "image-to-base64" }
  | { kind: "base64-to-image" }
  | { kind: "image-to-300-dpi" }
  | { kind: "text-to-pdf" }
  | { kind: "markdown-to-pdf" }
  | { kind: "html-to-pdf" }
  | { kind: "pdf-to-jpg" }
  | { kind: "pdf-to-png" }
  | { kind: "pdf-to-text" }
  | { kind: "pdf-to-html" }
  | { kind: "pdf-to-markdown" }
  | { kind: "base64-text" }
  | { kind: "url-encode-decode" }
  | { kind: "color-convert" }
  | { kind: "unit-convert" }
  | { kind: "timestamp-convert" }
  | { kind: "case-convert" }
  | { kind: "any-image-convert" }
  | { kind: "qr-generate" }
  | { kind: "qr-read" }
  | { kind: "font-preview" }
  | { kind: "timezone-compare" }
  | { kind: "image-editor" }
  | { kind: "excel-to-pdf" }
  | { kind: "word-to-pdf" }
  | { kind: "text-diff" }
  | { kind: "favicon" }
  | { kind: "none" };

export type ToolRegistryEntry = {
  id: string;
  slug: string;
  name: string;
  aliases: string[];
  category: ToolCategory;
  release: 1 | 2 | 3;
  icon: string;
  status: ToolStatus;
  template: WorkspaceTemplate;
  engine: ToolEngine;
  next: string[];
  related: string[];
  /** Shows a small "New" badge and sorts the tool first in menus/listings. */
  isNew?: boolean;
};
