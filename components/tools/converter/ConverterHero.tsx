import { ArrowRight } from "lucide-react";

/** A small file-type badge: a folded-page shape with the format name on a coloured band - drawn with our own tokens, not a brand icon. */
function FormatBadge({ format }: { format: string }) {
  return (
    <div className="flex h-12 w-11 shrink-0 flex-col items-center justify-end overflow-hidden rounded-xl border-2 border-border-decorative bg-surface shadow-sm sm:h-16 sm:w-14">
      <svg viewBox="0 0 24 24" className="mt-1.5 h-5 w-5 text-text-muted sm:mt-2 sm:h-6 sm:w-6" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z" strokeLinejoin="round" />
        <path d="M14 2v5h5" strokeLinejoin="round" />
      </svg>
      <span className="mb-1.5 mt-1 rounded bg-primary px-1.5 py-0.5 text-[10px] font-heading font-bold uppercase leading-none text-white">
        {format}
      </span>
    </div>
  );
}

/**
 * Hero for a format-pair converter page: two file badges with an arrow, the
 * page's one H1 (output format highlighted in our red), and the subtitle.
 * Shared so every image-convert tool page gets the same layout automatically.
 */
export default function ConverterHero({
  from,
  to,
  h1,
  intro,
}: {
  from: string;
  to: string;
  h1: string;
  intro: string;
}) {
  const upperTo = to.toUpperCase();
  const idx = h1.toUpperCase().indexOf(upperTo);
  const before = idx >= 0 ? h1.slice(0, idx) : h1;
  const match = idx >= 0 ? h1.slice(idx, idx + upperTo.length) : "";
  const after = idx >= 0 ? h1.slice(idx + upperTo.length) : "";

  return (
    <section className="flex flex-col items-center gap-3 px-4 text-center sm:gap-5">
      <div className="flex items-center gap-3 sm:gap-4">
        <FormatBadge format={from} />
        <ArrowRight className="h-5 w-5 shrink-0 text-primary sm:h-6 sm:w-6" aria-hidden="true" />
        <FormatBadge format={to} />
      </div>
      <h1 className="max-w-2xl font-heading text-2xl font-extrabold text-ink sm:text-4xl">
        {before}
        <span className="text-primary">{match}</span>
        {after}
      </h1>
      <p className="max-w-xl break-words text-sm text-text-muted sm:text-base">{intro}</p>
    </section>
  );
}
