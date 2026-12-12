"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

export default function ComingSoonCard() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: reducedMotion ? 0 : 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0.3 : 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex max-w-xl flex-col items-center gap-5 rounded-3xl border border-border-decorative bg-surface/75 px-8 py-12 text-center shadow-[0_12px_32px_rgba(23,27,30,0.14)] backdrop-blur-md sm:px-12"
    >
      <Image
        src="/logo/logo.png"
        alt="Quick Sort"
        width={220}
        height={126}
        priority
        className="h-auto w-44 sm:w-52"
      />

      <h1 className="font-heading text-3xl font-extrabold text-ink sm:text-4xl">
        Coming <span className="text-primary">soon</span>
      </h1>

      <p className="font-heading text-lg font-semibold text-ink">
        Everything you need, all in one place.
      </p>

      <p className="text-text-muted">
        Free PDF and file converters that work in your browser.
      </p>
    </motion.div>
  );
}
