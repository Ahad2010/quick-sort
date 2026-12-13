"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AlignCenter, AlignLeft, AlignRight, Check, Copy, FolderOpen, RotateCcw, Search, Upload } from "lucide-react";
import { MAX_FILE_SIZE_BYTES } from "@/config/limits";
import { GOOGLE_FONTS, googleFontStylesheetUrl, type GoogleFontName } from "@/engines/text/google-fonts";

const SAMPLE_TEXT = "The quick brown fox jumps over the lazy dog";
const PREVIEW_SIZES = [12, 14, 16, 18, 24, 32, 48, 64];
const FONT_EXTENSIONS = [".ttf", ".otf", ".woff", ".woff2"];
const WEIGHTS = [300, 400, 500, 600, 700, 800];
type Align = "left" | "center" | "right";

function isSupportedFontFile(file: File): boolean {
  const name = file.name.toLowerCase();
  return FONT_EXTENSIONS.some((ext) => name.endsWith(ext));
}

/**
 * Lets you try a font two ways - upload your own file (read with the
 * browser's FontFace API, nothing uploaded to a server) or pick one of a
 * curated list of Google Fonts (loaded on demand from Google's own CSS2
 * stylesheet, the same way any site loads a web font). Either way, the
 * result is previewed with your own sample text, size, weight, letter
 * spacing, line height, alignment and colors - plus a ready-to-copy CSS
 * snippet for whichever Google Font you picked.
 */
