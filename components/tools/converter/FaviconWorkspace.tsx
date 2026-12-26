"use client";

import { useEffect, useRef, useState } from "react";
import { CircleCheck, Copy, RotateCcw } from "lucide-react";
import { MAX_FILE_SIZE_BYTES, MAX_FILE_SIZE_MB } from "@/config/limits";
import { drawIcon, loadIconSource, FAVICON_HTML, type FaviconOptions } from "@/engines/image/favicon";
import FileDrop, { checkFileSize, formatSize } from "./FileDrop";
import HoldDownloadButton from "./HoldDownloadButton";

type Result = { zipUrl: string; zipSize: number; files: { name: string; url: string; size: number }[] };

const PREVIEWS = [
  { size: 16, label: "16 px tab" },
  { size: 32, label: "32 px tab, sharp screens" },
  { size: 180, label: "180 px iPhone home screen" },
];

export default function FaviconWorkspace() {
  const [source, setSource] = useState<HTMLImageElement | null>(null);
  const [name, setName] = useState("");
  const [options, setOptions] = useState<FaviconOptions>({ padding: 0, radius: 0, background: null, siteName: "My website" });
  const [colour, setColour] = useState("#ffffff");
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const previews = useRef<(HTMLCanvasElement | null)[]>([]);

  useEffect(() => {
    if (!source) return;
    PREVIEWS.forEach(({ size }, i) => {
      const target = previews.current[i];
      if (!target) return;
      target.width = size;
      target.height = size;
      target.getContext("2d")?.drawImage(drawIcon(source, size, options), 0, 0);
    });
  }, [source, options, result]);

  useEffect(
    () => () => {
      if (!result) return;
      URL.revokeObjectURL(result.zipUrl);
      result.files.forEach((file) => URL.revokeObjectURL(file.url));
    },
    [result],
  );

  const change = (patch: Partial<FaviconOptions>) => {
    setOptions((current) => ({ ...current, ...patch }));
    setResult(null);
    setCopied(false);
  };

  const startOver = () => {
    setSource(null);
    setName("");
    setResult(null);
    setError(null);
    setCopied(false);
  };

  const addFile = async (file: File) => {
    startOver();
    const sizeError = checkFileSize(file, MAX_FILE_SIZE_BYTES);
    if (sizeError) return setError(sizeError);
    try {
      setSource(await loadIconSource(file));
      setName(file.name);
    } catch (err) {
      setError(err instanceof Error ? err.message : "This file could not be read.");
    }
  };

  const generate = async () => {
    if (!source) return;
    setBusy(true);
    setError(null);
    try {
      const { buildFaviconFiles, zipFiles } = await import("@/engines/image/favicon");
      const files = await buildFaviconFiles(source, { ...options, siteName: options.siteName.trim() || "My website" });
      const zip = await zipFiles(files);
      setResult({
        zipUrl: URL.createObjectURL(zip),
        zipSize: zip.size,
        files: files.map((file) => ({ name: file.name, url: URL.createObjectURL(file.blob), size: file.blob.size })),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "The icons could not be made.");
    } finally {
      setBusy(false);
    }
  };

  const small = source && Math.min(source.naturalWidth, source.naturalHeight) < 512 && !/\.svg$/i.test(name);

  return (
    <div className="mx-auto flex w-full min-w-0 max-w-2xl flex-col gap-4 rounded-3xl border border-border-decorative bg-surface p-5 sm:p-6">
      <FileDrop
        accept="image/png,image/jpeg,image/webp,image/svg+xml,image/gif,image/bmp,.svg"
        label="Drag & drop your logo or picture here"
        hint={`PNG, JPG, SVG or WEBP, up to ${MAX_FILE_SIZE_MB} MB. A square picture of 512 px or more works best.`}
        hasFile={!!source}
        onFile={addFile}
      />
      {error && <p className="text-sm text-error" role="alert">{error}</p>}

      {source && (
        <>
          <p className="break-words text-sm text-text-muted">
            {name} ({source.naturalWidth || "?"} x {source.naturalHeight || "?"} px)
          </p>
          {small && <p className="text-sm text-warning">This picture is smaller than 512 px, so the largest icon will look soft.</p>}

          <div className="flex flex-wrap items-end justify-center gap-6 rounded-2xl bg-surface-raised p-4">
            {PREVIEWS.map((preview, i) => (
              <figure key={preview.size} className="flex flex-col items-center gap-2">
                <canvas
                  ref={(node) => {
                    previews.current[i] = node;
                  }}
                  role="img"
                  aria-label={`Preview at ${preview.size} pixels`}
                  style={{ width: preview.size === 180 ? 90 : preview.size, height: preview.size === 180 ? 90 : preview.size }}
                />
                <figcaption className="text-xs text-text-muted">{preview.label}</figcaption>
              </figure>
            ))}
          </div>

          <div className="grid gap-4 text-sm text-ink sm:grid-cols-2">
            <label className="flex flex-col gap-1">
              Space around the picture
              <input type="range" min={0} max={0.25} step={0.01} value={options.padding} onChange={(e) => change({ padding: Number(e.target.value) })} />
            </label>
            <label className="flex flex-col gap-1">
              Corners
              <select value={options.radius} onChange={(e) => change({ radius: Number(e.target.value) })} className="h-10 rounded-[10px] border border-border-control bg-surface px-3">
                <option value={0}>Square</option>
                <option value={0.2}>Rounded</option>
                <option value={0.5}>Circle</option>
              </select>
            </label>
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={options.background !== null} onChange={(e) => change({ background: e.target.checked ? colour : null })} />
                Background colour
              </label>
              <input
                type="color"
                aria-label="Pick the background colour"
                value={colour}
                disabled={options.background === null}
                onChange={(e) => {
                  setColour(e.target.value);
                  change({ background: e.target.value });
                }}
              />
            </div>
            <label className="flex flex-col gap-1">
              Website name (for the manifest)
              <input type="text" value={options.siteName} maxLength={45} onChange={(e) => change({ siteName: e.target.value })} className="h-10 rounded-[10px] border border-border-control bg-surface px-3" />
            </label>
          </div>
        </>
      )}

      {result && (
        <div className="flex min-w-0 flex-col items-center gap-3 text-center">
          <CircleCheck className="h-12 w-12 text-success" aria-hidden="true" />
          <p className="font-heading text-lg font-semibold text-ink" role="status">Your favicon package is ready</p>
          <HoldDownloadButton href={result.zipUrl} download="favicon-package.zip" label="Hold to download ZIP" />
          <p className="text-sm text-text-muted">{result.files.length} files, {formatSize(result.zipSize)}</p>
          <ul className="w-full divide-y divide-border-decorative rounded-2xl border border-border-decorative text-left text-sm">
            {result.files.map((file) => (
              <li key={file.name} className="flex items-center justify-between gap-3 px-4 py-2">
                <span className="min-w-0 break-words text-ink">{file.name}</span>
                <a href={file.url} download={file.name} className="shrink-0 font-semibold text-primary hover:underline">
                  Download<span className="sr-only"> {file.name}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="w-full min-w-0 text-left">
            <p className="text-sm font-semibold text-ink">Paste this inside the head of your page</p>
            <pre className="mt-2 overflow-x-auto rounded-[10px] bg-surface-raised p-3 font-mono text-xs text-ink" tabIndex={0}>{FAVICON_HTML}</pre>
            <button
              type="button"
              onClick={async () => {
                await navigator.clipboard.writeText(FAVICON_HTML);
                setCopied(true);
              }}
              className="mt-2 inline-flex h-11 items-center gap-2 rounded-[12px] border border-border-control px-4 text-sm font-semibold text-ink hover:bg-surface-raised"
            >
              <Copy className="h-4 w-4" aria-hidden="true" />
              {copied ? "Copied" : "Copy HTML"}
            </button>
          </div>
        </div>
      )}

      {source && (
        <div className="flex flex-wrap justify-center gap-3">
          {!result && (
            <button type="button" disabled={busy} onClick={generate} className="h-12 rounded-[12px] bg-primary px-6 font-heading font-semibold text-white transition-colors hover:bg-primary-hover disabled:opacity-50">
              {busy ? "Making icons..." : "Make favicon"}
            </button>
          )}
          <button type="button" onClick={startOver} className="inline-flex h-12 items-center gap-2 rounded-[12px] border border-border-control px-6 font-heading font-semibold text-ink hover:bg-surface-raised">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Start over
          </button>
        </div>
      )}
    </div>
  );
}
