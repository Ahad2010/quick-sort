"use client";

import { useId, useState } from "react";
import { Copy, Check } from "lucide-react";
import { parseColor, type ParsedColor } from "@/engines/text/color";

function CopyField({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="flex items-center justify-between gap-3 rounded-[10px] border border-border-control bg-surface-raised p-3">
      <div>
        <p className="text-xs text-text-muted">{label}</p>
        <p className="font-mono text-sm text-ink">{value}</p>
      </div>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy ${label}`}
        className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-border-control text-ink transition-colors hover:bg-surface"
      >
        {copied ? <Check className="h-4 w-4 text-success" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
      </button>
    </div>
  );
}

export default function ColorConverterWorkspace() {
  const inputId = useId();
  const [input, setInput] = useState("#D7262B");
  const [result, setResult] = useState<ParsedColor | null>(null);
  const [error, setError] = useState<string | null>(null);

  const convert = (value: string) => {
    setError(null);
    if (!value.trim()) {
      setResult(null);
      return;
    }
    try {
      setResult(parseColor(value));
    } catch (err) {
      setResult(null);
      setError(err instanceof Error ? err.message : "That doesn't look like a color.");
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 rounded-3xl border border-border-decorative bg-surface p-5 sm:p-6">
      <label htmlFor={inputId} className="text-sm font-medium text-ink">
        Color (hex, rgb(), or hsl())
      </label>
      <div className="flex items-center gap-3">
        <input
          id={inputId}
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            convert(e.target.value);
          }}
          placeholder="#D7262B, rgb(215, 38, 43), or hsl(357, 70%, 50%)"
          className="h-12 flex-1 rounded-[10px] border border-border-control bg-surface-raised px-3 font-mono text-sm text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
        />
        <span
          aria-hidden="true"
          className="h-12 w-12 shrink-0 rounded-[10px] border border-border-decorative"
          style={{ backgroundColor: result?.hex ?? "transparent" }}
        />
      </div>

      {error && <p className="text-sm text-error">{error}</p>}

      {result && (
        <div className="flex flex-col gap-2">
          <CopyField label="HEX" value={result.hex} />
          <CopyField label="RGB" value={result.rgb} />
          <CopyField label="HSL" value={result.hsl} />
        </div>
      )}
    </div>
  );
}
