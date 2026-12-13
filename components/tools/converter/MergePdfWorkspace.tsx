"use client";

import { useId, useRef, useState } from "react";
import { FolderOpen, GripVertical, RotateCcw, Upload, X } from "lucide-react";
import { MAX_FILES_PER_BATCH, MAX_FILE_SIZE_BYTES } from "@/config/limits";
import ProgressOverlay, { ensureMinDuration, useFakeProgress } from "@/components/tools/converter/ProgressOverlay";
import HoldDownloadButton from "@/components/tools/converter/HoldDownloadButton";

type FileItem = { id: string; file: File };

function uniqueId() {
  return Math.random().toString(36).slice(2);
}

function isPdfFile(file: File): boolean {
  return file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
}

export default function MergePdfWorkspace() {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [items, setItems] = useState<FileItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [phase, setPhase] = useState<"idle" | "processing" | "success">("idle");
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const { percent, setPercent } = useFakeProgress(phase === "processing");

  const addFiles = (fileList: FileList | File[]) => {
    setError(null);
    const incoming = Array.from(fileList);
    const room = MAX_FILES_PER_BATCH - items.length;
    const accepted = incoming.slice(0, Math.max(0, room));

    for (const file of accepted) {
      if (!isPdfFile(file)) {
        setError(`"${file.name}" isn't a PDF file.`);
        return;
      }
      if (file.size > MAX_FILE_SIZE_BYTES) {
        setError(`"${file.name}" is too large (max ${MAX_FILE_SIZE_BYTES / (1024 * 1024)} MB).`);
        return;
      }
    }

    setItems((prev) => [...prev, ...accepted.map((file) => ({ id: uniqueId(), file }))]);
    setPhase("idle");
  };

  const removeItem = (id: string) => setItems((prev) => prev.filter((item) => item.id !== id));

  const moveItem = (index: number, direction: -1 | 1) => {
    setItems((prev) => {
      const next = [...prev];
      const target = index + direction;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const startOver = () => {
    if (resultUrl) URL.revokeObjectURL(resultUrl);
    setItems([]);
    setError(null);
    setPhase("idle");
    setResultUrl(null);
  };

  const merge = async () => {
    if (items.length < 2) return;
    setPhase("processing");
    setError(null);
    const startedAt = performance.now();
    try {
      const { mergePdfs } = await import("@/engines/pdf/merge-pdf");
      const blob = await mergePdfs(items.map((item) => item.file));
      setPercent(100);
      await ensureMinDuration(startedAt);
      if (resultUrl) URL.revokeObjectURL(resultUrl);
      setResultUrl(URL.createObjectURL(blob));
      setPhase("success");
    } catch (err) {
      await ensureMinDuration(startedAt);
      setError(err instanceof Error ? err.message : "The PDFs could not be merged.");
      setPhase("idle");
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 rounded-3xl border border-border-decorative bg-surface p-5 sm:p-6">
      <div
        role="button"
        tabIndex={0}
        aria-label={`Add PDF files, up to ${MAX_FILES_PER_BATCH}`}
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
          if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files);
        }}
        className="flex cursor-pointer flex-col items-center gap-3 rounded-2xl border-2 border-dashed border-border-control bg-surface p-8 text-center transition-all duration-200 hover:border-primary/60 hover:bg-primary-soft/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:p-10"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-soft text-primary">
          <Upload className="h-6 w-6" aria-hidden="true" />
        </span>
        <p className="font-heading text-lg font-semibold text-ink">
          {items.length > 0 ? "Add more PDFs" : "Drag & drop your PDF files here"}
        </p>
        <p className="text-sm text-text-muted">or</p>
        <span className="pointer-events-none inline-flex h-12 items-center gap-2 rounded-[12px] bg-primary px-6 font-heading font-semibold text-white">
          <FolderOpen className="h-4 w-4" aria-hidden="true" />
          Choose Files
        </span>
        <p className="text-xs text-text-muted">
          Up to {MAX_FILES_PER_BATCH} PDFs, {MAX_FILE_SIZE_BYTES / (1024 * 1024)} MB each
        </p>
        <input
          id={inputId}
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          multiple
          className="sr-only"
          onChange={(e) => {
            if (e.target.files?.length) addFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {error && <p className="text-sm text-error">{error}</p>}

      {items.length > 0 && (
        <div>
          <p className="mb-2 text-sm font-medium text-ink">Order - drag with the arrows to rearrange</p>
          <ul className="flex flex-col gap-2">
            {items.map((item, index) => (
              <li key={item.id} className="flex items-center gap-3 rounded-xl border border-border-decorative bg-surface p-3">
                <GripVertical className="h-4 w-4 shrink-0 text-text-muted" aria-hidden="true" />
                <span className="min-w-0 flex-1 truncate text-sm font-medium text-ink">{item.file.name}</span>
                <button
                  type="button"
                  aria-label={`Move ${item.file.name} up`}
                  disabled={index === 0}
                  onClick={() => moveItem(index, -1)}
                  className="rounded-lg px-2 py-1 text-xs font-semibold text-text-muted hover:bg-surface-raised disabled:opacity-30"
                >
                  ↑
                </button>
                <button
                  type="button"
                  aria-label={`Move ${item.file.name} down`}
                  disabled={index === items.length - 1}
                  onClick={() => moveItem(index, 1)}
                  className="rounded-lg px-2 py-1 text-xs font-semibold text-text-muted hover:bg-surface-raised disabled:opacity-30"
                >
                  ↓
                </button>
                <button
                  type="button"
                  aria-label={`Remove ${item.file.name}`}
                  onClick={() => removeItem(item.id)}
                  className="rounded-full p-2 text-text-muted transition-colors hover:bg-surface-raised hover:text-ink"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        {phase !== "success" && items.length > 0 && (
          <button
            type="button"
            disabled={items.length < 2 || phase === "processing"}
            onClick={merge}
            className="h-12 rounded-[12px] bg-primary px-6 font-heading font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            Merge {items.length > 1 ? `${items.length} PDFs` : "PDFs"}
          </button>
        )}
        {phase === "success" && resultUrl && <HoldDownloadButton href={resultUrl} download="quicksort-merged.pdf" />}
        {items.length > 0 && (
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

      <ProgressOverlay open={phase === "processing"} percent={percent} title="Merging your PDFs" statusLine="Working..." />
    </div>
  );
}
