"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { FileX2, MailX, ShieldCheck, Zap } from "lucide-react";

type Token = { text: string } | { icon: typeof Zap; tone: string };

const TOKENS: Token[] = [
  ..."Files that won't open".split(" ").map((text) => ({ text })),
  { icon: FileX2, tone: "bg-category-pdf-tint text-category-pdf" },
  ..."formats nobody accepts, sites that want your email".split(" ").map((text) => ({ text })),
  { icon: MailX, tone: "bg-category-image-tint text-category-image" },
  ..."first. Quick Sort fixes it in seconds".split(" ").map((text) => ({ text })),
  { icon: Zap, tone: "bg-category-smart-ai-tint text-category-smart-ai" },
  ..."right in your browser, and your files never leave your device.".split(" ").map((text) => ({ text })),
  { icon: ShieldCheck, tone: "bg-category-utilities-tint text-category-utilities" },
];

function Piece({ token, progress, range }: { token: Token; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  // React Bits ScrollReveal look: each word starts out of focus and sharpens.
  const filter = useTransform(progress, range, ["blur(4px)", "blur(0px)"]);
  if ("text" in token) {
    return (
      <>
        <motion.span className="inline-block" style={{ opacity, filter }}>
          {token.text}
        </motion.span>{" "}
      </>
    );
  }
  const Icon = token.icon;
  return (
    <>
      <motion.span
        aria-hidden="true"
        style={{ opacity }}
        className={`inline-flex h-[1.05em] w-[1.05em] translate-y-[0.12em] items-center justify-center rounded-full align-baseline ${token.tone}`}
      >
        <Icon className="h-[0.55em] w-[0.55em]" strokeWidth={2.5} />
      </motion.span>{" "}
    </>
  );
}

/**
 * The problem, in one sentence, in the style of React Bits "ScrollReveal"
 * (rebuilt on Motion, no GSAP): the block levels out from a slight tilt and
 * each word unblurs and fills from pale to full ink as it scrolls through
 * the screen. The whole sentence is real text from the
 * start (just faded), and shows at full strength under reduced motion.
 */
export default function ScrollStatement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.4"] });
  const total = TOKENS.length;
  const { scrollYProgress: tiltProgress } = useScroll({ target: ref, offset: ["start end", "end 0.7"] });
  const rotate = useTransform(tiltProgress, [0, 1], [3, 0]);

  return (
    <section aria-labelledby="why-h" className="mx-auto w-full max-w-[1100px] px-4 py-20 sm:px-6 sm:py-28 lg:py-36">
      <h2 id="why-h" className="mb-6 inline-flex items-center gap-2 rounded-full border border-border-decorative bg-surface px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
        <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
        Why Quick Sort
      </h2>
      <motion.p
        ref={ref}
        style={reduce ? undefined : { rotate, transformOrigin: "0% 50%" }}
        className="font-heading text-[1.7rem] font-bold leading-[1.25] tracking-tight text-ink sm:text-4xl lg:text-[3.25rem] lg:leading-[1.18]"
      >
        {reduce
          ? TOKENS.map((token, i) =>
              "text" in token ? <span key={i}>{token.text} </span> : null,
            )
          : TOKENS.map((token, i) => (
              <Piece key={i} token={token} progress={scrollYProgress} range={[i / total, (i + 1) / total]} />
            ))}
      </motion.p>
    </section>
  );
}