export default function FontMakerWorkspace() {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const faceRef = useRef<FontFace | null>(null);
  const linkRef = useRef<HTMLLinkElement | null>(null);

  const [customFamily, setCustomFamily] = useState<string | null>(null);
  const [customFileName, setCustomFileName] = useState<string | null>(null);
  const [googleFont, setGoogleFont] = useState<GoogleFontName | null>(null);
  const [fontLoading, setFontLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [sampleText, setSampleText] = useState(SAMPLE_TEXT);
  const [size, setSize] = useState(32);
  const [weight, setWeight] = useState(400);
  const [letterSpacing, setLetterSpacing] = useState(0);
  const [lineHeight, setLineHeight] = useState(1.3);
  const [align, setAlign] = useState<Align>("left");
  const [textColor, setTextColor] = useState("#1F2427");
  const [bgColor, setBgColor] = useState("#FFFFFF");
  const [error, setError] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [copied, setCopied] = useState(false);

  const activeFamily = customFamily ?? googleFont ?? null;

  useEffect(() => {
    return () => {
      if (faceRef.current) document.fonts.delete(faceRef.current);
      if (linkRef.current) linkRef.current.remove();
    };
  }, []);

  const selectGoogleFont = (family: GoogleFontName) => {
    setError(null);
    setFontLoading(true);
    if (linkRef.current) linkRef.current.remove();
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = googleFontStylesheetUrl(family);
    link.onload = () => setFontLoading(false);
    link.onerror = () => {
      setFontLoading(false);
      setError("Could not load this font from Google Fonts. Check your connection and try again.");
    };
    document.head.appendChild(link);
    linkRef.current = link;
    if (faceRef.current) {
      document.fonts.delete(faceRef.current);
      faceRef.current = null;
    }
    setCustomFamily(null);
    setCustomFileName(null);
    setGoogleFont(family);
  };

  const loadCustomFont = async (file: File) => {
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
      if (linkRef.current) {
        linkRef.current.remove();
        linkRef.current = null;
      }
      setGoogleFont(null);
      setCustomFamily(family);
      setCustomFileName(file.name);
    } catch {
      setError("This font file could not be read. It may be corrupted or in an unsupported format.");
    }
  };

  const startOver = () => {
    if (faceRef.current) document.fonts.delete(faceRef.current);
    if (linkRef.current) linkRef.current.remove();
    faceRef.current = null;
    linkRef.current = null;
    setCustomFamily(null);
    setCustomFileName(null);
    setGoogleFont(null);
    setSampleText(SAMPLE_TEXT);
    setError(null);
  };

  const onDrop: React.DragEventHandler<HTMLDivElement> = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) loadCustomFont(file);
  };

  const filteredFonts = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return GOOGLE_FONTS;
    return GOOGLE_FONTS.filter((name) => name.toLowerCase().includes(q));
  }, [search]);

  const snippet = googleFont
    ? `<link rel="stylesheet" href="${googleFontStylesheetUrl(googleFont)}">\n\n.my-text {\n  font-family: "${googleFont}", sans-serif;\n  font-weight: ${weight};\n  letter-spacing: ${letterSpacing}px;\n  line-height: ${lineHeight};\n}`
    : null;

  const copySnippet = async () => {
    if (!snippet) return;
    await navigator.clipboard.writeText(snippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const previewStyle = activeFamily
    ? {
        fontFamily: `"${activeFamily}", sans-serif`,
        fontWeight: weight,
        letterSpacing: `${letterSpacing}px`,
        lineHeight,
        textAlign: align,
        color: textColor,
        backgroundColor: bgColor,
      }
    : undefined;

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-4 rounded-3xl border border-border-decorative bg-surface p-5 sm:p-6">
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
        className={`flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 border-dashed bg-surface p-6 text-center transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${
          isDragOver
            ? "scale-[1.01] border-primary bg-primary-soft shadow-[0_12px_32px_rgba(215,38,43,0.15)]"
            : "border-border-control hover:border-primary/60 hover:bg-primary-soft/20"
        }`}
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-soft text-primary">
          <Upload className="h-5 w-5" aria-hidden="true" />
        </span>
        <p className="font-heading font-semibold text-ink">
          {customFileName ? `Custom font loaded: ${customFileName}` : "Drag & drop your own font file, or choose one below"}
        </p>
        <span className="pointer-events-none inline-flex h-10 items-center gap-2 rounded-[12px] bg-primary px-5 text-sm font-heading font-semibold text-white">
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
            if (file) loadCustomFont(file);
            e.target.value = "";
          }}
        />
      </div>

      {error && <p className="text-sm text-error">{error}</p>}

      <div className="grid gap-4 sm:grid-cols-[220px_1fr]">
        <div className="flex flex-col gap-2 rounded-2xl border border-border-decorative bg-surface-raised p-3 sm:max-h-[420px]">
          <label className="flex items-center gap-2 rounded-[10px] border border-border-control bg-surface px-3 py-2">
            <Search className="h-4 w-4 shrink-0 text-text-muted" aria-hidden="true" />
            <span className="sr-only">Search Google Fonts</span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search fonts..."
              className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-text-muted"
            />
          </label>
          <ul className="flex flex-col gap-0.5 overflow-y-auto sm:max-h-80">
            {filteredFonts.map((name) => (
              <li key={name}>
                <button
                  type="button"
                  onClick={() => selectGoogleFont(name)}
                  className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                    googleFont === name ? "bg-primary text-white" : "text-ink hover:bg-surface"
                  }`}
                >
                  {name}
                </button>
              </li>
            ))}
            {filteredFonts.length === 0 && (
              <li className="px-3 py-2 text-sm text-text-muted">No fonts match &quot;{search}&quot;.</li>
            )}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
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

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
              Size ({size}px)
              <input type="range" min={12} max={96} value={size} onChange={(e) => setSize(Number(e.target.value))} />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
              Weight
              <select
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="h-10 rounded-[10px] border border-border-control bg-surface-raised px-3 text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
              >
                {WEIGHTS.map((w) => (
                  <option key={w} value={w}>
                    {w}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
              Letter spacing ({letterSpacing}px)
              <input
                type="range"
                min={-2}
                max={10}
                step={0.5}
                value={letterSpacing}
                onChange={(e) => setLetterSpacing(Number(e.target.value))}
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
              Line height ({lineHeight.toFixed(1)})
              <input
                type="range"
                min={1}
                max={2.5}
                step={0.1}
                value={lineHeight}
                onChange={(e) => setLineHeight(Number(e.target.value))}
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
              Text color
              <input
                type="color"
                value={textColor}
                onChange={(e) => setTextColor(e.target.value)}
                className="h-10 w-full cursor-pointer rounded-[10px] border border-border-control bg-surface-raised p-1"
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
              Background color
              <input
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="h-10 w-full cursor-pointer rounded-[10px] border border-border-control bg-surface-raised p-1"
              />
            </label>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-ink">Align</span>
            {([
              { id: "left" as const, Icon: AlignLeft },
              { id: "center" as const, Icon: AlignCenter },
              { id: "right" as const, Icon: AlignRight },
            ]).map(({ id, Icon }) => (
              <button
                key={id}
                type="button"
                aria-pressed={align === id}
                onClick={() => setAlign(id)}
                className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
                  align === id ? "border-primary bg-primary text-white" : "border-border-control text-ink hover:bg-surface-raised"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </button>
            ))}
          </div>

          {activeFamily ? (
            <div
              className="flex flex-col gap-4 overflow-hidden rounded-2xl border border-border-decorative p-4"
              style={{ backgroundColor: bgColor }}
            >
              <p style={{ ...previewStyle, fontSize: size }} className="break-words">
                {fontLoading ? "Loading font..." : sampleText || SAMPLE_TEXT}
              </p>
              <div className="flex flex-col gap-2 border-t border-border-decorative/50 pt-3">
                {PREVIEW_SIZES.map((previewSize) => (
                  <p
                    key={previewSize}
                    style={{ ...previewStyle, fontSize: previewSize }}
                    className="truncate"
                    title={`${previewSize}px`}
                  >
                    {sampleText || SAMPLE_TEXT}
                  </p>
                ))}
              </div>
            </div>
          ) : (
            <p className="rounded-2xl border border-border-decorative bg-surface-raised p-6 text-center text-sm text-text-muted">
              Upload a font file, or pick a Google Font from the list, to see a preview.
            </p>
          )}

          {snippet && (
            <div className="flex flex-col gap-2 rounded-2xl border border-border-decorative bg-ink p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white">Use it on your website</span>
                <button
                  type="button"
                  onClick={copySnippet}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/20 px-3 text-xs font-semibold text-white transition-colors hover:bg-white/10"
                >
                  {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                  {copied ? "Copied!" : "Copy code"}
                </button>
              </div>
              <pre className="overflow-x-auto whitespace-pre-wrap break-all font-mono text-xs text-white/80">{snippet}</pre>
            </div>
          )}

          {activeFamily && (
            <button
              type="button"
              onClick={startOver}
              className="inline-flex h-11 w-fit items-center gap-2 rounded-[12px] border border-border-control px-5 text-sm font-semibold text-ink transition-colors hover:bg-surface-raised"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Start over
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
