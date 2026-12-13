"use client";

import { useId, useRef, useState } from "react";
import { Palette, RotateCcw, Upload } from "lucide-react";
import { MAX_FILE_SIZE_BYTES } from "@/config/limits";
import ProgressOverlay, { ensureMinDuration, useFakeProgress } from "@/components/tools/converter/ProgressOverlay";
import HoldDownloadButton from "@/components/tools/converter/HoldDownloadButton";

// Kept as plain values (not imported from the engine module) so this file
// doesn't pull pdf-lib into the main bundle - that only happens on convert,
// via the dynamic import below (CLAUDE.md: lazy-load heavy libraries).
const DEFAULT_COLORS = { text: "#1f2427", h1: "#1f2427", heading: "#1f2427", background: "#ffffff" };

/**
 * Shared "paste or upload text, get a PDF" workspace for Text to PDF and
 * Markdown to PDF - only the render function and labels differ between them.
 * Markdown also gets an optional colour panel (text, H1, other headings,
 * page background) applied when the PDF is generated.
 */
export default function TextToPdfWorkspace({
  kind,
  placeholder,
  accept,
  outputName,
}: {
  kind: "text" | "markdown" | "html" | "word";
  placeholder: string;
  accept: string;
  outputName: string;
}) {
  const inputId = useId();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [phase, setPhase] = useState<"idle" | "processing" | "success">("idle");
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [pdfSize, setPdfSize] = useState<number | null>(null);
  const [colors, setColors] = useState(DEFAULT_COLORS);
  const [showColors, setShowColors] = useState(false);
  const { percent, setPercent } = useFakeProgress(phase === "processing");

  const loadFile = async (file: File) => {
    setError(null);
    if (file.size > MAX_FILE_SIZE_BYTES) {
      setError(`This file is too large (max ${MAX_FILE_SIZE_BYTES / (1024 * 1024)} MB).`);
      return;
    }
    setText(await file.text());
  };

  const convert = async () => {
    if (!text.trim()) return;
    setPhase("processing");
    setError(null);
    const startedAt = performance.now();
    try {
      const blob =
        kind === "text"
          ? await (await import("@/engines/pdf/text-to-pdf")).textToPdf(text)
          : kind === "html"
            ? await (await import("@/engines/pdf/html-to-pdf")).htmlToPdf(text)
            : kind === "word"
              ? await (await import("@/engines/pdf/text-to-word")).textToWord(text)
              : await (await import("@/engines/pdf/markdown-to-pdf")).markdownToPdf(text, colors);
      if (pdfUrl) URL.revokeObjectURL(pdfUrl);
      setPdfUrl(URL.createObjectURL(blob));
      setPdfSize(blob.size);
      setPercent(100);
      await ensureMinDuration(startedAt);
      setPhase("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "That couldn't be converted to a PDF.");
      setPhase("idle");
    }
  };

  const startOver = () => {
    if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    setText("");
    setPdfUrl(null);
    setPdfSize(null);
    setError(null);
    setPhase("idle");
    setColors(DEFAULT_COLORS);
    setShowColors(false);
  };

  if (phase === "success" && pdfUrl) {
    return (
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-4 rounded-3xl border border-border-decorative bg-surface p-6 text-center sm:p-8">
        <p className="font-heading text-lg font-semibold text-ink">
          Your {kind === "word" ? "Word document" : "PDF"} is ready
        </p>
        <p className="text-sm text-text-muted">{((pdfSize ?? 0) / 1024).toFixed(0)} KB</p>
        <HoldDownloadButton
          href={pdfUrl}
          download={outputName}
          label={kind === "word" ? "Hold to download DOCX" : "Hold to download PDF"}
        />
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
      <div className="flex items-center justify-between">
        <label htmlFor={inputId} className="text-sm font-medium text-ink">
          Text
        </label>
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
        >
          <Upload className="h-3.5 w-3.5" aria-hidden="true" />
          Upload a file instead
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          className="sr-only"
          onChange={(e) => {
            if (e.target.files?.[0]) loadFile(e.target.files[0]);
            e.target.value = "";
          }}
        />
      </div>
      <textarea
        id={inputId}
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={14}
        placeholder={placeholder}
        className="w-full rounded-[10px] border border-border-control bg-surface-raised p-3 font-mono text-sm text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
      />
      {error && <p className="text-sm text-error">{error}</p>}

      {kind === "markdown" && (
        <div className="rounded-[12px] border border-border-decorative bg-surface-raised p-3">
          <button
            type="button"
            onClick={() => setShowColors((v) => !v)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-primary"
          >
            <Palette className="h-3.5 w-3.5" aria-hidden="true" />
            Customize colors
          </button>
          {showColors && (
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {(
                [
                  ["text", "Body text"],
                  ["h1", "Main heading (H1)"],
                  ["heading", "Other headings"],
                  ["background", "Page background"],
                ] as const
              ).map(([key, label]) => (
                <label key={key} className="flex flex-col gap-1 text-xs text-text-muted">
                  {label}
                  <input
                    type="color"
                    value={colors[key]}
                    onChange={(e) => setColors((c) => ({ ...c, [key]: e.target.value }))}
                    className="h-9 w-full cursor-pointer rounded-md border border-border-control bg-transparent"
                  />
                </label>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={!text.trim() || phase === "processing"}
          onClick={convert}
          className="h-12 rounded-[12px] bg-primary px-8 font-heading font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          {phase === "processing" ? "Converting..." : kind === "word" ? "Convert to Word" : "Convert to PDF"}
        </button>
        {text && (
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

      <ProgressOverlay
        open={phase === "processing"}
        percent={percent}
        title={
          kind === "markdown"
            ? "Converting your Markdown"
            : kind === "html"
              ? "Converting your HTML"
              : kind === "word"
                ? "Converting your text"
                : "Converting your text"
        }
        statusLine={percent >= 100 ? "Done!" : "Working..."}
      />
    </div>
  );
}
