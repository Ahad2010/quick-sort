"use client";

import { useId, useState } from "react";
import { Copy, Check, RotateCcw, Download } from "lucide-react";
import type { ToolEngine } from "@/tools/types";

type TransformId = Extract<ToolEngine, { kind: "text-convert" }>["transform"];

const CONFIG: Record<
  TransformId,
  { inputLabel: string; outputLabel: string; placeholder: string; fileExt: string; mime: string }
> = {
  "xml-to-json": { inputLabel: "XML", outputLabel: "JSON", placeholder: "<root>\n  <item>Hello</item>\n</root>", fileExt: "json", mime: "application/json" },
  "json-to-xml": { inputLabel: "JSON", outputLabel: "XML", placeholder: '{\n  "root": { "item": "Hello" }\n}', fileExt: "xml", mime: "application/xml" },
  "yaml-to-json": { inputLabel: "YAML", outputLabel: "JSON", placeholder: "name: Hello\nitems:\n  - one\n  - two", fileExt: "json", mime: "application/json" },
  "json-to-yaml": { inputLabel: "JSON", outputLabel: "YAML", placeholder: '{\n  "name": "Hello",\n  "items": ["one", "two"]\n}', fileExt: "yaml", mime: "application/x-yaml" },
  "markdown-to-html": { inputLabel: "Markdown", outputLabel: "HTML", placeholder: "# Hello\n\nSome **bold** text.", fileExt: "html", mime: "text/html" },
  "txt-to-html": { inputLabel: "Text", outputLabel: "HTML", placeholder: "Hello there.\n\nA second paragraph.", fileExt: "html", mime: "text/html" },
  "html-to-txt": { inputLabel: "HTML", outputLabel: "Text", placeholder: "<p>Hello there.</p>", fileExt: "txt", mime: "text/plain" },
  "csv-to-json": { inputLabel: "CSV", outputLabel: "JSON", placeholder: "name,age\nAlice,30\nBob,25", fileExt: "json", mime: "application/json" },
  "json-to-csv": { inputLabel: "JSON", outputLabel: "CSV", placeholder: '[\n  { "name": "Alice", "age": 30 }\n]', fileExt: "csv", mime: "text/csv" },
};

async function runTransform(transform: TransformId, input: string): Promise<string> {
  switch (transform) {
    case "xml-to-json":
      return (await import("@/engines/text/xml-json")).xmlToJson(input);
    case "json-to-xml":
      return (await import("@/engines/text/xml-json")).jsonToXml(input);
    case "yaml-to-json":
      return (await import("@/engines/text/yaml-json")).yamlToJson(input);
    case "json-to-yaml":
      return (await import("@/engines/text/yaml-json")).jsonToYaml(input);
    case "markdown-to-html":
      return (await import("@/engines/text/markdown-html")).markdownToHtml(input);
    case "txt-to-html":
      return (await import("@/engines/text/txt-html")).txtToHtml(input);
    case "html-to-txt":
      return (await import("@/engines/text/txt-html")).htmlToTxt(input);
    case "csv-to-json":
      return (await import("@/engines/text/csv-json")).csvToJson(input);
    case "json-to-csv":
      return (await import("@/engines/text/csv-json")).jsonToCsv(input);
  }
}

export default function TextConvertWorkspace({ transform }: { transform: TransformId }) {
  const inputId = useId();
  const config = CONFIG[transform];

  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const convert = async () => {
    setError(null);
    try {
      const result = await runTransform(transform, input);
      setOutput(result);
    } catch (err) {
      setOutput("");
      setError(err instanceof Error ? err.message : "Conversion failed.");
    }
  };

  const startOver = () => {
    setInput("");
    setOutput("");
    setError(null);
  };

  const copy = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const download = () => {
    if (!output) return;
    const blob = new Blob([output], { type: config.mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `converted.${config.fileExt}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 rounded-3xl border border-border-decorative bg-surface p-5 sm:p-6">
      <div>
        <label htmlFor={inputId} className="text-sm font-medium text-ink">
          {config.inputLabel}
        </label>
        <textarea
          id={inputId}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={8}
          placeholder={config.placeholder}
          className="mt-2 w-full rounded-[10px] border border-border-control bg-surface-raised p-3 font-mono text-sm text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
        />
      </div>

      {error && <p className="text-sm text-error">{error}</p>}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={!input.trim()}
          onClick={convert}
          className="h-12 rounded-[12px] bg-primary px-6 font-heading font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          Convert
        </button>
        {(input || output) && (
          <button
            type="button"
            onClick={startOver}
            className="inline-flex h-12 items-center gap-2 rounded-[12px] border border-border-control px-6 font-heading font-semibold text-ink transition-colors hover:bg-surface-raised"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Start over
          </button>
        )}
      </div>

      {output && (
        <div>
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-ink">{config.outputLabel}</label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={copy}
                aria-label="Copy result"
                className="flex h-9 items-center gap-1.5 rounded-lg border border-border-control px-3 text-sm text-text-muted transition-colors hover:border-primary hover:text-primary"
              >
                {copied ? <Check className="h-4 w-4 text-success" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                {copied ? "Copied" : "Copy"}
              </button>
              <button
                type="button"
                onClick={download}
                aria-label="Download result"
                className="flex h-9 items-center gap-1.5 rounded-lg border border-border-control px-3 text-sm text-text-muted transition-colors hover:border-primary hover:text-primary"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download
              </button>
            </div>
          </div>
          <textarea
            readOnly
            value={output}
            rows={8}
            className="mt-2 w-full rounded-[10px] border border-border-control bg-surface-raised p-3 font-mono text-sm text-ink"
          />
        </div>
      )}
    </div>
  );
}
