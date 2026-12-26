"use client";

import { useState } from "react";
import { ArrowLeftRight, Copy, Download, RotateCcw, Upload } from "lucide-react";
import { compareTexts, unifiedPatch, type DiffResult, type DiffRow, type DiffSide } from "@/engines/text/diff";
import { checkFileSize } from "./FileDrop";

const MAX_TEXT_FILE_BYTES = 1024 * 1024;
const MAX_SHOWN_ROWS = 2000;

const SAMPLE_A = "Meeting notes\nDate: 12 March\nBudget: 4,000\nOwner: Sana\nShip the draft on Friday.";
const SAMPLE_B = "Meeting notes\nDate: 14 March\nBudget: 4,500\nOwner: Sana\nShip the final draft on Friday.\nBook the room.";

const secondaryButton =
  "inline-flex h-11 items-center gap-2 rounded-[12px] border border-border-control px-4 text-sm font-semibold text-ink transition-colors hover:bg-surface-raised focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus";

function Cell({ side, tone, mark }: { side?: DiffSide; tone: string; mark: string }) {
  return (
    <div className={`flex min-w-0 gap-2 px-2 py-0.5 ${side ? tone : "bg-surface-raised"}`}>
      <span className="w-8 shrink-0 select-none text-right text-text-muted">{side?.line}</span>
      <span className="w-3 shrink-0 select-none text-ink">{side ? mark : ""}</span>
      <span className="min-w-0 flex-1 whitespace-pre-wrap break-words text-ink">
        {side?.parts.map((part, i) =>
          part.changed ? (
            <strong key={i} className="rounded-sm bg-warning/25 font-semibold">{part.text}</strong>
          ) : (
            <span key={i}>{part.text}</span>
          ),
        )}
      </span>
    </div>
  );
}

const removedTone = "bg-error/10";
const addedTone = "bg-success/10";

function Row({ row }: { row: DiffRow }) {
  const same = row.kind === "same";
  return (
    <div className="grid border-t border-border-decorative first:border-t-0 md:grid-cols-2 md:divide-x md:divide-border-decorative">
      {/* On narrow screens the two sides stack, so an unchanged line is only shown once. */}
      <div className={same ? "hidden md:block" : row.left ? "" : "hidden md:block"}>
        <Cell side={row.left} tone={same ? "" : removedTone} mark={same ? "" : "-"} />
      </div>
      <div className={row.right ? "" : "hidden md:block"}>
        <Cell side={row.right} tone={same ? "" : addedTone} mark={same ? "" : "+"} />
      </div>
    </div>
  );
}

