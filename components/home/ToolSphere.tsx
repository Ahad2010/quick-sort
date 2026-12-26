"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import type { ToolCategory } from "@/tools/types";
import type { MenuItem } from "./infinite-menu/InfiniteMenu";
import { CATEGORY_LABEL, isNewTool, newToolsFirst, type HomeTool } from "./homeData";

// The WebGL engine is its own chunk: fetched while the browser is idle after
// the page has loaded (never in the hero's first paint), and mounted only
// once the section is close to the screen.
const loadMenu = () => import("./infinite-menu/InfiniteMenu");
const InfiniteMenu = dynamic(loadMenu, { ssr: false });

const TILE = 512;

function tokens() {
  const css = getComputedStyle(document.documentElement);
  const v = (name: string) => css.getPropertyValue(name).trim();
  const accent: Record<ToolCategory, string> = {
    pdf: v("--color-category-pdf"),
    image: v("--color-category-image"),
    document: v("--color-category-document"),
    utilities: v("--color-category-utilities"),
  };
  return { accent, ink: v("--color-ink"), white: v("--color-surface") };
}

/** "JPG to PNG" -> ["JPG", "PNG"]; anything else -> null. */
function formatPair(name: string): [string, string] | null {
  const match = /^(.+?) to (.+?)(?: \(.*\))?$/.exec(name.replace(/ - .*/, ""));
  if (!match) return null;
  const short = (s: string) => s.replace(/^Convert /, "").trim();
  const [a, b] = [short(match[1]), short(match[2])];
  return a.length <= 9 && b.length <= 9 ? [a, b] : null;
}

/**
 * Paints one tool tile (our own artwork, no stock photos). The canvas goes
 * straight into the sphere's texture atlas - no PNG encode/decode, which
 * was most of the wait before the sphere appeared.
 */
function paintTile(tool: HomeTool, t: ReturnType<typeof tokens>, fontHeading: string): HTMLCanvasElement | null {
  const canvas = document.createElement("canvas");
  canvas.width = TILE;
  canvas.height = TILE;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const accent = t.accent[tool.category];

  // Background: ink with a soft glow in the category colour.
  ctx.fillStyle = t.ink;
  ctx.fillRect(0, 0, TILE, TILE);
  const glow = ctx.createRadialGradient(TILE * 0.8, TILE * 0.1, 10, TILE * 0.8, TILE * 0.1, TILE * 0.95);
  glow.addColorStop(0, accent);
  glow.addColorStop(1, "transparent");
  ctx.globalAlpha = 0.85;
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, TILE, TILE);
  ctx.globalAlpha = 1;

  // Fine grid for texture.
  ctx.strokeStyle = t.white;
  ctx.globalAlpha = 0.06;
  ctx.lineWidth = 1;
  for (let i = 32; i < TILE; i += 32) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, TILE);
    ctx.moveTo(0, i);
    ctx.lineTo(TILE, i);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Category chip.
  ctx.font = `700 22px ${fontHeading}`;
  const label = CATEGORY_LABEL[tool.category].toUpperCase();
  const w = ctx.measureText(label).width + 36;
  ctx.fillStyle = t.white;
  ctx.globalAlpha = 0.14;
  ctx.beginPath();
  ctx.roundRect(40, 40, w, 44, 22);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.fillStyle = t.white;
  ctx.textBaseline = "middle";
  ctx.fillText(label, 58, 63);

  if (isNewTool(tool.slug)) {
    ctx.fillStyle = t.white;
    ctx.beginPath();
    ctx.roundRect(TILE - 136, 40, 96, 44, 22);
    ctx.fill();
    ctx.fillStyle = t.ink;
    ctx.font = `800 22px ${fontHeading}`;
    ctx.fillText("NEW", TILE - 112, 63);
  }

  // Big type: "JPG -> PNG", or the tool name.
  const pair = formatPair(tool.name);
  ctx.fillStyle = t.white;
  ctx.textBaseline = "alphabetic";
  if (pair) {
    ctx.font = `800 96px ${fontHeading}`;
    ctx.fillText(pair[0], 40, 250);
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(64, 300, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = t.white;
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(64, 288);
    ctx.lineTo(64, 312);
    ctx.moveTo(54, 302);
    ctx.lineTo(64, 312);
    ctx.lineTo(74, 302);
    ctx.stroke();
    ctx.fillStyle = t.white;
    ctx.font = `800 96px ${fontHeading}`;
    ctx.fillText(pair[1], 40, 420);
  } else {
    ctx.font = `800 68px ${fontHeading}`;
    const words = tool.name.replace(/ - .*/, "").replace(/ \(.*\)/, "").split(" ");
    const lines: string[] = [];
    let line = "";
    for (const word of words) {
      const next = line ? `${line} ${word}` : word;
      if (ctx.measureText(next).width > TILE - 80 && line) {
        lines.push(line);
        line = word;
      } else line = next;
    }
    lines.push(line);
    lines.slice(0, 3).forEach((text, i) => ctx.fillText(text, 40, 250 + i * 78 - (lines.length - 1) * 30));
  }

  // Accent bar.
  ctx.fillStyle = accent;
  ctx.fillRect(40, TILE - 56, 72, 8);

  return canvas;
}

