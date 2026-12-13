"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRightLeft } from "lucide-react";
import { publishedTools } from "@/tools/registry";

/**
 * Temporary home page content (CLAUDE.md: the real home page - header, mega
 * menu, search, hero - is its own later milestone). For now, per the owner's
 * instruction, this is a simple list of every published tool's name, each a
 * working link - not a "coming soon" placeholder - so the site is fully
 * navigable while tools are being built. Reads publishedTools() directly,
 * same rule as the header/footer: only tools that really work show up here.
 */
export default function ComingSoonCard() {
  const reducedMotion = useReducedMotion();
  const tools = publishedTools();

  return (
    <motion.div
      initial={{ opacity: 0, y: reducedMotion ? 0 : 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0.3 : 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex w-full max-w-2xl flex-col items-center gap-6 rounded-3xl border border-border-decorative bg-surface/75 px-6 py-10 text-center shadow-[0_12px_32px_rgba(23,27,30,0.14)] backdrop-blur-md sm:px-12"
    >
      <Image
        src="/logo/logo.png"
        alt="Quick Sort"
        width={440}
        height={248}
        priority
        className="h-auto w-36 sm:w-44"
      />

      <div className="flex flex-col gap-2">
        <h1 className="font-heading text-2xl font-extrabold text-ink sm:text-3xl">
          Free file tools, right in your browser
        </h1>
        <p className="text-text-muted">
          No sign up, no watermark, nothing uploaded. Pick a tool below.
        </p>
      </div>

      {tools.length > 0 ? (
        <div className="grid w-full gap-3 sm:grid-cols-2">
          {tools.map((tool) => (
            <Link
              key={tool.slug}
              href={`/${tool.slug}/`}
              className="flex items-center gap-3 rounded-2xl border border-border-decorative bg-surface p-4 text-left transition-colors hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
                <ArrowRightLeft className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-medium text-ink">{tool.name}</span>
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-text-muted">More tools are on the way.</p>
      )}
    </motion.div>
  );
}