export default function TextDiffWorkspace() {
  const [left, setLeft] = useState("");
  const [right, setRight] = useState("");
  const [ignoreCase, setIgnoreCase] = useState(false);
  const [ignoreWhitespace, setIgnoreWhitespace] = useState(false);
  const [onlyChanges, setOnlyChanges] = useState(false);
  const [result, setResult] = useState<DiffResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const run = (a: string, b: string, options = { ignoreCase, ignoreWhitespace }) => {
    setCopied(false);
    if (!a && !b) {
      setError("Paste or upload some text on both sides first.");
      return setResult(null);
    }
    try {
      setError(null);
      setResult(compareTexts(a, b, options));
    } catch (err) {
      setResult(null);
      setError(err instanceof Error ? err.message : "These texts could not be compared.");
    }
  };

  const loadFile = async (file: File, set: (text: string) => void) => {
    const sizeError = checkFileSize(file, MAX_TEXT_FILE_BYTES);
    if (sizeError) return setError(sizeError);
    const text = await file.text();
    if (text.includes("\u0000")) return setError("This doesn't look like a text file.");
    setError(null);
    setResult(null);
    set(text);
  };

  const report = () =>
    (result?.rows ?? [])
      .flatMap((row) => {
        const text = (side?: DiffSide) => side?.parts.map((part) => part.text).join("") ?? "";
        if (row.kind === "same") return [`  ${text(row.left)}`];
        return [...(row.left ? [`- ${text(row.left)}`] : []), ...(row.right ? [`+ ${text(row.right)}`] : [])];
      })
      .join("\n");

  const download = () => {
    const url = URL.createObjectURL(new Blob([unifiedPatch(left, right)], { type: "text/plain" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "changes.diff";
    link.click();
    URL.revokeObjectURL(url);
  };

  const identical = result && result.added + result.removed + result.changed === 0;
  const shown = result ? result.rows.filter((row) => !onlyChanges || row.kind !== "same") : [];

  return (
    <div className="mx-auto flex w-full min-w-0 max-w-5xl flex-col gap-4 rounded-3xl border border-border-decorative bg-surface p-4 sm:p-6">
      <div className="grid gap-4 md:grid-cols-2">
        {[
          { id: "diff-left", title: "Original text", value: left, set: setLeft },
          { id: "diff-right", title: "Changed text", value: right, set: setRight },
        ].map((box) => (
          <div key={box.id} className="flex min-w-0 flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor={box.id} className="font-heading text-sm font-semibold text-ink">{box.title}</label>
              <label className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-primary focus-within:outline focus-within:outline-2 focus-within:outline-focus hover:underline">
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                Upload file
                <input
                  type="file"
                  accept="text/*,.txt,.md,.csv,.json,.xml,.yaml,.yml,.js,.ts,.html,.css,.py,.log,.srt"
                  className="sr-only"
                  onChange={(e) => {
                    if (e.target.files?.[0]) loadFile(e.target.files[0], box.set);
                    e.target.value = "";
                  }}
                />
              </label>
            </div>
            <textarea
              id={box.id}
              value={box.value}
              rows={10}
              spellCheck={false}
              placeholder="Paste text here"
              onChange={(e) => {
                box.set(e.target.value);
                setResult(null);
              }}
              className="w-full rounded-[10px] border border-border-control bg-surface p-3 font-mono text-sm text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
            />
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={ignoreCase}
            onChange={(e) => {
              setIgnoreCase(e.target.checked);
              if (result) run(left, right, { ignoreCase: e.target.checked, ignoreWhitespace });
            }}
          />
          Ignore capital letters
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={ignoreWhitespace}
            onChange={(e) => {
              setIgnoreWhitespace(e.target.checked);
              if (result) run(left, right, { ignoreCase, ignoreWhitespace: e.target.checked });
            }}
          />
          Ignore extra spaces
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={onlyChanges} onChange={(e) => setOnlyChanges(e.target.checked)} />
          Show changed lines only
        </label>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => run(left, right)}
          className="h-12 rounded-[12px] bg-primary px-6 font-heading font-semibold text-white transition-colors hover:bg-primary-hover"
        >
          Compare
        </button>
        <button
          type="button"
          onClick={() => {
            setLeft(right);
            setRight(left);
            if (result) run(right, left);
          }}
          className={secondaryButton}
        >
          <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
          Swap
        </button>
        <button
          type="button"
          onClick={() => {
            setLeft(SAMPLE_A);
            setRight(SAMPLE_B);
            run(SAMPLE_A, SAMPLE_B);
          }}
          className={secondaryButton}
        >
          Try an example
        </button>
        <button
          type="button"
          onClick={() => {
            setLeft("");
            setRight("");
            setResult(null);
            setError(null);
          }}
          className={secondaryButton}
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Start over
        </button>
      </div>

      {error && <p className="text-sm text-error" role="alert">{error}</p>}

      {result && (
        <div className="flex min-w-0 flex-col gap-3">
          <p className="font-heading font-semibold text-ink" role="status">
            {identical
              ? "No differences found."
              : `${result.changed} changed, ${result.added} added, ${result.removed} removed`}
          </p>
          {!identical && (
            <>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={async () => {
                    await navigator.clipboard.writeText(report());
                    setCopied(true);
                  }}
                  className={secondaryButton}
                >
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  {copied ? "Copied" : "Copy result"}
                </button>
                <button type="button" onClick={download} className={secondaryButton}>
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download .diff
                </button>
              </div>
              <div className="max-h-[32rem] overflow-y-auto rounded-2xl border border-border-decorative font-mono text-xs sm:text-sm" tabIndex={0} aria-label="Differences">
                {shown.slice(0, MAX_SHOWN_ROWS).map((row, i) => (
                  <Row key={i} row={row} />
                ))}
              </div>
              {shown.length > MAX_SHOWN_ROWS && (
                <p className="text-sm text-text-muted">
                  Showing the first {MAX_SHOWN_ROWS.toLocaleString("en-US")} lines. The download has everything.
                </p>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
