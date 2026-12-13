"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { setLogoMarkHidden } from "@/lib/logoMarkVisibility";
import HeroBackground from "../HeroBackground";
import PendulumHero from "./PendulumHero";
import HeroExplore from "./HeroExplore";

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
const smoothstep = (e0: number, e1: number, x: number) => {
  const t = clamp((x - e0) / (e1 - e0 || 1e-6), 0, 1);
  return t * t * (3 - 2 * t);
};

const SCROLL_DISTANCE = 1.1;
const HOLD_DISTANCE = 0.25;

/**
 * Home page intro + hero (CLAUDE.md's home-page milestone, built now with
 * the owner's explicit one-off approval to override that scope lock - see
 * docs/PROGRESS.md).
 *
 * Part 1: the real logo mark (the exact /logo/icon.png file the header
 * uses) starts large and centred, then glides - as a single element, never
 * duplicated - into the header's own logo spot as the visitor scrolls. The
 * header's own copy stays hidden (but keeps its layout space) for as long
 * as this component is mounted, via the logoMarkVisibility store, so there
 * is only ever one copy of the mark on screen.
 *
 * Part 2: a pendulum hero (PendulumHero) with a second, independent copy of
 * the same mark swinging on a rope in front of the headline - a different
 * visual, not the intro's glide target.
 */
export default function HomeIntroHero() {
  const reducedMotion = !!useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setLogoMarkHidden(false);
      return;
    }
    setLogoMarkHidden(true);
    return () => setLogoMarkHidden(false);
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;
    const track = trackRef.current;
    const img = imgRef.current;
    const hint = hintRef.current;
    const overlay = overlayRef.current;
    if (!track || !img) return;

    let raf = 0;
    let current = 0;
    let target = 0;
    let running = false;
    let visible = !document.hidden;
    let done = false;

    const isMobile = () => window.innerWidth < 640;

    const getSlotRect = () => {
      const el = document.querySelector("[data-logo-mark-slot]") as HTMLElement | null;
      return el ? el.getBoundingClientRect() : null;
    };

    const apply = (p: number) => {
      const slotRect = getSlotRect();
      if (!slotRect || slotRect.width === 0) return;
      const e = smoothstep(0, 1, p);
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const mobile = isMobile();
      const baseH = mobile ? 88 : 132;
      const baseW = baseH * (200 / 204);
      const startX = vw / 2;
      const startY = vh * (mobile ? 0.34 : 0.38);
      const endX = slotRect.left + slotRect.width / 2;
      const endY = slotRect.top + slotRect.height / 2;
      const x = startX + (endX - startX) * e;
      const y = startY + (endY - startY) * e;
      const targetH = slotRect.height;
      const s = 1 + (targetH / baseH - 1) * e;
      const leftPx = x - (baseW * s) / 2;
      const topPx = y - (baseH * s) / 2;

      img.style.width = `${baseW}px`;
      img.style.height = `${baseH}px`;
      img.style.transformOrigin = "0 0";
      img.style.transform = `translate3d(${leftPx}px, ${topPx}px, 0) scale(${s})`;

      if (hint) {
        const gone = smoothstep(0, 0.12, p);
        hint.style.opacity = `${1 - gone}`;
        hint.style.transform = `translate3d(0, ${12 * gone}px, 0)`;
      }

      if (overlay) {
        // A circular hole grows from the intro's own centre point (not the
        // moving logo) and expands outward with scroll, so the header and
        // hero reveal from the middle of the screen out to the edges rather
        // than fading everywhere at once.
        const diagonal = Math.hypot(vw, vh);
        const radius = smoothstep(0, 0.82, p) * diagonal * 1.08;
        const feather = 56;
        const mask = `radial-gradient(circle at ${startX}px ${startY}px, transparent ${radius}px, black ${radius + feather}px)`;
        overlay.style.setProperty("mask-image", mask);
        overlay.style.setProperty("-webkit-mask-image", mask);
      }

      if (p > 0.85 && !heroVisible) setHeroVisible(true);
      if (p >= 1) done = true;
    };

    // Once the logo has fully docked into the header and the hero has
    // revealed, the intro never plays in reverse: scrolling back up stays on
    // the finished state (header + hero, no preloader) instead of replaying
    // the reveal/hide animation a second time.
    const readProgress = () => {
      if (done) return 1;
      const span = window.innerHeight * SCROLL_DISTANCE;
      const top = track.getBoundingClientRect().top;
      return clamp(-top / span, 0, 1);
    };

    const tick = (t: number) => {
      if (!visible) {
        raf = requestAnimationFrame(tick);
        return;
      }
      const k = 1 - Math.exp(-1 / (60 * 0.12));
      current += (target - current) * k;
      if (Math.abs(target - current) < 0.0006) {
        current = target;
        running = false;
      }
      apply(current);
      raf = running ? requestAnimationFrame(tick) : 0;
      void t;
    };

    const kick = () => {
      if (running) return;
      running = true;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      target = readProgress();
      kick();
    };

    const onResize = () => {
      target = readProgress();
      current = target;
      apply(current);
    };

    const onVisibility = () => {
      visible = !document.hidden;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    target = readProgress();
    current = target;
    apply(current);
    kick();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reducedMotion, heroVisible]);

  return (
    <div className="relative">
      {/* One shared background pattern, fixed behind everything (header,
          the intro's reveal hole, and the hero below) so it's what the
          reveal hole shows through to at any scroll depth, and then keeps
          running for the full hero section afterward - never a second
          copy. HeroBackground itself already renders nothing when the
          visitor prefers reduced motion. */}
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <HeroBackground />
      </div>

      {!reducedMotion && (
        <>
          <div ref={trackRef} style={{ height: `${(1 + SCROLL_DISTANCE + HOLD_DISTANCE) * 100}vh` }} />

          {/* Theme-dark "preloader" screen the intro lives on top of: a deep
              ink tone with a soft brand-red glow behind the logo (never flat
              black), with a circular hole that grows from its own centre and
              expands with scroll (apply() above) - the header and hero
              reveal from the middle of the screen outward, live, frame for
              frame with scroll, never a timer. */}
          <div
            ref={overlayRef}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-50"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 32% 26% at 50% 38%, rgba(215, 38, 43, 0.28), var(--color-ink) 72%)",
            }}
          />

          <img
            ref={imgRef}
            src="/logo/icon.png"
            alt=""
            aria-hidden="true"
            draggable={false}
            className="pointer-events-none fixed left-0 top-0 z-[60] select-none"
            style={{ willChange: "transform" }}
          />

          <div
            ref={hintRef}
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 bottom-10 z-[55] flex flex-col items-center gap-2 text-white/70"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium backdrop-blur">
              <svg width="14" height="18" viewBox="0 0 14 18" fill="none" aria-hidden="true">
                <rect x="1" y="1" width="12" height="16" rx="6" stroke="currentColor" strokeWidth="1.3" />
                <circle className="qs-scroll-dot" cx="7" cy="6" r="1.6" fill="currentColor" />
              </svg>
              Scroll down for more
            </span>
            <span className="qs-scroll-line h-10 w-px bg-gradient-to-b from-white/70 to-transparent" aria-hidden="true" />
          </div>
        </>
      )}

      <section
        className={`relative overflow-hidden pb-20 pt-0 transition-opacity duration-500 sm:pb-28 ${
          reducedMotion || heroVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <h1 className="sr-only">Free PDF, image and file tools - convert, edit and compress in your browser</h1>
        <PendulumHero reducedMotion={reducedMotion} />
        <HeroExplore />
      </section>
    </div>
  );
}
