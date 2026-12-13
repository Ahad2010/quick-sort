"use client";

import { motion, useReducedMotion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";

/**
 * React Bits "FadeContent" look (fade / focus / develop), rebuilt on Motion
 * instead of GSAP: GSAP's license isn't on CLAUDE.md's MIT/Apache/BSD/ISC
 * list, and Motion is already in the bundle. Same idea and prop names for
 * the parts we use: content fades in once as it scrolls into view.
 * Renders plainly (no hiding, no movement) under prefers-reduced-motion.
 */
export type FadeEffect = "fade" | "focus" | "develop";

const LOOKS: Record<FadeEffect, { from: Record<string, string | number>; to: Record<string, string | number> }> = {
  fade: { from: {}, to: {} },
  focus: { from: { filter: "blur(12px)", scale: 0.97 }, to: { filter: "blur(0px)", scale: 1 } },
  develop: {
    from: { filter: "grayscale(1) contrast(0.55) brightness(1.3)" },
    to: { filter: "grayscale(0) contrast(1) brightness(1)" },
  },
};

export default function FadeContent({
  children,
  effect = "fade",
  duration = 0.9,
  delay = 0,
  threshold = 0.1,
  initialOpacity = 0,
  y = 0,
  as = "div",
  className,
  style,
}: {
  children: ReactNode;
  effect?: FadeEffect;
  duration?: number;
  delay?: number;
  threshold?: number;
  initialOpacity?: number;
  y?: number;
  as?: "div" | "li";
  className?: string;
  style?: CSSProperties;
}) {
  const reduce = useReducedMotion();
  if (reduce) {
    const Plain = as;
    return (
      <Plain className={className} style={style}>
        {children}
      </Plain>
    );
  }
  const look = LOOKS[effect];
  const Tag = as === "li" ? motion.li : motion.div;
  return (
    <Tag
      className={className}
      style={style}
      initial={{ opacity: initialOpacity, y, ...look.from }}
      whileInView={{ opacity: 1, y: 0, ...look.to }}
      viewport={{ once: true, amount: threshold }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}
