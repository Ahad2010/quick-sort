"use client";

import { useId, useRef, useState } from "react";
import { FolderOpen, RotateCcw, Upload } from "lucide-react";
import { MAX_FILE_SIZE_BYTES } from "@/config/limits";
import ProgressOverlay, { ensureMinDuration, useFakeProgress } from "@/components/tools/converter/ProgressOverlay";
import HoldDownloadButton from "@/components/tools/converter/HoldDownloadButton";

type PageResult = { pageNumber: number; url: string; name: string };

function isPdfFile(file: File): boolean {
  return file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
}

export default function SplitPdfWorkspace() {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [phase, setPhase] = useState<"idle" | "processing" | "success">("idle");
  const [pages, setPages] = useState<PageResult[]>([]);
  const [zipUrl, setZipUrl] = useState<string | null>(null);
  const { percent, setPercent } = useFakeProgress(phase === "processing");

  const addFile = (f: File) => {
    setError(null);
    if (f.size === 0) {
      setError("This file is empty.");
      return;
    }
    if (f.size > MAX_FILE_SIZE_BYTES) {
      setError(`This file is too large (max ${MAX_FILE_SIZE_BYTES / (1024 * 1024)} MB).`);
      return;
    }
    if (!isPdfFile(f)) {
      setError("This isn't a PDF file.");
      return;
    }
    setFile(f);
    setPhase("idle");
  };

  const startOver = () => {
    pages.forEach((p) => URL.revokeObjectURL(p.url));
    if (zipUrl) URL.revokeObjectURL(zipUrl);
    setFile(null);
    setError(null);
    setPhase("idle");
    setPages([]);
    setZipUrl(null);
  };

  const split = async () => {
    if (!file) return;
    setPhase("processing");
    setError(null);
    const startedAt = performance.now();
    try {
      const { splitPdf } = await import("@/engines/pdf/split-pdf");
      const results = await splitPdf(file);
      const pageResults = results.map((r) => ({
        pageNumber: r.pageNumber,
        url: URL.createObjectURL(r.blob),
        name: `page-${r.pageNumber}.pdf`,
      }));
      const { default: JSZip } = await import("jszip");
      const zip = new JSZip();
      for (const r of results) zip.file(`page-${r.pageNumber}.pdf`, r.blob);
      const zipBlob = await zip.generateAsync({ type: "blob" });
      setPercent(100);
      await ensureMinDuration(startedAt);
      setPages(pageResults);
      setZipUrl(URL.createObjectURL(zipBlob));
      setPhase("success");
    } catch (err) {
      await ensureMinDuration(startedAt);
      setError(err instanceof Error ? err.message : "This PDF could not be split.");
      setPhase("idle");
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 rounded-3xl border border-border-decorative bg-surface p-5 sm:p-6">
      <div
        role="button"
        tabIndex={0}
        aria-label="Add a PDF file"
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          if (e.dataTransfer.files.length) addFile(e.dataTransfer.files[0]);
        }}
        className="flex cursor-pointer flex-col items-center gap-3 rounded-2xl border-2 border-dashed border-border-control bg-surface p-8 text-center transition-all duration-200 hover:border-primary/60 hover:bg-primary-soft/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:p-10"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-soft text-primary">
          <Upload className="h-6 w-6" aria-hidden="true" />
        </span>
        <p className="font-heading text-lg font-semibold text-ink">
          {file ? "Choose a different PDF" : "Drag & drop your PDF file here"}
        </p>
        <p className="text-sm text-text-muted">or</p>
        <span className="pointer-events-none inline-flex h-12 items-center gap-2 rounded-[12px] bg-primary px-6 font-heading font-semibold text-white">
          <FolderOpen className="h-4 w-4" aria-hidden="true" />
          Choose File
        </span>
        <p className="text-xs text-text-muted">Up to {MAX_FILE_SIZE_BYTES / (1024 * 1024)} MB</p>
        <input
          id={inputId}
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          className="sr-only"
          onChange={(e) => {
            if (e.target.files?.length) addFile(e.target.files[0]);
            e.target.value = "";
          }}
        />
      </div>

      {file && !error && <p className="text-sm text-text-muted">{file.name}</p>}
      {error && <p className="text-sm text-error">{error}</p>}

      <div className="flex flex-wrap items-center gap-3">
        {file && !error && phase !== "success" && (
          <button
            type="button"
            disabled={phase === "processing"}
            onClick={split}
            className="h-12 rounded-[12px] bg-primary px-6 font-heading font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            Split PDF
          </button>
        )}
        {phase === "success" && zipUrl && <HoldDownloadButton href={zipUrl} download="split-pages.zip" label="Hold to download ZIP" />}
        {(file || error) && (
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

      {phase === "success" && pages.length > 0 && (
        <ul className="flex flex-col gap-2">
          {pages.map((p) => (
            <li key={p.pageNumber} className="flex items-center justify-between gap-3 rounded-xl border border-border-decorative bg-surface p-3">
              <span className="text-sm font-medium text-ink">Page {p.pageNumber}</span>
              <HoldDownloadButton href={p.url} download={p.name} size="sm" />
            </li>
          ))}
        </ul>
      )}

      <ProgressOverlay open={phase === "processing"} percent={percent} title="Splitting your PDF" statusLine="Working..." />
    </div>
  );
}
