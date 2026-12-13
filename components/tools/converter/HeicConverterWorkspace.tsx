"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Check, FolderOpen, RotateCcw, Upload, X } from "lucide-react";
import { MAX_FILES_PER_BATCH, MAX_FILE_SIZE_BYTES } from "@/config/limits";
import { isHeicFile } from "@/engines/image/heic-convert";
import ProgressOverlay, { ensureMinDuration } from "@/components/tools/converter/ProgressOverlay";
import HoldDownloadButton from "@/components/tools/converter/HoldDownloadButton";

type RelatedTool = { slug: string; name: string };
type Phase = "idle" | "processing" | "success";

type FileItem = {
  id: string;
  file: File;
  status: "ready" | "done" | "error";
  error?: string;
  resultBlob?: Blob;
  resultUrl?: string;
  resultName?: string;
};

function uniqueId() {
  return Math.random().toString(36).slice(2);
}

function formatKb(bytes: number): string {
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

function outputName(originalName: string, toFormat: "jpg" | "png"): string {
  const lastDot = originalName.lastIndexOf(".");
  const base = (lastDot > 0 ? originalName.slice(0, lastDot) : originalName)
    .replace(/[\\/:*?"<>|]+/g, "-")
    .trim();
  return `${base || "image"}.${toFormat}`;
}

function dedupeNames(items: FileItem[]): Map<string, string> {
  const seen = new Map<string, number>();
  const names = new Map<string, string>();
  for (const item of items) {
    const base = item.resultName ?? "file";
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    if (count === 0) {
      names.set(item.id, base);
    } else {
      const dot = base.lastIndexOf(".");
      const stem = dot > 0 ? base.slice(0, dot) : base;
      const ext = dot > 0 ? base.slice(dot) : "";
      names.set(item.id, `${stem} (${count})${ext}`);
    }
  }
  return names;
}

export default function HeicConverterWorkspace({
  to,
  relatedTools,
}: {
  to: "jpg" | "png";
  relatedTools: RelatedTool[];
}) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  const [items, setItems] = useState<FileItem[]>([]);
  const [phase, setPhase] = useState<Phase>("idle");
  const [isDragOver, setIsDragOver] = useState(false);
  const [progress, setProgress] = useState({ done: 0, total: 0 });
  const [notice, setNotice] = useState<string | null>(null);
  const [zipUrl, setZipUrl] = useState<string | null>(null);
  const [zipPreparing, setZipPreparing] = useState(false);

  const cancelRef = useRef(false);
  const urlsRef = useRef<Set<string>>(new Set());
  const percent = progress.total > 0 ? Math.round((progress.done / progress.total) * 100) : 0;

  useEffect(
    () => () => {
      urlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    },
    [],
  );

  const trackUrl = (url: string) => {
    urlsRef.current.add(url);
    return url;
  };

  const addFiles = (fileList: FileList | File[]) => {
    const incoming = Array.from(fileList);
    const room = MAX_FILES_PER_BATCH - items.length;
    const accepted = incoming.slice(0, Math.max(0, room));
    if (incoming.length > accepted.length) {
      setNotice(
        `Only ${MAX_FILES_PER_BATCH} files per batch are allowed, so ${incoming.length - accepted.length} file(s) were not added.`,
      );
    } else {
      setNotice(null);
    }

    const next: FileItem[] = accepted.map((file) => {
      let error: string | undefined;
      if (file.size === 0) {
        error = "This file is empty.";
      } else if (file.size > MAX_FILE_SIZE_BYTES) {
        error = `This file is too large (max ${MAX_FILE_SIZE_BYTES / (1024 * 1024)} MB).`;
      } else if (!isHeicFile(file)) {
        error = "This isn't a HEIC/HEIF file.";
      }
      return { id: uniqueId(), file, status: error ? "error" : "ready", error };
    });

    if (next.length > 0) {
      setItems((prev) => [...prev, ...next]);
      setPhase("idle");
    }
  };

  const removeItem = (id: string) => setItems((prev) => prev.filter((item) => item.id !== id));

  const startOver = () => {
    urlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    urlsRef.current.clear();
    setItems([]);
    setPhase("idle");
    setProgress({ done: 0, total: 0 });
    setNotice(null);
    setZipUrl(null);
  };

  const readyCount = items.filter((item) => item.status === "ready").length;
  const doneItems = useMemo(() => items.filter((item) => item.status === "done"), [items]);

  const convert = async () => {
    const toRun = items.filter((item) => item.status === "ready");
    if (toRun.length === 0) return;

    cancelRef.current = false;
    setPhase("processing");
    setProgress({ done: 0, total: toRun.length });
    let succeeded = 0;
    const startedAt = performance.now();

    const { convertHeic } = await import("@/engines/image/heic-convert");

    for (const item of toRun) {
      if (cancelRef.current) break;
      try {
        const blob = await convertHeic(item.file, to);
        const resultName = outputName(item.file.name, to);
        setItems((prev) =>
          prev.map((entry) =>
            entry.id === item.id
              ? { ...entry, status: "done", resultBlob: blob, resultUrl: trackUrl(URL.createObjectURL(blob)), resultName }
              : entry,
          ),
        );
        succeeded += 1;
      } catch (err) {
        setItems((prev) =>
          prev.map((entry) =>
            entry.id === item.id
              ? { ...entry, status: "error", error: err instanceof Error ? err.message : "Conversion failed." }
              : entry,
          ),
        );
      } finally {
        setProgress((prev) => ({ ...prev, done: prev.done + 1 }));
      }
    }

    await ensureMinDuration(startedAt);
    setPhase(cancelRef.current || succeeded === 0 ? "idle" : "success");
  };

  const cancel = () => {
    cancelRef.current = true;
  };

  useEffect(() => {
    if (phase !== "success" || doneItems.length < 2 || zipUrl) return;
    let cancelled = false;
    setZipPreparing(true);
    (async () => {
      const { default: JSZip } = await import("jszip");
      const zip = new JSZip();
      const names = dedupeNames(doneItems);
      for (const item of doneItems) {
        if (item.resultBlob) zip.file(names.get(item.id) ?? "file", item.resultBlob);
      }
      const blob = await zip.generateAsync({ type: "blob" });
      if (!cancelled) {
        setZipUrl(trackUrl(URL.createObjectURL(blob)));
        setZipPreparing(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [phase, doneItems, zipUrl]);

  const onDrop: React.DragEventHandler<HTMLDivElement> = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files);
  };

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 rounded-3xl border border-border-decorative bg-surface p-5 sm:p-6">
      <div
        role="button"
        tabIndex={0}
        aria-label={`Add HEIC files, up to ${MAX_FILES_PER_BATCH}`}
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
        <span
          className={`flex h-12 w-12 items-center justify-center rounded-full transition-colors ${
            isDragOver ? "bg-primary text-white" : "bg-primary-soft text-primary"
          }`}
        >
          <Upload className="h-6 w-6" aria-hidden="true" />
        </span>
        <p className="font-heading text-lg font-semibold text-ink">
          {items.length > 0 ? "Add more HEIC files" : "Drag & drop your HEIC files here"}
        </p>
        <p className="text-sm text-text-muted">or</p>
        <span className="pointer-events-none inline-flex h-12 items-center gap-2 rounded-[12px] bg-primary px-6 font-heading font-semibold text-white">
          <FolderOpen className="h-4 w-4" aria-hidden="true" />
          Choose File
        </span>
        <p className="text-xs text-text-muted">
          Supports: HEIC/HEIF files &middot; up to {MAX_FILES_PER_BATCH} at a time,{" "}
          {MAX_FILE_SIZE_BYTES / (1024 * 1024)} MB each
        </p>
        <input
          id={inputId}
          ref={inputRef}
          type="file"
          accept="image/heic,image/heif,.heic,.heif"
          multiple
          className="sr-only"
          onChange={(e) => {
            if (e.target.files?.length) addFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {notice && <p className="text-sm text-warning">{notice}</p>}

      {items.length > 0 && (
        <ul className="flex flex-col gap-3">
          {items.map((item) => (
            <li key={item.id} className="flex items-center gap-4 rounded-xl border border-border-decorative bg-surface p-3">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink">{item.resultName ?? item.file.name}</p>
                {item.status === "error" ? (
                  <p className="text-sm text-error">{item.error}</p>
                ) : item.status === "done" ? (
                  <p className="text-sm text-text-muted">
                    {formatKb(item.file.size)} &rarr; <strong className="text-ink">{formatKb(item.resultBlob!.size)}</strong>
                  </p>
                ) : (
                  <p className="text-sm text-text-muted">{formatKb(item.file.size)} - Ready to convert</p>
                )}
              </div>
              {item.status === "done" && item.resultUrl && (
                <HoldDownloadButton href={item.resultUrl} download={item.resultName ?? "file"} size="sm" />
              )}
              <button
                type="button"
                aria-label={`Remove ${item.file.name}`}
                onClick={() => removeItem(item.id)}
                className="shrink-0 rounded-full p-2 text-text-muted transition-colors hover:bg-surface-raised hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="flex flex-wrap items-center gap-3">
        {phase !== "success" && items.length > 0 && (
          <button
            type="button"
            disabled={readyCount === 0 || phase === "processing"}
            onClick={convert}
            className="h-12 flex-1 rounded-[12px] bg-primary px-6 font-heading font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none sm:px-8"
          >
            Convert {readyCount > 0 ? `${readyCount} image${readyCount > 1 ? "s" : ""}` : ""}
          </button>
        )}

        {phase === "success" &&
          (doneItems.length > 1 ? (
            zipUrl ? (
              <HoldDownloadButton href={zipUrl} download="quicksort-files.zip" label="Hold to download ZIP" />
            ) : (
              <span className="inline-flex h-12 items-center gap-2 px-6 text-text-muted">
                {zipPreparing ? "Preparing ZIP..." : "Preparing download..."}
              </span>
            )
          ) : null)}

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

      {phase === "success" && relatedTools.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-text-muted">Next:</span>
          {relatedTools.map((related) => (
            <Link
              key={related.slug}
              href={`/${related.slug}/`}
              className="rounded-full border border-border-decorative bg-surface px-3 py-1 text-sm text-ink transition-colors hover:border-primary hover:text-primary"
            >
              {related.name}
            </Link>
          ))}
        </div>
      )}

      <ProgressOverlay
        open={phase === "processing"}
        percent={percent}
        title="Converting your HEIC photos"
        statusLine={`${progress.done} of ${progress.total}`}
        onCancel={cancel}
      />

      {phase === "success" && (
        <div className="flex items-center justify-center gap-2 text-success" aria-hidden="true">
          <Check className="h-5 w-5" />
        </div>
      )}
    </div>
  );
}
