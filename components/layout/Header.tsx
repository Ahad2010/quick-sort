"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ChevronDown, Search, Menu, X } from "lucide-react";
import { publishedTools, newFirst } from "@/tools/registry";
import type { ToolCategory, ToolRegistryEntry } from "@/tools/types";
import { toolIcon } from "@/components/tools/toolIcons";
import NewBadge from "@/components/tools/NewBadge";
import Logo from "./Logo";

const CATEGORY_HUB_HREF: Record<ToolCategory, string> = {
  pdf: "/tools/pdf/",
  image: "/tools/image/",
  document: "/tools/document/",
  utilities: "/tools/utilities/",
};
const CATEGORY_HUB_LABEL: Record<ToolCategory, string> = {
  pdf: "PDF Tools",
  image: "Image Tools",
  document: "Document Converters",
  utilities: "Utilities",
};
const CATEGORY_ACCENT_TEXT: Record<ToolCategory, string> = {
  image: "text-category-image",
  pdf: "text-category-pdf",
  document: "text-category-document",
  utilities: "text-category-utilities",
};
const CATEGORY_ACCENT_BG: Record<ToolCategory, string> = {
  image: "bg-category-image-tint",
  pdf: "bg-category-pdf-tint",
  document: "bg-category-document-tint",
  utilities: "bg-category-utilities-tint",
};

type NavMenu = "tools" | null;

function matches(tool: ToolRegistryEntry, q: string) {
  return tool.name.toLowerCase().includes(q) || tool.aliases.some((a) => a.toLowerCase().includes(q));
}

/** Drops a " - Subtitle" tail so a long tool name fits one line in a narrow menu column. */
function shortLabel(name: string) {
  return name.split(" - ")[0];
}

