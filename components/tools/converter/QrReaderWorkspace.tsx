"use client";

import { useRef, useState } from "react";
import { Copy, Check, FolderOpen, RotateCcw, Upload } from "lucide-react";
import { readQrFromFile } from "@/engines/image/qr-reader";
import { MAX_FILE_SIZE_BYTES } from "@/config/limits";
import ProgressOverlay, { ensureMinDuration, useFakeProgress } from "@/components/tools/converter/ProgressOverlay";

type Phase = "idle" | "processing" | "done" | "error";

const isUrl = (text: string) => /^https?:\/\//i.test(text.trim());

export default function QrReaderWorkspace() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [copied, setCopied] = useState(false);
  const { percent, setPercent } = useFakeProgress(phase === "processing");

  const run = async (file: File) => {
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
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(URL.createObjectURL(file));
    setPhase("processing");
    setError(null);
    setResult(null);
    const startedAt = performance.now();
    try {
      const text = await readQrFromFile(file);
      setPercent(100);
      await ensureMinDuration(startedAt);
      setResult(text);
      setPhase("done");
    } catch (err) {
      await ensureMinDuration(startedAt);
      setError(err instanceof Error ? err.message : "Could not read a QR code from this image.");
      setPhase("error");
    }
  };

  const onDrop: React.DragEventHandler<HTMLDivElement> = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) run(file);
  };

  const startOver = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setPhase("idle");
    setResult(null);
    setError(null);
  };

  const copy = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 rounded-3xl border border-border-decorative bg-surface p-5 sm:p-6">
      <div
        role="button"
        tabIndex={0}
        aria-label="Upload an image containing a QR code"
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
        {previewUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={previewUrl} alt="" width={120} height={120} className="h-28 w-28 rounded-lg object-contain" />
        ) : (
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-soft text-primary">
            <Upload className="h-6 w-6" aria-hidden="true" />
          </span>
        )}
        <p className="font-heading text-lg font-semibold text-ink">
          {previewUrl ? "Drop another image to re-scan" : "Drag & drop an image with a QR code"}
        </p>
        <p className="text-sm text-text-muted">or</p>
        <span className="pointer-events-none inline-flex h-12 items-center gap-2 rounded-[12px] bg-primary px-6 font-heading font-semibold text-white">
          <FolderOpen className="h-4 w-4" aria-hidden="true" />
          Choose File
        </span>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) run(file);
            e.target.value = "";
          }}
        />
      </div>

      {phase === "error" && error && <p className="text-sm text-error">{error}</p>}

      {phase === "done" && result && (
        <div className="flex flex-col gap-2 rounded-2xl border border-border-decorative bg-surface-raised p-4">
          <span className="text-sm font-medium text-ink">Decoded content</span>
          <p className="break-words font-mono text-sm text-ink">
            {isUrl(result) ? (
              <a href={result} target="_blank" rel="noopener noreferrer" className="text-primary underline">
                {result}
              </a>
            ) : (
              result
            )}
          </p>
          <button
            type="button"
            onClick={copy}
            className="mt-1 inline-flex h-10 w-fit items-center gap-2 rounded-[10px] bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
          >
            {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
            {copied ? "Copied!" : "Copy result"}
          </button>
        </div>
      )}

      {previewUrl && (
        <button
          type="button"
          onClick={startOver}
          className="inline-flex h-11 w-fit items-center gap-2 rounded-[12px] border border-border-control px-5 text-sm font-semibold text-ink transition-colors hover:bg-surface-raised"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Start over
        </button>
      )}

      <ProgressOverlay open={phase === "processing"} percent={percent} title="Reading QR code" statusLine="Working..." />
    </div>
  );
}
