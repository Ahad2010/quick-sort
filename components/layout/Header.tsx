"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { publishedTools } from "@/tools/registry";
import type { ToolCategory } from "@/tools/types";
import Logo from "./Logo";

const CATEGORY_LABELS: Record<ToolCategory, string> = {
  pdf: "PDF",
  image: "Image",
  document: "Document",
  utilities: "Utilities",
};

/**
 * Site header: logo + a "Tools" dropdown (grouped by category, with a search
 * box) on desktop, and a slide-in drawer on mobile - same structure as
 * Momentix's SiteHeader (a grouped mega-style menu plus a separate mobile
 * drawer), in our own colors and fonts. Only ever lists tools that are
 * actually published (CLAUDE.md: the menu must never link to a tool that
 * doesn't work), read straight from tools/registry.ts.
 */
export default function Header() {
  const [toolsOpen, setToolsOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [query, setQuery] = useState("");
  const reducedMotion = useReducedMotion();
  const headerRef = useRef<HTMLElement>(null);
  const tools = publishedTools();

  const grouped = useMemo(() => {
    const byCategory = new Map<ToolCategory, typeof tools>();
    for (const tool of tools) {
      const list = byCategory.get(tool.category) ?? [];
      list.push(tool);
      byCategory.set(tool.category, list);
    }
    return Array.from(byCategory.entries());
  }, [tools]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    return tools.filter(
      (tool) => tool.name.toLowerCase().includes(q) || tool.aliases.some((a) => a.toLowerCase().includes(q)),
    );
  }, [tools, query]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setToolsOpen(false);
        setDrawerOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setToolsOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const closeAll = () => {
    setToolsOpen(false);
    setDrawerOpen(false);
    setQuery("");
  };

  return (
    <>
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-border-decorative bg-surface/95 backdrop-blur"
    >
      <div className="mx-auto flex h-16 w-full max-w-[1320px] items-center justify-between gap-6 px-4 sm:h-[76px] sm:px-6">
        <Link
          href="/"
          aria-label="Quick Sort - home"
          className="flex shrink-0 items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden flex-1 items-center gap-2 lg:flex">
          <Link
            href="/"
            className="rounded-lg px-3 py-2 text-sm font-semibold text-ink transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            Home
          </Link>
          <div className="relative">
            <button
              type="button"
              aria-expanded={toolsOpen}
              aria-haspopup="true"
              aria-controls="tools-menu"
              onClick={() => setToolsOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-ink transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              Tools
              <ChevronDown
                className={`h-4 w-4 transition-transform ${toolsOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {toolsOpen && (
                <motion.div
                  id="tools-menu"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: reducedMotion ? 0 : 0.15 }}
                  className="absolute left-0 top-full z-10 mt-2 w-[min(90vw,640px)] rounded-2xl border border-border-decorative bg-surface p-5 shadow-[0_16px_48px_rgba(31,36,39,0.14)]"
                >
                  <label className="mb-4 flex items-center gap-2 rounded-[10px] border border-border-control bg-surface-raised px-3 py-2">
                    <Search className="h-4 w-4 shrink-0 text-text-muted" aria-hidden="true" />
                    <span className="sr-only">Search tools</span>
                    <input
                      autoFocus
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search tools..."
                      className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-text-muted"
                    />
                  </label>

                  {filtered ? (
                    <ul className="grid max-h-80 grid-cols-1 gap-1 overflow-y-auto sm:grid-cols-2">
                      {filtered.map((tool) => (
                        <li key={tool.slug}>
                          <Link
                            href={`/${tool.slug}/`}
                            onClick={closeAll}
                            className="block rounded-lg px-3 py-2 text-sm text-ink transition-colors hover:bg-primary-soft hover:text-primary"
                          >
                            {tool.name}
                          </Link>
                        </li>
                      ))}
                      {filtered.length === 0 && (
                        <li className="col-span-2 px-3 py-2 text-sm text-text-muted">No tools match &quot;{query}&quot;.</li>
                      )}
                    </ul>
                  ) : (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {grouped.map(([category, items]) => (
                        <div key={category}>
                          <h3 className="mb-2 font-heading text-xs font-bold uppercase tracking-wide text-text-muted">
                            {CATEGORY_LABELS[category]}
                          </h3>
                          <ul className="flex flex-col gap-0.5">
                            {items.map((tool) => (
                              <li key={tool.slug}>
                                <Link
                                  href={`/${tool.slug}/`}
                                  onClick={closeAll}
                                  className="block rounded-lg px-2 py-1.5 text-sm text-ink transition-colors hover:bg-primary-soft hover:text-primary"
                                >
                                  {tool.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/about/"
            className="rounded-lg px-3 py-2 text-sm font-semibold text-ink transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            About
          </Link>
          <Link
            href="/contact/"
            className="rounded-lg px-3 py-2 text-sm font-semibold text-ink transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            Contact
          </Link>
        </nav>

        <button
          type="button"
          aria-expanded={drawerOpen}
          aria-controls="mobile-drawer"
          aria-label={drawerOpen ? "Close menu" : "Open menu"}
          onClick={() => setDrawerOpen((v) => !v)}
          className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-border-decorative text-ink transition-colors hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus lg:hidden"
        >
          <AnimatePresence initial={false} mode="wait">
            {drawerOpen ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.18 }}
                className="flex"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </motion.span>
            ) : (
              <motion.span
                key="open"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.18 }}
                className="flex"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </header>

      {/* Mobile slide-in drawer, same grouped list as the desktop dropdown. Rendered
          outside <header> on purpose: header has backdrop-blur (a CSS filter), which
          would make its "fixed" descendants fixed relative to the header's own box
          instead of the viewport - a real bug this caused (backdrop only covering a
          small area, caught by testing an actual screenshot rather than trusting the
          z-index numbers alone). */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.15 }}
              onClick={closeAll}
              aria-hidden="true"
              className="fixed inset-0 z-[60] bg-ink/30 lg:hidden"
            />
            <motion.aside
              id="mobile-drawer"
              aria-label="Site menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: reducedMotion ? 0 : 0.2, ease: "easeInOut" }}
              className="fixed inset-y-0 right-0 z-[70] flex w-[85vw] max-w-sm flex-col gap-4 overflow-y-auto border-l border-border-decorative bg-surface p-5 lg:hidden"
            >
              <div className="flex items-center justify-between">
                <Logo className="h-8 w-auto" />
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={closeAll}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-decorative text-ink"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <label className="flex items-center gap-2 rounded-[10px] border border-border-control bg-surface-raised px-3 py-2">
                <Search className="h-4 w-4 shrink-0 text-text-muted" aria-hidden="true" />
                <span className="sr-only">Search tools</span>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search tools..."
                  className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-text-muted"
                />
              </label>

              <nav aria-label="Tools" className="flex flex-col gap-4">
                {(filtered
                  ? [["Results" as unknown as ToolCategory, filtered] as const]
                  : grouped
                ).map(([category, items]) => (
                  <div key={category}>
                    <h3 className="mb-1 font-heading text-xs font-bold uppercase tracking-wide text-text-muted">
                      {filtered ? "Results" : CATEGORY_LABELS[category as ToolCategory]}
                    </h3>
                    <div className="flex flex-col">
                      {items.map((tool) => (
                        <Link
                          key={tool.slug}
                          href={`/${tool.slug}/`}
                          onClick={closeAll}
                          className="rounded-lg px-2 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-surface-raised"
                        >
                          {tool.name}
                        </Link>
                      ))}
                      {filtered && filtered.length === 0 && (
                        <p className="px-2 py-2 text-sm text-text-muted">No tools match &quot;{query}&quot;.</p>
                      )}
                    </div>
                  </div>
                ))}
              </nav>

              <div className="mt-auto flex flex-col gap-1 border-t border-border-decorative pt-4">
                <Link href="/" onClick={closeAll} className="rounded-lg px-2 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-surface-raised">
                  Home
                </Link>
                <Link href="/about/" onClick={closeAll} className="rounded-lg px-2 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-surface-raised">
                  About
                </Link>
                <Link href="/contact/" onClick={closeAll} className="rounded-lg px-2 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-surface-raised">
                  Contact
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
