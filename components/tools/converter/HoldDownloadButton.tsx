"use client";

import { useRef } from "react";
import { Download } from "lucide-react";
import HoldButton from "@/components/tools/converter/hold-button/HoldButton";

/**
 * The "hold to download" button used wherever a converted file is ready:
 * press and hold (instead of a plain click) to start the real file
 * download. Solid primary red (it must read as THE button on the result
 * panel), an ink fill while holding, a soft glow, and a short attention
 * pulse when it appears (off under reduced motion). See docs/DECISIONS.md for the license note.
 */
export default function HoldDownloadButton({
  href,
  download,
  label = "Hold to download",
  doneLabel = "Downloaded",
  size = "md",
}: {
  href: string;
  download: string;
  label?: string;
  doneLabel?: string;
  size?: "sm" | "md";
}) {
  const anchorRef = useRef<HTMLAnchorElement>(null);

  return (
    <>
      <a ref={anchorRef} href={href} download={download} className="sr-only" tabIndex={-1} aria-hidden="true" />
      <HoldButton
        size={size}
        radius={12}
        backgroundColor="var(--color-primary)"
        fillColor="var(--color-ink)"
        textColor="var(--color-surface)"
        fillTextColor="var(--color-surface)"
        holdTime={900}
        resetAfter={1400}
        icon={<Download className="h-4 w-4" aria-hidden="true" />}
        doneIcon={<Download className="h-4 w-4" aria-hidden="true" />}
        doneLabel={doneLabel}
        onHold={() => anchorRef.current?.click()}
        className="qs-download-attn !font-heading !font-semibold !shadow-[0_10px_24px_-8px_rgb(215_38_43/0.6)] hover:-translate-y-0.5"
      >
        {label}
      </HoldButton>
    </>
  );
}
