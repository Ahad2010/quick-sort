"use client";

import { useId, useState } from "react";
import { Copy, Check, RotateCcw } from "lucide-react";
import { encodeBase64Text, decodeBase64Text } from "@/engines/text/base64";
import { encodeUrlText, decodeUrlText } from "@/engines/text/url";

const TRANSFORMS = {
  base64: { encode: encodeBase64Text, decode: decodeBase64Text },
  url: { encode: encodeUrlText, decode: decodeUrlText },
} as const;

/**
 * Shared text-in, text-out workspace: one textarea, Encode/Decode buttons that
 * run the picked engine, an error message, and a copyable result. "use client"
 * components can't receive functions from a server component as props, so the
 * caller passes which built-in transform to use instead of the functions
 * themselves.
 */
export default function TextTransformWorkspace({
  kind,
  encodeLabel,
  decodeLabel,
  placeholder,
}: {
  kind: keyof typeof TRANSFORMS;
  encodeLabel: string;
  decodeLabel: string;
  placeholder: string;
}) {
  const { encode, decode } = TRANSFORMS[kind];
  const inputId = useId();
  const [input, setInput] = useState("");
  const [output, setOutput] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const run = (fn: (input: string) => string) => {
    setError(null);
    setCopied(false);
    if (!input.trim()) {
      setOutput(null);
      return;
    }
    try {
      setOutput(fn(input));
    } catch (err) {
      setOutput(null);
      setError(err instanceof Error ? err.message : "That couldn't be converted.");
    }
  };

  const copy = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const startOver = () => {
    setInput("");
    setOutput(null);
    setError(null);
    setCopied(false);
  };

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 rounded-3xl border border-border-decorative bg-surface p-5 sm:p-6">
      <label htmlFor={inputId} className="text-sm font-medium text-ink">
        Text
      </label>
      <textarea
        id={inputId}
        value={input}
        onChange={(e) => {
          setInput(e.target.value);
          setError(null);
        }}
        rows={6}
        placeholder={placeholder}
        className="w-full rounded-[10px] border border-border-control bg-surface-raised p-3 font-mono text-sm text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
      />

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={!input.trim()}
          onClick={() => run(encode)}
          className="h-12 rounded-[12px] bg-primary px-6 font-heading font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          {encodeLabel}
        </button>
        <button
          type="button"
          disabled={!input.trim()}
          onClick={() => run(decode)}
          className="h-12 rounded-[12px] border border-border-control px-6 font-heading font-semibold text-ink transition-colors hover:bg-surface-raised disabled:cursor-not-allowed disabled:opacity-50"
        >
          {decodeLabel}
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

      {error && <p className="text-sm text-error">{error}</p>}

      {output !== null && (
        <>
          <label className="text-sm font-medium text-ink">Result</label>
          <textarea
            readOnly
            value={output}
            rows={6}
            className="w-full rounded-[10px] border border-border-control bg-surface-raised p-3 font-mono text-sm text-ink"
            onFocus={(e) => e.currentTarget.select()}
          />
          <button
            type="button"
            onClick={copy}
            className="inline-flex h-12 w-fit items-center gap-2 rounded-[12px] bg-primary px-6 font-heading font-semibold text-white transition-colors hover:bg-primary-hover"
          >
            {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
            {copied ? "Copied!" : "Copy result"}
          </button>
        </>
      )}
    </div>
  );
}
