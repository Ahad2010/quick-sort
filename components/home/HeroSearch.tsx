"use client";

import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Search } from "lucide-react";
import { toolIcon } from "@/components/tools/toolIcons";
import { CATEGORY_LABEL, CATEGORY_TEXT, CATEGORY_TINT, type HomeTool } from "./homeData";

const MAX_RESULTS = 6;
/** Things people actually type; only those that match a published tool are shown. */
const EXAMPLES = ["HEIC to JPG", "compress image", "JPG to PDF", "CSV to Excel", "image to text", "PNG to WEBP", "merge PDF"];

/**
 * Types example searches into the empty box, one letter at a time, then
 * deletes them. Paused while the box is in use; never runs under reduced
 * motion (the static placeholder stays).
 */
function useTypewriter(examples: string[], paused: boolean): string | null {
  const [typed, setTyped] = useState<string | null>(null);
  useEffect(() => {
    if (paused || !examples.length) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let word = 0;
    let len = 0;
    let deleting = false;
    let timer = 0;
    const step = () => {
      const target = examples[word % examples.length];
      if (!deleting) {
        len += 1;
        setTyped(target.slice(0, len));
        if (len >= target.length) {
          deleting = true;
          timer = window.setTimeout(step, 1600);
          return;
        }
        timer = window.setTimeout(step, 70 + Math.random() * 50);
      } else {
        len -= 1;
        setTyped(target.slice(0, len));
        if (len <= 0) {
          deleting = false;
          word += 1;
          timer = window.setTimeout(step, 350);
          return;
        }
        timer = window.setTimeout(step, 32);
      }
    };
    timer = window.setTimeout(step, 1400);
    return () => {
      window.clearTimeout(timer);
      setTyped(null);
    };
  }, [examples, paused]);
  return typed;
}
const noopSubscribe = () => () => {};

function score(tool: HomeTool, q: string): number {
  const name = tool.name.toLowerCase();
  if (name.startsWith(q)) return 3;
  if (name.includes(q)) return 2;
  if (tool.aliases.some((alias) => alias.toLowerCase().includes(q))) return 1;
  // "jpg png" -> every word appears somewhere in the name or aliases.
  const haystack = `${name} ${tool.aliases.join(" ").toLowerCase()} ${tool.category}`;
  const words = q.split(/\s+/).filter(Boolean);
  if (words.length > 1 && words.every((word) => haystack.includes(word))) return 0.5;
  return 0;
}

/**
 * The hero's tool search: an accessible combobox over published tools only
 * (arrow keys, Enter, Escape, a clear "no results" state). Ctrl/Cmd+K
 * focuses it from anywhere on the home page. What people type is never
 * stored or sent anywhere.
 */
