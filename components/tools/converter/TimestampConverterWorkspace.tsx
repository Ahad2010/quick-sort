"use client";

import { useId, useState } from "react";
import { parseUnixTimestamp, parseDateString, nowTimestamp, type ParsedTimestamp } from "@/engines/text/timestamp";

function Result({ result }: { result: ParsedTimestamp }) {
  return (
    <div className="flex flex-col gap-2 rounded-[10px] border border-border-control bg-surface-raised p-3 text-sm text-ink">
      <p>
        <span className="font-semibold">Unix (seconds): </span>
        <span className="font-mono">{result.unixSeconds}</span>
      </p>
      <p>
        <span className="font-semibold">ISO 8601: </span>
        <span className="font-mono">{result.iso}</span>
      </p>
      <p>
        <span className="font-semibold">UTC: </span>
        <span className="font-mono">{result.utc}</span>
      </p>
      <p>
        <span className="font-semibold">Your local time: </span>
        <span className="font-mono">{result.local}</span>
      </p>
    </div>
  );
}

export default function TimestampConverterWorkspace() {
  const idA = useId();
  const idB = useId();
  const [unixInput, setUnixInput] = useState("");
  const [dateInput, setDateInput] = useState("");
  const [unixResult, setUnixResult] = useState<ParsedTimestamp | null>(null);
  const [dateResult, setDateResult] = useState<ParsedTimestamp | null>(null);
  const [unixError, setUnixError] = useState<string | null>(null);
  const [dateError, setDateError] = useState<string | null>(null);

  const convertUnixValue = (value: string) => {
    setUnixError(null);
    if (!value.trim()) {
      setUnixResult(null);
      return;
    }
    try {
      setUnixResult(parseUnixTimestamp(value));
    } catch (err) {
      setUnixResult(null);
      setUnixError(err instanceof Error ? err.message : "That doesn't look like a timestamp.");
    }
  };

  const convertDateValue = (value: string) => {
    setDateError(null);
    if (!value.trim()) {
      setDateResult(null);
      return;
    }
    try {
      setDateResult(parseDateString(value));
    } catch (err) {
      setDateResult(null);
      setDateError(err instanceof Error ? err.message : "That doesn't look like a date.");
    }
  };

  const useNow = () => {
    const n = nowTimestamp();
    setUnixInput(String(n.unixSeconds));
    setUnixResult(n);
    setUnixError(null);
  };

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 rounded-3xl border border-border-decorative bg-surface p-5 sm:p-6">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <label htmlFor={idA} className="text-sm font-medium text-ink">
            Unix timestamp -&gt; date
          </label>
          <button type="button" onClick={useNow} className="text-sm font-semibold text-primary hover:underline">
            Use now
          </button>
        </div>
        <input
          id={idA}
          value={unixInput}
          onChange={(e) => {
            setUnixInput(e.target.value);
            convertUnixValue(e.target.value);
          }}
          placeholder="1700000000"
          className="h-12 rounded-[10px] border border-border-control bg-surface-raised px-3 font-mono text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
        />
        {unixError && <p className="text-sm text-error">{unixError}</p>}
        {unixResult && <Result result={unixResult} />}
      </div>

      <div className="flex flex-col gap-2 border-t border-border-decorative pt-6">
        <label htmlFor={idB} className="text-sm font-medium text-ink">
          Date -&gt; Unix timestamp
        </label>
        <input
          id={idB}
          value={dateInput}
          onChange={(e) => {
            setDateInput(e.target.value);
            convertDateValue(e.target.value);
          }}
          placeholder="2026-01-15T12:00:00Z"
          className="h-12 rounded-[10px] border border-border-control bg-surface-raised px-3 font-mono text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
        />
        {dateError && <p className="text-sm text-error">{dateError}</p>}
        {dateResult && <Result result={dateResult} />}
      </div>
    </div>
  );
}
