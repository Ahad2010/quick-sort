"use client";

import { useEffect, useId, useRef, useState } from "react";
import { FolderOpen, RotateCcw, Upload } from "lucide-react";
import { MAX_FILE_SIZE_BYTES } from "@/config/limits";

const SAMPLE_TEXT = "The quick brown fox jumps over the lazy dog - 0123456789";
const SIZES = [16, 24, 32, 48, 64, 96];
const FONT_EXTENSIONS = [".ttf", ".otf", ".woff", ".woff2"];

function isSupportedFontFile(file: File): boolean {
  const name = file.name.toLowerCase();
  return FONT_EXTENSIONS.some((ext) => name.endsWith(ext));
}

/**
 * Loads a user-uploaded font file with the browser's own FontFace API and
 * previews it at several sizes with editable sample text - no library
 * needed, no upload: the file is read and rendered entirely in the tab.
 */
export default function FontMakerWorkspace() {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [fontFamily, setFontFamily] = useState<string | null>(null);
  const [fontName, setFontName] = useState<string | null>(null);
  const [sampleText, setSampleText] = useState(SAMPLE_TEXT);
  const [error, setError] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const faceRef = useRef<FontFace | null>(null);

  useEffect(() => {
    return () => {
      if (faceRef.current) document.fonts.delete(faceRef.current);
    };
  }, []);

  const loadFont = async (file: File) => {
    setError(null);
    if (!isSupportedFontFile(file)) {
      setError("That doesn't look like a font file. Use a .ttf, .otf, .woff or .woff2 file.");
      return;
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      setError(`This file is too large (max ${MAX_FILE_SIZE_BYTES / (1024 * 1024)} MB).`);
      return;
    }

    try {
      const buffer = await file.arrayBuffer();
      const family = `quick-sort-preview-${Date.now()}`;
      const face = new FontFace(family, buffer);
      await face.load();
      if (faceRef.current) document.fonts.delete(faceRef.current);
      document.fonts.add(face);
      faceRef.current = face;
      setFontFamily(family);
      setFontName(file.name);
    } catch {
      setError("This font file could not be read. It may be corrupted or in an unsupported format.");
    }
  };

  const startOver = () => {
    if (faceRef.current) document.fonts.delete(faceRef.current);
    faceRef.current = null;
    setFontFamily(null);
    setFontName(null);
    setSampleText(SAMPLE_TEXT);
    setError(null);
  };

  const onDrop: React.DragEventHandler<HTMLDivElement> = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) loadFont(file);
  };

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 rounded-3xl border border-border-decorative bg-surface p-5 sm:p-6">
      <div
        role="button"
        tabIndex={0}
        aria-label="Upload a font file"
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
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-soft text-primary">
          <Upload className="h-6 w-6" aria-hidden="true" />
        </span>
        <p className="font-heading text-lg font-semibold text-ink">
          {fontName ? `Loaded: ${fontName}` : "Drag & drop a font file here"}
        </p>
        <p className="text-sm text-text-muted">or</p>
        <span className="pointer-events-none inline-flex h-12 items-center gap-2 rounded-[12px] bg-primary px-6 font-heading font-semibold text-white">
          <FolderOpen className="h-4 w-4" aria-hidden="true" />
          Choose File
        </span>
        <p className="text-xs text-text-muted">Supports: .ttf, .otf, .woff, .woff2 &middot; up to {MAX_FILE_SIZE_BYTES / (1024 * 1024)} MB</p>
        <input
          id={inputId}
          ref={inputRef}
          type="file"
          accept=".ttf,.otf,.woff,.woff2"
          className="sr-only"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) loadFont(file);
            e.target.value = "";
          }}
        />
      </div>

      {error && <p className="text-sm text-error">{error}</p>}

      {fontFamily && (
        <>
          <label htmlFor={`${inputId}-sample`} className="text-sm font-medium text-ink">
            Sample text
          </label>
          <textarea
            id={`${inputId}-sample`}
            value={sampleText}
            onChange={(e) => setSampleText(e.target.value)}
            rows={2}
            className="w-full rounded-[10px] border border-border-control bg-surface-raised p-3 text-sm text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
          />

          <div className="flex flex-col gap-4 rounded-2xl border border-border-decorative bg-surface-raised p-4">
            {SIZES.map((size) => (
              <p
                key={size}
                style={{ fontFamily, fontSize: size }}
                className="truncate text-ink"
                title={`${size}px`}
              >
                {sampleText || SAMPLE_TEXT}
              </p>
            ))}
          </div>

          <button
            type="button"
            onClick={startOver}
            className="inline-flex h-11 w-fit items-center gap-2 rounded-[12px] border border-border-control px-5 text-sm font-semibold text-ink transition-colors hover:bg-surface-raised"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Start over
          </button>
        </>
      )}
    </div>
  );
}
