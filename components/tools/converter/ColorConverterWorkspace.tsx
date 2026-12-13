"use client";

import { useId, useMemo, useState } from "react";
import { Copy, Check, Shuffle } from "lucide-react";
import {
  colorScheme,
  contrastRatio,
  parseColor,
  randomHexColor,
  COLOR_SCHEMES,
  type ParsedColor,
  type Scheme,
} from "@/engines/text/color";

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

function ratingFor(ratio: number): { label: string; good: boolean } {
  if (ratio >= 7) return { label: "AAA pass", good: true };
  if (ratio >= 4.5) return { label: "AA pass", good: true };
  if (ratio >= 3) return { label: "Large text only", good: false };
  return { label: "Fails WCAG", good: false };
}

export default function ColorConverterWorkspace() {
  const inputId = useId();
  const textColorId = useId();
  const [input, setInput] = useState("#D7262B");
  const [result, setResult] = useState<ParsedColor | null>(() => parseColor("#D7262B"));
  const [error, setError] = useState<string | null>(null);
  const [scheme, setScheme] = useState<Scheme>("analogous");
  const [textColor, setTextColor] = useState("#FFFFFF");

  const convert = (value: string) => {
    setInput(value);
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

  const pickRandom = () => {
    const hex = randomHexColor();
    convert(hex);
  };

  const swatches = useMemo(() => {
    if (!result) return [];
    try {
      return colorScheme(result.hex, scheme).map((hex) => parseColor(hex));
    } catch {
      return [];
    }
  }, [result, scheme]);

  const ratio = result ? contrastRatio(result.hex, textColor) : null;
  const rating = ratio !== null ? ratingFor(ratio) : null;

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 rounded-3xl border border-border-decorative bg-surface p-5 sm:p-6">
      <label htmlFor={inputId} className="text-sm font-medium text-ink">
        Color (hex, rgb(), or hsl()) - or pick one below
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <input
          id={inputId}
          value={input}
          onChange={(e) => convert(e.target.value)}
          placeholder="#D7262B, rgb(215, 38, 43), or hsl(357, 70%, 50%)"
          className="h-12 min-w-0 flex-1 basis-full rounded-[10px] border border-border-control bg-surface-raised px-3 font-mono text-sm text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus sm:basis-auto"
        />
        <input
          type="color"
          aria-label="Pick a color"
          value={result?.hex ?? "#000000"}
          onChange={(e) => convert(e.target.value)}
          className="h-12 w-12 shrink-0 cursor-pointer rounded-[10px] border border-border-decorative bg-transparent p-0"
        />
        <button
          type="button"
          onClick={pickRandom}
          className="inline-flex h-12 shrink-0 items-center gap-1.5 rounded-[10px] border border-border-control px-3 text-sm font-semibold text-ink transition-colors hover:bg-surface-raised"
        >
          <Shuffle className="h-4 w-4" aria-hidden="true" />
          Random
        </button>
      </div>

      {error && <p className="text-sm text-error">{error}</p>}

      {result && (
        <div className="flex flex-col gap-2">
          <CopyField label="HEX" value={result.hex} />
          <CopyField label="RGB" value={result.rgb} />
          <CopyField label="HSL" value={result.hsl} />
        </div>
      )}

      {result && (
        <div className="flex flex-col gap-3 rounded-2xl border border-border-decorative bg-surface-raised p-4">
          <div className="flex flex-wrap gap-2">
            {COLOR_SCHEMES.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setScheme(option.id)}
                aria-pressed={scheme === option.id}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  scheme === option.id
                    ? "border-primary bg-primary text-white"
                    : "border-border-control text-ink hover:bg-surface"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
          <p className="text-sm text-text-muted">
            {COLOR_SCHEMES.find((option) => option.id === scheme)?.blurb}
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {swatches.map((swatch) => (
              <button
                key={swatch.hex}
                type="button"
                onClick={() => convert(swatch.hex)}
                className="flex flex-col gap-2 rounded-[10px] border border-border-decorative p-2 text-left transition-colors hover:border-primary"
              >
                <span className="h-12 w-full rounded-[8px]" style={{ backgroundColor: swatch.hex }} aria-hidden="true" />
                <span className="font-mono text-xs text-ink">{swatch.hex}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {result && (
        <div className="flex flex-col gap-3 rounded-2xl border border-border-decorative bg-surface-raised p-4">
          <label htmlFor={textColorId} className="text-sm font-medium text-ink">
            Text contrast check
          </label>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              id={textColorId}
              type="color"
              value={textColor}
              onChange={(e) => setTextColor(e.target.value)}
              className="h-11 w-16 shrink-0 cursor-pointer rounded-[10px] border border-border-control bg-transparent p-0"
            />
            <div
              className="flex h-11 flex-1 items-center justify-center rounded-[10px] px-4 text-sm font-semibold"
              style={{ backgroundColor: result.hex, color: textColor }}
            >
              Sample text on your color
            </div>
          </div>
          {ratio !== null && rating && (
            <p className={`text-sm ${rating.good ? "text-success" : "text-error"}`}>
              Contrast ratio {ratio.toFixed(2)}:1 - {rating.label}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
