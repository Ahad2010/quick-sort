"use client";

import { useRef } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";

/** Rubber-band falloff: the further you pull, the harder it gets. */
const rubber = (v: number, limit: number) => Math.sign(v) * limit * (1 - Math.exp(-Math.abs(v) / limit));
/** The pull distance that gives stretch `v`, so a grab mid-wobble carries on from where the letter is. */
const unrubber = (v: number, limit: number) => -Math.sign(v) * limit * Math.log(1 - Math.min(0.99, Math.abs(v) / limit));
const SNAP = { type: "spring", stiffness: 520, damping: 9, mass: 0.9 } as const;

const LIMIT_X = 150;
const LIMIT_Y = 110;

function Letter({ ch, className }: { ch: string; className?: string }) {
  const dx = useMotionValue(0);
  const dy = useMotionValue(0);
  // Pulled sideways it gets longer and a little thinner (like rubber), never fatter; at most 1.5x.
  const scaleX = useTransform(() => (1 + Math.abs(dx.get()) / 300) / Math.sqrt(1 + Math.abs(dy.get()) / 300));
  const scaleY = useTransform(() => (1 + Math.abs(dy.get()) / 300) / Math.sqrt(1 + Math.abs(dx.get()) / 300));
  const originX = useTransform(dx, (v) => (v >= 0 ? 0 : 1));
  const originY = useTransform(dy, (v) => (v >= 0 ? 0 : 1));
  const skewX = useTransform(dy, (v) => v * -0.04);
  const zIndex = useTransform(() => (dx.get() || dy.get() ? 1 : 0));
  const start = useRef<{ x: number; y: number; id: number } | null>(null);

  if (ch === " ") return <span className="inline-block w-[0.28em]" />;

  const release = () => {
    start.current = null;
    // Let go: it snaps back and wobbles like a rubber band.
    animate(dx, 0, SNAP);
    animate(dy, 0, SNAP);
  };

  return (
    <motion.span
      data-char={ch}
      className={`relative inline-block before:content-[attr(data-char)] cursor-grab touch-pan-y select-none active:cursor-grabbing ${className ?? ""}`}
      style={{ scaleX, scaleY, originX, originY, skewX, zIndex }}
      whileHover={{ y: [0, -14, 0, -5, 0], transition: { duration: 0.6, ease: "easeOut" } }}
      onPointerDown={(e) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        dx.stop();
        dy.stop();
        start.current = { x: e.clientX - unrubber(dx.get(), LIMIT_X), y: e.clientY - unrubber(dy.get(), LIMIT_Y), id: e.pointerId };
      }}
      onPointerMove={(e) => {
        const s = start.current;
        if (!s || s.id !== e.pointerId) return;
        dx.set(rubber(e.clientX - s.x, LIMIT_X));
        dy.set(rubber(e.clientY - s.y, LIMIT_Y));
      }}
      onPointerUp={(e) => {
        if (start.current?.id === e.pointerId) release();
      }}
      onPointerCancel={release}
      onLostPointerCapture={() => {
        if (start.current) release();
      }}
    >
    </motion.span>
  );
}

/**
 * A big word you can grab, stretch and fling - each letter stretches from
 * its far edge and springs back with a wobble when let go. Our own build
 * on Motion (inspired by React Bits Pro "Elastic Lettering", whose code and
 * licence key we don't use). Purely decorative: the real text is given to
 * screen readers once, and under reduced motion it is plain type.
 */
export default function ElasticLetters({
  words,
  className,
}: {
  words: { text: string; className?: string }[];
  className?: string;
}) {
  const reduce = useReducedMotion();
  const label = words.map((w) => w.text).join(" ");
  return (
    <p className={className}>
      <span className="sr-only">{label}</span>
      <span aria-hidden="true" className="inline-flex flex-wrap justify-center whitespace-nowrap">
        {words.map((word, wi) => (
          <span key={wi} className={`inline-block ${wi > 0 ? "ml-[0.22em]" : ""}`}>
            {reduce
              ? <span data-char={word.text} className={`before:content-[attr(data-char)] ${word.className ?? ""}`} />
              : [...word.text].map((ch, i) => <Letter key={i} ch={ch} className={word.className} />)}
          </span>
        ))}
      </span>
    </p>
  );
}
