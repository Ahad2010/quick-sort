"use client";

import { useId, useRef, useState } from "react";
import { FolderOpen, RotateCcw, Upload } from "lucide-react";
import { MAX_FILE_SIZE_BYTES } from "@/config/limits";
import type { CompressFormat } from "@/engines/image/compress";
import ProgressOverlay, { ensureMinDuration, useFakeProgress } from "@/components/tools/converter/ProgressOverlay";
import HoldDownloadButton from "@/components/tools/converter/HoldDownloadButton";

function formatKb(bytes: number): string {
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export default function ImageCompressorWorkspace() {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [phase, setPhase] = useState<"idle" | "processing" | "success">("idle");
  const [format, setFormat] = useState<CompressFormat>("jpg");
  const [quality, setQuality] = useState(0.7);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [resultSize, setResultSize] = useState<number | null>(null);
  const { percent, setPercent } = useFakeProgress(phase === "processing");

  const addFile = (f: File) => {
    setError(null);
    setPhase("idle");
    if (f.size === 0) {
      setError("This file is empty.");
      return;
    }
    if (f.size > MAX_FILE_SIZE_BYTES) {
      setError(`This file is too large (max ${MAX_FILE_SIZE_BYTES / (1024 * 1024)} MB).`);
      return;
    }
    if (!f.type.startsWith("image/")) {
      setError("This isn't an image file.");
      return;
    }
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(f);
    setPreviewUrl(URL.createObjectURL(f));
    setResultUrl(null);
  };

  const startOver = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    if (resultUrl) URL.revokeObjectURL(resultUrl);
    setFile(null);
    setPreviewUrl(null);
    setError(null);
    setPhase("idle");
    setResultUrl(null);
    setResultSize(null);
  };

  const compress = async () => {
    if (!file) return;
    setPhase("processing");
    setError(null);
    const startedAt = performance.now();
    try {
      const { compressImage } = await import("@/engines/image/compress");
      const blob = await compressImage(file, format, quality);
      setPercent(100);
      await ensureMinDuration(startedAt);
      if (resultUrl) URL.revokeObjectURL(resultUrl);
      setResultUrl(URL.createObjectURL(blob));
      setResultSize(blob.size);
      setPhase("success");
    } catch (err) {
      await ensureMinDuration(startedAt);
      setError(err instanceof Error ? err.message : "This image could not be compressed.");
      setPhase("idle");
    }
  };

  const savedPercent =
    resultSize !== null && file ? Math.round(((file.size - resultSize) / file.size) * 100) : null;

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 rounded-3xl border border-border-decorative bg-surface p-5 sm:p-6">
      <div
        role="button"
        tabIndex={0}
        aria-label="Add an image"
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
        {previewUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={previewUrl} alt="" className="max-h-48 rounded-lg object-contain" />
        ) : (
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-soft text-primary">
            <Upload className="h-6 w-6" aria-hidden="true" />
          </span>
        )}
        <p className="font-heading text-lg font-semibold text-ink">
          {file ? "Choose a different image" : "Drag & drop your image here"}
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
          accept="image/*"
          className="sr-only"
          onChange={(e) => {
            if (e.target.files?.length) addFile(e.target.files[0]);
            e.target.value = "";
          }}
        />
      </div>

      {file && !error && <p className="text-sm text-text-muted">{file.name} - {formatKb(file.size)}</p>}
      {error && <p className="text-sm text-error">{error}</p>}

      {file && !error && (
        <div className="rounded-2xl border border-border-decorative bg-surface-raised p-4">
          <div className="flex items-center justify-between">
            <label htmlFor={`${inputId}-format`} className="text-sm font-medium text-ink">
              Output format
            </label>
            <select
              id={`${inputId}-format`}
              value={format}
              onChange={(e) => setFormat(e.target.value as CompressFormat)}
              className="h-9 rounded-md border-0 bg-primary-soft px-2 text-sm font-semibold text-primary"
            >
              <option value="jpg">JPG</option>
              <option value="webp">WEBP</option>
            </select>
          </div>
          <div className="mt-3">
            <label htmlFor={`${inputId}-quality`} className="text-sm font-medium text-ink">
              Quality: {Math.round(quality * 100)}%
            </label>
            <input
              id={`${inputId}-quality`}
              type="range"
              min={0.1}
              max={0.95}
              step={0.05}
              value={quality}
              onChange={(e) => setQuality(Number(e.target.value))}
              className="mt-2 w-full"
            />
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        {file && !error && phase !== "success" && (
          <button
            type="button"
            disabled={phase === "processing"}
            onClick={compress}
            className="h-12 rounded-[12px] bg-primary px-6 font-heading font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            Compress
          </button>
        )}
        {phase === "success" && resultUrl && (
          <HoldDownloadButton href={resultUrl} download={`quicksort-compressed.${format}`} />
        )}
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

      {phase === "success" && resultSize !== null && file && (
        <div className="rounded-xl bg-success/10 px-4 py-3 text-sm text-success">
          {formatKb(file.size)} &rarr; <strong>{formatKb(resultSize)}</strong>
          {savedPercent !== null && savedPercent > 0 && <> ({savedPercent}% smaller)</>}
        </div>
      )}

      <ProgressOverlay open={phase === "processing"} percent={percent} title="Compressing your image" statusLine="Working..." />
    </div>
  );
}
