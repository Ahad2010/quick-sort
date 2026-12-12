"use client";

import { useEffect, useState } from "react";
import MicroSlats from "./micro-slats/MicroSlats";

/**
 * Home hero background only (see CLAUDE.md, "Named exception" in Tool
 * rules, and docs/DECISIONS.md for the React Bits MicroSlats license note).
 * Never import this on a tool page.
 *
 * Adapted for Quick Sort: very subtle brand red on white, fully static
 * when the visitor prefers reduced motion, and a lighter, non-interactive
 * version on small screens.
 */
export default function HeroBackground() {
  const [mode, setMode] = useState<"loading" | "reduced" | "mobile" | "full">(
    "loading",
  );

  useEffect(() => {
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia("(max-width: 640px)");

    const update = () => {
      if (reducedQuery.matches) {
        setMode("reduced");
      } else if (mobileQuery.matches) {
        setMode("mobile");
      } else {
        setMode("full");
      }
    };

    update();
    reducedQuery.addEventListener("change", update);
    mobileQuery.addEventListener("change", update);
    return () => {
      reducedQuery.removeEventListener("change", update);
      mobileQuery.removeEventListener("change", update);
    };
  }, []);

  // Static (no canvas, no WebGL) until we know the visitor's preference,
  // and permanently static when they asked for reduced motion.
  if (mode === "loading" || mode === "reduced") {
    return null;
  }

  const isMobile = mode === "mobile";

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <MicroSlats
        preset="swell"
        color="#D7262B"
        glintColor="#FF3B40"
        backgroundColor="#ffffff"
        slatWidth={isMobile ? 14 : 9}
        slatHeight={isMobile ? 30 : 24}
        gap={isMobile ? 5 : 3}
        roundness={0.75}
        scale={1.15}
        speed={isMobile ? 0.4 : 0.55}
        chop={0.8}
        glint={isMobile ? 1.1 : 1.7}
        contrast={1.7}
        perspective={0.6}
        fog={0.22}
        interactive={!isMobile}
        cursorStrength={0.9}
        cursorSize={isMobile ? 0 : 55}
        trail={1.3}
        intro
        introDuration={1.8}
      />
    </div>
  );
}
