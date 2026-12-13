import type { ReactNode } from "react";
import FadeContent from "./FadeContent";
import SplitWords from "./SplitWords";

/** Fade + small rise as a block enters the screen (docs/PRD.md Animation rules). Plain under reduced motion. */
export default function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li";
}) {
  return (
    <FadeContent as={as} y={24} duration={0.6} delay={delay} className={className}>
      {children}
    </FadeContent>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
  tone = "light",
  id,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "center" | "left";
  tone?: "light" | "dark";
  id?: string;
}) {
  const centered = align === "center";
  const dark = tone === "dark";
  return (
    <div className={`flex flex-col gap-4 ${centered ? "items-center text-center" : "items-start text-left"}`}>
      <FadeContent y={10} duration={0.6}>
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
            dark ? "border-white/15 bg-white/5 text-white/80" : "border-border-decorative bg-surface text-primary"
          }`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${dark ? "bg-white/80" : "bg-primary"}`} aria-hidden="true" />
          {eyebrow}
        </span>
      </FadeContent>
      <SplitWords
        id={id}
        className={`max-w-3xl text-balance font-heading text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </SplitWords>
      {intro && (
        <FadeContent y={12} duration={0.8} delay={0.25}>
          <p className={`max-w-2xl text-base sm:text-lg ${dark ? "text-white/70" : "text-text-muted"}`}>{intro}</p>
        </FadeContent>
      )}
    </div>
  );
}
