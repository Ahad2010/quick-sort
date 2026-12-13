"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ArrowUpRight, CloudOff, Download, FileText, Gift, MonitorSmartphone, Stamp, UserX } from "lucide-react";
import CircularText from "./circular-text/CircularText";
import RotatingText from "./rotating-text/RotatingText";
import ToolSphere from "./ToolSphere";
import ElasticLetters from "./elastic/ElasticLetters";
import { SectionHeading } from "./Reveal";
import FadeContent from "./FadeContent";
import type { HomeTool } from "./homeData";

const BENEFITS = [
  { Icon: Gift, title: "Free to use", text: "Every tool, no trial, no paywall." },
  { Icon: UserX, title: "No sign-up", text: "Open a tool and start - no account." },
  { Icon: Stamp, title: "No watermark", text: "Your result is clean, as it should be." },
  { Icon: MonitorSmartphone, title: "Phone or computer", text: "Works in any modern browser." },
];

/**
 * The dark close of the page: as it scrolls in, a rounded ink card grows
 * to fill the screen (transform only). Inside: the tool sphere, the
 * local-processing explainer + benefits, and a final call to action.
 */
export default function DarkFinale({ tools }: { tools: HomeTool[] }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.15"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [48, 0]);

  return (
    <section ref={ref} aria-label="Explore, privacy and get started" className="relative -mb-16 mt-8 overflow-x-clip">
      <motion.div
        style={reduce ? { borderRadius: 0 } : { scale, borderRadius: radius }}
        className="relative origin-top overflow-hidden bg-ink text-white will-change-transform"
      >
        {/* soft glows */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -left-40 top-20 h-[28rem] w-[28rem] rounded-full bg-primary/20 blur-[120px]" />
          <div className="absolute -right-40 top-[45%] h-[28rem] w-[28rem] rounded-full bg-category-image/15 blur-[120px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgb(255_255_255/0.06)_1px,transparent_0)] [background-size:24px_24px]" />
        </div>

        {/* 1. The tool sphere */}
        <div className="relative mx-auto w-full max-w-[1320px] px-4 pt-20 sm:px-6 sm:pt-28">
          <SectionHeading
            tone="dark"
            id="sphere-h"
            eyebrow="Spin the toolbox"
            title={
              <>
                Drag, spin, and <span className="text-primary">pick a tool.</span>
              </>
            }
            intro="Every tile is a real Quick Sort tool. Drag sideways to spin, tap the front tile or its arrow to open it."
          />
        </div>
        <div className="relative mt-6 sm:mt-10">
          <ToolSphere tools={tools} />
        </div>

        {/* 2. Local processing + benefits */}
        <div className="relative mx-auto grid w-full max-w-[1320px] gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="flex flex-col gap-8">
            <SectionHeading
              tone="dark"
              align="left"
              id="privacy-h"
              eyebrow="Private by design"
              title="Your files never leave your device."
              intro="Quick Sort's tools run inside your browser. The file is read, converted and saved on your own phone or computer - it is not sent to our servers."
            />
            <ul className="grid gap-3 sm:grid-cols-2">
              {BENEFITS.map(({ Icon, title, text }, i) => (
                <FadeContent as="li" key={title} y={16} duration={0.6} delay={i * 0.08} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-heading font-bold">{title}</span>
                    <span className="block text-sm text-white/60">{text}</span>
                  </span>
                </FadeContent>
              ))}
            </ul>
          </div>

          {/* diagram */}
          <FadeContent effect="develop" duration={1.2} className="relative">
            <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/50">What happens to your file</p>
              <ol className="relative mt-6 flex flex-col gap-0">
                {[
                  { Icon: FileText, title: "Your file", text: "Stays on your phone or computer." },
                  { Icon: null, title: "Your browser runs Quick Sort", text: "The conversion happens right here, on your device." },
                  { Icon: Download, title: "Your download", text: "Saved straight back to your device." },
                ].map(({ Icon, title, text }, i, arr) => (
                  <li key={title} className="relative flex gap-4 pb-8 last:pb-0">
                    {i < arr.length - 1 && (
                      <span aria-hidden="true" className="absolute left-6 top-12 h-[calc(100%-3rem)] w-px overflow-hidden bg-white/10">
                        <span className="qs-flow absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent via-primary to-transparent" />
                      </span>
                    )}
                    <span
                      className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                        Icon ? "bg-white/10 text-white" : "bg-surface shadow-[0_0_40px_-4px_rgb(215_38_43/0.6)]"
                      }`}
                    >
                      {Icon ? (
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <Image src="/logo/icon.png" alt="" width={200} height={204} className="h-7 w-auto" />
                      )}
                    </span>
                    <span className="pt-1">
                      <span className="block font-heading font-bold">{title}</span>
                      <span className="block text-sm text-white/60">{text}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <div className="mt-8 flex items-center gap-4 rounded-2xl border border-dashed border-white/15 p-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/5 text-white/40">
                  <CloudOff className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-heading font-bold text-white/70 line-through decoration-primary decoration-2">
                    Upload to a server
                  </span>
                  <span className="block text-sm text-white/50">Skipped. There&apos;s no upload step.</span>
                </span>
              </div>
            </div>
          </FadeContent>
        </div>

        {/* 3. Final call to action */}
        <div className="relative border-t border-white/10">
          <div className="mx-auto flex w-full max-w-[1320px] flex-col items-center gap-10 px-4 py-20 text-center sm:px-6 sm:py-28 lg:flex-row lg:justify-between lg:text-left">
            <div className="flex flex-col items-center gap-6 lg:items-start">
              <h2 className="font-heading text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
                Ready to{" "}
                <RotatingText
                  texts={["convert", "compress", "merge", "edit", "sort"]}
                  effect="flip"
                  highlight
                  mainClassName="bg-primary text-white"
                  rotationInterval={2000}
                />
                <br />
                your files?
              </h2>
              <p className="max-w-md text-white/60">
                {tools.length} free tools, nothing to install, nothing uploaded. Pick one and you&apos;re done in seconds.
              </p>
              <Link
                href="/tools/"
                className="group inline-flex h-12 items-center gap-3 rounded-full bg-white py-1.5 pl-6 pr-1.5 font-heading text-sm font-semibold text-ink transition-colors hover:bg-primary-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                Browse all {tools.length} tools
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </div>

            <div className="relative">
              <CircularText
                text="PICK A TOOL ✦ GET IT DONE ✦ "
                size={220}
                fontSize={17}
                fontWeight={700}
                spinDuration={18}
                onHover="goBonkers"
                color="white"
                className="font-heading"
              >
                <Link
                  href="/tools/"
                  aria-label="Open all tools"
                  className="flex h-24 w-24 items-center justify-center rounded-full bg-primary text-white shadow-[0_0_60px_-8px_rgb(215_38_43/0.8)] transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <ArrowUpRight className="h-9 w-9" aria-hidden="true" />
                </Link>
              </CircularText>
            </div>
          </div>
        </div>

        {/* 4. Sign-off: a wordmark you can grab and stretch. */}
        <div className="relative overflow-hidden border-t border-white/10 px-4 pb-10 pt-12 sm:pt-16">
          <ElasticLetters
            words={[
              { text: "Quick", className: "text-white" },
              { text: "Sort", className: "text-primary" },
            ]}
            className="text-center font-heading text-[19vw] font-extrabold leading-[0.95] tracking-tight sm:text-[17vw] xl:text-[14rem]"
          />
          <p className="mt-4 text-center text-xs font-medium uppercase tracking-[0.2em] text-white/40 motion-reduce:hidden" aria-hidden="true">
            Go on - grab a letter and pull
          </p>
        </div>
      </motion.div>
    </section>
  );
}
