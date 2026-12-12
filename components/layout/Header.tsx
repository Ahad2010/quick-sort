"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, Search, Menu, X } from "lucide-react";
import { publishedTools } from "@/tools/registry";
import type { ToolCategory, ToolRegistryEntry } from "@/tools/types";
import Logo from "./Logo";

const CONVERTER_CATEGORY_ORDER: ToolCategory[] = ["image", "pdf", "document"];
const CONVERTER_CATEGORY_LABELS: Record<ToolCategory, string> = {
  image: "Image Converters",
  pdf: "PDF Tools",
  document: "Document Converters",
  utilities: "Text & Code Tools",
};

type NavMenu = "tools" | "converters" | null;

function matches(tool: ToolRegistryEntry, q: string) {
  return tool.name.toLowerCase().includes(q) || tool.aliases.some((a) => a.toLowerCase().includes(q));
}

/**
 * Site header: logo, a "Tools" dropdown (utility tools) and a "Converters"
 * dropdown (grouped by category: image/PDF/document) on desktop - same two-
 * menu structure as Momentix's SiteHeader - plus a slide-in mobile drawer
 * where each of those is its own collapsible accordion section, in our own
 * colors and fonts. Only ever lists tools that are actually published
 * (CLAUDE.md: the menu must never link to a tool that doesn't work), read
 * straight from tools/registry.ts.
 */
