"use client";

import { useCallback, useId, useRef, useState } from "react";
import Cropper from "react-easy-crop";
import type { Area } from "react-easy-crop";
import {
  FolderOpen,
  FlipHorizontal,
  FlipVertical,
  RotateCcw,
  RotateCw,
  Upload,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { MAX_FILE_SIZE_BYTES } from "@/config/limits";
import type { CropOutputFormat, ImageAdjustments, PixelCrop } from "@/engines/image/crop";
import ProgressOverlay, { ensureMinDuration, useFakeProgress } from "@/components/tools/converter/ProgressOverlay";
import HoldDownloadButton from "@/components/tools/converter/HoldDownloadButton";

const ASPECT_OPTIONS: { label: string; value: number | null }[] = [
  { label: "Free", value: null },
  { label: "Square (1:1)", value: 1 },
  { label: "Portrait (4:5)", value: 4 / 5 },
  { label: "Portrait (3:4)", value: 3 / 4 },
  { label: "Story (9:16)", value: 9 / 16 },
  { label: "Widescreen (16:9)", value: 16 / 9 },
];

const DEFAULT_ADJUSTMENTS: ImageAdjustments = { brightness: 100, contrast: 100, saturation: 100 };

type Phase = "idle" | "processing" | "success";

export default function ImageEditorWorkspace() {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const { percent, setPercent } = useFakeProgress(phase === "processing");

  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [aspect, setAspect] = useState<number | null>(null);
  const [flipHorizontal, setFlipHorizontal] = useState(false);
  const [flipVertical, setFlipVertical] = useState(false);
  const [adjustments, setAdjustments] = useState<ImageAdjustments>(DEFAULT_ADJUSTMENTS);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<PixelCrop | null>(null);
  const [naturalAspect, setNaturalAspect] = useState<number | null>(null);

  const [format, setFormat] = useState<CropOutputFormat>("png");
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [resultIsPdf, setResultIsPdf] = useState(false);

  const onCropComplete = useCallback((_area: Area, areaPixels: Area) => {
    setCroppedAreaPixels(areaPixels);
  }, []);

  const resetEdits = () => {
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setRotation(0);
    setAspect(null);
    setFlipHorizontal(false);
    setFlipVertical(false);
    setAdjustments(DEFAULT_ADJUSTMENTS);
    setNaturalAspect(null);
  };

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
    if (imageUrl) URL.revokeObjectURL(imageUrl);
    if (resultUrl) URL.revokeObjectURL(resultUrl);
    setFile(f);
    setImageUrl(URL.createObjectURL(f));
    setResultUrl(null);
    resetEdits();
  };

  const startOver = () => {
    if (imageUrl) URL.revokeObjectURL(imageUrl);
    if (resultUrl) URL.revokeObjectURL(resultUrl);
    setFile(null);
    setImageUrl(null);
    setError(null);
    setPhase("idle");
    setResultUrl(null);
    setResultIsPdf(false);
    resetEdits();
  };

  const exportAs = async (asPdf: boolean) => {
    if (!file || !croppedAreaPixels) return;
    setPhase("processing");
    setError(null);
    const startedAt = performance.now();
    try {
      const { cropImage } = await import("@/engines/image/crop");
      const blob = await cropImage(
        file,
        croppedAreaPixels,
        { rotationDeg: rotation, flipHorizontal, flipVertical, adjustments },
        format,
        0.92,
      );
      let outBlob: Blob = blob;
      if (asPdf) {
        const { imageToPdf } = await import("@/engines/pdf/images-to-pdf");
        const ext = format === "jpg" ? "jpg" : "png";
        const asFile = new File([blob], `edited.${ext}`, { type: blob.type });
        outBlob = await imageToPdf(asFile);
      }
      setPercent(100);
      await ensureMinDuration(startedAt);
      if (resultUrl) URL.revokeObjectURL(resultUrl);
      setResultUrl(URL.createObjectURL(outBlob));
      setResultIsPdf(asPdf);
      setPhase("success");
    } catch (err) {
      await ensureMinDuration(startedAt);
      setError(err instanceof Error ? err.message : "This image could not be edited.");
      setPhase("idle");
    }
  };

  const downloadName = resultIsPdf ? "quicksort-image.pdf" : `quicksort-image.${format === "jpg" ? "jpg" : "png"}`;

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 rounded-3xl border border-border-decorative bg-surface p-5 sm:p-6">
      {!imageUrl && (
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
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-soft text-primary">
            <Upload className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="font-heading text-lg font-semibold text-ink">Drag &amp; drop your image here</p>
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
      )}

      {error && <p className="text-sm text-error">{error}</p>}

      {imageUrl && !error && phase !== "success" && (
        <>
          <div className="relative h-80 w-full overflow-hidden rounded-2xl bg-ink sm:h-96">
            <Cropper
              image={imageUrl}
              crop={crop}
              zoom={zoom}
              rotation={rotation}
              // Same order as the export (flip, then rotate), so the preview matches the download.
              transform={`translate(${crop.x}px, ${crop.y}px) rotate(${rotation}deg) scale(${zoom * (flipHorizontal ? -1 : 1)}, ${zoom * (flipVertical ? -1 : 1)})`}
              aspect={aspect ?? naturalAspect ?? undefined}
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onRotationChange={setRotation}
              onCropComplete={onCropComplete}
              onMediaLoaded={(size) => setNaturalAspect(size.naturalWidth / size.naturalHeight)}
              style={{
                mediaStyle: {
                  filter: `brightness(${adjustments.brightness}%) contrast(${adjustments.contrast}%) saturate(${adjustments.saturation}%)`,
                },
              }}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor={`${inputId}-aspect`} className="sr-only">
              Crop shape
            </label>
            <select
              id={`${inputId}-aspect`}
              value={aspect === null ? "free" : String(aspect)}
              onChange={(e) => setAspect(e.target.value === "free" ? null : Number(e.target.value))}
              className="h-10 rounded-md border border-border-control bg-surface px-2 text-sm font-medium text-ink"
            >
              {ASPECT_OPTIONS.map((opt) => (
                <option key={opt.label} value={opt.value === null ? "free" : opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setRotation((r) => (r - 90 + 360) % 360)}
              aria-label="Rotate left"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border-control text-ink transition-colors hover:bg-surface-raised"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setRotation((r) => (r + 90) % 360)}
              aria-label="Rotate right"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border-control text-ink transition-colors hover:bg-surface-raised"
            >
              <RotateCw className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setFlipHorizontal((v) => !v)}
              aria-pressed={flipHorizontal}
              aria-label="Flip horizontal"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-md border transition-colors ${flipHorizontal ? "border-primary bg-primary-soft text-primary" : "border-border-control text-ink hover:bg-surface-raised"}`}
            >
              <FlipHorizontal className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setFlipVertical((v) => !v)}
              aria-pressed={flipVertical}
              aria-label="Flip vertical"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-md border transition-colors ${flipVertical ? "border-primary bg-primary-soft text-primary" : "border-border-control text-ink hover:bg-surface-raised"}`}
            >
              <FlipVertical className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <ZoomOut className="h-4 w-4 shrink-0 text-text-muted" aria-hidden="true" />
            <label htmlFor={`${inputId}-zoom`} className="sr-only">
              Zoom
            </label>
            <input
              id={`${inputId}-zoom`}
              type="range"
              min={1}
              max={4}
              step={0.01}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              className="w-full"
            />
            <ZoomIn className="h-4 w-4 shrink-0 text-text-muted" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 gap-3 rounded-2xl border border-border-decorative bg-surface-raised p-4 sm:grid-cols-3">
            <div>
              <label htmlFor={`${inputId}-brightness`} className="text-sm font-medium text-ink">
                Brightness: {adjustments.brightness}%
              </label>
              <input
                id={`${inputId}-brightness`}
                type="range"
                min={50}
                max={150}
                value={adjustments.brightness}
                onChange={(e) => setAdjustments((a) => ({ ...a, brightness: Number(e.target.value) }))}
                className="mt-2 w-full"
              />
            </div>
            <div>
              <label htmlFor={`${inputId}-contrast`} className="text-sm font-medium text-ink">
                Contrast: {adjustments.contrast}%
              </label>
              <input
                id={`${inputId}-contrast`}
                type="range"
                min={50}
                max={150}
                value={adjustments.contrast}
                onChange={(e) => setAdjustments((a) => ({ ...a, contrast: Number(e.target.value) }))}
                className="mt-2 w-full"
              />
            </div>
            <div>
              <label htmlFor={`${inputId}-saturation`} className="text-sm font-medium text-ink">
                Saturation: {adjustments.saturation}%
              </label>
              <input
                id={`${inputId}-saturation`}
                type="range"
                min={0}
                max={200}
                value={adjustments.saturation}
                onChange={(e) => setAdjustments((a) => ({ ...a, saturation: Number(e.target.value) }))}
                className="mt-2 w-full"
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <label htmlFor={`${inputId}-format`} className="text-sm font-medium text-ink">
              Output format
            </label>
            <select
              id={`${inputId}-format`}
              value={format}
              onChange={(e) => setFormat(e.target.value as CropOutputFormat)}
              className="h-9 rounded-md border-0 bg-primary-soft px-2 text-sm font-semibold text-primary"
            >
              <option value="png">PNG</option>
              <option value="jpg">JPG</option>
            </select>
          </div>
        </>
      )}

      {imageUrl && !error && phase === "success" && resultUrl && !resultIsPdf && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={resultUrl} alt="Edited result" className="mx-auto max-h-80 rounded-xl object-contain" />
      )}

      <div className="flex flex-wrap items-center gap-3">
        {imageUrl && !error && phase !== "success" && (
          <>
            <button
              type="button"
              disabled={phase === "processing" || !croppedAreaPixels}
              onClick={() => exportAs(false)}
              className="h-12 rounded-[12px] bg-primary px-6 font-heading font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
            >
              Export image
            </button>
            <button
              type="button"
              disabled={phase === "processing" || !croppedAreaPixels}
              onClick={() => exportAs(true)}
              className="inline-flex h-12 items-center gap-2 rounded-[12px] border border-border-control px-6 font-heading font-semibold text-ink transition-colors hover:bg-surface-raised disabled:cursor-not-allowed disabled:opacity-50"
            >
              Export as PDF
            </button>
          </>
        )}
        {phase === "success" && resultUrl && <HoldDownloadButton href={resultUrl} download={downloadName} />}
        {(imageUrl || error) && (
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

      <ProgressOverlay open={phase === "processing"} percent={percent} title="Preparing your image" statusLine="Working..." />
    </div>
  );
}
