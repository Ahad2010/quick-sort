"use client";

import { useId, useState } from "react";
import { RotateCcw } from "lucide-react";
import ProgressOverlay, { ensureMinDuration, useFakeProgress } from "@/components/tools/converter/ProgressOverlay";
import HoldDownloadButton from "@/components/tools/converter/HoldDownloadButton";

export default function HtmlToImageWorkspace() {
  const inputId = useId();
  const [html, setHtml] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [phase, setPhase] = useState<"idle" | "processing" | "success">("idle");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const { percent, setPercent } = useFakeProgress(phase === "processing");

  const convert = async () => {
    if (!html.trim()) return;
    setPhase("processing");
    setError(null);
    const startedAt = performance.now();
    try {
      const { htmlToImage } = await import("@/engines/image/html-to-image");
      const blob = await htmlToImage(html);
      setPercent(100);
      await ensureMinDuration(startedAt);
      if (imageUrl) URL.revokeObjectURL(imageUrl);
      setImageUrl(URL.createObjectURL(blob));
      setPhase("success");
    } catch (err) {
      await ensureMinDuration(startedAt);
      setError(err instanceof Error ? err.message : "This HTML could not be rendered as an image.");
      setPhase("idle");
    }
  };

  const startOver = () => {
    if (imageUrl) URL.revokeObjectURL(imageUrl);
    setHtml("");
    setImageUrl(null);
    setError(null);
    setPhase("idle");
  };

  if (phase === "success" && imageUrl) {
    return (
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-4 rounded-3xl border border-border-decorative bg-surface p-6 text-center sm:p-8">
        <p className="font-heading text-lg font-semibold text-ink">Your image is ready</p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={imageUrl} alt="Rendered HTML" className="max-h-96 rounded-xl border border-border-decorative object-contain" />
        <HoldDownloadButton href={imageUrl} download="quicksort-html-render.png" label="Hold to download PNG" />
        <button
          type="button"
          onClick={startOver}
          className="inline-flex h-11 items-center gap-2 rounded-[12px] border border-border-control px-6 font-heading font-semibold text-ink transition-colors hover:bg-surface-raised"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Start over
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 rounded-3xl border border-border-decorative bg-surface p-5 sm:p-6">
      <label htmlFor={inputId} className="text-sm font-medium text-ink">
        HTML
      </label>
      <textarea
        id={inputId}
        value={html}
        onChange={(e) => setHtml(e.target.value)}
        rows={12}
        placeholder="<div style=&quot;font-family: sans-serif;&quot;><h1>Hello</h1><p>Some content.</p></div>"
        className="w-full rounded-[10px] border border-border-control bg-surface-raised p-3 font-mono text-sm text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
      />
      {error && <p className="text-sm text-error">{error}</p>}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={!html.trim() || phase === "processing"}
          onClick={convert}
          className="h-12 rounded-[12px] bg-primary px-8 font-heading font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          Convert to Image
        </button>
        {html && (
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

      <ProgressOverlay open={phase === "processing"} percent={percent} title="Rendering your HTML" statusLine="Working..." />
    </div>
  );
}
