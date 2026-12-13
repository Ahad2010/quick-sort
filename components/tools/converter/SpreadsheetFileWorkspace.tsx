"use client";

import { useId, useRef, useState } from "react";
import { FolderOpen, RotateCcw, Upload } from "lucide-react";
import { MAX_FILE_SIZE_BYTES } from "@/config/limits";
import ProgressOverlay, { ensureMinDuration, useFakeProgress } from "@/components/tools/converter/ProgressOverlay";
import HoldDownloadButton from "@/components/tools/converter/HoldDownloadButton";

type Transform = "csv-to-excel" | "excel-to-csv" | "excel-to-json";

const CONFIG: Record<
  Transform,
  { accept: string; inputLabel: string; outputExt: string; validate: (file: File) => string | null }
> = {
  "csv-to-excel": {
    accept: ".csv,text/csv",
    inputLabel: "CSV",
    outputExt: "xlsx",
    validate: (file) => (!/\.csv$/i.test(file.name) && file.type !== "text/csv" ? "This isn't a CSV file." : null),
  },
  "excel-to-csv": {
    accept: ".xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    inputLabel: "Excel",
    outputExt: "csv",
    validate: (file) => (!/\.xlsx?$/i.test(file.name) ? "This isn't an Excel file." : null),
  },
  "excel-to-json": {
    accept: ".xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    inputLabel: "Excel",
    outputExt: "json",
    validate: (file) => (!/\.xlsx?$/i.test(file.name) ? "This isn't an Excel file." : null),
  },
};

function outputName(originalName: string, ext: string): string {
  const lastDot = originalName.lastIndexOf(".");
  const base = (lastDot > 0 ? originalName.slice(0, lastDot) : originalName).replace(/[\\/:*?"<>|]+/g, "-").trim();
  return `${base || "file"}.${ext}`;
}

export default function SpreadsheetFileWorkspace({ transform }: { transform: Transform }) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const config = CONFIG[transform];

  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [phase, setPhase] = useState<"idle" | "processing" | "success">("idle");
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [resultName, setResultName] = useState<string | null>(null);
  const { percent, setPercent } = useFakeProgress(phase === "processing");

  const addFile = (f: File) => {
    setError(null);
    setPhase("idle");
    setResultUrl(null);
    if (f.size === 0) {
      setError("This file is empty.");
      return;
    }
    if (f.size > MAX_FILE_SIZE_BYTES) {
      setError(`This file is too large (max ${MAX_FILE_SIZE_BYTES / (1024 * 1024)} MB).`);
      return;
    }
    const validationError = config.validate(f);
    if (validationError) {
      setError(validationError);
      return;
    }
    setFile(f);
  };

  const startOver = () => {
    if (resultUrl) URL.revokeObjectURL(resultUrl);
    setFile(null);
    setError(null);
    setPhase("idle");
    setResultUrl(null);
    setResultName(null);
  };

  const convert = async () => {
    if (!file) return;
    setPhase("processing");
    setError(null);
    const startedAt = performance.now();
    try {
      const { csvFileToExcel, excelFileToCsv, excelFileToJson } = await import("@/engines/data/spreadsheet");
      let blob: Blob;
      if (transform === "csv-to-excel") {
        blob = await csvFileToExcel(file);
      } else if (transform === "excel-to-csv") {
        blob = new Blob([await excelFileToCsv(file)], { type: "text/csv" });
      } else {
        blob = new Blob([await excelFileToJson(file)], { type: "application/json" });
      }
      setPercent(100);
      await ensureMinDuration(startedAt);
      setResultUrl(URL.createObjectURL(blob));
      setResultName(outputName(file.name, config.outputExt));
      setPhase("success");
    } catch (err) {
      await ensureMinDuration(startedAt);
      setError(err instanceof Error ? err.message : "Conversion failed.");
      setPhase("idle");
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 rounded-3xl border border-border-decorative bg-surface p-5 sm:p-6">
      <div
        role="button"
        tabIndex={0}
        aria-label={`Add a ${config.inputLabel} file`}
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
        <p className="font-heading text-lg font-semibold text-ink">
          {file ? "Choose a different file" : `Drag & drop your ${config.inputLabel} file here`}
        </p>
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
          accept={config.accept}
          className="sr-only"
          onChange={(e) => {
            if (e.target.files?.length) addFile(e.target.files[0]);
            e.target.value = "";
          }}
        />
      </div>

      {file && !error && <p className="text-sm text-text-muted">{file.name}</p>}
      {error && <p className="text-sm text-error">{error}</p>}

      <div className="flex flex-wrap items-center gap-3">
        {phase !== "success" && file && !error && (
          <button
            type="button"
            disabled={phase === "processing"}
            onClick={convert}
            className="h-12 rounded-[12px] bg-primary px-6 font-heading font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            Convert
          </button>
        )}
        {phase === "success" && resultUrl && resultName && (
          <HoldDownloadButton href={resultUrl} download={resultName} />
        )}
        {(file || error) && (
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

      <ProgressOverlay open={phase === "processing"} percent={percent} title="Converting your file" statusLine="Working..." />
    </div>
  );
}
