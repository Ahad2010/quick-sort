"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import CircularText from "./circular-text/CircularText";
import RotatingText from "./rotating-text/RotatingText";

/** The closing "Ready to ... your files?" call to action (ink background expected around it). */
export function CtaContent({ toolCount }: { toolCount: number }) {
  return (
    <div className="mx-auto flex w-full max-w-[1320px] flex-col items-center gap-10 px-4 py-20 text-center sm:px-6 sm:py-28 lg:flex-row lg:justify-between lg:text-left">
      <div className="flex flex-col items-center gap-6 lg:items-start">
        <h2 className="font-heading text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
          Ready to{" "}
          <RotatingText
            texts={["convert", "compress", "merge", "edit", "sort"]}
            effect="flip"
            highlight
            mainClassName="bg-primary text-white"
            rotationInterval={2000}
          />
          <br />
          your files?
        </h2>
        <p className="max-w-md text-white/60">
          {toolCount} free tools, nothing to install, nothing uploaded. Pick one
          and you&apos;re done in seconds.
        </p>
        <Link
          href="/tools/"
          className="group inline-flex h-12 items-center gap-3 rounded-full bg-white py-1.5 pl-6 pr-1.5 font-heading text-sm font-semibold text-ink transition-colors hover:bg-primary-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          Browse all {toolCount} tools
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white transition-transform group-hover:translate-x-0.5">
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </Link>
      </div>

      <div className="relative">
        <CircularText
          text="PICK A TOOL ✦ GET IT DONE ✦ "
          size={220}
          fontSize={17}
          fontWeight={700}
          spinDuration={18}
          onHover="goBonkers"
          color="white"
          className="font-heading"
        >
          <Link
            href="/tools/"
            aria-label="Open all tools"
            className="flex h-24 w-24 items-center justify-center rounded-full bg-primary text-white shadow-[0_0_60px_-8px_rgb(215_38_43/0.8)] transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <ArrowUpRight className="h-9 w-9" aria-hidden="true" />
          </Link>
        </CircularText>
      </div>
    </div>
  );
}

/**
 * The same closing call to action as a stand-alone dark band, placed right
 * above the footer on every tool page (owner request, 2026-12-13). Sits
 * flush on the footer (cancels the footer's top margin).
 */
export default function FinalCta({ toolCount }: { toolCount: number }) {
  return (
    <section
      aria-label="Browse more tools"
      className="relative -mb-16 mt-16 overflow-hidden bg-ink text-white"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-0 h-[24rem] w-[24rem] rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgb(255_255_255/0.06)_1px,transparent_0)] [background-size:24px_24px]" />
      </div>
      <div className="relative">
        <CtaContent toolCount={toolCount} />
      </div>
    </section>
  );
}
