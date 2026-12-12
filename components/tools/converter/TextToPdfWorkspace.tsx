"use client";

import { useId, useRef, useState } from "react";
import { Download, RotateCcw, Upload } from "lucide-react";
import { MAX_FILE_SIZE_BYTES } from "@/config/limits";

/**
 * Shared "paste or upload text, get a PDF" workspace for Text to PDF and
 * Markdown to PDF - only the render function and labels differ between them.
 */
export default function TextToPdfWorkspace({
  kind,
  placeholder,
  accept,
  outputName,
}: {
  kind: "text" | "markdown";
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
    try {
      const blob =
        kind === "text"
          ? await (await import("@/engines/pdf/text-to-pdf")).textToPdf(text)
          : await (await import("@/engines/pdf/markdown-to-pdf")).markdownToPdf(text);
      if (pdfUrl) URL.revokeObjectURL(pdfUrl);
      setPdfUrl(URL.createObjectURL(blob));
      setPdfSize(blob.size);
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
  };

  if (phase === "success" && pdfUrl) {
    return (
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-4 rounded-3xl border border-border-decorative bg-surface p-6 text-center sm:p-8">
        <p className="font-heading text-lg font-semibold text-ink">Your PDF is ready</p>
        <p className="text-sm text-text-muted">{((pdfSize ?? 0) / 1024).toFixed(0)} KB</p>
        <a
          href={pdfUrl}
          download={outputName}
          className="inline-flex h-12 items-center gap-2 rounded-[12px] bg-primary px-8 font-heading font-semibold text-white transition-colors hover:bg-primary-hover"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Download PDF
        </a>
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
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={!text.trim() || phase === "processing"}
          onClick={convert}
          className="h-12 rounded-[12px] bg-primary px-8 font-heading font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          {phase === "processing" ? "Converting..." : "Convert to PDF"}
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
    </div>
  );
}
