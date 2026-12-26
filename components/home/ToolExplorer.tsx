"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import type { ToolCategory } from "@/tools/types";
import { toolIcon } from "@/components/tools/toolIcons";
import NewBadge from "@/components/tools/NewBadge";
import { SectionHeading } from "./Reveal";
import { CATEGORY_LABEL, CATEGORY_TEXT, CATEGORY_TINT, ESSENTIAL_SLUGS, isNewTool, newToolsFirst, pickTools, type HomeTool } from "./homeData";

type Filter = "all" | ToolCategory;
const ORDER: ToolCategory[] = ["image", "pdf", "document", "utilities"];
const MAX_CARDS = 16;

/**
 * Essential tools + tool directory joined into one section (docs/PRD.md
 * asks to merge sections that repeat): category tabs with real counts, a
 * card grid that re-sorts smoothly (Motion layout), and links to the full
 * /tools/ page for everything else.
 */
export default function ToolExplorer({ tools }: { tools: HomeTool[] }) {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("all");

  const counts = useMemo(() => {
    const c: Record<ToolCategory, number> = { image: 0, pdf: 0, document: 0, utilities: 0 };
    for (const tool of tools) c[tool.category] += 1;
    return c;
  }, [tools]);

  const shown = useMemo(() => {
    if (filter === "all") return pickTools(tools, ESSENTIAL_SLUGS).slice(0, MAX_CARDS);
    return newToolsFirst(tools.filter((tool) => tool.category === filter)).slice(0, MAX_CARDS);
  }, [tools, filter]);

  const tabs: { id: Filter; label: string; count: number }[] = [
    { id: "all", label: "Essentials", count: Math.min(MAX_CARDS, pickTools(tools, ESSENTIAL_SLUGS).length) },
    ...ORDER.filter((c) => counts[c] > 0).map((c) => ({ id: c, label: CATEGORY_LABEL[c], count: counts[c] })),
  ];

  // Links straight to the category hub page (not a same-page anchor), so the
  // hub is a real, crawlable link from the home page (docs/SEO-AUDIT.md).
  const moreHref = filter === "all" ? "/tools/" : `/tools/${filter}/`;
  const moreLabel =
    filter === "all" ? `Browse all ${tools.length} tools` : `See all ${counts[filter]} ${CATEGORY_LABEL[filter]} tools`;

  return (
    <section aria-labelledby="tools-h" className="relative bg-surface py-16 sm:py-24">
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6">
        <SectionHeading
          id="tools-h"
          eyebrow="The toolbox"
          title={
            <>
              Every tool you need, <span className="text-primary">one click away.</span>
            </>
          }
          intro={`${tools.length} free tools for images, PDFs, documents and everyday conversions.`}
        />

        <LayoutGroup id="tool-tabs">
          <div
            role="tablist"
            aria-label="Tool categories"
            className="mx-auto mt-10 flex w-fit max-w-full gap-1 overflow-x-auto rounded-full border border-border-decorative bg-bg p-1 [scrollbar-width:none]"
          >
            {tabs.map((tab) => {
              const selected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`tools-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`tools-panel-${tab.id}`}
                  onClick={() => setFilter(tab.id)}
                  className={`relative flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${
                    selected ? "text-white" : "text-text-muted hover:text-ink"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="tool-tab-pill"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 700, damping: 45, mass: 0.6 }}
                    />
                  )}
                  <span className="relative">{tab.label}</span>
                  <span
                    className={`relative rounded-full px-1.5 text-[11px] ${selected ? "bg-white/15 text-white" : "bg-surface-raised text-text-muted"}`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={filter}
              id={`tools-panel-${filter}`}
              role="tabpanel"
              aria-labelledby={`tools-tab-${filter}`}
              tabIndex={0}
              initial={reduce ? false : "hidden"}
              animate="show"
              exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.1 } }}
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.025 } } }}
            >
              <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {shown.map((tool) => {
                  const Icon = toolIcon(tool.icon);
                  return (
                    <motion.li
                      key={tool.slug}
                      variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="min-w-0"
                    >
                      <Link
                        href={`/${tool.slug}/`}
                        className="qs-card group flex h-full items-start gap-4 rounded-2xl border border-border-decorative bg-bg p-4 transition-colors duration-200 hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                      >
                        <span
                          className={`qs-card-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${CATEGORY_TINT[tool.category]} ${CATEGORY_TEXT[tool.category]}`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center justify-between gap-2">
                            <span className="flex min-w-0 items-center gap-2">
                              <span className="truncate font-heading text-[15px] font-bold text-ink">{tool.name}</span>
                              {isNewTool(tool.slug) && <NewBadge />}
                            </span>
                            <ArrowRight
                              className="h-4 w-4 shrink-0 -translate-x-1 text-primary opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                              aria-hidden="true"
                            />
                          </span>
                          <span className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-text-muted">{tool.description}</span>
                        </span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </motion.div>
          </AnimatePresence>
        </LayoutGroup>

        <div className="mt-10 flex justify-center">
          <Link
            href={moreHref}
            className="group inline-flex h-12 items-center gap-3 rounded-full border border-border-control/50 bg-surface py-1.5 pl-6 pr-1.5 font-heading text-sm font-semibold text-ink transition-colors hover:border-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            {moreLabel}
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white transition-transform duration-300 group-hover:translate-x-0.5">
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
