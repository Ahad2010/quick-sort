import Image from "next/image";

/**
 * Quick Sort's wordmark: the real ribbon/arrow mark (cropped once from
 * docs/assets/logo.jpeg into public/logo/icon.png, not redrawn) next to the
 * name as real text - "Quick" in ink, "Sort" in primary red, matching the
 * source image's own two-tone colouring.
 */
export default function Logo({
  className = "h-9 w-auto sm:h-11",
  tone = "light",
}: {
  className?: string;
  /** "dark" = on an ink background: the mark sits on a white tile and "Quick" turns white. */
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      {dark ? (
        <span className="flex aspect-square h-full items-center justify-center rounded-xl bg-surface p-1.5">
          <Image src="/logo/icon.png" alt="" width={200} height={204} className="h-full w-auto" aria-hidden="true" />
        </span>
      ) : (
        <Image src="/logo/icon.png" alt="" width={200} height={204} priority className="h-full w-auto" aria-hidden="true" />
      )}
      <span className="font-heading text-lg font-extrabold leading-none sm:text-xl">
        <span className={dark ? "text-white" : "text-ink"}>Quick</span> <span className="text-primary">Sort</span>
      </span>
    </span>
  );
}
