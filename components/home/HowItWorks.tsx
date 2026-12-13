"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Download, FileUp, MousePointerClick } from "lucide-react";
import { MAX_FILES_PER_BATCH, MAX_FILE_SIZE_MB } from "@/config/limits";
import Reveal, { SectionHeading } from "./Reveal";

const STEPS = [
  {
    Icon: MousePointerClick,
    title: "Pick a tool",
    text: "Search for what you need, or pick it from the toolbox above.",
  },
  {
    Icon: FileUp,
    title: "Add your files",
    text: `Drop in up to ${MAX_FILES_PER_BATCH} files, up to ${MAX_FILE_SIZE_MB} MB each. They're read right in your browser.`,
  },
  {
    Icon: Download,
    title: "Download the result",
    text: "Save it straight away. Several results come together as one ZIP.",
  },
];

/** Three steps (docs/PRD.md section 9); a line draws between them with scroll. */
export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.55"] });
  const line = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section aria-labelledby="how-h" className="mx-auto w-full max-w-[1320px] px-4 py-16 sm:px-6 sm:py-24">
      <SectionHeading id="how-h" eyebrow="How it works" title="Three steps. No account. No waiting." />
      <div ref={ref} className="relative mt-14">
        <div aria-hidden="true" className="absolute left-[16.6%] right-[16.6%] top-8 hidden h-px bg-border-decorative md:block">
          <motion.div className="h-full origin-left bg-primary" style={{ scaleX: reduce ? 1 : line }} />
        </div>
        <ol className="relative grid gap-10 md:grid-cols-3 md:gap-6">
          {STEPS.map(({ Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 0.12} className="flex flex-col items-center text-center">
              <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-surface text-primary shadow-[0_12px_32px_-12px_rgb(215_38_43/0.4)] ring-1 ring-border-decorative">
                <Icon className="h-7 w-7" aria-hidden="true" />
                <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-ink font-mono text-[11px] font-medium text-white">
                  {i + 1}
                </span>
              </span>
              <h3 className="mt-6 font-heading text-xl font-bold text-ink">{title}</h3>
              <p className="mt-2 max-w-xs text-text-muted">{text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
