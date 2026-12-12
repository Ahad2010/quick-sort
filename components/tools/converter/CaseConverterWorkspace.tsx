"use client";

import { useId, useMemo, useState } from "react";
import { Copy, Check, RotateCcw } from "lucide-react";
import { CASE_OPTIONS, convertCase, type CaseId } from "@/engines/text/case";

export default function CaseConverterWorkspace() {
  const inputId = useId();
  const [input, setInput] = useState("");
  const [copiedId, setCopiedId] = useState<CaseId | null>(null);

  const results = useMemo(
    () => CASE_OPTIONS.map((option) => ({ ...option, value: convertCase(input, option.id) })),
    [input],
  );

  const copy = async (id: CaseId, value: string) => {
    if (!value) return;
    await navigator.clipboard.writeText(value);
    setCopiedId(id);
    setTimeout(() => setCopiedId((current) => (current === id ? null : current)), 2000);
  };

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 rounded-3xl border border-border-decorative bg-surface p-5 sm:p-6">
      <label htmlFor={inputId} className="text-sm font-medium text-ink">
        Text
      </label>
      <textarea
        id={inputId}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        rows={5}
        placeholder="Type or paste your text..."
        className="w-full rounded-[10px] border border-border-control bg-surface-raised p-3 font-mono text-sm text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
      />

      {input && (
        <button
          type="button"
          onClick={() => setInput("")}
          className="inline-flex h-10 w-fit items-center gap-2 rounded-[12px] border border-border-control px-4 text-sm font-semibold text-ink transition-colors hover:bg-surface-raised"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Start over
        </button>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        {results.map((result) => (
          <div key={result.id} className="flex flex-col gap-2 rounded-2xl border border-border-decorative bg-surface-raised p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-ink">{result.label}</span>
              <button
                type="button"
                disabled={!result.value}
                onClick={() => copy(result.id, result.value)}
                aria-label={`Copy ${result.label} result`}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-control text-text-muted transition-colors hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
              >
                {copiedId === result.id ? (
                  <Check className="h-4 w-4 text-success" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
            <p className="min-h-6 break-words font-mono text-sm text-ink">{result.value || "—"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