let webgl2: boolean | null = null;
function hasWebGL2() {
  if (webgl2 === null) {
    try {
      const gl = document.createElement("canvas").getContext("webgl2");
      webgl2 = !!gl;
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      webgl2 = false;
    }
  }
  return webgl2;
}
const noopSubscribe = () => () => {};

/**
 * The toolbox as a draggable sphere (React Bits InfiniteMenu): every tile
 * is a real published tool, painted on the fly from our own tokens, and
 * the centre tile, its title and its arrow open that tool's page.
 * Falls back to nothing when WebGL2 is missing - the tool grid above
 * already lists every tool as plain links.
 */
export default function ToolSphere({ tools }: { tools: HomeTool[] }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);
  const supported = useSyncExternalStore(noopSubscribe, hasWebGL2, () => true);
  const [items, setItems] = useState<MenuItem[]>([]);

  // Warm the engine chunk once the page is idle, so it is already there when the visitor scrolls down.
  useEffect(() => {
    if (!supported) return;
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1200));
    const cancel = window.cancelIdleCallback ?? window.clearTimeout;
    const id = idle(() => void loadMenu());
    return () => cancel(id);
  }, [supported]);

  useEffect(() => {
    if (!supported) return;
    const box = boxRef.current;
    if (!box || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "1200px 0px" },
    );
    io.observe(box);
    return () => io.disconnect();
  }, [supported]);

  useEffect(() => {
    if (!near) return;
    let alive = true;
    (async () => {
      await document.fonts?.ready;
      const t = tokens();
      const fontHeading = getComputedStyle(document.documentElement).getPropertyValue("--font-heading").trim() || "sans-serif";
      const list: MenuItem[] = [];
      const ordered = newToolsFirst(tools);
      for (let i = 0; i < ordered.length; i++) {
        // Paint in small slices so scrolling stays smooth while the tiles are made.
        if (i > 0 && i % 8 === 0) await new Promise((resolve) => setTimeout(resolve, 0));
        if (!alive) return;
        const tool = ordered[i];
        const canvas = paintTile(tool, t, fontHeading);
        if (!canvas) continue;
        list.push({ image: canvas, title: `${tool.name.replace(/ - .*/, "")}${isNewTool(tool.slug) ? " (New)" : ""}`, description: tool.description, link: `/${tool.slug}/` });
      }
      if (alive) setItems(list);
    })();
    return () => {
      alive = false;
    };
  }, [near, tools]);

  // Once the atlas is on the GPU the tile canvases are dead weight (about 1 MB each): free them.
  const onReady = () => {
    setReady(true);
    window.setTimeout(() => {
      for (const item of items) if (typeof item.image !== "string") item.image.width = item.image.height = 1;
    }, 1000);
  };

  if (!supported) return null;

  return (
    <div ref={boxRef} className="relative h-[460px] w-full sm:h-[560px] lg:h-[640px]">
      {/* Placeholder while the sphere gets ready: never an empty hole. */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`}
      >
        <div className="relative flex aspect-square h-[78%] items-center justify-center rounded-full border border-white/10 bg-[radial-gradient(circle_at_50%_40%,rgb(255_255_255/0.07),transparent_65%)]">
          <div className="absolute inset-[12%] rounded-full border border-dashed border-white/10 qs-spin-slow" />
          <div className="h-[34%] w-[34%] animate-pulse motion-reduce:animate-none rounded-[22%] bg-white/[0.07] ring-1 ring-white/10" />
        </div>
      </div>
      {items.length > 0 && <InfiniteMenu items={items} onReady={onReady} />}
    </div>
  );
}
