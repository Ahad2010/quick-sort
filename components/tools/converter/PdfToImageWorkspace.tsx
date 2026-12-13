"use client";

import { useEffect, useRef, useState } from "react";
import { FolderOpen, RotateCcw, Upload } from "lucide-react";
import { MAX_FILE_SIZE_BYTES } from "@/config/limits";
import ProgressOverlay, { ensureMinDuration, useFakeProgress } from "@/components/tools/converter/ProgressOverlay";
import HoldDownloadButton from "@/components/tools/converter/HoldDownloadButton";

type Phase = "idle" | "processing" | "success" | "error";
type PageResult = { pageNumber: number; url: string; name: string };

function isPdfFile(file: File): boolean {
  return file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
}

/** Shared workspace for PDF to JPG / PDF to PNG: one image per page, a ZIP when there's more than one. */
export default function PdfToImageWorkspace({ format }: { format: "jpg" | "png" }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [error, setError] = useState<string | null>(null);
  const [pages, setPages] = useState<PageResult[]>([]);
  const [zipUrl, setZipUrl] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const { percent, setPercent } = useFakeProgress(phase === "processing");
  const urlsRef = useRef<Set<string>>(new Set());

  useEffect(
    () => () => {
      urlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    },
    [],
  );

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
    setPages([]);
    setZipUrl(null);
    const startedAt = performance.now();

    try {
      const { pdfToImages } = await import("@/engines/pdf/pdf-to-image");
      const results = await pdfToImages(file, format);
      const base = file.name.replace(/\.pdf$/i, "");
      const pageResults: PageResult[] = results.map(({ blob, pageNumber }) => {
        const url = URL.createObjectURL(blob);
        urlsRef.current.add(url);
        return { pageNumber, url, name: `${base}-page-${pageNumber}.${format}` };
      });
      setPages(pageResults);

      if (pageResults.length > 1) {
        const { default: JSZip } = await import("jszip");
        const zip = new JSZip();
        for (const result of results) {
          zip.file(`${base}-page-${result.pageNumber}.${format}`, result.blob);
        }
        const zipBlob = await zip.generateAsync({ type: "blob" });
        const url = URL.createObjectURL(zipBlob);
        urlsRef.current.add(url);
        setZipUrl(url);
      }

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
    urlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    urlsRef.current.clear();
    setFileName(null);
    setPhase("idle");
    setPages([]);
    setZipUrl(null);
    setError(null);
  };

  const onDrop: React.DragEventHandler<HTMLDivElement> = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) run(file);
  };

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
          {fileName ? `Drop another PDF to re-convert` : "Drag & drop your PDF file here"}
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

      {phase === "success" && pages.length > 0 && (
        <>
          <div className="rounded-xl bg-success/10 px-4 py-3 text-sm text-success">
            Converted {pages.length} page{pages.length > 1 ? "s" : ""} to {format.toUpperCase()}.
          </div>
          <ul className="flex flex-col gap-3">
            {pages.map((page) => (
              <li key={page.pageNumber} className="flex items-center gap-4 rounded-xl border border-border-decorative bg-surface p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={page.url} alt="" width={56} height={56} className="h-14 w-14 shrink-0 rounded-lg object-cover" />
                <p className="min-w-0 flex-1 truncate text-sm font-medium text-ink">{page.name}</p>
                <HoldDownloadButton href={page.url} download={page.name} size="sm" />
              </li>
            ))}
          </ul>
          {zipUrl && <HoldDownloadButton href={zipUrl} download="quicksort-pages.zip" label="Hold to download ZIP" />}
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

      <ProgressOverlay open={phase === "processing"} percent={percent} title={`Converting to ${format.toUpperCase()}`} statusLine="Working..." />
    </div>
  );
}
