"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, FileText, Image as ImageIcon, Sheet, FileType2 } from "lucide-react";
import CircularText from "./circular-text/CircularText";

/**
 * Decorative hero illustration: the real logo mark inside a spinning
 * CircularText ring, file-type cards floating around it, and a small card
 * that loops through real, published conversions. Purely illustrative
 * (aria-hidden), so it never stands in for real content or numbers.
 */
const DEMOS = [
  { from: "IMG_2041.heic", to: "IMG_2041.jpg", label: "HEIC to JPG" },
  { from: "receipt.png", to: "receipt.pdf", label: "PNG to PDF" },
  { from: "sales.csv", to: "sales.xlsx", label: "CSV to Excel" },
  { from: "banner.png", to: "banner.webp", label: "PNG to WEBP" },
];

const BADGES = [
  { label: "PDF", sub: "Document", Icon: FileText, tint: "bg-category-pdf-tint text-category-pdf", pos: "left-[2%] top-[12%]", delay: "0s" },
  { label: "JPG", sub: "Photo", Icon: ImageIcon, tint: "bg-category-image-tint text-category-image", pos: "right-[3%] top-[6%]", delay: "-1.4s" },
  { label: "DOCX", sub: "Word", Icon: FileType2, tint: "bg-category-document-tint text-category-document", pos: "right-[-2%] top-[50%]", delay: "-2.6s" },
  { label: "CSV", sub: "Data", Icon: Sheet, tint: "bg-category-utilities-tint text-category-utilities", pos: "left-[-2%] top-[56%]", delay: "-0.8s" },
];

export default function HeroVisual() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => {
      setDone(false);
      setIndex((i) => (i + 1) % DEMOS.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, [reduce]);

  const demo = DEMOS[index];
  const finished = reduce || done;

  return (
    <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[340px] select-none sm:max-w-[460px] lg:max-w-[540px]">
      {/* orbit rings + soft glow */}
      <div className="absolute inset-[4%] rounded-full border border-border-decorative/80" />
      <div className="qs-spin-slow absolute inset-[16%] rounded-full border border-dashed border-border-control/35" />
      <div className="absolute inset-[26%] rounded-full bg-primary/15 blur-3xl" />

      {/* CircularText ring around the real logo mark */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="origin-center scale-[0.7] sm:scale-90 lg:scale-100">
          <CircularText
            text="CONVERT ✦ COMPRESS ✦ EDIT ✦ NO UPLOADS ✦ "
            size={270}
            fontSize={15}
            fontWeight={700}
            spinDuration={26}
            onHover="speedUp"
            hoverTilt={14}
            color="var(--color-ink)"
            className="font-heading"
          >
            <span className="flex h-[150px] w-[150px] items-center justify-center rounded-full bg-surface shadow-[0_20px_50px_-12px_rgb(215_38_43/0.35)] ring-1 ring-border-decorative">
              <Image src="/logo/icon.png" alt="" width={200} height={204} className="h-[78px] w-auto" />
            </span>
          </CircularText>
        </div>
      </div>

      {/* floating file-type cards */}
      {BADGES.map(({ label, sub, Icon, tint, pos, delay }) => (
        <div key={label} className={`absolute ${pos}`}>
          <div
            className="qs-float flex items-center gap-2.5 rounded-2xl bg-surface/90 p-2 pr-4 shadow-[0_12px_32px_-12px_rgb(31_36_39/0.28)] ring-1 ring-border-decorative backdrop-blur"
            style={{ animationDelay: delay }}
          >
            <span className={`flex h-8 w-8 items-center justify-center rounded-xl sm:h-10 sm:w-10 ${tint}`}>
              <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
            </span>
            <span className="leading-tight">
              <span className="block font-heading text-xs font-bold text-ink sm:text-sm">{label}</span>
              <span className="block text-[10px] text-text-muted sm:text-[11px]">{sub}</span>
            </span>
          </div>
        </div>
      ))}

      {/* live conversion card */}
      <div className="absolute bottom-[1%] left-1/2 w-[86%] max-w-[320px] -translate-x-1/2">
        <div className="rounded-2xl bg-surface/90 p-3.5 shadow-[0_24px_48px_-16px_rgb(31_36_39/0.3)] ring-1 ring-border-decorative backdrop-blur sm:p-4">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="flex items-center justify-between gap-2 font-mono text-[11px] sm:text-xs"
            >
              <span className="truncate rounded-md bg-surface-raised px-2 py-1 text-text-muted">{demo.from}</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-primary" />
              <span className="truncate rounded-md bg-primary-soft px-2 py-1 font-medium text-primary">{demo.to}</span>
            </motion.div>
          </AnimatePresence>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-surface-raised">
            <motion.div
              key={`bar-${index}`}
              className="h-full origin-left rounded-full bg-primary"
              initial={{ scaleX: reduce ? 1 : 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: reduce ? 0 : 1.5, ease: [0.22, 1, 0.36, 1], delay: reduce ? 0 : 0.3 }}
              onAnimationComplete={() => setDone(true)}
            />
          </div>
          <div className="mt-2.5 flex items-center justify-between text-[11px] sm:text-xs">
            <span className="font-semibold text-ink">{demo.label}</span>
            <span className={`inline-flex items-center gap-1 font-medium ${finished ? "text-success" : "text-text-muted"}`}>
              {finished ? (
                <>
                  <Check className="h-3.5 w-3.5" /> Done on your device
                </>
              ) : (
                "Converting locally…"
              )}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
