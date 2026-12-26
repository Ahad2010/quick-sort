import Link from "next/link";
import { Check, FileText, Image as ImageIcon, Zap } from "lucide-react";
import { toolIcon } from "@/components/tools/toolIcons";
import HeroSearch from "./HeroSearch";
import HeroVisual from "./HeroVisual";
import RotatingText from "./rotating-text/RotatingText";
import { CATEGORY_TEXT, CATEGORY_TINT, NEW_SLUGS, pickTools, type HomeTool } from "./homeData";

const TRUST = ["Free", "No watermark", "No sign-up", "Processed on your device"];

/** One headline word that rises into place (CSS only, off under reduced motion). */
function W({ children, i }: { children: React.ReactNode; i: number }) {
  return (
    <span className="qs-rise inline-block" style={{ animationDelay: `${80 + i * 55}ms` }}>
      {children}
    </span>
  );
}

function Pill({ i, tone, children }: { i: number; tone: string; children: React.ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className={`qs-pop mx-[0.12em] inline-flex h-[0.78em] w-[1.45em] translate-y-[0.06em] items-center justify-center rounded-full align-baseline ring-1 ring-inset ring-black/5 ${tone}`}
      style={{ animationDelay: `${120 + i * 55}ms` }}
    >
      {children}
    </span>
  );
}

