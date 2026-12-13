"use client";

/**
 * React Bits "RotatingText" (MIT + Commons Clause), trimmed and ported to
 * TypeScript for the home page only - see docs/DECISIONS.md (2026-12-13).
 * Kept: the slide / flip / blur effects, the auto-resizing highlight block
 * and a screen-reader copy of the current text. Dropped (unused here): the
 * imperative ref API, custom split separators and the scale/drop presets.
 * Under reduced motion it shows the first word and never rotates.
 */

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, animate as animateValue, motion, useMotionValue, useReducedMotion, type Transition } from "motion/react";

import "./RotatingText.css";

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
const WIDTH_SPRING: Transition = { type: "spring", damping: 34, stiffness: 320 };

type Effect = "slide" | "flip" | "blur";

const EFFECTS: Record<Effect, { initial: Record<string, string | number>; animate: Record<string, string | number>; exit: Record<string, string | number>; transition: Transition }> = {
  slide: {
    initial: { y: "100%", opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: "-120%", opacity: 0 },
    transition: { type: "spring", damping: 25, stiffness: 300 },
  },
  flip: {
    initial: { rotateX: -90, opacity: 0, transformPerspective: 480 },
    animate: { rotateX: 0, opacity: 1, transformPerspective: 480 },
    exit: { rotateX: 90, opacity: 0, transformPerspective: 480 },
    transition: { type: "tween", duration: 0.6, ease: [0.34, 1.4, 0.64, 1] },
  },
  blur: {
    initial: { y: "45%", opacity: 0, filter: "blur(10px)" },
    animate: { y: 0, opacity: 1, filter: "blur(0px)" },
    exit: { y: "-45%", opacity: 0, filter: "blur(10px)" },
    transition: { type: "tween", duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function RotatingText({
  texts,
  effect = "slide",
  rotationInterval = 2200,
  staggerDuration = 0.025,
  staggerFrom = "last",
  highlight = false,
  mainClassName = "",
  splitLevelClassName = "",
}: {
  texts: string[];
  effect?: Effect;
  rotationInterval?: number;
  staggerDuration?: number;
  staggerFrom?: "first" | "last";
  highlight?: boolean;
  mainClassName?: string;
  splitLevelClassName?: string;
}) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const contentRef = useRef<HTMLSpanElement>(null);
  const width = useMotionValue<number | "auto">("auto");

  useEffect(() => {
    if (reduce || texts.length < 2) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % texts.length), rotationInterval);
    return () => window.clearTimeout(id);
  }, [index, reduce, rotationInterval, texts.length]);

  const chars = useMemo(() => Array.from(texts[index] ?? ""), [texts, index]);

  useIsomorphicLayoutEffect(() => {
    const content = contentRef.current;
    if (!highlight || !content) return undefined;
    let settled = false;
    let controls: { stop: () => void } | null = null;
    const fit = () => {
      const target = content.offsetWidth + 1;
      controls?.stop();
      if (!settled || reduce) {
        settled = true;
        width.set(target);
        return;
      }
      controls = animateValue(width, target, WIDTH_SPRING);
    };
    fit();
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(fit) : null;
    observer?.observe(content);
    return () => {
      observer?.disconnect();
      controls?.stop();
    };
  }, [highlight, reduce, width]);

  const preset = EFFECTS[effect];
  const total = chars.length;
  const delayFor = (i: number) => (staggerFrom === "last" ? total - 1 - i : i) * staggerDuration;

  const letters = (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span key={index} className="text-rotate" aria-hidden="true">
        <span className={`text-rotate-word ${splitLevelClassName}`}>
          {chars.map((char, i) =>
            char === " " ? (
              <span key={i} className="text-rotate-space">
                {" "}
              </span>
            ) : (
              <motion.span
                key={i}
                className="text-rotate-element"
                initial={reduce ? false : preset.initial}
                animate={preset.animate}
                exit={reduce ? undefined : preset.exit}
                transition={{ ...preset.transition, delay: delayFor(i) }}
                style={effect === "flip" ? { transformOrigin: "50% 50% -0.45em", backfaceVisibility: "hidden" } : undefined}
              >
                {char}
              </motion.span>
            ),
          )}
        </span>
      </motion.span>
    </AnimatePresence>
  );

  return (
    <motion.span
      className={`text-rotate ${highlight ? "text-rotate-highlight" : ""} ${mainClassName}`}
      style={highlight ? { width } : undefined}
    >
      <span className="text-rotate-sr-only">{texts[index]}</span>
      {highlight ? (
        <span ref={contentRef} className="text-rotate-highlight-content">
          {letters}
        </span>
      ) : (
        letters
      )}
    </motion.span>
  );
}
