"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useEffect, useRef } from "react";

/**
 * A mouse-following radial glow, adapted from the owner's reference to the
 * site's light theme: a soft primary-tinted glow instead of a dark
 * mask-reveal overlay, so the page stays fully readable without a mouse
 * (keyboard users, mobile, prefers-reduced-motion) - it's a decorative
 * accent, never something content is hidden behind.
 */
export default function NotFound() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onMove = (e: MouseEvent) => {
      glow.style.setProperty("--x", `${e.clientX}px`);
      glow.style.setProperty("--y", `${e.clientY}px`);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-4 py-20 text-center">
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle 280px at var(--x, 50%) var(--y, 35%), var(--color-primary-soft), transparent 70%)",
        }}
      />

      <div className="relative z-10 flex max-w-xl flex-col items-center gap-4">
        <span className="font-heading text-sm font-semibold uppercase tracking-wide text-primary">Error 404</span>
        <h1 className="font-heading text-5xl font-extrabold text-ink sm:text-6xl">Page not found</h1>
        <p className="text-lg text-text-muted">
          Sorry, we couldn&apos;t find the page you&apos;re looking for. It may have moved, or never existed.
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex h-12 items-center rounded-[12px] bg-primary px-8 font-heading font-semibold text-white transition-colors hover:bg-primary-hover"
          >
            Go Home
          </Link>
          <Link
            href="/tools/"
            className="inline-flex h-12 items-center gap-2 rounded-[12px] border border-border-control px-6 font-heading font-semibold text-ink transition-colors hover:bg-surface-raised"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            Browse all tools
          </Link>
        </div>
      </div>
    </main>
  );
}
