"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import { publishedTools } from "@/tools/registry";

/**
 * Site header: logo + a nav of only the tools that are actually published
 * (docs/PRD.md header spec, CLAUDE.md/owner instruction: menu must never
 * link to a tool that doesn't work). Reads tools/registry.ts directly, so
 * a new tool appears here the moment its status flips to "published" -
 * nothing to update by hand.
 */
export default function Header() {
  const [open, setOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const tools = publishedTools();

  return (
    <header className="sticky top-0 z-40 border-b border-border-decorative bg-surface/95 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-[1320px] items-center justify-between px-4 sm:h-[76px] sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 font-heading text-lg font-extrabold text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          <Image
            src="/logo/logo.png"
            alt="Quick Sort"
            width={32}
            height={32}
            className="h-8 w-8"
            priority
          />
          Quick Sort
        </Link>

        <nav aria-label="Tools" className="hidden items-center gap-6 lg:flex">
          {tools.map((tool) => (
            <Link
              key={tool.slug}
              href={`/${tool.slug}/`}
              className="text-sm font-medium text-text-muted transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              {tool.name}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-border-decorative text-ink transition-colors hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus lg:hidden"
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            aria-label="Tools"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2, ease: "easeInOut" }}
            className="overflow-hidden border-t border-border-decorative bg-surface lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {tools.map((tool) => (
                <Link
                  key={tool.slug}
                  href={`/${tool.slug}/`}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-surface-raised"
                >
                  {tool.name}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
