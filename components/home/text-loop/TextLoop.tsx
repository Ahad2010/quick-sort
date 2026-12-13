"use client";

/**
 * TypeScript port of React Bits "TextLoop" (MIT + Commons Clause,
 * owner-approved for the home page - see docs/DECISIONS.md), trimmed to the
 * shapes and options the home page uses (wave, arch, line; ribbon, cross,
 * edge fade, drag, scroll boost, pause on hover).
 *
 * Changes from upstream: no GSAP (its license isn't on CLAUDE.md's list) -
 * the loop runs on requestAnimationFrame and the hover slow-down is a plain
 * exponential ease; the view height is a prop so the band can be short;
 * the loop only runs while on screen; static under reduced motion.
 */

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import "./TextLoop.css";

type Shape = "wave" | "arch" | "line";

const VIEW_W = 1200;
const EDGE_PAD = 6;
const FADE_STEPS = 8;
const MAX_FLING = 2600;
const MAX_BOOST = 1600;

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
const smootherstep = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const wrap = (v: number, length: number) => ((v % length) + length) % length;

function buildPath(shape: Shape, curviness: number, ribbonWidth: number, viewH: number, mirrored = false) {
  const cy = viewH / 2;
  const c = Math.max(0, curviness);
  const room = Math.max(20, cy - Math.max(0, ribbonWidth) / 2 - EDGE_PAD);
  const flip = mirrored ? -1 : 1;
  if (shape === "arch") {
    const rise = Math.min(120 + c * 1.1, room * 2) * flip;
    return `M 120 ${cy + rise / 2} Q ${VIEW_W / 2} ${cy - rise * 1.5} ${VIEW_W - 120} ${cy + rise / 2}`;
  }
  if (shape === "line") return `M -320 ${cy} L ${VIEW_W + 320} ${cy}`;
  const a = Math.min(c * 2.2, room * 2) * flip;
  return `M -320 ${cy} Q -160 ${cy - a} 0 ${cy} T 320 ${cy} T 640 ${cy} T 960 ${cy} T 1280 ${cy} T ${VIEW_W + 320} ${cy}`;
}

function buildFade(edgeFade: number) {
  const width = clamp(edgeFade, 0, 1) * 0.3;
  if (width <= 0) return [];
  const stops: { offset: number; opacity: number }[] = [];
  for (let i = 0; i <= FADE_STEPS; i++) stops.push({ offset: (i / FADE_STEPS) * width, opacity: smootherstep(i / FADE_STEPS) });
  for (let i = FADE_STEPS; i >= 0; i--) stops.push({ offset: 1 - (i / FADE_STEPS) * width, opacity: smootherstep(i / FADE_STEPS) });
  return stops;
}

