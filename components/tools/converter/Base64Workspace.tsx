"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, Copy, Download, RotateCcw, Upload } from "lucide-react";
import { MAX_FILE_SIZE_BYTES } from "@/config/limits";

const DATA_URI_RE = /^data:([^;,]+)?(;base64)?,([\s\S]*)$/;

function sizeOfBase64(b64: string): number {
  const clean = b64.replace(/\s+/g, "");
  const padding = clean.endsWith("==") ? 2 : clean.endsWith("=") ? 1 : 0;
  return Math.floor((clean.length * 3) / 4) - padding;
}

/** Image -> base64 data URI, or back again - text in, text out, no canvas. */
export default function Base64Workspace({ mode }: { mode: "encode" | "decode" }) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  // Encode state
  const [fileName, setFileName] = useState<string | null>(null);
  const [dataUri, setDataUri] = useState<string | null>(null);
  const [encodeError, setEncodeError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Decode state
  const [pasted, setPasted] = useState("");
  const [decodeError, setDecodeError] = useState<string | null>(null);
  const [decodedUrl, setDecodedUrl] = useState<string | null>(null);
  const [decodedName, setDecodedName] = useState<string | null>(null);
  const [decodedSize, setDecodedSize] = useState<number | null>(null);

  const readFile = (file: File) => {
    setEncodeError(null);
    if (file.size === 0) {
      setEncodeError("This file is empty.");
      return;
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      setEncodeError(`This file is too large (max ${MAX_FILE_SIZE_BYTES / (1024 * 1024)} MB).`);
      return;
    }
    if (!file.type.startsWith("image/")) {
      setEncodeError("This isn't an image file.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setDataUri(typeof reader.result === "string" ? reader.result : null);
      setFileName(file.name);
    };
    reader.onerror = () => setEncodeError("This file could not be read.");
    reader.readAsDataURL(file);
  };

  const copyToClipboard = async () => {
    if (!dataUri) return;
    await navigator.clipboard.writeText(dataUri);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    if (mode !== "encode") return;
    const onPaste = (e: ClipboardEvent) => {
      const item = Array.from(e.clipboardData?.items ?? []).find(
        (it) => it.kind === "file" && it.type.startsWith("image/"),
      );
      const file = item?.getAsFile();
      if (file) readFile(file);
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [mode]);

  const startOverEncode = () => {
    setFileName(null);
    setDataUri(null);
    setEncodeError(null);
  };

  const decode = () => {
    setDecodeError(null);
    if (decodedUrl) URL.revokeObjectURL(decodedUrl);
    setDecodedUrl(null);
    setDecodedName(null);
    setDecodedSize(null);

    const trimmed = pasted.trim();
    if (!trimmed) return;

    const match = trimmed.match(DATA_URI_RE);
    let mimeType = "image/png";
    let base64Part = trimmed;
    if (match) {
      mimeType = match[1] || "image/png";
      base64Part = match[3];
      if (!match[2]) {
        setDecodeError("That data URI isn't base64-encoded - paste one starting with \"data:image/...;base64,\".");
        return;
      }
    }

    try {
      const binary = atob(base64Part.replace(/\s+/g, ""));
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      const blob = new Blob([bytes], { type: mimeType });
      const extension = mimeType.split("/")[1]?.replace("+xml", "") || "png";
      setDecodedUrl(URL.createObjectURL(blob));
      setDecodedName(`decoded-image.${extension}`);
      setDecodedSize(bytes.length);
    } catch {
      setDecodeError("That doesn't look like valid base64 - check for missing characters or extra text.");
    }
  };

  const startOverDecode = () => {
    if (decodedUrl) URL.revokeObjectURL(decodedUrl);
    setPasted("");
    setDecodeError(null);
    setDecodedUrl(null);
    setDecodedName(null);
    setDecodedSize(null);
  };

  if (mode === "decode") {
    return (
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 rounded-3xl border border-border-decorative bg-surface p-5 sm:p-6">
        <label htmlFor={`${inputId}-b64`} className="text-sm font-medium text-ink">
          Paste base64 or a data URI
        </label>
        <textarea
          id={`${inputId}-b64`}
          value={pasted}
          onChange={(e) => {
            setPasted(e.target.value);
            setDecodeError(null);
          }}
          rows={6}
          placeholder="data:image/png;base64,iVBORw0KGgoAAAANSUhEUg..."
          className="w-full rounded-[10px] border border-border-control bg-surface-raised p-3 font-mono text-sm text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
        />
        {decodeError && <p className="text-sm text-error">{decodeError}</p>}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={!pasted.trim()}
            onClick={decode}
            className="h-12 rounded-[12px] bg-primary px-8 font-heading font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            Convert to image
          </button>
          {(pasted || decodedUrl) && (
            <button
              type="button"
              onClick={startOverDecode}
              className="inline-flex h-12 items-center gap-2 rounded-[12px] border border-border-control px-6 font-heading font-semibold text-ink transition-colors hover:bg-surface-raised"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Start over
            </button>
          )}
        </div>

        {decodedUrl && decodedName && (
          <div className="flex items-center gap-4 rounded-xl border border-border-decorative bg-surface p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={decodedUrl} alt="" width={56} height={56} className="h-14 w-14 shrink-0 rounded-lg object-cover" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-ink">{decodedName}</p>
              <p className="text-sm text-text-muted">{((decodedSize ?? 0) / 1024).toFixed(0)} KB</p>
            </div>
            <a
              href={decodedUrl}
              download={decodedName}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-[10px] border border-primary px-3 text-sm font-semibold text-primary transition-colors hover:bg-primary-soft"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download
            </a>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 rounded-3xl border border-border-decorative bg-surface p-5 sm:p-6">
      {!dataUri && (
        <div
          role="button"
          tabIndex={0}
          aria-label="Add an image file"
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
          onDrop={(e) => {
            e.preventDefault();
            setIsDragOver(false);
            if (e.dataTransfer.files[0]) readFile(e.dataTransfer.files[0]);
          }}
          className={`flex cursor-pointer flex-col items-center gap-3 rounded-2xl border-2 border-dashed p-8 text-center transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:p-10 ${
            isDragOver
              ? "scale-[1.01] border-primary bg-primary-soft shadow-[0_12px_32px_rgba(215,38,43,0.15)]"
              : "border-border-control bg-primary-soft/30 hover:border-primary/60 hover:bg-primary-soft/40"
          }`}
        >
          <p className="font-heading text-lg font-semibold text-ink">Drop your image here</p>
          <p className="text-sm text-text-muted">or click to browse - you can also paste with Ctrl+V</p>
          <span className="pointer-events-none mt-1 inline-flex h-12 items-center gap-2 rounded-[12px] bg-primary px-6 font-heading font-semibold text-white">
            <Upload className="h-4 w-4" aria-hidden="true" />
            Select an image
          </span>
          <p className="text-xs text-text-muted">up to {MAX_FILE_SIZE_BYTES / (1024 * 1024)} MB</p>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(e) => {
              if (e.target.files?.[0]) readFile(e.target.files[0]);
              e.target.value = "";
            }}
          />
        </div>
      )}

      {encodeError && <p className="text-sm text-error">{encodeError}</p>}

      {dataUri && fileName && (
        <>
          <div className="flex items-center gap-4 rounded-xl border border-border-decorative bg-surface p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={dataUri} alt="" width={56} height={56} className="h-14 w-14 shrink-0 rounded-lg object-cover" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-ink">{fileName}</p>
              <p className="text-sm text-text-muted">{(sizeOfBase64(dataUri) / 1024).toFixed(0)} KB as base64</p>
            </div>
          </div>

          <label htmlFor={`${inputId}-out`} className="text-sm font-medium text-ink">
            Base64 data URI
          </label>
          <textarea
            id={`${inputId}-out`}
            readOnly
            value={dataUri}
            rows={6}
            className="w-full rounded-[10px] border border-border-control bg-surface-raised p-3 font-mono text-xs text-ink"
            onFocus={(e) => e.currentTarget.select()}
          />

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={copyToClipboard}
              className="inline-flex h-12 items-center gap-2 rounded-[12px] bg-primary px-6 font-heading font-semibold text-white transition-colors hover:bg-primary-hover"
            >
              {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
              {copied ? "Copied!" : "Copy to clipboard"}
            </button>
            <button
              type="button"
              onClick={startOverEncode}
              className="inline-flex h-12 items-center gap-2 rounded-[12px] border border-border-control px-6 font-heading font-semibold text-ink transition-colors hover:bg-surface-raised"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Start over
            </button>
          </div>
        </>
      )}
    </div>
  );
}
