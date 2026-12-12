"use client";

import { motion, useReducedMotion } from "motion/react";

/** A small pulsing "New" pill for a recently published tool. */
export default function NewBadge() {
  const reducedMotion = useReducedMotion();
  return (
    <motion.span
      aria-label="New"
      animate={reducedMotion ? undefined : { scale: [1, 1.08, 1] }}
      transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      className="inline-flex shrink-0 items-center rounded-full bg-primary px-1.5 py-0.5 text-[9px] font-heading font-bold uppercase leading-none text-white"
    >
      New
    </motion.span>
  );
}