export default function HeroSearch({ tools }: { tools: HomeTool[] }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [focused, setFocused] = useState(false);
  const examples = useMemo(() => EXAMPLES.filter((e) => tools.some((tool) => score(tool, e.toLowerCase()) > 0)), [tools]);
  const typed = useTypewriter(examples, focused || query.length > 0);
  const isMac = useSyncExternalStore(noopSubscribe, () => /Mac|iPhone|iPad/.test(navigator.platform), () => false);

  const q = query.trim().toLowerCase();
  const results = useMemo(() => {
    if (!q) return [];
    return tools
      .map((tool) => ({ tool, s: score(tool, q) }))
      .filter((entry) => entry.s > 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, MAX_RESULTS)
      .map((entry) => entry.tool);
  }, [tools, q]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const showList = open && q.length > 0;

  const go = (tool: HomeTool | undefined) => {
    if (!tool) return;
    router.push(`/${tool.slug}/`);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        go(results[active] ?? results[0]);
      }}
      className="relative w-full"
    >
      <div className="group relative rounded-2xl bg-surface p-1.5 shadow-[0_1px_2px_rgb(31_36_39/0.06),0_12px_40px_-12px_rgb(31_36_39/0.22)] ring-1 ring-border-decorative transition-[box-shadow] duration-300 hover:shadow-[0_1px_2px_rgb(31_36_39/0.06),0_18px_48px_-12px_rgb(31_36_39/0.28)] focus-within:shadow-[0_0_0_6px_rgb(37_99_235/0.12),0_18px_48px_-12px_rgb(31_36_39/0.28)] focus-within:ring-2 focus-within:ring-focus">
        <div className="flex items-center gap-2">
          <Search className="ml-3.5 h-5 w-5 shrink-0 text-text-muted" aria-hidden="true" />
          <label htmlFor={`${listId}-input`} className="sr-only">
            Search tools
          </label>
          <input
            ref={inputRef}
            id={`${listId}-input`}
            type="search"
            role="combobox"
            autoComplete="off"
            aria-expanded={showList}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={showList && results[active] ? `${listId}-${results[active].slug}` : undefined}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
              setOpen(true);
            }}
            onFocus={() => {
              setOpen(true);
              setFocused(true);
            }}
            onBlur={() => {
              setFocused(false);
              setTimeout(() => setOpen(false), 120);
            }}
            onKeyDown={onKeyDown}
            placeholder="What do you want to do? e.g. JPG to PDF"
            className={`h-12 min-w-0 flex-1 bg-transparent text-base text-ink focus:outline-none [&::-webkit-search-cancel-button]:hidden ${
              typed !== null ? "placeholder:text-transparent" : "placeholder:text-text-muted"
            }`}
          />
          {typed !== null && (
            // Visual only: the real placeholder and label stay for assistive tech.
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-12 right-28 top-1/2 -translate-y-1/2 truncate text-base text-text-muted sm:right-40 md:right-56"
            >
              Try &ldquo;<span className="font-medium text-ink">{typed}</span>
              <span className="qs-caret ml-px inline-block h-[1.1em] w-[2px] translate-y-[0.2em] bg-primary" />&rdquo;
            </span>
          )}
          <kbd className="mr-1 hidden shrink-0 rounded-md border border-border-decorative bg-surface-raised px-2 py-1 font-mono text-[11px] text-text-muted md:inline-block">
            {isMac ? "⌘" : "Ctrl"} K
          </kbd>
          <button
            type="submit"
            className="group/btn relative inline-flex h-12 shrink-0 items-center gap-2 overflow-hidden rounded-xl bg-primary px-4 font-heading text-sm font-semibold text-white transition-colors hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:px-5"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover/btn:translate-x-[300%] motion-reduce:hidden"
            />
            <span className="relative hidden sm:inline">Find tool</span>
            <ArrowRight className="relative h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" aria-hidden="true" />
            <span className="sr-only sm:hidden">Find tool</span>
          </button>
        </div>
      </div>

      {showList && (
        <div className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-border-decorative bg-surface text-left shadow-[0_24px_48px_-16px_rgb(31_36_39/0.25)]">
          {results.length > 0 ? (
            <ul id={listId} role="listbox" aria-label="Matching tools" className="p-1.5">
              {results.map((tool, i) => {
                const Icon = toolIcon(tool.icon);
                return (
                  <li
                    key={tool.slug}
                    id={`${listId}-${tool.slug}`}
                    role="option"
                    aria-selected={i === active}
                    onMouseEnter={() => setActive(i)}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      go(tool);
                    }}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 ${
                      i === active ? "bg-surface-raised" : ""
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${CATEGORY_TINT[tool.category]} ${CATEGORY_TEXT[tool.category]}`}
                    >
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-ink">{tool.name}</span>
                      <span className="block text-xs text-text-muted">{CATEGORY_LABEL[tool.category]}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-text-muted" aria-hidden="true" />
                  </li>
                );
              })}
            </ul>
          ) : (
            <div id={listId} role="status" className="px-4 py-4 text-sm text-text-muted">
              No tool matches &ldquo;{query.trim()}&rdquo;.{" "}
              <Link href="/tools/" className="font-semibold text-primary hover:underline">
                Browse all tools
              </Link>
            </div>
          )}
        </div>
      )}
    </form>
  );
}
