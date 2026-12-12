import Image from "next/image";

/**
 * Quick Sort's wordmark: the real ribbon/arrow mark (cropped once from
 * docs/assets/logo.jpeg into public/logo/icon.png, not redrawn) next to the
 * name as real text - "Quick" in ink, "Sort" in primary red, matching the
 * source image's own two-tone colouring. Same split as Momentix's header
 * (an icon mark + a coded wordmark next to it), in our own asset and colors.
 */
export default function Logo({ className = "h-9 w-auto sm:h-11" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <Image
        src="/logo/icon.png"
        alt=""
        width={450}
        height={460}
        priority
        className="h-full w-auto"
        aria-hidden="true"
      />
      <span className="font-heading text-lg font-extrabold leading-none sm:text-xl">
        <span className="text-ink">Quick</span> <span className="text-primary">Sort</span>
      </span>
    </span>
  );
}
