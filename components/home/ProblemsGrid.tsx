import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { toolIcon } from "@/components/tools/toolIcons";
import Reveal, { SectionHeading } from "./Reveal";
import { CATEGORY_TEXT, CATEGORY_TINT, PROBLEMS, type HomeTool } from "./homeData";

/** "Problem -> tool" cards (docs/PRD.md section 7), live tools only. */
export default function ProblemsGrid({ tools }: { tools: HomeTool[] }) {
  const items = PROBLEMS.map((p) => ({ ...p, tool: tools.find((t) => t.slug === p.slug) })).filter(
    (p): p is typeof p & { tool: HomeTool } => !!p.tool,
  );

  return (
    <section aria-labelledby="problems-h" className="mx-auto w-full max-w-[1320px] px-4 py-16 sm:px-6 sm:py-24">
      <SectionHeading
        id="problems-h"
        eyebrow="Problems we solve"
        title="Got a file problem? There's a tool for that."
        intro="Everyday file headaches, each matched with the tool that fixes it."
      />
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-5">
        {items.map(({ problem, detail, tool }, i) => {
          const Icon = toolIcon(tool.icon);
          return (
            <Reveal as="li" key={tool.slug} delay={(i % 3) * 0.08} className="min-w-0">
              <Link
                href={`/${tool.slug}/`}
                className="group relative flex h-full flex-col justify-between gap-8 overflow-hidden rounded-3xl border border-border-decorative bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-[0_24px_48px_-20px_rgb(31_36_39/0.25)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100 ${CATEGORY_TINT[tool.category]}`}
                />
                <span className="relative">
                  <span className="block h-6 font-heading text-6xl font-extrabold leading-none text-primary/25" aria-hidden="true">
                    &ldquo;
                  </span>
                  <span className="mt-1 block font-heading text-lg font-bold leading-snug text-ink sm:text-xl">{problem}</span>
                  <span className="mt-2 block text-sm text-text-muted">{detail}</span>
                </span>
                <span className="relative flex items-center justify-between gap-3 rounded-2xl bg-surface-raised p-2 pr-2">
                  <span className="flex min-w-0 items-center gap-3">
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${CATEGORY_TINT[tool.category]} ${CATEGORY_TEXT[tool.category]}`}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="truncate text-sm font-semibold text-ink">{tool.name}</span>
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-primary">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
