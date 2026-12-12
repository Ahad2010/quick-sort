"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Download, RotateCcw, Upload, X } from "lucide-react";
import { MAX_FILES_PER_BATCH, MAX_FILE_SIZE_BYTES } from "@/config/limits";

type FileItem = {
  id: string;
  file: File;
  previewUrl: string;
  status: "ready" | "done" | "error";
  error?: string;
  resultBlob?: Blob;
  resultUrl?: string;
  resultName?: string;
};

type RelatedTool = { slug: string; name: string };

type Phase = "idle" | "processing" | "success";

function uniqueId() {
  return Math.random().toString(36).slice(2);
}

function outputName(originalName: string, extension: string): string {
  const lastDot = originalName.lastIndexOf(".");
  const base = (lastDot > 0 ? originalName.slice(0, lastDot) : originalName)
    .replace(/[\\/:*?"<>|]+/g, "-")
    .trim();
  return `${base || "image"}.${extension}`;
}

function ProgressRing({ percent }: { percent: number }) {
  return (
    <div className="relative h-28 w-28 shrink-0">
      <div
        className="absolute inset-0 rounded-full transition-[background]"
        style={{
          background: `conic-gradient(var(--color-primary) ${percent * 3.6}deg, var(--color-border-decorative) 0deg)`,
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-[7px] flex items-center justify-center rounded-full bg-surface">
        <span className="font-heading text-xl font-bold text-ink">{percent}%</span>
      </div>
    </div>
  );
}

/**
 * A simpler sibling of ConverterWorkspace for tools with one fixed output
 * format and no "Convert to" choice (ICO, 300 DPI PNG) - same drop zone,
 * progress modal and per-file result pattern, without the format picker.
 */
export default function SimpleImageToFileWorkspace({
  kind,
  outputExtension,
  dropLabel,
  buttonLabel,
  relatedTools,
}: {
  kind: "image-to-ico" | "image-to-300-dpi";
  outputExtension: string;
  dropLabel: string;
  buttonLabel: string;
  relatedTools: RelatedTool[];
}) {
  const convert = async (file: File): Promise<Blob> =>
    kind === "image-to-ico"
      ? (await import("@/engines/image/to-ico")).imageToIco(file)
      : (await import("@/engines/image/png-dpi")).imageTo300DpiPng(file);
  const inputRef = useRef<HTMLInputElement>(null);
  const reducedMotion = useReducedMotion();

  const [items, setItems] = useState<FileItem[]>([]);
  const [phase, setPhase] = useState<Phase>("idle");
  const [isDragOver, setIsDragOver] = useState(false);
  const [progress, setProgress] = useState({ done: 0, total: 0 });
  const [notice, setNotice] = useState<string | null>(null);

  const cancelRef = useRef(false);
  const urlsRef = useRef<Set<string>>(new Set());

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
        `Only ${MAX_FILES_PER_BATCH} files per batch are allowed, so ${
          incoming.length - accepted.length
        } file(s) were not added.`,
      );
    } else {
      setNotice(null);
    }

    const next: FileItem[] = accepted.map((file) => {
      let error: string | null = null;
      if (file.size === 0) error = "This file is empty.";
      else if (file.size > MAX_FILE_SIZE_BYTES) {
        error = `This file is too large (max ${MAX_FILE_SIZE_BYTES / (1024 * 1024)} MB).`;
      } else if (!file.type.startsWith("image/")) {
        error = "This isn't an image file.";
      }
      return {
        id: uniqueId(),
        file,
        previewUrl: trackUrl(URL.createObjectURL(file)),
        status: error ? "error" : "ready",
        error: error ?? undefined,
      };
    });

    if (next.length > 0) {
      setItems((prev) => [...prev, ...next]);
      setPhase("idle");
    }
  };

  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const files = Array.from(e.clipboardData?.items ?? [])
        .filter((it) => it.kind === "file" && it.type.startsWith("image/"))
        .map((it) => it.getAsFile())
        .filter((f): f is File => !!f);
      if (files.length) addFiles(files);
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items.length]);

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const startOver = () => {
    urlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    urlsRef.current.clear();
    setItems([]);
    setPhase("idle");
    setProgress({ done: 0, total: 0 });
    setNotice(null);
  };

  const convertAgain = () => {
    setItems((prev) =>
      prev.map((item) =>
        item.status === "done"
          ? { ...item, status: "ready", resultBlob: undefined, resultUrl: undefined, resultName: undefined }
          : item,
      ),
    );
    setPhase("idle");
  };

  const readyCount = items.filter((item) => item.status === "ready").length;
  const doneItems = useMemo(() => items.filter((item) => item.status === "done"), [items]);

  const run = async () => {
    const toRun = items.filter((item) => item.status === "ready");
    if (toRun.length === 0) return;

    cancelRef.current = false;
    setPhase("processing");
    setProgress({ done: 0, total: toRun.length });
    let succeeded = 0;

    for (const item of toRun) {
      if (cancelRef.current) break;
      try {
        const blob = await convert(item.file);
        const resultName = outputName(item.file.name, outputExtension);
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

    setPhase(cancelRef.current || succeeded === 0 ? "idle" : "success");
  };

  const cancel = () => {
    cancelRef.current = true;
  };

  const onDrop: React.DragEventHandler<HTMLDivElement> = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files);
  };

  const percent = progress.total > 0 ? Math.round((progress.done / progress.total) * 100) : 0;

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 rounded-3xl border border-border-decorative bg-surface p-5 sm:p-6">
      <div
        role="button"
        tabIndex={0}
        aria-label={`Add image files, up to ${MAX_FILES_PER_BATCH}`}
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
        className={`flex cursor-pointer flex-col items-center gap-3 rounded-2xl border-2 border-dashed p-8 text-center transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:p-10 ${
          isDragOver
            ? "scale-[1.01] border-primary bg-primary-soft shadow-[0_12px_32px_rgba(215,38,43,0.15)]"
            : "border-border-control bg-primary-soft/30 hover:border-primary/60 hover:bg-primary-soft/40"
        }`}
      >
        <p className="font-heading text-lg font-semibold text-ink">
          {items.length > 0 ? "Add more images" : dropLabel}
        </p>
        <p className="text-sm text-text-muted">or click to browse - you can also paste with Ctrl+V</p>
        <span className="pointer-events-none mt-1 inline-flex h-12 items-center gap-2 rounded-[12px] bg-primary px-6 font-heading font-semibold text-white">
          <Upload className="h-4 w-4" aria-hidden="true" />
          Select images
        </span>
        <p className="text-xs text-text-muted">
          up to {MAX_FILES_PER_BATCH} files, {MAX_FILE_SIZE_BYTES / (1024 * 1024)} MB each
        </p>
        <input
          ref={inputRef}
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

      {notice && <p className="text-sm text-warning">{notice}</p>}

      {items.length > 0 && (
        <ul className="flex flex-col gap-3">
          <AnimatePresence initial={false}>
            {items.map((item) => (
              <motion.li
                key={item.id}
                layout
                initial={{ opacity: 0, y: reducedMotion ? 0 : -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: reducedMotion ? 1 : 0.97 }}
                transition={{ duration: reducedMotion ? 0.1 : 0.2 }}
                className="flex items-center gap-4 rounded-xl border border-border-decorative bg-surface p-3"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.previewUrl}
                  alt=""
                  width={56}
                  height={56}
                  className="h-14 w-14 shrink-0 rounded-lg object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink">{item.resultName ?? item.file.name}</p>
                  {item.status === "error" ? (
                    <p className="text-sm text-error">{item.error}</p>
                  ) : item.status === "done" ? (
                    <p className="text-sm text-success">Ready to download</p>
                  ) : (
                    <p className="text-sm text-text-muted">{(item.file.size / 1024).toFixed(0)} KB</p>
                  )}
                </div>
                {item.status === "done" && item.resultUrl && (
                  <a
                    href={item.resultUrl}
                    download={item.resultName}
                    className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-[10px] border border-primary px-3 text-sm font-semibold text-primary transition-colors hover:bg-primary-soft"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download
                  </a>
                )}
                <button
                  type="button"
                  aria-label={`Remove ${item.file.name}`}
                  onClick={() => removeItem(item.id)}
                  className="shrink-0 rounded-full p-2 text-text-muted transition-colors hover:bg-surface-raised hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}

      <div className="flex flex-wrap items-center gap-3">
        {phase !== "success" && items.length > 0 && (
          <button
            type="button"
            disabled={readyCount === 0 || phase === "processing"}
            onClick={run}
            className="h-12 flex-1 rounded-[12px] bg-primary px-6 font-heading font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none sm:px-8"
          >
            {buttonLabel} {readyCount > 0 ? `(${readyCount})` : ""}
          </button>
        )}
        {phase === "success" && (
          <button
            type="button"
            onClick={convertAgain}
            className="h-12 flex-1 rounded-[12px] bg-primary px-6 font-heading font-semibold text-white transition-colors hover:bg-primary-hover sm:flex-none sm:px-8"
          >
            {buttonLabel} again
          </button>
        )}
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

      {phase === "success" && doneItems.length > 0 && (
        <div className="rounded-xl bg-success/10 px-4 py-3 text-sm text-success">
          {doneItems.length} file{doneItems.length > 1 ? "s" : ""} ready to download.
        </div>
      )}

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

      <AnimatePresence>
        {phase === "processing" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/20 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: reducedMotion ? 1 : 0.95 }}
              transition={{ duration: reducedMotion ? 0.1 : 0.25 }}
              className="flex w-full max-w-sm flex-col items-center gap-4 rounded-3xl bg-surface p-8 shadow-xl"
            >
              <ProgressRing percent={percent} />
              <p className="font-heading text-lg font-semibold text-ink">Converting your images</p>
              <p className="text-sm text-text-muted">
                {progress.done === progress.total ? "Done!" : `${progress.done} of ${progress.total}`}
              </p>
              <div className="h-2 w-full overflow-hidden rounded-full bg-border-decorative">
                <div
                  className="h-full rounded-full bg-primary transition-[width] duration-300"
                  style={{ width: `${percent}%` }}
                />
              </div>
              <button
                type="button"
                onClick={cancel}
                className="rounded-[10px] border border-border-control px-5 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface-raised"
              >
                Cancel
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
