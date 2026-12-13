"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

/** A small circular percentage ring, drawn with a conic-gradient - no extra library.
    Eases towards the real percent each frame instead of jumping, so both the ring
    and the number glide smoothly even when progress reports arrive in big steps,
    or in a single 0 -> 100 jump for a one-file conversion. */
export function ProgressRing({ percent }: { percent: number }) {
  const [shown, setShown] = useState(percent);

  useEffect(() => {
    let frame: number;
    const step = () => {
      setShown((current) => {
        const diff = percent - current;
        if (Math.abs(diff) < 0.5) return percent;
        frame = requestAnimationFrame(step);
        return current + diff * 0.15;
      });
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [percent]);

  const rounded = Math.round(shown);

  return (
    <div className="relative h-28 w-28 shrink-0">
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: `conic-gradient(var(--color-primary) ${shown * 3.6}deg, var(--color-border-decorative) 0deg)`,
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-[7px] flex items-center justify-center rounded-full bg-surface">
        <span className="font-heading text-xl font-bold text-ink">{rounded}%</span>
      </div>
    </div>
  );
}

/**
 * The shared "blurred loading overlay" every workspace shows while converting
 * (CLAUDE.md, Workspace flow: "A blurred loading overlay while converting,
 * not a blank spinner page"). Takes a real percent when one can be measured;
 * pass a hook-driven fake percent (see useFakeProgress) for single-file
 * conversions where there's no real step count to report.
 */
export default function ProgressOverlay({
  open,
  percent,
  title,
  statusLine,
  onCancel,
}: {
  open: boolean;
  percent: number;
  title: string;
  statusLine: string;
  onCancel?: () => void;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.1 : 0.25 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/20 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: reducedMotion ? 1 : 0.95 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.25 }}
            className="flex w-full max-w-sm flex-col items-center gap-4 rounded-3xl bg-surface p-8 shadow-xl"
          >
            <ProgressRing percent={percent} />
            <p className="font-heading text-lg font-semibold text-ink">{title}</p>
            <p className="text-sm text-text-muted">{statusLine}</p>
            <div className="h-2 w-full overflow-hidden rounded-full bg-border-decorative">
              <div
                className="h-full rounded-full bg-primary transition-[width] duration-300"
                style={{ width: `${percent}%` }}
              />
            </div>
            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="rounded-[10px] border border-border-control px-5 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface-raised"
              >
                Cancel
              </button>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Minimum time (ms) the overlay should stay visible so a near-instant,
    single-file conversion still reads as a smooth "working" state instead
    of a flash, and so the progress ring is always seen finishing its climb
    to 100% before the success state appears. */
const MIN_OVERLAY_MS = 1500;

/** However long the real work already took, always wait at least this long
    after it finishes before switching away from the overlay - otherwise the
    ProgressRing (which eases towards 100% over several frames rather than
    jumping) gets cut off mid-climb and the overlay seems to vanish stuck at
    whatever percent it happened to be easing through. */
const MIN_SETTLE_MS = 600;

export async function ensureMinDuration(startedAt: number, min = MIN_OVERLAY_MS) {
  const elapsed = performance.now() - startedAt;
  const remaining = Math.max(min - elapsed, MIN_SETTLE_MS);
  await new Promise((resolve) => setTimeout(resolve, remaining));
}

/**
 * Drives a fake-but-honest percent for a single whole-file task that has no
 * real step count (one PDF build, one text conversion): climbs towards 90%
 * while the work runs, and the caller should set it to 100 once the promise
 * resolves. Never claims a precision we can't measure.
 */
export function useFakeProgress(active: boolean, durationMs = 1100) {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    if (!active) return undefined;
    // Each activation starts its own timer, so the eased ramp always begins
    // near 0% again - no separate reset-to-0 branch needed.
    const start = performance.now();
    let frame: number;
    const tick = () => {
      const elapsed = performance.now() - start;
      const next = Math.min(90, (elapsed / durationMs) * 90);
      setPercent(next);
      if (next < 90) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, durationMs]);

  return { percent, setPercent };
}
