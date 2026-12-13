"use client";

import { useId, useRef, useState } from "react";
import { Check, Copy, FolderOpen, RotateCcw, Upload } from "lucide-react";
import { MAX_FILE_SIZE_BYTES } from "@/config/limits";
import ProgressOverlay, { ensureMinDuration } from "@/components/tools/converter/ProgressOverlay";

export default function ImageToTextWorkspace() {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [phase, setPhase] = useState<"idle" | "processing" | "success">("idle");
  const [percent, setPercent] = useState(0);
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);

  const addFile = (f: File) => {
    setError(null);
    setPhase("idle");
    setText("");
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
  };

  const startOver = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(null);
    setPreviewUrl(null);
    setError(null);
    setPhase("idle");
    setText("");
    setPercent(0);
  };

  const run = async () => {
    if (!file) return;
    setPhase("processing");
    setError(null);
    setPercent(0);
    const startedAt = performance.now();
    try {
      const { imageToText } = await import("@/engines/image/ocr");
      const result = await imageToText(file, setPercent);
      setPercent(100);
      await ensureMinDuration(startedAt);
      setText(result);
      setPhase("success");
    } catch (err) {
      await ensureMinDuration(startedAt);
      setError(err instanceof Error ? err.message : "This image could not be processed.");
      setPhase("idle");
    }
  };

  const copy = async () => {
    if (!text) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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

      {error && <p className="text-sm text-error">{error}</p>}

      <div className="flex flex-wrap items-center gap-3">
        {file && !error && phase !== "success" && (
          <button
            type="button"
            disabled={phase === "processing"}
            onClick={run}
            className="h-12 rounded-[12px] bg-primary px-6 font-heading font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            Extract Text
          </button>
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

      {phase === "success" && text && (
        <div>
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-ink">Extracted text</label>
            <button
              type="button"
              onClick={copy}
              className="flex h-9 items-center gap-1.5 rounded-lg border border-border-control px-3 text-sm text-text-muted transition-colors hover:border-primary hover:text-primary"
            >
              {copied ? <Check className="h-4 w-4 text-success" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <textarea
            readOnly
            value={text}
            rows={8}
            className="mt-2 w-full rounded-[10px] border border-border-control bg-surface-raised p-3 font-mono text-sm text-ink"
          />
        </div>
      )}

      <ProgressOverlay
        open={phase === "processing"}
        percent={percent}
        title="Reading text from your image"
        statusLine={percent > 0 ? `${percent}%` : "Starting..."}
      />
    </div>
  );
}
