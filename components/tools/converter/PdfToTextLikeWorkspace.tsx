"use client";

import { useRef, useState } from "react";
import { Check, Copy, FolderOpen, RotateCcw, Upload } from "lucide-react";
import { MAX_FILE_SIZE_BYTES } from "@/config/limits";
import ProgressOverlay, { ensureMinDuration, useFakeProgress } from "@/components/tools/converter/ProgressOverlay";
import HoldDownloadButton from "@/components/tools/converter/HoldDownloadButton";

type Kind = "text" | "html" | "markdown";
type Phase = "idle" | "processing" | "success" | "error";

const KIND_CONFIG: Record<Kind, { extension: string; mime: string; label: string }> = {
  text: { extension: "txt", mime: "text/plain", label: "text" },
  html: { extension: "html", mime: "text/html", label: "HTML" },
  markdown: { extension: "md", mime: "text/markdown", label: "Markdown" },
};

function isPdfFile(file: File): boolean {
  return file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
}

/** Shared workspace for PDF to Text / PDF to HTML / PDF to Markdown - extracts text, previews it, and offers a download + copy. */
export default function PdfToTextLikeWorkspace({ kind }: { kind: Kind }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [copied, setCopied] = useState(false);
  const { percent, setPercent } = useFakeProgress(phase === "processing");
  const config = KIND_CONFIG[kind];

  const run = async (file: File) => {
    setError(null);
    if (!isPdfFile(file)) {
      setPhase("error");
      setError("This isn't a PDF file.");
      return;
    }
    if (file.size === 0) {
      setPhase("error");
      setError("This file is empty.");
      return;
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      setPhase("error");
      setError(`This file is too large (max ${MAX_FILE_SIZE_BYTES / (1024 * 1024)} MB).`);
      return;
    }

    setFileName(file.name);
    setPhase("processing");
    if (downloadUrl) URL.revokeObjectURL(downloadUrl);
    setDownloadUrl(null);
    setResult(null);
    const startedAt = performance.now();

    try {
      const text =
        kind === "text"
          ? await (await import("@/engines/pdf/pdf-to-text")).pdfToText(file)
          : kind === "html"
            ? await (await import("@/engines/pdf/pdf-to-html")).pdfToHtml(file)
            : await (await import("@/engines/pdf/pdf-to-markdown")).pdfToMarkdown(file);
      const blob = new Blob([text], { type: config.mime });
      setResult(text);
      setDownloadUrl(URL.createObjectURL(blob));
      setPercent(100);
      await ensureMinDuration(startedAt);
      setPhase("success");
    } catch (err) {
      await ensureMinDuration(startedAt);
      setError(err instanceof Error ? err.message : "This PDF could not be converted.");
      setPhase("error");
    }
  };

  const startOver = () => {
    if (downloadUrl) URL.revokeObjectURL(downloadUrl);
    setFileName(null);
    setPhase("idle");
    setResult(null);
    setDownloadUrl(null);
    setError(null);
  };

  const copy = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const onDrop: React.DragEventHandler<HTMLDivElement> = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) run(file);
  };

  const outputName = fileName ? `${fileName.replace(/\.pdf$/i, "")}.${config.extension}` : `file.${config.extension}`;

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 rounded-3xl border border-border-decorative bg-surface p-5 sm:p-6">
      <div
        role="button"
        tabIndex={0}
        aria-label="Upload a PDF file"
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragOver(true);
        }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={onDrop}
        className={`flex cursor-pointer flex-col items-center gap-3 rounded-2xl border-2 border-dashed bg-surface p-8 text-center transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:p-10 ${
          isDragOver
            ? "scale-[1.01] border-primary bg-primary-soft shadow-[0_12px_32px_rgba(215,38,43,0.15)]"
            : "border-border-control hover:border-primary/60 hover:bg-primary-soft/20"
        }`}
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-soft text-primary">
          <Upload className="h-6 w-6" aria-hidden="true" />
        </span>
        <p className="font-heading text-lg font-semibold text-ink">
          {fileName ? "Drop another PDF to re-convert" : "Drag & drop your PDF file here"}
        </p>
        <p className="text-sm text-text-muted">or</p>
        <span className="pointer-events-none inline-flex h-12 items-center gap-2 rounded-[12px] bg-primary px-6 font-heading font-semibold text-white">
          <FolderOpen className="h-4 w-4" aria-hidden="true" />
          Choose File
        </span>
        <p className="text-xs text-text-muted">Supports: PDF &middot; up to {MAX_FILE_SIZE_BYTES / (1024 * 1024)} MB</p>
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf"
          className="sr-only"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) run(file);
            e.target.value = "";
          }}
        />
      </div>

      {phase === "error" && error && <p className="text-sm text-error">{error}</p>}

      {phase === "success" && result && (
        <>
          <label className="text-sm font-medium text-ink">Extracted {config.label}</label>
          <textarea
            readOnly
            value={result}
            rows={12}
            className="w-full rounded-[10px] border border-border-control bg-surface-raised p-3 font-mono text-sm text-ink"
            onFocus={(e) => e.currentTarget.select()}
          />
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={copy}
              className="inline-flex h-11 items-center gap-2 rounded-[12px] border border-border-control px-5 text-sm font-semibold text-ink transition-colors hover:bg-surface-raised"
            >
              {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
              {copied ? "Copied!" : "Copy result"}
            </button>
            {downloadUrl && <HoldDownloadButton href={downloadUrl} download={outputName} label={`Hold to download ${config.extension.toUpperCase()}`} />}
          </div>
        </>
      )}

      {fileName && (
        <button
          type="button"
          onClick={startOver}
          className="inline-flex h-11 w-fit items-center gap-2 rounded-[12px] border border-border-control px-5 text-sm font-semibold text-ink transition-colors hover:bg-surface-raised"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Start over
        </button>
      )}

      <ProgressOverlay open={phase === "processing"} percent={percent} title={`Extracting ${config.label}`} statusLine="Working..." />
    </div>
  );
}
