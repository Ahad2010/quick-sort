"use client";

import Image from "next/image";
import { useLogoMarkHidden } from "@/lib/logoMarkVisibility";

/**
 * Quick Sort's wordmark: the real ribbon/arrow mark (cropped once from
 * docs/assets/logo.jpeg into public/logo/icon.png, not redrawn) next to the
 * name as real text - "Quick" in ink, "Sort" in primary red, matching the
 * source image's own two-tone colouring. Same split as Momentix's header
 * (an icon mark + a coded wordmark next to it), in our own asset and colors.
 *
 * `slot`: marks this as the one tracked instance (the sticky header bar's
 * own logo, not the mobile drawer's copy). While the home page intro is
 * animating its single floating copy of the exact same /logo/icon.png file
 * into this spot, this instance renders an invisible placeholder of the
 * same size instead of its own <Image>, so the mark is never drawn twice.
 */
export default function Logo({
  className = "h-9 w-auto sm:h-11",
  slot = false,
}: {
  className?: string;
  slot?: boolean;
}) {
  const markHidden = useLogoMarkHidden() && slot;

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      {markHidden ? (
        <span data-logo-mark-slot className="block h-full w-auto" style={{ aspectRatio: "200 / 204" }} aria-hidden="true" />
      ) : (
        <Image
          src="/logo/icon.png"
          alt=""
          width={200}
          height={204}
          priority
          data-logo-mark-slot={slot ? "" : undefined}
          className="h-full w-auto"
          aria-hidden="true"
        />
      )}
      <span className="font-heading text-lg font-extrabold leading-none sm:text-xl">
        <span className="text-ink">Quick</span> <span className="text-primary">Sort</span>
      </span>
    </span>
  );
}
