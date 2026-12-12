"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Download, FileWarning, FolderOpen, RotateCcw, Upload, X } from "lucide-react";
import { MAX_FILES_PER_BATCH, MAX_FILE_SIZE_BYTES } from "@/config/limits";
import {
  canEncodeTo,
  convertImage,
  detectRealFormat,
  IMAGE_MIME_TYPES,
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

function formatKb(bytes: number): string {
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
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
  resultWidth?: number;
  resultHeight?: number;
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

/** A small circular percentage ring, drawn with a conic-gradient - no extra library.
    Eases towards the real percent each frame instead of jumping, so both the ring
    and the number glide smoothly even when progress reports arrive in big steps. */
function ProgressRing({ percent }: { percent: number }) {
  const [shown, setShown] = useState(percent);

  useEffect(() => {
    let frame: number;
    const step = () => {
      setShown((current) => {
        const diff = percent - current;
        if (Math.abs(diff) < 0.5) return percent;
        frame = requestAnimationFrame(step);
        return current + diff * 0.15;
      });
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [percent]);

  const rounded = Math.round(shown);

  return (
    <div className="relative h-28 w-28 shrink-0">
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: `conic-gradient(var(--color-primary) ${shown * 3.6}deg, var(--color-border-decorative) 0deg)`,
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-[7px] flex items-center justify-center rounded-full bg-surface">
        <span className="font-heading text-xl font-bold text-ink">{rounded}%</span>
      </div>
    </div>
  );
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
  const [svgCode, setSvgCode] = useState("");
  const [svgCodeError, setSvgCodeError] = useState<string | null>(null);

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

  // Paste an image straight from the clipboard (Ctrl+V / Cmd+V), the same as
  // dragging a file in - a convenience, not the only way to add a file.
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
  }, [items.length, from]);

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

  // Keeps the same files so the format can be changed and run again, instead
  // of clearing the whole batch the way "Start over" does.
  const convertAgain = () => {
    setItems((prev) =>
      prev.map((item) =>
        item.status === "done"
          ? {
              ...item,
              status: "ready",
              resultBlob: undefined,
              resultUrl: undefined,
              resultName: undefined,
              resultWidth: undefined,
              resultHeight: undefined,
            }
          : item,
      ),
    );
    setZipUrl(null);
    setPhase("idle");
  };

  const readyCount = items.filter((item) => item.status === "ready").length;
  const doneItems = useMemo(() => items.filter((item) => item.status === "done"), [items]);
  const totalBeforeBytes = doneItems.reduce((sum, item) => sum + item.file.size, 0);
  const totalAfterBytes = doneItems.reduce((sum, item) => sum + (item.resultBlob?.size ?? 0), 0);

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
        let resultWidth: number | undefined;
        let resultHeight: number | undefined;
        if (target !== "pdf") {
          try {
            const bitmap = await createImageBitmap(blob);
            resultWidth = bitmap.width;
            resultHeight = bitmap.height;
            bitmap.close();
          } catch {
            // Dimensions are a display nicety - if they can't be read, the
            // download itself still works fine without them.
          }
        }
        setItems((prev) =>
          prev.map((entry) =>
            entry.id === item.id
              ? {
                  ...entry,
                  status: "done",
                  resultBlob: blob,
                  resultUrl: trackUrl(URL.createObjectURL(blob)),
                  resultName,
                  resultWidth,
                  resultHeight,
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

  const useSvgCode = () => {
    const trimmed = svgCode.trim();
    if (!trimmed) return;

    let svgSource = trimmed;
    if (!/<svg[\s>]/i.test(trimmed)) {
      // Icon libraries are often copied as just the inner shapes (e.g. a bare
      // <path>), without the <svg> wrapper. Wrap those so they still work,
      // instead of rejecting code that is actually usable.
      const looksLikeShapes = /<(path|circle|rect|ellipse|line|polyline|polygon|g|text)[\s/>]/i.test(trimmed);
      if (!looksLikeShapes) {
        setSvgCodeError(
          "That doesn't look like SVG code - it should contain an <svg> tag, or at least a shape like <path>.",
        );
        return;
      }
      svgSource = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="512" height="512" color="#1F2427" fill="#1F2427" stroke="#1F2427">${trimmed}</svg>`;
    }

    setSvgCodeError(null);
    const file = new File([svgSource], "pasted-image.svg", { type: "image/svg+xml" });
    addFiles([file]);
    setSvgCode("");
  };

  const percent =
    progress.total > 0 ? Math.round((progress.done / progress.total) * 100) : 0;

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 rounded-3xl border border-border-decorative bg-surface p-5 sm:p-6">
      {encodeSupported === false && (
        <div className="flex items-start gap-3 rounded-2xl border border-warning/30 bg-warning/10 p-4 text-warning">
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
          {items.length > 0 ? "Add more images" : `Drag & drop your ${from.toUpperCase()} files here`}
        </p>
        <p className="text-sm text-text-muted">or</p>
        <span className="pointer-events-none inline-flex h-12 items-center gap-2 rounded-[12px] bg-primary px-6 font-heading font-semibold text-white">
          <FolderOpen className="h-4 w-4" aria-hidden="true" />
          Choose File
        </span>
        <p className="text-xs text-text-muted">
          Supports: {from.toUpperCase()} files &middot; up to {MAX_FILES_PER_BATCH} at a time,{" "}
          {MAX_FILE_SIZE_BYTES / (1024 * 1024)} MB each &middot; or paste with Ctrl+V
        </p>
        <input
          id={inputId}
          ref={inputRef}
          type="file"
          accept={IMAGE_MIME_TYPES[from]}
          multiple
          className="sr-only"
          onChange={(e) => {
            if (e.target.files?.length) addFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {notice && <p className="text-sm text-warning">{notice}</p>}

      {from === "svg" && (
        <div className="rounded-2xl border border-border-decorative bg-surface-raised p-4">
          <label htmlFor={`${inputId}-svg-code`} className="text-sm font-medium text-ink">
            Or paste SVG code
          </label>
          <textarea
            id={`${inputId}-svg-code`}
            value={svgCode}
            onChange={(e) => {
              setSvgCode(e.target.value);
              setSvgCodeError(null);
            }}
            rows={4}
            placeholder="<svg xmlns=&quot;http://www.w3.org/2000/svg&quot; ...>...</svg>"
            className="mt-2 w-full rounded-[10px] border border-border-control bg-surface p-3 font-mono text-sm text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
          />
          {svgCodeError && <p className="mt-2 text-sm text-error">{svgCodeError}</p>}
          <button
            type="button"
            onClick={useSvgCode}
            disabled={!svgCode.trim()}
            className="mt-3 h-10 rounded-[10px] border border-primary px-4 text-sm font-semibold text-primary transition-colors hover:bg-primary-soft disabled:cursor-not-allowed disabled:opacity-50"
          >
            Use this code as an image
          </button>
        </div>
      )}

      <div className="rounded-2xl border border-border-decorative bg-surface-raised p-4">
        <label htmlFor={`${inputId}-target`} className="text-sm font-medium text-ink">
          Convert to
        </label>
        <select
          id={`${inputId}-target`}
          value={target}
          onChange={(e) => setTarget(e.target.value as TargetFormat)}
          className="mt-2 h-11 w-full rounded-[10px] border-0 bg-primary-soft px-3 font-heading font-bold text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
        >
          {TARGET_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {items.length > 0 && (
        <ul className="flex flex-col gap-3">
          <AnimatePresence initial={false}>
            {items.map((item) => {
              const sizeDelta =
                item.status === "done" && item.resultBlob
                  ? Math.round(((item.resultBlob.size - item.file.size) / item.file.size) * 100)
                  : null;
              return (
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
                    <p className="truncate text-sm font-medium text-ink">
                      {item.resultName ?? item.file.name}
                    </p>
                    {item.status === "error" ? (
                      <p className="text-sm text-error">{item.error}</p>
                    ) : item.status === "done" ? (
                      <p className="text-sm text-text-muted">
                        {formatKb(item.file.size)} &rarr; <strong className="text-ink">{formatKb(item.resultBlob!.size)}</strong>{" "}
                        <span className={sizeDelta && sizeDelta > 0 ? "text-warning" : "text-success"}>
                          {sizeDelta !== null && (sizeDelta > 0 ? `+${sizeDelta}%` : `${sizeDelta}%`)}
                        </span>
                        {item.resultWidth && item.resultHeight && (
                          <> &middot; {item.resultWidth}x{item.resultHeight}px</>
                        )}
                      </p>
                    ) : (
                      <p className="text-sm text-text-muted">
                        {formatKb(item.file.size)} - Detected:{" "}
                        {item.detectedFormat ? item.detectedFormat.toUpperCase() : "checking..."}
                      </p>
                    )}
                  </div>
                  {item.status === "done" && item.resultUrl && (
                    <a
                      href={item.resultUrl}
                      download={item.resultName}
                      className="shrink-0 inline-flex h-9 items-center gap-1.5 rounded-[10px] border border-primary px-3 text-sm font-semibold text-primary transition-colors hover:bg-primary-soft"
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
              );
            })}
          </AnimatePresence>
        </ul>
      )}

      {phase === "success" && doneItems.length > 0 && (
        <div className="rounded-xl bg-success/10 px-4 py-3 text-sm text-success">
          Converted {doneItems.length} image{doneItems.length > 1 ? "s" : ""}: {formatKb(totalBeforeBytes)}{" "}
          &rarr; <strong>{formatKb(totalAfterBytes)}</strong>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        {phase !== "success" && items.length > 0 && (
          <button
            type="button"
            disabled={readyCount === 0 || phase === "processing" || encodeSupported === false}
            onClick={convert}
            className="h-12 flex-1 rounded-[12px] bg-primary px-6 font-heading font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none sm:px-8"
          >
            Convert {readyCount > 0 ? `${readyCount} image${readyCount > 1 ? "s" : ""}` : ""}
          </button>
        )}

        {phase === "success" && (
          <button
            type="button"
            onClick={convertAgain}
            className="h-12 flex-1 rounded-[12px] bg-primary px-6 font-heading font-semibold text-white transition-colors hover:bg-primary-hover sm:flex-none sm:px-8"
          >
            Convert again
          </button>
        )}

        {phase === "success" &&
          (doneItems.length > 1 ? (
            zipUrl ? (
              <a
                href={zipUrl}
                download="quicksort-files.zip"
                className="inline-flex h-12 items-center gap-2 rounded-[12px] border border-primary px-6 font-heading font-semibold text-primary transition-colors hover:bg-primary-soft"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download ZIP
              </a>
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

      {phase === "success" && (
        <motion.div
          initial={{ opacity: 0, y: reducedMotion ? 0 : 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0.1 : 0.3 }}
          className="flex items-center justify-center gap-2 text-success"
          aria-hidden="true"
        >
          <Check className="h-5 w-5" />
        </motion.div>
      )}
    </div>
  );
}