/** One menu column: an optional heading (linked to the category hub) plus its tool list. */
function MenuColumn({
  heading,
  category,
  tools,
  onNavigate,
}: {
  heading?: string;
  category: ToolCategory;
  tools: ToolRegistryEntry[];
  onNavigate: () => void;
}) {
  const accentText = CATEGORY_ACCENT_TEXT[category];
  const accentBg = CATEGORY_ACCENT_BG[category];
  return (
    <div className="min-w-0">
      {heading && (
        <Link
          href={CATEGORY_HUB_HREF[category]}
          onClick={onNavigate}
          className={`group mb-2 inline-flex items-center gap-1 font-heading text-xs font-bold uppercase tracking-wide transition-colors hover:underline ${accentText}`}
        >
          {heading}
          <ArrowRight className="h-3 w-3 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      )}
      <ul className="flex flex-col gap-0.5">
        {tools.map((tool) => {
          const Icon = toolIcon(tool.icon);
          return (
            <li key={tool.slug}>
              <Link
                href={`/${tool.slug}/`}
                onClick={onNavigate}
                title={tool.name}
                className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-ink transition-colors hover:bg-surface-raised hover:text-primary"
              >
                <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md ${accentBg} ${accentText}`}>
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="truncate">{shortLabel(tool.name)}</span>
                {tool.isNew && <NewBadge />}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/**
 * Site header: logo, one "Tools" mega menu (balanced columns - PDF, Image
 * split into 2, Document, Utilities - each heading linking to its category
 * hub) and a slide-in mobile drawer with the same 4 categories as
 * collapsible sections. Only ever lists tools that are actually published
 * (CLAUDE.md: the menu must never link to a tool that doesn't work), read
 * straight from tools/registry.ts.
 */
export default function Header() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<NavMenu>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileToolsOpen, setMobileToolsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const reducedMotion = useReducedMotion();
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openOnHover = (menu: NavMenu) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(menu);
  };
  const scheduleHoverClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenu(null), 150);
  };
  const tools = publishedTools();

  const pdfTools = useMemo(() => newFirst(tools.filter((tool) => tool.category === "pdf")), [tools]);
  const imageTools = useMemo(() => newFirst(tools.filter((tool) => tool.category === "image")), [tools]);
  const documentTools = useMemo(() => newFirst(tools.filter((tool) => tool.category === "document")), [tools]);
  const utilityTools = useMemo(() => newFirst(tools.filter((tool) => tool.category === "utilities")), [tools]);

  // Image has far more tools than the others, so it's split into 2 even
  // columns instead of one tall one - keeps all 5 columns a similar height.
  const imageHalf = Math.ceil(imageTools.length / 2);
  const imageColumnA = imageTools.slice(0, imageHalf);
  const imageColumnB = imageTools.slice(imageHalf);

  const allTools = useMemo(() => [...pdfTools, ...imageTools, ...documentTools, ...utilityTools], [pdfTools, imageTools, documentTools, utilityTools]);
  const onToolsPage = allTools.some((tool) => pathname === `/${tool.slug}/`);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    return allTools.filter((tool) => matches(tool, q));
  }, [allTools, query]);

  useEffect(() => {
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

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
    setMobileToolsOpen(false);
    setQuery("");
  };

  // Underline that sits under the label and grows in from the center on
  // hover, and stays grown for whichever link matches the current page -
  // same idea as Momentix's own active/hover nav underline.
  function navLinkClass(href: string) {
    const active = pathname === href;
    return `relative rounded-lg px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:scale-x-0 after:rounded-full after:bg-primary after:transition-transform after:duration-200 hover:after:scale-x-100 ${
      active ? "text-primary after:scale-x-100" : "text-ink hover:text-primary"
    }`;
  }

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

          <nav aria-label="Main" className="hidden flex-1 items-center justify-center gap-2 lg:flex">
            <Link href="/" className={navLinkClass("/")}>
              Home
            </Link>

            <div
              className="relative"
              onMouseEnter={() => openOnHover("tools")}
              onMouseLeave={scheduleHoverClose}
            >
              <button
                type="button"
                aria-expanded={openMenu === "tools"}
                aria-haspopup="true"
                aria-controls="tools-menu"
                onClick={() => setOpenMenu("tools")}
                className={`relative inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition-colors after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:scale-x-0 after:rounded-full after:bg-primary after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${
                  onToolsPage ? "text-primary after:scale-x-100" : "text-ink hover:text-primary"
                }`}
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
                    className="absolute left-1/2 top-full z-10 mt-2 w-[min(95vw,1180px)] -translate-x-1/2 rounded-2xl border border-border-decorative bg-surface p-5 shadow-[0_16px_48px_rgba(31,36,39,0.14)]"
                  >
                    <label className="mb-4 flex items-center gap-2 rounded-[10px] border border-border-control bg-surface-raised px-3 py-2 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-focus">
                      <Search className="h-4 w-4 shrink-0 text-text-muted" aria-hidden="true" />
                      <span className="sr-only">Search all tools</span>
                      <input
                        autoFocus
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search all tools..."
                        className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-text-muted"
                      />
                    </label>

                    {filtered ? (
                      <ul className="qs-scroll grid max-h-[50vh] grid-cols-1 gap-1 overflow-y-auto pr-1 sm:grid-cols-3">
                        {filtered.map((tool) => {
                          const Icon = toolIcon(tool.icon);
                          const accentText = CATEGORY_ACCENT_TEXT[tool.category];
                          const accentBg = CATEGORY_ACCENT_BG[tool.category];
                          return (
                            <li key={tool.slug}>
                              <Link
                                href={`/${tool.slug}/`}
                                onClick={closeAll}
                                className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-ink transition-colors hover:bg-surface-raised hover:text-primary"
                              >
                                <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md ${accentBg} ${accentText}`}>
                                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                                </span>
                                <span className="truncate">{tool.name}</span>
                                {tool.isNew && <NewBadge />}
                              </Link>
                            </li>
                          );
                        })}
                        {filtered.length === 0 && (
                          <li className="col-span-3 px-3 py-2 text-sm text-text-muted">
                            No tools match &quot;{query}&quot;.
                          </li>
                        )}
                      </ul>
                    ) : (
                      <div className="qs-scroll grid max-h-[50vh] grid-cols-2 gap-x-5 gap-y-5 overflow-y-auto pr-1 sm:grid-cols-5">
                        <MenuColumn heading={CATEGORY_HUB_LABEL.pdf} category="pdf" tools={pdfTools} onNavigate={closeAll} />
                        <MenuColumn heading={CATEGORY_HUB_LABEL.image} category="image" tools={imageColumnA} onNavigate={closeAll} />
                        <MenuColumn category="image" tools={imageColumnB} onNavigate={closeAll} />
                        <MenuColumn heading={CATEGORY_HUB_LABEL.document} category="document" tools={documentTools} onNavigate={closeAll} />
                        <MenuColumn heading={CATEGORY_HUB_LABEL.utilities} category="utilities" tools={utilityTools} onNavigate={closeAll} />
                      </div>
                    )}

                    <Link
                      href="/tools/"
                      onClick={closeAll}
                      className="mt-4 block rounded-lg px-3 py-2 text-sm font-semibold text-primary hover:underline"
                    >
                      All tools &rarr;
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link href="/guides/" className={navLinkClass("/guides/")}>
              Guides
            </Link>
            <Link href="/about/" className={navLinkClass("/about/")}>
              About
            </Link>
            <Link href="/contact/" className={navLinkClass("/contact/")}>
              Contact
            </Link>
          </nav>

          <motion.span
            animate={reducedMotion ? undefined : { scale: [1, 1.05, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="hidden shrink-0 lg:inline-flex"
          >
            <Link
              href="/tools/"
              className="inline-flex h-11 items-center gap-3 rounded-full bg-primary py-1.5 pl-5 pr-1.5 font-heading text-sm font-semibold text-white transition-colors hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              Explore now
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-primary">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          </motion.span>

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
              className="fixed inset-y-0 right-0 z-[70] flex w-[85vw] max-w-sm qs-scroll flex-col gap-1 overflow-y-auto border-l border-border-decorative bg-surface p-5 lg:hidden"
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
                    aria-expanded={mobileToolsOpen}
                    aria-controls="mobile-tools-section"
                    onClick={() => setMobileToolsOpen((v) => !v)}
                    className="flex w-full items-center justify-between rounded-lg px-2 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface-raised"
                  >
                    Tools
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${mobileToolsOpen ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {mobileToolsOpen && (
                      <motion.div
                        id="mobile-tools-section"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: reducedMotion ? 0 : 0.18 }}
                        className="overflow-hidden"
                      >
                        <div className="flex flex-col gap-3 py-1 pl-2">
                          {([
                            { category: "pdf" as const, tools: pdfTools },
                            { category: "image" as const, tools: imageTools },
                            { category: "document" as const, tools: documentTools },
                            { category: "utilities" as const, tools: utilityTools },
                          ]).map(({ category, tools: categoryTools }) => {
                            const accentText = CATEGORY_ACCENT_TEXT[category];
                            const accentBg = CATEGORY_ACCENT_BG[category];
                            return (
                              <div key={category}>
                                <Link
                                  href={CATEGORY_HUB_HREF[category]}
                                  onClick={closeAll}
                                  className={`mb-1 inline-flex items-center gap-1 font-heading text-[11px] font-bold uppercase tracking-wide hover:underline ${accentText}`}
                                >
                                  {CATEGORY_HUB_LABEL[category]}
                                  <ArrowRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                                </Link>
                                <div className="flex flex-col gap-0.5">
                                  {categoryTools.map((tool) => {
                                    const Icon = toolIcon(tool.icon);
                                    return (
                                      <Link
                                        key={tool.slug}
                                        href={`/${tool.slug}/`}
                                        onClick={closeAll}
                                        className="flex items-center gap-2.5 rounded-lg px-2 py-2.5 text-sm text-ink transition-colors hover:bg-surface-raised"
                                      >
                                        <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md ${accentBg} ${accentText}`}>
                                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                                        </span>
                                        {tool.name}
                                        {tool.isNew && <NewBadge />}
                                      </Link>
                                    );
                                  })}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <Link
                  href="/guides/"
                  onClick={closeAll}
                  className="rounded-lg border-t border-border-decorative px-2 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface-raised"
                >
                  Guides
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

                <Link
                  href="/tools/"
                  onClick={closeAll}
                  className="mt-3 inline-flex h-11 items-center gap-3 self-start rounded-full bg-primary py-1.5 pl-5 pr-1.5 font-heading text-sm font-semibold text-white transition-colors hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  Explore now
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-primary">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