export default function HomeHero({ tools, quickPicks }: { tools: HomeTool[]; quickPicks: HomeTool[] }) {
  return (
    <section aria-labelledby="home-h1" className="relative overflow-x-clip">
      {/* The search dropdown must spill past this section, so it only clips sideways; the background clips itself. */}
      {/* Calm, light background: dot grid + three soft, slow-drifting tints. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgb(31_36_39/0.08)_1px,transparent_0)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black,transparent)]" />
        <div className="qs-drift absolute -left-24 top-10 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
        <div className="qs-drift absolute right-[-6rem] top-[-4rem] h-96 w-96 rounded-full bg-category-image/10 blur-3xl [animation-delay:-6s]" />
        <div className="qs-drift absolute bottom-[-6rem] left-1/3 h-80 w-80 rounded-full bg-category-document/10 blur-3xl [animation-delay:-11s]" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-bg" />
      </div>

      <div className="relative mx-auto grid w-full max-w-[1320px] items-center gap-12 px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-[1.12fr_1fr] lg:gap-8 lg:pb-24 lg:pt-16">
        <div className="flex min-w-0 flex-col items-start">
          <Link
            href="/tools/"
            className="qs-rise group inline-flex items-center gap-2 rounded-full border border-border-decorative bg-surface/80 py-1 pl-1 pr-3 text-xs font-medium text-ink shadow-sm backdrop-blur transition-colors hover:border-primary/40 sm:text-sm"
          >
            <span className="rounded-full bg-ink px-2 py-0.5 text-[11px] font-semibold text-white">{tools.length} tools</span>
            <span className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="qs-ping absolute inline-flex h-full w-full rounded-full bg-success/60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              Free, and nothing is uploaded
            </span>
          </Link>

          <h1
            id="home-h1"
            className="mt-6 text-balance font-heading text-[2.35rem] font-extrabold leading-[1.06] tracking-tight text-ink min-[380px]:text-[2.6rem] sm:text-6xl lg:text-[4.1rem]"
          >
            <W i={0}>Free</W> <W i={1}>PDF,</W>
            <Pill i={2} tone="bg-category-pdf-tint text-category-pdf">
              <FileText className="h-[0.42em] w-[0.42em]" strokeWidth={2.5} />
            </Pill>{" "}
            <W i={3}>image</W>
            <Pill i={4} tone="bg-category-image-tint text-category-image">
              <ImageIcon className="h-[0.42em] w-[0.42em]" strokeWidth={2.5} />
            </Pill>{" "}
            <W i={5}>and</W> <W i={6}>file</W> <W i={7}>converters</W> <W i={8}>that</W> <W i={9}>work</W>{" "}
            <span className="qs-rise relative inline-block whitespace-nowrap text-primary" style={{ animationDelay: "640ms" }}>
              in your browser.
              <svg
                aria-hidden="true"
                viewBox="0 0 300 14"
                preserveAspectRatio="none"
                className="absolute -bottom-[0.12em] left-0 h-[0.22em] w-full"
              >
                <path
                  className="qs-draw"
                  d="M2 9.5C60 3.5 150 2 298 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  pathLength={1}
                />
              </svg>
            </span>
          </h1>

          <p
            className="qs-rise mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 font-heading text-xl font-bold text-ink sm:text-2xl"
            style={{ animationDelay: "700ms" }}
          >
            <RotatingText
              texts={["Convert", "Compress", "Merge", "Split", "Edit", "Read"]}
              effect="slide"
              highlight
              mainClassName="bg-ink text-white"
              splitLevelClassName="overflow-hidden"
            />
            <span>your files in seconds.</span>
          </p>
          <p className="qs-rise mt-3 max-w-xl text-base text-text-muted sm:text-lg" style={{ animationDelay: "760ms" }}>
            Everything you need, all in one place - PDFs, photos and data. Your files stay on your device the whole time.
          </p>

          <div className="qs-rise relative z-40 mt-8 w-full max-w-xl" style={{ animationDelay: "800ms" }}>
            <HeroSearch tools={tools} />
          </div>

          <div className="qs-rise mt-5 flex max-w-xl flex-wrap items-center gap-2" style={{ animationDelay: "840ms" }}>
            <span className="rounded-full bg-primary px-2 py-0.5 text-[11px] font-heading font-bold uppercase text-white">New</span>
            {pickTools(tools, NEW_SLUGS).map((tool) => (
              <Link
                key={tool.slug}
                href={`/${tool.slug}/`}
                className="rounded-full border border-primary/30 bg-surface px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:text-sm"
              >
                {tool.name}
              </Link>
            ))}
          </div>

          {quickPicks.length > 0 && (
            <div className="mt-5 flex max-w-xl flex-wrap items-center gap-2">
              <span
                className="qs-rise mr-1 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-text-muted"
                style={{ animationDelay: "860ms" }}
              >
                <Zap className="h-3.5 w-3.5 text-warning" aria-hidden="true" />
                Quick picks
              </span>
              {quickPicks.map((tool, i) => {
                const Icon = toolIcon(tool.icon);
                return (
                  <Link
                    key={tool.slug}
                    href={`/${tool.slug}/`}
                    className="qs-pop group inline-flex items-center gap-1.5 rounded-full border border-border-decorative bg-surface py-1 pl-1 pr-3.5 text-xs font-medium text-ink shadow-[0_1px_2px_rgb(31_36_39/0.05)] transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-border-control/50 hover:shadow-[0_8px_20px_-10px_rgb(31_36_39/0.3)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:text-sm"
                    style={{ animationDelay: `${900 + i * 60}ms` }}
                  >
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110 ${CATEGORY_TINT[tool.category]} ${CATEGORY_TEXT[tool.category]}`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    {tool.name}
                  </Link>
                );
              })}
            </div>
          )}

          <ul className="mt-8 flex flex-wrap gap-2 text-sm text-ink">
            {TRUST.map((item, i) => (
              <li
                key={item}
                className="qs-rise flex items-center gap-2 rounded-full bg-surface/70 py-1 pl-1 pr-3 ring-1 ring-inset ring-border-decorative backdrop-blur"
                style={{ animationDelay: `${1150 + i * 80}ms` }}
              >
                <span
                  className="qs-pop flex h-5 w-5 items-center justify-center rounded-full bg-success text-white"
                  style={{ animationDelay: `${1300 + i * 80}ms` }}
                >
                  <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="qs-fade-in min-w-0" style={{ animationDelay: "300ms" }}>
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