export default function Header() {
  const [openMenu, setOpenMenu] = useState<NavMenu>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<NavMenu>(null);
  const [toolsQuery, setToolsQuery] = useState("");
  const [convertersQuery, setConvertersQuery] = useState("");
  const reducedMotion = useReducedMotion();
  const headerRef = useRef<HTMLElement>(null);
  const tools = publishedTools();

  const utilityTools = useMemo(() => tools.filter((tool) => tool.category === "utilities"), [tools]);
  const converterGroups = useMemo(() => {
    const byCategory = new Map<ToolCategory, ToolRegistryEntry[]>();
    for (const tool of tools) {
      if (tool.category === "utilities") continue;
      const list = byCategory.get(tool.category) ?? [];
      list.push(tool);
      byCategory.set(tool.category, list);
    }
    return CONVERTER_CATEGORY_ORDER.filter((category) => byCategory.has(category)).map(
      (category) => [category, byCategory.get(category)!] as const,
    );
  }, [tools]);
  const converterTools = useMemo(() => converterGroups.flatMap(([, items]) => items), [converterGroups]);

  const filteredUtilities = useMemo(() => {
    const q = toolsQuery.trim().toLowerCase();
    if (!q) return null;
    return utilityTools.filter((tool) => matches(tool, q));
  }, [utilityTools, toolsQuery]);

  const filteredConverters = useMemo(() => {
    const q = convertersQuery.trim().toLowerCase();
    if (!q) return null;
    return converterTools.filter((tool) => matches(tool, q));
  }, [converterTools, convertersQuery]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setDrawerOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpenMenu(null);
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
    setOpenMenu(null);
    setDrawerOpen(false);
    setMobileSection(null);
    setToolsQuery("");
    setConvertersQuery("");
  };

  const navLinkClass =
    "rounded-lg px-3 py-2 text-sm font-semibold text-ink transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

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
            <Link href="/" className={navLinkClass}>
              Home
            </Link>

            <div className="relative">
              <button
                type="button"
                aria-expanded={openMenu === "tools"}
                aria-haspopup="true"
                aria-controls="tools-menu"
                onClick={() => setOpenMenu((v) => (v === "tools" ? null : "tools"))}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-ink transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                Tools
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${openMenu === "tools" ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {openMenu === "tools" && (
                  <motion.div
                    id="tools-menu"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: reducedMotion ? 0 : 0.15 }}
                    className="absolute left-0 top-full z-10 mt-2 w-[min(90vw,320px)] rounded-2xl border border-border-decorative bg-surface p-5 shadow-[0_16px_48px_rgba(31,36,39,0.14)]"
                  >
                    <label className="mb-4 flex items-center gap-2 rounded-[10px] border border-border-control bg-surface-raised px-3 py-2">
                      <Search className="h-4 w-4 shrink-0 text-text-muted" aria-hidden="true" />
                      <span className="sr-only">Search tools</span>
                      <input
                        autoFocus
                        value={toolsQuery}
                        onChange={(e) => setToolsQuery(e.target.value)}
                        placeholder="Search tools..."
                        className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-text-muted"
                      />
                    </label>
                    <ul className="flex max-h-80 flex-col gap-0.5 overflow-y-auto">
                      {(filteredUtilities ?? utilityTools).map((tool) => (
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
                      {filteredUtilities && filteredUtilities.length === 0 && (
                        <li className="px-3 py-2 text-sm text-text-muted">No tools match &quot;{toolsQuery}&quot;.</li>
                      )}
                    </ul>
                    <Link
                      href="/tools/"
                      onClick={closeAll}
                      className="mt-3 block rounded-lg px-3 py-2 text-sm font-semibold text-primary hover:underline"
                    >
                      View all tools &rarr;
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="relative">
              <button
                type="button"
                aria-expanded={openMenu === "converters"}
                aria-haspopup="true"
                aria-controls="converters-menu"
                onClick={() => setOpenMenu((v) => (v === "converters" ? null : "converters"))}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-ink transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                Converters
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${openMenu === "converters" ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {openMenu === "converters" && (
                  <motion.div
                    id="converters-menu"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: reducedMotion ? 0 : 0.15 }}
                    className="absolute left-0 top-full z-10 mt-2 w-[min(90vw,640px)] rounded-2xl border border-border-decorative bg-surface p-5 shadow-[0_16px_48px_rgba(31,36,39,0.14)]"
                  >
                    <label className="mb-4 flex items-center gap-2 rounded-[10px] border border-border-control bg-surface-raised px-3 py-2">
                      <Search className="h-4 w-4 shrink-0 text-text-muted" aria-hidden="true" />
                      <span className="sr-only">Search converters</span>
                      <input
                        autoFocus
                        value={convertersQuery}
                        onChange={(e) => setConvertersQuery(e.target.value)}
                        placeholder="Search converters..."
                        className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-text-muted"
                      />
                    </label>

                    {filteredConverters ? (
                      <ul className="grid max-h-80 grid-cols-1 gap-1 overflow-y-auto sm:grid-cols-2">
                        {filteredConverters.map((tool) => (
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
                        {filteredConverters.length === 0 && (
                          <li className="col-span-2 px-3 py-2 text-sm text-text-muted">
                            No converters match &quot;{convertersQuery}&quot;.
                          </li>
                        )}
                      </ul>
                    ) : (
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        {converterGroups.map(([category, items]) => (
                          <div key={category}>
                            <h3 className="mb-2 font-heading text-xs font-bold uppercase tracking-wide text-text-muted">
                              {CONVERTER_CATEGORY_LABELS[category]}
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
                    <Link
                      href="/tools/"
                      onClick={closeAll}
                      className="mt-4 block rounded-lg px-3 py-2 text-sm font-semibold text-primary hover:underline"
                    >
                      View all converters &rarr;
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link href="/about/" className={navLinkClass}>
              About
            </Link>
            <Link href="/contact/" className={navLinkClass}>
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

      {/* Mobile slide-in drawer. Rendered outside <header> on purpose: header has
          backdrop-blur (a CSS filter), which would make its "fixed" descendants
          fixed relative to the header's own box instead of the viewport - a real
          bug this caused (backdrop only covering a small area, caught by testing
          an actual screenshot rather than trusting the z-index numbers alone). */}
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
              className="fixed inset-y-0 right-0 z-[70] flex w-[85vw] max-w-sm flex-col gap-1 overflow-y-auto border-l border-border-decorative bg-surface p-5 lg:hidden"
            >
              <div className="mb-3 flex items-center justify-between">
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

              <nav aria-label="Site" className="flex flex-col gap-1">
                <Link
                  href="/"
                  onClick={closeAll}
                  className="rounded-lg px-2 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface-raised"
                >
                  Home
                </Link>

                <div className="border-t border-border-decorative pt-1">
                  <button
                    type="button"
                    aria-expanded={mobileSection === "tools"}
                    aria-controls="mobile-tools-section"
                    onClick={() => setMobileSection((v) => (v === "tools" ? null : "tools"))}
                    className="flex w-full items-center justify-between rounded-lg px-2 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface-raised"
                  >
                    Tools
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${mobileSection === "tools" ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {mobileSection === "tools" && (
                      <motion.div
                        id="mobile-tools-section"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: reducedMotion ? 0 : 0.18 }}
                        className="overflow-hidden"
                      >
                        <div className="flex flex-col gap-0.5 py-1 pl-2">
                          {utilityTools.map((tool) => (
                            <Link
                              key={tool.slug}
                              href={`/${tool.slug}/`}
                              onClick={closeAll}
                              className="rounded-lg px-2 py-2.5 text-sm text-ink transition-colors hover:bg-surface-raised"
                            >
                              {tool.name}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="border-t border-border-decorative pt-1">
                  <button
                    type="button"
                    aria-expanded={mobileSection === "converters"}
                    aria-controls="mobile-converters-section"
                    onClick={() => setMobileSection((v) => (v === "converters" ? null : "converters"))}
                    className="flex w-full items-center justify-between rounded-lg px-2 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface-raised"
                  >
                    Converters
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${mobileSection === "converters" ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {mobileSection === "converters" && (
                      <motion.div
                        id="mobile-converters-section"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: reducedMotion ? 0 : 0.18 }}
                        className="overflow-hidden"
                      >
                        <div className="flex flex-col gap-3 py-1 pl-2">
                          {converterGroups.map(([category, items]) => (
                            <div key={category}>
                              <h3 className="mb-1 font-heading text-[11px] font-bold uppercase tracking-wide text-text-muted">
                                {CONVERTER_CATEGORY_LABELS[category]}
                              </h3>
                              <div className="flex flex-col gap-0.5">
                                {items.map((tool) => (
                                  <Link
                                    key={tool.slug}
                                    href={`/${tool.slug}/`}
                                    onClick={closeAll}
                                    className="rounded-lg px-2 py-2.5 text-sm text-ink transition-colors hover:bg-surface-raised"
                                  >
                                    {tool.name}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <Link
                  href="/tools/"
                  onClick={closeAll}
                  className="rounded-lg border-t border-border-decorative px-2 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface-raised"
                >
                  All tools
                </Link>
                <Link
                  href="/about/"
                  onClick={closeAll}
                  className="rounded-lg px-2 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface-raised"
                >
                  About
                </Link>
                <Link
                  href="/contact/"
                  onClick={closeAll}
                  className="rounded-lg px-2 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface-raised"
                >
                  Contact
                </Link>
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
