"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import type { ToolCategory } from "@/tools/types";
import type { MenuItem } from "./infinite-menu/InfiniteMenu";
import { CATEGORY_LABEL, type HomeTool } from "./homeData";

// Loaded only once the section is near the screen: the WebGL engine never
// touches the hero's first paint.
const InfiniteMenu = dynamic(() => import("./infinite-menu/InfiniteMenu"), { ssr: false });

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

/** Paints one tool tile (our own artwork, no stock photos) and returns a blob URL. */
async function paintTile(tool: HomeTool, t: ReturnType<typeof tokens>, fontHeading: string): Promise<string> {
  const canvas = document.createElement("canvas");
  canvas.width = TILE;
  canvas.height = TILE;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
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

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
  return blob ? URL.createObjectURL(blob) : "";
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
  const supported = useSyncExternalStore(noopSubscribe, hasWebGL2, () => true);
  const [items, setItems] = useState<MenuItem[]>([]);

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
      { rootMargin: "400px 0px" },
    );
    io.observe(box);
    return () => io.disconnect();
  }, [supported]);

  useEffect(() => {
    if (!near) return;
    let alive = true;
    const urls: string[] = [];
    (async () => {
      await document.fonts?.ready;
      const t = tokens();
      const fontHeading = getComputedStyle(document.documentElement).getPropertyValue("--font-heading").trim() || "sans-serif";
      const list: MenuItem[] = [];
      for (const tool of tools) {
        const url = await paintTile(tool, t, fontHeading);
        if (!alive) return;
        if (!url) continue;
        urls.push(url);
        list.push({ image: url, title: tool.name.replace(/ - .*/, ""), description: tool.description, link: `/${tool.slug}/` });
      }
      if (alive) setItems(list);
    })();
    return () => {
      alive = false;
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [near, tools]);

  if (!supported) return null;

  return (
    <div ref={boxRef} className="relative h-[460px] w-full sm:h-[560px] lg:h-[640px]">
      {items.length > 0 && <InfiniteMenu items={items} />}
    </div>
  );
}