export default function TextLoop({
  text,
  label,
  shape = "wave",
  speed = 90,
  direction = "forward",
  separator = "✦",
  curviness = 90,
  tilt = 0,
  fontSize = 46,
  fontWeight = 800,
  letterSpacing = 2,
  uppercase = true,
  color,
  ribbon = true,
  ribbonColor,
  ribbonWidth = 86,
  edgeFade = 0,
  pauseOnHover = true,
  cross = false,
  crossColor,
  crossTextColor,
  crossAngle = 16,
  draggable = false,
  scrollBoost = 0,
  viewHeight = 520,
  className = "",
  style,
}: {
  text: string;
  /** Accessible name for the whole loop (defaults to `text`). */
  label?: string;
  shape?: Shape;
  speed?: number;
  direction?: "forward" | "reverse";
  separator?: string;
  curviness?: number;
  tilt?: number;
  fontSize?: number;
  fontWeight?: number;
  letterSpacing?: number;
  uppercase?: boolean;
  color?: string;
  ribbon?: boolean;
  ribbonColor: string;
  ribbonWidth?: number;
  edgeFade?: number;
  pauseOnHover?: boolean;
  cross?: boolean;
  crossColor?: string;
  crossTextColor?: string;
  crossAngle?: number;
  draggable?: boolean;
  scrollBoost?: number;
  viewHeight?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const crossPathRef = useRef<SVGPathElement>(null);
  const measureRef = useRef<SVGTextElement>(null);
  const headRef = useRef<SVGTextPathElement>(null);
  const tailRef = useRef<SVGTextPathElement>(null);
  const crossHeadRef = useRef<SVGTextPathElement>(null);
  const crossTailRef = useRef<SVGTextPathElement>(null);
  const progressRef = useRef(0);
  const [metrics, setMetrics] = useState({ length: 0, reps: 1, crossLength: 0, crossReps: 1 });

  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const pathId = `text-loop-${rawId}`;
  const crossId = `${pathId}-cross`;
  const fadeId = `${pathId}-fade`;
  const maskId = `${pathId}-mask`;
  const shadowId = `${pathId}-shadow`;
  const underId = `${pathId}-under`;

  const viewH = viewHeight;
  const cx = VIEW_W / 2;
  const cy = viewH / 2;
  const d = useMemo(() => buildPath(shape, curviness, ribbonWidth, viewH), [shape, curviness, ribbonWidth, viewH]);
  const crossD = useMemo(
    () => (cross ? buildPath(shape, curviness, ribbonWidth, viewH, shape !== "line") : ""),
    [cross, shape, curviness, ribbonWidth, viewH],
  );
  const fade = useMemo(() => buildFade(edgeFade), [edgeFade]);
  const fill = color || (ribbon ? "#ffffff" : "currentColor");

  const half = cross ? crossAngle / 2 : 0;
  const mainAngle = tilt + half;
  const crossAngleDeg = tilt - half;
  const mainTransform = mainAngle ? `rotate(${mainAngle} ${cx} ${cy})` : undefined;
  const crossTransform = crossAngleDeg ? `rotate(${crossAngleDeg} ${cx} ${cy})` : undefined;
  const crossTape = crossColor || ribbonColor;
  const crossFill = crossTextColor || fill;

  const unit = useMemo(() => {
    const base = uppercase ? text.toUpperCase() : text;
    const gap = separator ? ` ${separator} ` : "   ";
    return `${base}${gap}`;
  }, [text, separator, uppercase]);

  const textStyle = useMemo<CSSProperties>(
    () => ({ fontSize: `${fontSize}px`, fontWeight, letterSpacing: `${letterSpacing}px` }),
    [fontSize, fontWeight, letterSpacing],
  );

  // Measure the path and one repetition of the phrase, then fill the path.
  useIsoLayoutEffect(() => {
    const pathEl = pathRef.current;
    const measureEl = measureRef.current;
    if (!pathEl || !measureEl) return undefined;
    let cancelled = false;
    const measure = () => {
      if (cancelled) return;
      let length = 0;
      let unitWidth = 0;
      let crossLength = 0;
      try {
        length = pathEl.getTotalLength();
        unitWidth = measureEl.getComputedTextLength();
        crossLength = crossPathRef.current ? crossPathRef.current.getTotalLength() : 0;
      } catch {
        return;
      }
      if (!length) return;
      const repsFor = (total: number) => (unitWidth > 0 ? Math.max(1, Math.round(total / unitWidth)) : 1);
      const next = { length, reps: repsFor(length), crossLength, crossReps: repsFor(crossLength) };
      setMetrics((prev) =>
        prev.length === next.length && prev.reps === next.reps && prev.crossLength === next.crossLength && prev.crossReps === next.crossReps
          ? prev
          : next,
      );
    };
    measure();
    document.fonts?.ready.then(measure).catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [d, crossD, unit, fontSize, fontWeight, letterSpacing]);

  // The loop itself.
  useIsoLayoutEffect(() => {
    const { length, crossLength } = metrics;
    const head = headRef.current;
    const tail = tailRef.current;
    const root = rootRef.current;
    const svg = svgRef.current;
    if (!head || !tail || !root || !svg || !length) return undefined;
    const crossPaths =
      cross && crossHeadRef.current && crossTailRef.current && crossLength > 0 ? [crossHeadRef.current, crossTailRef.current] : null;

    let travel = progressRef.current * length;
    const apply = () => {
      const offset = wrap(travel, length);
      progressRef.current = offset / length;
      head.setAttribute("startOffset", String(offset));
      tail.setAttribute("startOffset", String(offset - length));
      if (crossPaths) {
        const crossOffset = wrap(-travel, crossLength);
        crossPaths[0].setAttribute("startOffset", String(crossOffset));
        crossPaths[1].setAttribute("startOffset", String(crossOffset - crossLength));
      }
    };
    apply();

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const sign = direction === "reverse" ? -1 : 1;
    const base = reduced ? 0 : Math.max(0, speed) * sign;
    const angle = (mainAngle * Math.PI) / 180;
    const boosting = scrollBoost > 0 && !reduced;

    let hoverScale = 1;
    let hoverTarget = 1;
    let fling = 0;
    let boost = 0;
    let scrollVelocity = 0;
    let scrollAt = 0;
    let scrollPos = 0;
    let dragging = false;
    let pointerId: number | null = null;
    let lastX = 0;
    let lastT = 0;
    let velocity = 0;
    let raf = 0;
    let prev = 0;

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = prev ? Math.min(0.05, (now - prev) / 1000) : 1 / 60;
      prev = now;
      if (dragging) return;
      hoverScale += (hoverTarget - hoverScale) * (1 - Math.exp(-dt / (hoverTarget ? 0.3 : 0.2)));
      fling *= Math.exp(-dt / 0.55);
      if (boosting) {
        if (performance.now() - scrollAt > 90) scrollVelocity *= Math.exp(-dt / 0.12);
        const target = clamp(scrollVelocity * scrollBoost * 0.35 * sign, -MAX_BOOST, MAX_BOOST);
        boost += (target - boost) * (1 - Math.exp(-dt / 0.18));
      }
      const v = base * hoverScale + fling + boost;
      if (Math.abs(v) < 0.01) return;
      travel += v * dt;
      apply();
    };
    const start = () => {
      if (raf || reduced) return;
      prev = 0;
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const onEnter = (event: PointerEvent) => {
      if (event.pointerType !== "touch") hoverTarget = 0;
    };
    const onLeave = () => {
      hoverTarget = 1;
    };
    const onDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      dragging = true;
      pointerId = event.pointerId;
      root.setPointerCapture?.(event.pointerId);
      lastX = event.clientX;
      lastT = performance.now();
      velocity = base * hoverScale + fling + boost;
      root.style.cursor = "grabbing";
    };
    const onMove = (event: PointerEvent) => {
      if (!dragging || event.pointerId !== pointerId) return;
      const now = performance.now();
      const scale = VIEW_W / (svg.getBoundingClientRect().width || VIEW_W);
      const delta = (event.clientX - lastX) * Math.cos(angle) * scale;
      travel += delta;
      apply();
      const dt = Math.max(1, now - lastT) / 1000;
      velocity = velocity * 0.6 + (delta / dt) * 0.4;
      lastX = event.clientX;
      lastT = now;
    };
    const onUp = (event: PointerEvent) => {
      if (!dragging || event.pointerId !== pointerId) return;
      dragging = false;
      pointerId = null;
      root.style.cursor = "";
      if (reduced) return;
      const release = performance.now() - lastT > 90 ? 0 : clamp(velocity, -MAX_FLING, MAX_FLING);
      fling = release - (base * hoverScale + boost);
    };
    const onScroll = () => {
      const pos = window.scrollY;
      const now = performance.now();
      if (now - scrollAt > 200) {
        scrollPos = pos;
        scrollAt = now;
        return;
      }
      const instant = (pos - scrollPos) / (Math.max(8, now - scrollAt) / 1000);
      scrollVelocity = scrollVelocity * 0.5 + instant * 0.5;
      scrollPos = pos;
      scrollAt = now;
    };

    if (pauseOnHover) {
      root.addEventListener("pointerenter", onEnter);
      root.addEventListener("pointerleave", onLeave);
    }
    if (draggable) {
      root.addEventListener("pointerdown", onDown);
      root.addEventListener("pointermove", onMove);
      root.addEventListener("pointerup", onUp);
      root.addEventListener("pointercancel", onUp);
    }
    if (boosting) window.addEventListener("scroll", onScroll, { passive: true });

    // Only spend frames while the band is on screen.
    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()))
        : null;
    if (observer) observer.observe(root);
    else start();

    return () => {
      observer?.disconnect();
      stop();
      root.style.cursor = "";
      root.removeEventListener("pointerenter", onEnter);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("pointerdown", onDown);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointercancel", onUp);
      window.removeEventListener("scroll", onScroll);
    };
  }, [metrics, speed, direction, pauseOnHover, draggable, scrollBoost, cross, mainAngle]);

  const loopText = unit.repeat(metrics.reps);
  const crossText = unit.repeat(metrics.crossReps);
  const fitLength = metrics.length || undefined;
  const crossFit = metrics.crossLength || undefined;
  const band = (ref: React.RefObject<SVGPathElement | null> | null, id: string | undefined, path: string, stroke: string) => (
    <path
      ref={ref ?? undefined}
      id={id}
      d={path}
      fill="none"
      style={{ stroke: ribbon ? stroke : "none" }}
      strokeWidth={ribbon ? ribbonWidth : 0}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
  const words = (ref: React.RefObject<SVGTextPathElement | null>, href: string, body: string, ink: string, fit?: number) => (
    <text
      className="text-loop-text"
      style={{ ...textStyle, fill: ink }}
      dominantBaseline="central"
      aria-hidden="true"
      textLength={fit}
      lengthAdjust="spacing"
    >
      <textPath ref={ref} href={`#${href}`} startOffset={0}>
        {body}
      </textPath>
    </text>
  );

  return (
    <div ref={rootRef} className={`text-loop ${draggable ? "text-loop--draggable" : ""} ${className}`.trim()} style={style}>
      <svg
        ref={svgRef}
        className="text-loop-svg"
        viewBox={`0 0 ${VIEW_W} ${viewH}`}
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label={label ?? text}
      >
        <defs>
          {fade.length > 0 && (
            <>
              <linearGradient id={fadeId} x1="0" y1="0" x2="1" y2="0">
                {fade.map((stop, i) => (
                  <stop key={i} offset={stop.offset} stopColor="#ffffff" stopOpacity={stop.opacity} />
                ))}
              </linearGradient>
              <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width={VIEW_W} height={viewH}>
                <rect width={VIEW_W} height={viewH} fill={`url(#${fadeId})`} />
              </mask>
            </>
          )}
          {cross && ribbon && (
            <>
              <filter id={shadowId} filterUnits="userSpaceOnUse" x={-VIEW_W} y={-viewH} width={VIEW_W * 3} height={viewH * 3}>
                <feGaussianBlur stdDeviation={Math.max(4, ribbonWidth * 0.11)} />
              </filter>
              <mask id={underId} maskUnits="userSpaceOnUse" x={-VIEW_W} y={-viewH} width={VIEW_W * 3} height={viewH * 3}>
                <g transform={crossTransform}>
                  <path d={crossD} fill="none" stroke="#ffffff" strokeWidth={ribbonWidth} strokeLinecap="round" strokeLinejoin="round" />
                </g>
              </mask>
            </>
          )}
        </defs>

        <text ref={measureRef} className="text-loop-measure" style={textStyle} aria-hidden="true">
          {unit}
        </text>

        <g mask={fade.length > 0 ? `url(#${maskId})` : undefined}>
          {cross && (
            <g transform={crossTransform}>
              {band(crossPathRef, crossId, crossD, crossTape)}
              {words(crossHeadRef, crossId, crossText, crossFill, crossFit)}
              {words(crossTailRef, crossId, crossText, crossFill, crossFit)}
            </g>
          )}

          {cross && ribbon && (
            <g mask={`url(#${underId})`}>
              <g filter={`url(#${shadowId})`} transform={`translate(0 ${Math.max(4, ribbonWidth * 0.08)})`}>
                <g transform={mainTransform}>
                  <path d={d} fill="none" stroke="#000000" strokeOpacity={0.35} strokeWidth={ribbonWidth} strokeLinecap="round" strokeLinejoin="round" />
                </g>
              </g>
            </g>
          )}

          <g transform={mainTransform}>
            {band(pathRef, pathId, d, ribbonColor)}
            {words(headRef, pathId, loopText, fill, fitLength)}
            {words(tailRef, pathId, loopText, fill, fitLength)}
          </g>
        </g>
      </svg>
    </div>
  );
}
