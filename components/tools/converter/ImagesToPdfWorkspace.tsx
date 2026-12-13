"use client";

import { useId, useRef, useState } from "react";
import { FolderOpen, RotateCcw, Upload, X } from "lucide-react";
import { MAX_FILES_PER_BATCH, MAX_FILE_SIZE_BYTES } from "@/config/limits";
import { detectRealFormat } from "@/engines/image/convert";
import ProgressOverlay, { ensureMinDuration, useFakeProgress } from "@/components/tools/converter/ProgressOverlay";
import HoldDownloadButton from "@/components/tools/converter/HoldDownloadButton";

type Phase = "idle" | "processing" | "success";

function uniqueId() {
  return Math.random().toString(36).slice(2);
}

/**
 * Combines up to MAX_FILES_PER_BATCH images into one multi-page PDF, one
 * image per page in the order they were added. Shared by jpg-to-pdf,
 * png-to-pdf, and image-to-pdf - only the accepted file-type hint differs.
 */
export default function ImagesToPdfWorkspace({ acceptHint }: { acceptHint: string }) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [files, setFiles] = useState<{ id: string; file: File; previewUrl: string }[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [pdfSize, setPdfSize] = useState<number | null>(null);
  const { percent, setPercent } = useFakeProgress(phase === "processing");

  const addFiles = async (incoming: FileList | File[]) => {
    setError(null);
    const list = Array.from(incoming);
    if (files.length + list.length > MAX_FILES_PER_BATCH) {
      setError(`You can add up to ${MAX_FILES_PER_BATCH} images at a time.`);
      return;
    }
    const next: { id: string; file: File; previewUrl: string }[] = [];
    for (const file of list) {
      if (file.size === 0) {
        setError(`"${file.name}" is empty.`);
        continue;
      }
      if (file.size > MAX_FILE_SIZE_BYTES) {
        setError(`"${file.name}" is too large (max ${MAX_FILE_SIZE_BYTES / (1024 * 1024)} MB).`);
        continue;
      }
      const detected = await detectRealFormat(file);
      if (!detected || detected === "pdf") {
        setError(`"${file.name}" doesn't look like a supported image file.`);
        continue;
      }
      next.push({ id: uniqueId(), file, previewUrl: URL.createObjectURL(file) });
    }
    setFiles((prev) => [...prev, ...next]);
  };

  const removeFile = (id: string) => {
    setFiles((prev) => {
      const target = prev.find((f) => f.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((f) => f.id !== id);
    });
  };

  const startOver = () => {
    files.forEach((f) => URL.revokeObjectURL(f.previewUrl));
    if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    setFiles([]);
    setPdfUrl(null);
    setPdfSize(null);
    setError(null);
    setPhase("idle");
  };

  const convert = async () => {
    if (files.length === 0) return;
    setPhase("processing");
    setError(null);
    const startedAt = performance.now();
    try {
      const { imagesToPdf } = await import("@/engines/pdf/images-to-pdf");
      const blob = await imagesToPdf(files.map((f) => f.file));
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

  if (phase === "success" && pdfUrl) {
    return (
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-4 rounded-3xl border border-border-decorative bg-surface p-6 text-center sm:p-8">
        <p className="font-heading text-lg font-semibold text-ink">
          Your PDF is ready - {files.length} page{files.length === 1 ? "" : "s"}
        </p>
        <p className="text-sm text-text-muted">{((pdfSize ?? 0) / 1024).toFixed(0)} KB</p>
        <HoldDownloadButton href={pdfUrl} download="quicksort-images.pdf" label="Hold to download PDF" />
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
      <div
        role="button"
        tabIndex={0}
        aria-label="Add image files"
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
        onDrop={(e) => {
          e.preventDefault();
          setIsDragOver(false);
          if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files);
        }}
        className={`flex cursor-pointer flex-col items-center gap-3 rounded-2xl border-2 border-dashed bg-surface p-8 text-center transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:p-10 ${
          isDragOver
            ? "scale-[1.01] border-primary bg-primary-soft shadow-[0_12px_32px_rgba(215,38,43,0.15)]"
            : "border-border-control hover:border-primary/60 hover:bg-primary-soft/20"
        }`}
      >
        <span
          className={`flex h-12 w-12 items-center justify-center rounded-full ${isDragOver ? "bg-primary text-white" : "bg-primary-soft text-primary"}`}
        >
          <Upload className="h-6 w-6" aria-hidden="true" />
        </span>
        <p className="font-heading text-lg font-semibold text-ink">Drag &amp; drop your {acceptHint} files here</p>
        <p className="text-sm text-text-muted">or</p>
        <span className="pointer-events-none inline-flex h-12 items-center gap-2 rounded-[12px] bg-primary px-6 font-heading font-semibold text-white">
          <FolderOpen className="h-4 w-4" aria-hidden="true" />
          Choose File
        </span>
        <p className="text-xs text-text-muted">
          Supports: {acceptHint} files · up to {MAX_FILES_PER_BATCH} at a time, {MAX_FILE_SIZE_BYTES / (1024 * 1024)} MB
          each
        </p>
        <input
          ref={inputRef}
          id={inputId}
          type="file"
          accept="image/*"
          multiple
          className="sr-only"
          onChange={(e) => {
            if (e.target.files?.length) addFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {error && <p className="text-sm text-error">{error}</p>}

      {files.length > 0 && (
        <>
          <ul className="flex flex-col gap-2">
            {files.map((item, index) => (
              <li
                key={item.id}
                className="flex items-center gap-3 rounded-xl border border-border-decorative bg-surface p-3"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-soft text-xs font-bold text-primary">
                  {index + 1}
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.previewUrl}
                  alt=""
                  width={40}
                  height={40}
                  className="h-10 w-10 shrink-0 rounded-lg object-cover"
                />
                <p className="min-w-0 flex-1 truncate text-sm text-ink">{item.file.name}</p>
                <button
                  type="button"
                  aria-label={`Remove ${item.file.name}`}
                  onClick={() => removeFile(item.id)}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-text-muted transition-colors hover:bg-surface-raised hover:text-error"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={phase === "processing"}
              onClick={convert}
              className="h-12 rounded-[12px] bg-primary px-8 font-heading font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
            >
              {phase === "processing"
                ? "Converting..."
                : `Convert ${files.length} image${files.length === 1 ? "" : "s"} to PDF`}
            </button>
            <button
              type="button"
              onClick={startOver}
              className="inline-flex h-12 items-center gap-2 rounded-[12px] border border-border-control px-6 font-heading font-semibold text-ink transition-colors hover:bg-surface-raised"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Start over
            </button>
          </div>
        </>
      )}

      <ProgressOverlay
        open={phase === "processing"}
        percent={percent}
        title="Converting your images"
        statusLine={percent >= 100 ? "Done!" : "Working..."}
      />
    </div>
  );
}
