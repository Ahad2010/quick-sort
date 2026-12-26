"use client";

import { useEffect, useId, useMemo, useState, useSyncExternalStore } from "react";
import { X } from "lucide-react";
import {
  TIMEZONE_COUNTRIES,
  formatOffsetDiff,
  formatZonedTime,
  getOffsetMinutes,
} from "@/engines/text/timezone";

const noopSubscribe = () => () => {};

const DEFAULT_BASE = "Asia/Karachi";
const DEFAULT_COMPARE = ["America/New_York", "Europe/London", "Asia/Dubai", "Asia/Tokyo"];

function countryName(timeZone: string): string {
  return TIMEZONE_COUNTRIES.find((c) => c.timeZone === timeZone)?.name ?? timeZone;
}

/** A live clock card: one country's current time plus (for compare rows) its offset vs the base. */
function ClockCard({
  timeZone,
  now,
  diffMinutes,
  onRemove,
}: {
  timeZone: string;
  now: Date;
  diffMinutes?: number;
  onRemove?: () => void;
}) {
  // The page is built ahead of time, so the clock is only printed once it runs
  // in the visitor's browser. Printing the build time would not match.
  const live = useSyncExternalStore(noopSubscribe, () => true, () => false);

  return (
    <div className="flex items-center justify-between gap-3 rounded-[12px] border border-border-control bg-surface-raised p-4">
      <div className="min-w-0">
        <p className="truncate font-heading font-semibold text-ink">{countryName(timeZone)}</p>
        <p className="font-mono text-sm text-text-muted">{live ? formatZonedTime(timeZone, now) : "Loading time..."}</p>
        {diffMinutes !== undefined && (
          <p className={`mt-1 text-sm font-medium ${diffMinutes === 0 ? "text-text-muted" : "text-primary"}`}>
            {formatOffsetDiff(diffMinutes)} Pakistan
          </p>
        )}
      </div>
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${countryName(timeZone)}`}
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-text-muted transition-colors hover:bg-surface hover:text-error"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

/**
 * World Clock / Time Zone Comparison: Pakistan time is the fixed base
 * (every entry's offset is shown relative to it), and any country from
 * TIMEZONE_COUNTRIES can be added to compare against it. All computed
 * client-side with the browser's own Intl time zone database - no network
 * request, no server.
 */
export default function TimezoneCompareWorkspace() {
  const selectId = useId();
  const [compareZones, setCompareZones] = useState<string[]>(DEFAULT_COMPARE);
  const [pendingZone, setPendingZone] = useState("");
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const baseOffset = useMemo(() => getOffsetMinutes(DEFAULT_BASE, now), [now]);

  const addZone = () => {
    if (!pendingZone || compareZones.includes(pendingZone) || pendingZone === DEFAULT_BASE) return;
    setCompareZones((prev) => [...prev, pendingZone]);
    setPendingZone("");
  };

  const removeZone = (timeZone: string) => {
    setCompareZones((prev) => prev.filter((z) => z !== timeZone));
  };

  const availableOptions = TIMEZONE_COUNTRIES.filter(
    (c) => c.timeZone !== DEFAULT_BASE && !compareZones.includes(c.timeZone),
  );

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 rounded-3xl border border-border-decorative bg-surface p-5 sm:p-6">
      <div>
        <p className="mb-2 text-sm font-medium text-ink">Base time zone</p>
        <ClockCard timeZone={DEFAULT_BASE} now={now} />
      </div>

      <div className="flex flex-col gap-2 border-t border-border-decorative pt-6">
        <label htmlFor={selectId} className="text-sm font-medium text-ink">
          Add a country to compare
        </label>
        <div className="flex flex-wrap gap-2">
          <select
            id={selectId}
            value={pendingZone}
            onChange={(e) => setPendingZone(e.target.value)}
            className="h-12 min-w-0 flex-1 rounded-[10px] border border-border-control bg-surface-raised px-3 text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
          >
            <option value="" disabled>
              Choose a country...
            </option>
            {availableOptions.map((c) => (
              <option key={c.timeZone} value={c.timeZone}>
                {c.name}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={addZone}
            disabled={!pendingZone}
            className="h-12 shrink-0 rounded-[10px] bg-primary px-6 font-heading font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            Add
          </button>
        </div>
      </div>

      {compareZones.length > 0 && (
        <div className="flex flex-col gap-3">
          {compareZones.map((timeZone) => (
            <ClockCard
              key={timeZone}
              timeZone={timeZone}
              now={now}
              diffMinutes={getOffsetMinutes(timeZone, now) - baseOffset}
              onRemove={() => removeZone(timeZone)}
            />
          ))}
        </div>
      )}

      {compareZones.length === 0 && (
        <p className="text-sm text-text-muted">Add a country above to see its time next to Pakistan&apos;s.</p>
      )}
    </div>
  );
}
