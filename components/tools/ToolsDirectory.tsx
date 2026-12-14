"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { ToolCategory } from "@/tools/types";
import { toolIcon } from "./toolIcons";
import NewBadge from "./NewBadge";

export type DirectoryTool = {
  slug: string;
  name: string;
  icon: string;
  description: string;
  category: ToolCategory;
  isNew?: boolean;
};

// Same category accent mapping as the header's mega menu (components/layout/
// Header.tsx) - static class-name maps, not a template string, so Tailwind
// can see every class literally and won't tree-shake it out.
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

export type DirectoryGroup = {
  id: string;
  label: string;
  blurb: string;
  tools: DirectoryTool[];
  /** Path to this group's own category hub page, e.g. "/tools/pdf/". */
  hubHref?: string;
};

/**
 * The /tools/ directory: a live-filtering search box, jump links to each
 * category, and a card grid per category - all client-side filtering over a
 * list rendered from PUBLISHED registry entries only (passed in from the
 * server page), same rule as the header and footer menus.
 */
export default function ToolsDirectory({ groups }: { groups: DirectoryGroup[] }) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const total = useMemo(() => groups.reduce((sum, group) => sum + group.tools.length, 0), [groups]);

  const filtered = useMemo(() => {
    if (!q) return groups;
    return groups
      .map((group) => ({
        ...group,
        tools: group.tools.filter((tool) => tool.name.toLowerCase().includes(q)),
      }))
      .filter((group) => group.tools.length > 0);
  }, [groups, q]);

  const shown = useMemo(() => filtered.reduce((sum, group) => sum + group.tools.length, 0), [filtered]);

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-4">
        <label className="flex items-center gap-2 rounded-xl border border-border-control bg-surface px-4 py-3 shadow-sm focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-focus">
          <Search className="h-5 w-5 shrink-0 text-text-muted" aria-hidden="true" />
          <span className="sr-only">Search all tools</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search all tools - e.g. jpg, pdf, base64, color..."
            className="w-full bg-transparent text-base text-ink outline-none placeholder:text-text-muted"
          />
          <span aria-live="polite" className="shrink-0 text-sm text-text-muted">
            {shown} of {total}
          </span>
        </label>

        {!q && groups.length > 1 && (
          <nav aria-label="Jump to a category" className="flex flex-wrap gap-2">
            {groups.map((group) => (
              <a
                key={group.id}
                href={`#${group.id}`}
                className="rounded-full border border-border-decorative px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:border-primary hover:text-primary"
              >
                {group.label}
              </a>
            ))}
          </nav>
        )}
      </div>

      {filtered.map((group) => (
        <section key={group.id} id={group.id} aria-labelledby={`${group.id}-h`} className="scroll-mt-24">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id={`${group.id}-h`} className="font-heading text-xl font-bold text-ink">
              {group.label}
            </h2>
            {group.hubHref && (
              <Link href={group.hubHref} className="text-sm font-semibold text-primary hover:underline">
                View {group.label} hub &rarr;
              </Link>
            )}
          </div>
          <p className="mt-1 text-text-muted">{group.blurb}</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {group.tools.map((tool) => {
              const Icon = toolIcon(tool.icon);
              const accentText = CATEGORY_ACCENT_TEXT[tool.category];
              const accentBg = CATEGORY_ACCENT_BG[tool.category];
              return (
                <Link
                  key={tool.slug}
                  href={`/${tool.slug}/`}
                  className="group flex flex-col gap-3 rounded-2xl border border-border-decorative bg-surface p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:shadow-[0_8px_24px_rgba(31,36,39,0.08)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${accentBg} ${accentText}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="flex items-center gap-1.5">
                      <span className="font-heading font-semibold text-ink">{tool.name}</span>
                      {tool.isNew && <NewBadge />}
                    </span>
                    {tool.description && (
                      <span className="mt-1 block text-sm text-text-muted">{tool.description}</span>
                    )}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      ))}

      {shown === 0 && (
        <p className="text-text-muted">
          No tools match &quot;{query}&quot;. Try a different word such as &quot;jpg&quot;, &quot;pdf&quot;,
          &quot;base64&quot; or &quot;color&quot;.
        </p>
      )}
    </div>
  );
}
