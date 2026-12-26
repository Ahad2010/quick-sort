"use client";

import { useEffect, useState } from "react";
import { CircleCheck, RotateCcw } from "lucide-react";
import { MAX_FILE_SIZE_BYTES, MAX_FILE_SIZE_MB } from "@/config/limits";
import FileDrop, { checkFileSize, formatSize, safeBaseName } from "./FileDrop";
import ProgressOverlay, { ensureMinDuration, useFakeProgress } from "./ProgressOverlay";
import HoldDownloadButton from "./HoldDownloadButton";
import type { ExcelSheet, PageOrientation } from "@/engines/pdf/excel-to-pdf";
import type { WordDocument } from "@/engines/pdf/word-to-pdf";

type Source = { kind: "excel"; sheets: ExcelSheet[] } | { kind: "word"; document: WordDocument };
type Result = { url: string; size: number; pages: number; warnings: string[] };

const PREVIEW_ROWS = 6;
const PREVIEW_BLOCKS = 8;

const COPY = {
  excel: {
    accept: ".xlsx,.xls",
    label: "Drag & drop your Excel file here",
    hint: `XLSX or XLS, up to ${MAX_FILE_SIZE_MB} MB`,
  },
  word: {
    accept: ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    label: "Drag & drop your Word file here",
    hint: `DOCX, up to ${MAX_FILE_SIZE_MB} MB`,
  },
};

