"use client";

import { useEffect, useId, useState } from "react";
import { generateQrDataUrl, generateQrSvg, type QrErrorCorrection } from "@/engines/image/qrcode";
import HoldDownloadButton from "@/components/tools/converter/HoldDownloadButton";

const SIZE_OPTIONS = [256, 512, 1024];
const ERROR_LEVELS: { id: QrErrorCorrection; label: string }[] = [
  { id: "L", label: "Low (7%)" },
  { id: "M", label: "Medium (15%)" },
  { id: "Q", label: "Quartile (25%)" },
  { id: "H", label: "High (30%)" },
];

export default function QrGeneratorWorkspace() {
  const inputId = useId();
  const [text, setText] = useState("");
  const [size, setSize] = useState(512);
  const [errorCorrection, setErrorCorrection] = useState<QrErrorCorrection>("M");
  const [darkColor, setDarkColor] = useState("#1F2427");
  const [lightColor, setLightColor] = useState("#FFFFFF");
  const [pngUrl, setPngUrl] = useState<string | null>(null);
  const [svgUrl, setSvgUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!text.trim()) return;
    let cancelled = false;
    const options = { text, size, errorCorrection, darkColor, lightColor };
    Promise.all([generateQrDataUrl(options), generateQrSvg(options)])
      .then(([png, svg]) => {
        if (cancelled) return;
        setPngUrl(png);
        setSvgUrl(URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" })));
        setError(null);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : "Could not generate a QR code for this text.");
      });
    return () => {
      cancelled = true;
    };
  }, [text, size, errorCorrection, darkColor, lightColor]);

  useEffect(() => {
    return () => {
      if (svgUrl) URL.revokeObjectURL(svgUrl);
    };
  }, [svgUrl]);

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 rounded-3xl border border-border-decorative bg-surface p-5 sm:p-6">
      <label htmlFor={inputId} className="text-sm font-medium text-ink">
        Text or URL
      </label>
      <textarea
        id={inputId}
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={3}
        placeholder="https://example.com or any text..."
        className="w-full rounded-[10px] border border-border-control bg-surface-raised p-3 font-mono text-sm text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
          Size
          <select
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
            className="h-11 rounded-[10px] border border-border-control bg-surface-raised px-3 text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
          >
            {SIZE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}x{option}px
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
          Error correction
          <select
            value={errorCorrection}
            onChange={(e) => setErrorCorrection(e.target.value as QrErrorCorrection)}
            className="h-11 rounded-[10px] border border-border-control bg-surface-raised px-3 text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
          >
            {ERROR_LEVELS.map((level) => (
              <option key={level.id} value={level.id}>
                {level.label}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
          Foreground color
          <input
            type="color"
            value={darkColor}
            onChange={(e) => setDarkColor(e.target.value)}
            className="h-11 w-full cursor-pointer rounded-[10px] border border-border-control bg-surface-raised p-1"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
          Background color
          <input
            type="color"
            value={lightColor}
            onChange={(e) => setLightColor(e.target.value)}
            className="h-11 w-full cursor-pointer rounded-[10px] border border-border-control bg-surface-raised p-1"
          />
        </label>
      </div>

      {error && <p className="text-sm text-error">{error}</p>}

      {text.trim() && pngUrl && (
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-border-decorative bg-surface-raised p-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={pngUrl} alt="Generated QR code" width={240} height={240} className="h-60 w-60 rounded-xl bg-white p-2" />
          <div className="flex flex-wrap items-center justify-center gap-3">
            <HoldDownloadButton href={pngUrl} download="quicksort-qrcode.png" label="Hold to download PNG" size="sm" />
            {svgUrl && <HoldDownloadButton href={svgUrl} download="quicksort-qrcode.svg" label="Hold to download SVG" size="sm" />}
          </div>
        </div>
      )}

      {!text.trim() && (
        <p className="text-center text-sm text-text-muted">Type something above to see your QR code appear here.</p>
      )}
    </div>
  );
}
