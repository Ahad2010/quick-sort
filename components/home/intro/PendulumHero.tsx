"use client";

import { useEffect, useRef, useState } from "react";
import { HEADLINE_PAIRS } from "./pairs";

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);

type Phase = "question" | "answer";

/**
 * The hero headline: a real pendulum (rope + the site's ribbon logo mark,
 * /logo/icon.png - same file as the header, no wordmark) swinging in front
 * of a large centred headline. The headline shows one whole phrase at a
 * time - never two phrases blended mid-word - and swaps with a quick
 * crossfade exactly when the rope crosses the centre line: swinging past
 * centre toward the right reveals that pair's answer, swinging back past
 * centre toward the left moves on to the next pair's question. Grab, drag
 * and throw with mouse or touch; release keeps the throw speed. Reduced
 * motion renders a single still pair with no rope animation.
 */
export default function PendulumHero({ reducedMotion }: { reducedMotion: boolean }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const anchorRef = useRef<HTMLDivElement>(null);
  const ropeRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);

  const [pairIndex, setPairIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("question");
  const pairIndexRef = useRef(0);
  const phaseRef = useRef<Phase>("question");

  useEffect(() => {
    pairIndexRef.current = pairIndex;
  }, [pairIndex]);
  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    if (reducedMotion) return;
    const stage = stageRef.current;
    const anchor = anchorRef.current;
    const rope = ropeRef.current;
    const headline = headlineRef.current;
    if (!stage || !anchor || !rope || !headline) return;

    let visible = !document.hidden;
    let raf = 0;
    let lastT = performance.now();

    let angle = 0.55; // radians, start mid-swing so it's visibly moving right away
    let angularVel = 0;
    const gravity = 9.8;

    let dragging = false;
    let dragLastAngle = 0;
    let dragLastT = 0;
    let dragAngularVel = 0;

    let wasRightOfCentre = false;

    const isMobile = () => window.innerWidth < 640;
    const ropeLength = () => (isMobile() ? 130 : 210);

    const setAngleStyle = () => {
      const deg = (angle * 180) / Math.PI;
      rope.style.height = `${ropeLength()}px`;
      rope.style.transform = `rotate(${deg}deg)`;
    };

    const updateHeadlineSwap = () => {
      const headlineRect = headline.getBoundingClientRect();
      const anchorRect = anchor.getBoundingClientRect();
      const anchorX = anchorRect.left + anchorRect.width / 2;
      const anchorY = anchorRect.top;
      const headlineMidY = headlineRect.top + headlineRect.height / 2;
      const dx = (headlineMidY - anchorY) * Math.tan(angle);
      const ropeX = anchorX + dx;
      const fraction = clamp((ropeX - headlineRect.left) / headlineRect.width, 0, 1);
      const rightOfCentre = fraction > 0.5;

      if (rightOfCentre !== wasRightOfCentre) {
        wasRightOfCentre = rightOfCentre;
        if (rightOfCentre && phaseRef.current === "question") {
          phaseRef.current = "answer";
          setPhase("answer");
        } else if (!rightOfCentre && phaseRef.current === "answer") {
          phaseRef.current = "question";
          pairIndexRef.current = (pairIndexRef.current + 1) % HEADLINE_PAIRS.length;
          setPhase("question");
          setPairIndex(pairIndexRef.current);
        }
      }
    };

    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      if (!visible) {
        lastT = t;
        return;
      }
      const dt = Math.min((t - lastT) / 1000, 0.032);
      lastT = t;

      if (!dragging) {
        const length = ropeLength() / 100;
        const damping = 0.055;
        const angularAcc = -(gravity / length) * Math.sin(angle) - damping * angularVel;
        angularVel += angularAcc * dt;
        angle += angularVel * dt;

        // Small energy boost so a real pendulum's decay never settles flat -
        // a gentle forcing nudge proportional to the swing's own direction.
        const amplitude = Math.abs(angle);
        if (amplitude < 0.12) {
          angularVel += (angularVel >= 0 ? 1 : -1) * 0.35 * dt;
        } else {
          angularVel += Math.sign(angularVel || 1) * 0.02 * dt;
        }
      }

      setAngleStyle();
      updateHeadlineSwap();
    };

    const toPointerAngle = (clientX: number, clientY: number) => {
      const anchorRect = anchor.getBoundingClientRect();
      const ax = anchorRect.left + anchorRect.width / 2;
      const ay = anchorRect.top;
      return Math.atan2(clientX - ax, clientY - ay);
    };

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      dragAngularVel = 0;
      dragLastAngle = angle;
      dragLastT = performance.now();
      rope.setPointerCapture(e.pointerId);
      rope.style.cursor = "grabbing";
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const nextAngle = clamp(toPointerAngle(e.clientX, e.clientY), -1.3, 1.3);
      const now = performance.now();
      const dt = Math.max((now - dragLastT) / 1000, 0.001);
      dragAngularVel = (nextAngle - dragLastAngle) / dt;
      angle = nextAngle;
      dragLastAngle = nextAngle;
      dragLastT = now;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      angularVel = clamp(dragAngularVel, -10, 10);
      rope.style.cursor = "grab";
      try {
        rope.releasePointerCapture(e.pointerId);
      } catch {
        // already released
      }
    };

    const onVisibility = () => {
      visible = !document.hidden;
    };

    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              visible = entry.isIntersecting && !document.hidden;
            },
            { threshold: 0.05 },
          )
        : null;
    io?.observe(stage);

    rope.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    document.addEventListener("visibilitychange", onVisibility);

    setAngleStyle();
    updateHeadlineSwap();
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
      rope.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reducedMotion]);

  const pair = HEADLINE_PAIRS[pairIndex];
  const text = phase === "question" ? pair.question : pair.answer;
  const textKey = `${pairIndex}-${phase}`;

  return (
    <div ref={stageRef} className="relative mx-auto w-full max-w-4xl px-4 pt-10 sm:pt-16">
      {!reducedMotion && (
        <div ref={anchorRef} className="pointer-events-none absolute left-1/2 top-0 h-0 w-0 -translate-x-1/2">
          <div
            ref={ropeRef}
            className="pointer-events-auto absolute left-1/2 top-0 w-5 -translate-x-1/2 touch-none"
            style={{ transformOrigin: "top center", cursor: "grab" }}
          >
            <div className="mx-auto h-full w-1 rounded-full bg-ink/35" aria-hidden="true" />
            <img
              src="/logo/icon.png"
              alt=""
              draggable={false}
              aria-hidden="true"
              className="absolute left-1/2 top-full h-11 w-auto max-w-none -translate-x-1/2 select-none drop-shadow-[0_8px_16px_rgba(31,36,39,0.25)] sm:h-14"
            />
          </div>
        </div>
      )}

      <div ref={headlineRef} className="relative flex h-40 items-center justify-center text-center sm:h-52">
        {reducedMotion ? (
          <h2 className="px-4 font-heading text-[clamp(1.75rem,6vw,3.5rem)] font-extrabold leading-[1.05] text-ink">
            {HEADLINE_PAIRS[0].question} <span className="text-primary">{HEADLINE_PAIRS[0].answer}</span>
          </h2>
        ) : (
          <h2
            key={textKey}
            className={`qs-headline-swap px-4 font-heading text-[clamp(1.75rem,6vw,3.5rem)] font-extrabold leading-[1.05] ${
              phase === "question" ? "text-ink" : "text-primary"
            }`}
          >
            {text}
          </h2>
        )}
      </div>
    </div>
  );
}
