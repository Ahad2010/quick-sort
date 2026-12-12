"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, FileWarning, Loader2, Upload, X } from "lucide-react";
import { MAX_FILES_PER_BATCH, MAX_FILE_SIZE_BYTES } from "@/config/limits";
import {
  canEncodeTo,
  convertImage,
  detectRealFormat,
  outputFileName,
  validateImageFile,
  type DetectedFormat,
} from "@/engines/image/convert";
import type { ImageFormat } from "@/tools/types";

/** What this shared workspace can convert a file into. */
type TargetFormat = ImageFormat | "pdf";

const TARGET_OPTIONS: { value: TargetFormat; label: string }[] = [
  { value: "jpg", label: "JPG" },
  { value: "png", label: "PNG" },
  { value: "webp", label: "WEBP" },
  { value: "pdf", label: "PDF" },
];

function targetOutputName(originalName: string, target: TargetFormat): string {
  if (target === "pdf") {
    const lastDot = originalName.lastIndexOf(".");
    const base = (lastDot > 0 ? originalName.slice(0, lastDot) : originalName)
      .replace(/[\\/:*?"<>|]+/g, "-")
      .trim();
    return `${base || "file"}.pdf`;
  }
  return outputFileName(originalName, target);
}

type FileItem = {
  id: string;
  file: File;
  previewUrl: string;
  status: "ready" | "done" | "error";
  error?: string;
  detectedFormat?: DetectedFormat | null;
  resultBlob?: Blob;
  resultUrl?: string;
  resultName?: string;
};

type RelatedTool = { slug: string; name: string };

type Phase = "idle" | "processing" | "success";

function uniqueId() {
  return Math.random().toString(36).slice(2);
}

/** Avoid overwriting a same-named file inside the ZIP. */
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

export default function ConverterWorkspace({
  from,
  to,
  relatedTools,
}: {
  from: ImageFormat;
  to: ImageFormat;
  relatedTools: RelatedTool[];
}) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const reducedMotion = useReducedMotion();

  const [items, setItems] = useState<FileItem[]>([]);
  const [phase, setPhase] = useState<Phase>("idle");
  const [isDragOver, setIsDragOver] = useState(false);
  const [progress, setProgress] = useState({ done: 0, total: 0 });
  const [notice, setNotice] = useState<string | null>(null);
  const [target, setTarget] = useState<TargetFormat>(to);
  const [encodeSupported, setEncodeSupported] = useState<boolean | null>(null);
  const [zipUrl, setZipUrl] = useState<string | null>(null);
  const [zipPreparing, setZipPreparing] = useState(false);

  const cancelRef = useRef(false);
  const urlsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    if (target === "pdf") {
      setEncodeSupported(true); // pdf-lib builds the PDF itself, not canvas.toBlob
      return;
    }
    let alive = true;
    canEncodeTo(target).then((supported) => {
      if (alive) setEncodeSupported(supported);
    });
    return () => {
      alive = false;
    };
  }, [target]);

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
      const error = validateImageFile(file, from, MAX_FILE_SIZE_BYTES);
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

      for (const item of next) {
        detectRealFormat(item.file).then((detected) => {
          setItems((prev) =>
            prev.map((entry) => (entry.id === item.id ? { ...entry, detectedFormat: detected } : entry)),
          );
        });
      }
    }
  };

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

    for (const item of toRun) {
      if (cancelRef.current) break;
      try {
        const blob =
          target === "pdf"
            ? await (await import("@/engines/pdf/images-to-pdf")).imageToPdf(item.file)
            : await convertImage(item.file, target);
        const resultName = targetOutputName(item.file.name, target);
        setItems((prev) =>
          prev.map((entry) =>
            entry.id === item.id
              ? {
                  ...entry,
                  status: "done",
                  resultBlob: blob,
                  resultUrl: trackUrl(URL.createObjectURL(blob)),
                  resultName,
                }
              : entry,
          ),
        );
        succeeded += 1;
      } catch (err) {
        setItems((prev) =>
          prev.map((entry) =>
            entry.id === item.id
              ? {
                  ...entry,
                  status: "error",
                  error: err instanceof Error ? err.message : "Conversion failed.",
                }
              : entry,
          ),
        );
      } finally {
        setProgress((prev) => ({ ...prev, done: prev.done + 1 }));
      }
    }

    // A batch that converted nothing (every file errored) is a failure, not a
    // success - staying on "idle" keeps each file's own error message visible
    // and brings the Convert button back, instead of showing a checkmark
    // panel that would wait forever for a ZIP that will never have files in it.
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
    <div className="relative">
      <div className="mb-4 flex flex-wrap items-center justify-center gap-3 sm:justify-end">
        <label htmlFor={`${inputId}-target`} className="text-sm font-medium text-ink">
          Convert to
        </label>
        <select
          id={`${inputId}-target`}
          value={target}
          onChange={(e) => setTarget(e.target.value as TargetFormat)}
          className="h-10 rounded-[10px] border border-border-control bg-surface px-3 font-mono text-sm text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
        >
          {TARGET_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {encodeSupported === false && (
        <div className="mb-4 flex items-start gap-3 rounded-2xl border border-warning/30 bg-warning/10 p-4 text-warning">
          <FileWarning className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p>
            Your browser cannot save {target.toUpperCase()} files yet. Pick a different
            &ldquo;Convert to&rdquo; format above, or try a recent version of Chrome, Firefox,
            Edge or Safari.
          </p>
        </div>
      )}

      <div
        role="button"
        tabIndex={0}
        aria-label={`Add ${from.toUpperCase()} files, up to ${MAX_FILES_PER_BATCH}`}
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
        className={`flex cursor-pointer flex-col items-center gap-4 rounded-3xl border-2 border-dashed p-12 text-center transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:p-16 ${
          isDragOver
            ? "scale-[1.01] border-primary bg-primary-soft shadow-[0_12px_32px_rgba(215,38,43,0.15)]"
            : "border-border-control bg-surface hover:border-primary/60 hover:bg-primary-soft/40"
        }`}
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-soft text-primary">
          <Upload className="h-8 w-8" aria-hidden="true" />
        </span>
        <p className="font-heading text-lg font-semibold text-ink">
          Drop your {from.toUpperCase()} files here
        </p>
        <p className="text-sm text-text-muted">
          up to {MAX_FILES_PER_BATCH} files, {MAX_FILE_SIZE_BYTES / (1024 * 1024)} MB each
        </p>
        <span className="pointer-events-none mt-2 inline-flex h-12 items-center rounded-[12px] bg-primary px-6 font-heading font-semibold text-white">
          Select files
        </span>
        <input
          id={inputId}
          ref={inputRef}
          type="file"
          accept={`image/${from === "jpg" ? "jpeg" : from}`}
          multiple
          className="sr-only"
          onChange={(e) => {
            if (e.target.files?.length) addFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {notice && <p className="mt-3 text-sm text-warning">{notice}</p>}

      {items.length > 0 && (
        <ul className="mt-6 flex flex-col gap-3">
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
              <img
                src={item.previewUrl}
                alt=""
                width={56}
                height={56}
                className="h-14 w-14 shrink-0 rounded-lg object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink">{item.file.name}</p>
                {item.status === "error" ? (
                  <p className="text-sm text-error">{item.error}</p>
                ) : item.status === "done" ? (
                  <p className="text-sm text-success">Ready: {item.resultName}</p>
                ) : (
                  <p className="text-sm text-text-muted">
                    {(item.file.size / 1024).toFixed(0)} KB - Detected:{" "}
                    {item.detectedFormat ? item.detectedFormat.toUpperCase() : "checking..."}
                  </p>
                )}
              </div>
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

      {items.length > 0 && phase !== "success" && (
        <button
          type="button"
          disabled={readyCount === 0 || phase === "processing" || encodeSupported === false}
          onClick={convert}
          className="mt-6 h-12 w-full rounded-[12px] bg-primary font-heading font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:px-8"
        >
          Convert {readyCount > 0 ? `${readyCount} file${readyCount > 1 ? "s" : ""}` : ""}
        </button>
      )}

      <AnimatePresence>
        {phase === "processing" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.25 }}
            className="absolute inset-0 flex flex-col items-center justify-center gap-4 rounded-2xl bg-surface/80 backdrop-blur-sm"
          >
            <Loader2 className="h-8 w-8 animate-spin text-primary" aria-hidden="true" />
            <p className="font-heading font-semibold text-ink">
              Converting {progress.done} of {progress.total}...
            </p>
            <button
              type="button"
              onClick={cancel}
              className="rounded-[10px] border border-border-control px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface-raised"
            >
              Cancel
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {phase === "success" && (
        <motion.div
          initial={{ opacity: 0, y: reducedMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0.15 : 0.4 }}
          className="mt-6 flex flex-col items-center gap-4 rounded-2xl border border-success/30 bg-success/10 p-8 text-center"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-success text-white">
            <Check className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="font-heading text-lg font-semibold text-ink">
            {doneItems.length} file{doneItems.length > 1 ? "s" : ""} converted
          </p>

          {doneItems.length === 1 ? (
            <a
              href={doneItems[0].resultUrl}
              download={doneItems[0].resultName}
              className="h-12 w-full rounded-[12px] bg-primary px-8 font-heading font-semibold text-white leading-[48px] transition-colors hover:bg-primary-hover sm:w-auto"
            >
              Download {doneItems[0].resultName}
            </a>
          ) : zipUrl ? (
            <a
              href={zipUrl}
              download="quicksort-files.zip"
              className="h-12 w-full rounded-[12px] bg-primary px-8 font-heading font-semibold text-white leading-[48px] transition-colors hover:bg-primary-hover sm:w-auto"
            >
              Download ZIP ({doneItems.length} files)
            </a>
          ) : (
            <span className="flex h-12 items-center gap-2 px-8 text-text-muted">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              {zipPreparing ? "Preparing ZIP..." : "Preparing download..."}
            </span>
          )}

          <button
            type="button"
            onClick={startOver}
            className="text-sm font-medium text-ink underline underline-offset-4 hover:text-primary"
          >
            Start over
          </button>

          {relatedTools.length > 0 && (
            <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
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
        </motion.div>
      )}
    </div>
  );
}
