"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ArrowRight } from "lucide-react";
import { publishedTools } from "@/tools/registry";

const POPULAR_SLUGS = [
  "png-to-jpg",
  "jpg-to-png",
  "merge-pdf",
  "heic-to-jpg",
  "image-to-text",
  "world-clock",
  "image-editor",
];

export default function HeroExplore() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const tools = useMemo(() => publishedTools(), []);
  const toolCount = tools.length;

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return tools
      .filter((tool) => tool.name.toLowerCase().includes(q) || tool.aliases.some((a) => a.toLowerCase().includes(q)))
      .slice(0, 6);
  }, [tools, query]);

  const popularChips = useMemo(
    () => POPULAR_SLUGS.map((slug) => tools.find((tool) => tool.slug === slug)).filter((tool): tool is NonNullable<typeof tool> => !!tool),
    [tools],
  );

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const first = matches[0];
    if (first) router.push(`/${first.slug}/`);
  };

  return (
    <div className="relative mx-auto mt-8 flex w-full max-w-2xl flex-col items-center gap-6 px-4 text-center sm:mt-12">
      <p className="text-base text-text-muted sm:text-lg">
        {toolCount}+ free tools to convert, edit and compress your files - right in your browser.
      </p>

      <form onSubmit={onSubmit} className="relative w-full max-w-md">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-text-muted" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a tool, e.g. jpg to png"
          aria-label="Search tools"
          className="h-12 w-full rounded-full border border-border-control bg-surface pl-11 pr-4 text-sm text-ink placeholder:text-text-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        />
        {matches.length > 0 && (
          <ul className="absolute inset-x-0 top-full z-20 mt-2 overflow-hidden rounded-2xl border border-border-decorative bg-surface text-left shadow-[0_12px_32px_rgba(23,27,30,0.14)]">
            {matches.map((tool) => (
              <li key={tool.slug}>
                <Link
                  href={`/${tool.slug}/`}
                  className="block px-4 py-2.5 text-sm font-medium text-ink hover:bg-primary-soft hover:text-primary"
                >
                  {tool.name}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </form>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/tools/"
          className="inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          Explore tools
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <a
          href="#popular-tools"
          className="inline-flex h-12 items-center gap-2 rounded-xl border border-border-control bg-surface px-6 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          Popular converters
        </a>
      </div>

      {popularChips.length > 0 && (
        <div id="popular-tools" className="flex flex-wrap items-center justify-center gap-2 scroll-mt-24">
          {popularChips.map((tool) => (
            <Link
              key={tool.slug}
              href={`/${tool.slug}/`}
              className="rounded-full border border-border-decorative bg-surface px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-primary hover:text-primary"
            >
              {tool.name}
            </Link>
          ))}
        </div>
      )}

      <p className="text-xs font-medium uppercase tracking-wide text-text-muted">
        No uploads &middot; No sign-up &middot; Free
      </p>
    </div>
  );
}
