"use client";

import { useRef, useState } from "react";
import { FolderOpen, Upload } from "lucide-react";

/** The shared single-file drop zone: drag and drop, click or keyboard. */
export default function FileDrop({
  accept,
  label,
  hint,
  hasFile,
  onFile,
}: {
  accept: string;
  label: string;
  hint: string;
  hasFile: boolean;
  onFile: (file: File) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const open = () => inputRef.current?.click();

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={label}
      onClick={open}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      }}
      onDragOver={(e) => {
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        if (e.dataTransfer.files.length) onFile(e.dataTransfer.files[0]);
      }}
      className={`flex cursor-pointer flex-col items-center gap-3 rounded-2xl border-2 border-dashed p-8 text-center transition-all duration-200 hover:border-primary/60 hover:bg-primary-soft/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:p-10 ${
        over ? "border-primary bg-primary-soft/30" : "border-border-control bg-surface"
      }`}
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-soft text-primary">
        <Upload className="h-6 w-6" aria-hidden="true" />
      </span>
      <p className="font-heading text-lg font-semibold text-ink">{hasFile ? "Choose a different file" : label}</p>
      <span className="pointer-events-none inline-flex h-12 items-center gap-2 rounded-[12px] bg-primary px-6 font-heading font-semibold text-white">
        <FolderOpen className="h-4 w-4" aria-hidden="true" />
        Choose File
      </span>
      <p className="text-xs text-text-muted">{hint}</p>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="sr-only"
        onChange={(e) => {
          if (e.target.files?.length) onFile(e.target.files[0]);
          e.target.value = "";
        }}
      />
    </div>
  );
}

export function checkFileSize(file: File, maxBytes: number): string | null {
  if (file.size === 0) return "This file is empty.";
  if (file.size > maxBytes) return `This file is too large (max ${maxBytes / (1024 * 1024)} MB).`;
  return null;
}

export function safeBaseName(name: string): string {
  const dot = name.lastIndexOf(".");
  return (dot > 0 ? name.slice(0, dot) : name).replace(/[\\/:*?"<>|]+/g, "-").trim() || "file";
}

export const formatSize = (bytes: number) =>
  bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