/** Excel to PDF and Word to PDF: check the file, show what was read, then build the PDF. */
export default function OfficeToPdfWorkspace({ kind }: { kind: "excel" | "word" }) {
  const copy = COPY[kind];
  const [name, setName] = useState("");
  const [source, setSource] = useState<Source | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<"checking" | "converting" | null>(null);
  const [orientation, setOrientation] = useState<PageOrientation>("auto");
  const [fitPages, setFitPages] = useState(0);
  const [headerRow, setHeaderRow] = useState(true);
  const [sheetNames, setSheetNames] = useState(true);
  const { percent, setPercent } = useFakeProgress(busy === "converting");

  useEffect(() => () => void (result && URL.revokeObjectURL(result.url)), [result]);

  const startOver = () => {
    setName("");
    setSource(null);
    setResult(null);
    setError(null);
  };

  const addFile = async (file: File) => {
    startOver();
    const sizeError = checkFileSize(file, MAX_FILE_SIZE_BYTES);
    if (sizeError) return setError(sizeError);
    setBusy("checking");
    try {
      if (kind === "excel") {
        const { readExcelSheets } = await import("@/engines/pdf/excel-to-pdf");
        setSource({ kind: "excel", sheets: await readExcelSheets(file) });
      } else {
        const { readWordDocument } = await import("@/engines/pdf/word-to-pdf");
        setSource({ kind: "word", document: await readWordDocument(file) });
      }
      setName(file.name);
    } catch (err) {
      setError(err instanceof Error ? err.message : "This file could not be read.");
    } finally {
      setBusy(null);
    }
  };

  const convert = async () => {
    if (!source) return;
    setBusy("converting");
    setError(null);
    const startedAt = performance.now();
    try {
      const warnings: string[] = [];
      let pdf;
      if (source.kind === "excel") {
        const { excelSheetsToPdf } = await import("@/engines/pdf/excel-to-pdf");
        const skipped = source.sheets.reduce((sum, sheet) => sum + sheet.skippedPictures, 0);
        if (skipped > 0) warnings.push(`${skipped} picture(s) use a format the browser can't draw and were left out.`);
        pdf = await excelSheetsToPdf(source.sheets, { orientation, headerRow, sheetNames, fitPages: fitPages || undefined });
      } else {
        const { wordDocumentToPdf } = await import("@/engines/pdf/word-to-pdf");
        pdf = await wordDocumentToPdf(source.document, fitPages || undefined);
        if (source.document.skippedImages > 0) {
          warnings.push(`${source.document.skippedImages} picture(s) use a format the browser can't draw and were left out.`);
        }
      }
      if (!pdf.fitted) {
        warnings.push(
          `Too much content for ${fitPages} page${fitPages > 1 ? "s" : ""} at a readable size, so the PDF has ${pdf.pages}.`,
        );
      }
      if (pdf.unsupportedCharacters > 0) {
        warnings.push(
          `${pdf.unsupportedCharacters} character(s), such as Urdu, Arabic, Chinese or emoji, can't be shown and appear as "?". Check the PDF before sending it.`,
        );
      }
      setPercent(100);
      await ensureMinDuration(startedAt);
      setResult({ url: URL.createObjectURL(pdf.blob), size: pdf.blob.size, pages: pdf.pages, warnings });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Conversion failed.");
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="mx-auto flex w-full min-w-0 max-w-2xl flex-col gap-4 rounded-3xl border border-border-decorative bg-surface p-5 sm:p-6">
      {!result && (
        <FileDrop accept={copy.accept} label={copy.label} hint={copy.hint} hasFile={!!source} onFile={addFile} />
      )}

      {busy === "checking" && <p className="text-sm text-text-muted" role="status">Reading your file...</p>}
      {error && <p className="text-sm text-error" role="alert">{error}</p>}

      {source && !result && (
        <div className="min-w-0 rounded-2xl border border-border-decorative p-4">
          <p className="break-words font-heading font-semibold text-ink">{name}</p>
          {source.kind === "excel" ? (
            <>
              <p className="text-sm text-text-muted">
                {source.sheets.length} sheet{source.sheets.length > 1 ? "s" : ""}:{" "}
                {source.sheets.map((sheet) => `${sheet.name} (${sheet.rows.length} rows)`).join(", ")}
              </p>
              <div className="mt-3 overflow-x-auto" tabIndex={0} aria-label="Preview of the first sheet">
                <table className="border-collapse text-xs">
                  <tbody>
                    {source.sheets[0].rows.slice(0, PREVIEW_ROWS).map((row, r) => (
                      <tr key={r}>
                        {row.slice(0, 8).map((cell, c) => (
                          <td
                            key={c}
                            className={`max-w-40 truncate border border-border-decorative px-2 py-1 text-ink ${cell.alignRight ? "text-right" : ""} ${r === 0 && headerRow ? "bg-surface-raised font-semibold" : ""}`}
                          >
                            {cell.runs[0].text}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <div className="mt-3 flex max-h-56 flex-col gap-1 overflow-y-auto text-sm" tabIndex={0} aria-label="Preview of the document">
              {source.document.blocks.slice(0, PREVIEW_BLOCKS).map((block, i) => (
                <p key={i} className={`break-words ${block.type === "heading" ? "font-semibold text-ink" : "text-text-muted"}`}>
                  {block.type === "table"
                    ? `[Table, ${block.rows.length} rows]`
                    : block.type === "image"
                      ? "[Picture]"
                      : block.type === "page-break"
                        ? "[Page break]"
                        : `${block.type === "list-item" ? `${block.marker} ` : ""}${block.runs.map((run) => run.text).join("")}`}
                </p>
              ))}
              {source.document.blocks.length > PREVIEW_BLOCKS && <p className="text-text-muted">...</p>}
            </div>
          )}
        </div>
      )}

      {source && !result && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-ink">
          <label className="flex items-center gap-2">
            Length
            <select
              value={fitPages}
              onChange={(e) => setFitPages(Number(e.target.value))}
              className="h-11 rounded-[10px] border border-border-control bg-surface px-3"
            >
              <option value={0}>Normal size</option>
              <option value={1}>Fit on 1 page</option>
              <option value={2}>Fit on 2 pages</option>
              <option value={3}>Fit on 3 pages</option>
            </select>
          </label>
          {source.kind === "excel" && (
            <>
              <label className="flex items-center gap-2">
                Page
                <select
                  value={orientation}
                  onChange={(e) => setOrientation(e.target.value as PageOrientation)}
                  className="h-11 rounded-[10px] border border-border-control bg-surface px-3"
                >
                  <option value="auto">Auto</option>
                  <option value="portrait">Portrait</option>
                  <option value="landscape">Landscape</option>
                </select>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={headerRow} onChange={(e) => setHeaderRow(e.target.checked)} />
                Repeat first row on every page
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={sheetNames} onChange={(e) => setSheetNames(e.target.checked)} />
                Print sheet names
              </label>
            </>
          )}
        </div>
      )}

      {result && (
        <div className="flex flex-col items-center gap-3 text-center" role="status">
          <CircleCheck className="h-12 w-12 text-success" aria-hidden="true" />
          <p className="font-heading text-lg font-semibold text-ink">Your PDF is ready</p>
          <p className="text-sm text-text-muted">
            {result.pages} page{result.pages > 1 ? "s" : ""}, {formatSize(result.size)}
          </p>
          {result.warnings.map((warning) => (
            <p key={warning} className="text-sm text-warning">{warning}</p>
          ))}
          <HoldDownloadButton href={result.url} download={`${safeBaseName(name)}.pdf`} label="Hold to download PDF" />
        </div>
      )}

      <div className="flex flex-wrap justify-center gap-3">
        {source && !result && (
          <button
            type="button"
            disabled={busy !== null}
            onClick={convert}
            className="h-12 rounded-[12px] bg-primary px-6 font-heading font-semibold text-white transition-colors hover:bg-primary-hover disabled:opacity-50"
          >
            Convert to PDF
          </button>
        )}
        {(source || error) && (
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

      <ProgressOverlay open={busy === "converting"} percent={percent} title="Building your PDF" statusLine="Working..." />
    </div>
  );
}
