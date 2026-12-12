"use client";

import { useRef } from "react";
import { Download } from "lucide-react";
import HoldButton from "@/components/tools/converter/hold-button/HoldButton";

/**
 * The "hold to download" button used wherever a converted file is ready:
 * press and hold (instead of a plain click) to start the real file
 * download, with Quick Sort's own red fill instead of HoldButton's
 * purple default. See docs/DECISIONS.md for the license note.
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
        backgroundColor="var(--color-surface-raised)"
        fillColor="var(--color-primary)"
        textColor="var(--color-ink)"
        fillTextColor="#ffffff"
        holdTime={900}
        resetAfter={1400}
        icon={<Download className="h-4 w-4" aria-hidden="true" />}
        doneIcon={<Download className="h-4 w-4" aria-hidden="true" />}
        doneLabel={doneLabel}
        onHold={() => anchorRef.current?.click()}
        className="border border-border-control"
      >
        {label}
      </HoldButton>
    </>
  );
}
