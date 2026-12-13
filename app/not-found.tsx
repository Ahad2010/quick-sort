import type { Metadata } from "next";
import Link from "next/link";

/**
 * A playful 404 page, adapted from the owner's reference design to the
 * site's light theme tokens: the eyes use --color-primary/--color-ink
 * instead of hard-coded hex, the heading/button match the rest of the
 * site's type and radius, and the reference's dark-mode color switcher is
 * dropped (CLAUDE.md: light theme only, no dark mode, no theme toggle).
 * The pupil animation is kept (see .qs-eye-pupil in globals.css), and is
 * turned off under prefers-reduced-motion.
 */
export const metadata: Metadata = {
  title: "Page Not Found | Quick Sort",
  description: "This page doesn't exist. Search the free Quick Sort tools or browse them all instead.",
};

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-8 px-4 py-20 text-center">
      <div className="flex justify-center gap-0.5" aria-hidden="true">
        <div className="grid h-20 w-20 place-items-center rounded-full bg-primary">
          <div className="qs-eye-pupil h-7 w-7 rounded-full bg-ink" />
        </div>
        <div className="grid h-20 w-20 place-items-center rounded-full bg-primary">
          <div className="qs-eye-pupil h-7 w-7 rounded-full bg-ink" />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <h1 className="font-heading text-3xl font-semibold text-primary sm:text-4xl">
          Looks like you&apos;re lost
        </h1>
        <p className="text-xl font-light text-text-muted sm:text-2xl">404 error</p>
      </div>

      <Link
        href="/"
        className="rounded-[15px] border border-primary px-6 py-3 text-lg font-light text-ink shadow-[0px_7px_0px_-2px_var(--color-primary)] transition-all duration-300 ease-in-out hover:bg-primary hover:text-white hover:shadow-none"
      >
        back to home
      </Link>
    </main>
  );
}
