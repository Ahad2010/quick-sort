"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import {
  Bodies,
  Body,
  Engine,
  Events,
  Mouse,
  MouseConstraint,
  Runner,
  World,
} from "matter-js";

/**
 * A small, playful physics banner for the Contact page: short phrases about
 * Quick Sort fall in and can be dragged around. Built directly on matter-js
 * (MIT licensed) rather than adapting a vendored component, so there's no
 * Commons Clause question here - see docs/DECISIONS.md.
 *
 * Fully static (no Matter engine, no drag) when the visitor prefers reduced
 * motion: the same words are just shown in a plain wrapped line instead.
 */
const TILES: { text: string; accent?: boolean }[] = [
  { text: "Drag me" },
  { text: "No login" },
  { text: "No upload" },
  { text: "100% in your browser", accent: true },
  { text: "Totally free" },
  { text: "Just convert" },
  { text: "Your files stay yours" },
];

// Shown above the pills, with "Quick Sort" picked out in red. Extracted so
// both the animated and the reduced-motion/static markup stay in sync.
function SectionHeading() {
  return (
    <>
      <h2 className="font-heading text-3xl font-extrabold text-ink sm:text-4xl">
        Why people trust{" "}
        <span className="relative inline-block text-primary">
          Quick Sort
          <span
            aria-hidden="true"
            className="qs-underline-sweep absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-primary"
          />
        </span>
      </h2>
      <p className="mt-2 text-sm text-text-muted">Drag these around, just for fun.</p>
    </>
  );
}

function subscribeReducedMotion(callback: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}
function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function getReducedMotionServerSnapshot() {
  return true;
}

export default function ContactFallingWords() {
  const containerRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  useEffect(() => {
    if (reducedMotion) return;
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;
    const engine = Engine.create();
    engine.world.gravity.y = 1;

    // Only a floor and side walls - no ceiling, since every tile starts well
    // above the box and has to fall down through that space to land in it.
    const wallOptions = { isStatic: true, render: { visible: false } };
    const walls = [
      Bodies.rectangle(width / 2, height + 25, width, 50, wallOptions),
      Bodies.rectangle(-25, height / 2, 50, height * 6, wallOptions),
      Bodies.rectangle(width + 25, height / 2, 50, height * 6, wallOptions),
    ];
    World.add(engine.world, walls);

    const bodies = wordRefs.current.map((el, index) => {
      if (!el) return null;
      const rect = el.getBoundingClientRect();
      const x = Math.random() * (width - rect.width - 20) + rect.width / 2 + 10;
      const y = -200 - index * 60;
      const body = Bodies.rectangle(x, y, rect.width, rect.height, {
        restitution: 0.5,
        friction: 0.35,
        frictionAir: 0.015,
        chamfer: { radius: 10 },
      });
      Body.setAngle(body, (Math.random() - 0.5) * 0.6);
      return body;
    });

    const validBodies = bodies.filter((b): b is Body => b !== null);
    World.add(engine.world, validBodies);

    const mouse = Mouse.create(container);
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse,
      constraint: { stiffness: 0.2, render: { visible: false } },
    });
    World.add(engine.world, mouseConstraint);

    const runner = Runner.create();
    Runner.run(runner, engine);

    let frame: number;
    const sync = () => {
      bodies.forEach((body, index) => {
        const el = wordRefs.current[index];
        if (!body || !el) return;
        // Tumbling tiles can spin to any angle, including upside down or
        // on their side. Wrap into (-90deg, 90deg] so it's never flipped,
        // then clamp to a small tilt so the label always stays easy to
        // read, closer to "pills scattered on a table" than a spinning die.
        let angle = body.angle % Math.PI;
        if (angle > Math.PI / 2) angle -= Math.PI;
        if (angle < -Math.PI / 2) angle += Math.PI;
        angle = Math.max(-0.3, Math.min(0.3, angle));
        el.style.transform = `translate(${body.position.x - el.offsetWidth / 2}px, ${
          body.position.y - el.offsetHeight / 2
        }px) rotate(${angle}rad)`;
      });
      frame = requestAnimationFrame(sync);
    };
    sync();

    // Gentle wiggle hint so people notice the pills are draggable: a short
    // ripple across the tiles every few seconds, stopped for good the first
    // time someone actually drags one.
    let hintStopped = false;
    const wiggleTimeouts: number[] = [];
    const triggerWiggleRipple = () => {
      if (hintStopped) return;
      wordRefs.current.forEach((el, index) => {
        // The wiggle class is applied to the inner pill, never to `el`
        // itself: `el`'s transform is overwritten every animation frame
        // with its physics position, which would fight a CSS animation on
        // the same property.
        const pill = el?.firstElementChild;
        if (!pill) return;
        wiggleTimeouts.push(
          window.setTimeout(() => {
            if (hintStopped) return;
            pill.classList.add("qs-hint-wiggle");
            window.setTimeout(() => pill.classList.remove("qs-hint-wiggle"), 650);
          }, index * 90),
        );
      });
    };
    const firstHint = window.setTimeout(triggerWiggleRipple, 1800);
    const hintInterval = window.setInterval(triggerWiggleRipple, 4500);
    const stopHints = () => {
      hintStopped = true;
      window.clearInterval(hintInterval);
      window.clearTimeout(firstHint);
      wiggleTimeouts.forEach((id) => window.clearTimeout(id));
    };
    Events.on(mouseConstraint, "startdrag", stopHints);

    return () => {
      cancelAnimationFrame(frame);
      Runner.stop(runner);
      World.clear(engine.world, false);
      Engine.clear(engine);
      stopHints();
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <section className="mt-16 sm:mt-24">
        <SectionHeading />
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {TILES.map((tile) => (
            <span
              key={tile.text}
              className={`rounded-full border px-5 py-3 text-base font-semibold ${
                tile.accent
                  ? "border-primary bg-primary text-white"
                  : "border-border-decorative bg-surface-raised text-ink"
              }`}
            >
              {tile.text}
            </span>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="mt-16 sm:mt-24">
      <SectionHeading />
      <div
        ref={containerRef}
        className="relative mt-6 h-72 w-full overflow-hidden rounded-3xl border border-border-decorative bg-surface-raised sm:h-80"
      >
        {TILES.map((tile, index) => (
          // The outer span's transform is the physics position, updated
          // every frame; the wiggle hint animates the inner pill instead,
          // so the two transforms never fight each other.
          <span
            key={tile.text}
            ref={(el) => {
              wordRefs.current[index] = el;
            }}
            className="absolute left-0 top-0 select-none"
          >
            <span
              className={`inline-block cursor-grab whitespace-nowrap rounded-full border px-5 py-3 text-base font-semibold active:cursor-grabbing ${
                tile.accent
                  ? "border-primary bg-primary text-white"
                  : "border-border-decorative bg-surface text-ink"
              }`}
            >
              {tile.text}
            </span>
          </span>
        ))}
      </div>
    </section>
  );
}
