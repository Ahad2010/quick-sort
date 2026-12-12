import { ArrowRight } from "lucide-react";

function FormatBadge({ format }: { format: string }) {
  return (
    <span className="rounded-xl border border-category-image/30 bg-category-image-tint px-4 py-2 font-mono text-sm font-semibold tracking-wide text-category-image">
      {format.toUpperCase()}
    </span>
  );
}

export default function ToolHero({
  from,
  to,
  h1,
  intro,
}: {
  from?: string;
  to?: string;
  h1: string;
  intro: string;
}) {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-border-decorative bg-surface px-6 py-12 text-center sm:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_0%,_var(--color-primary-soft)_0%,_transparent_70%)]"
      />
      <div className="relative flex flex-col items-center gap-5">
        {from && to && (
          <div className="flex items-center gap-3">
            <FormatBadge format={from} />
            <ArrowRight className="h-5 w-5 text-primary" aria-hidden="true" />
            <FormatBadge format={to} />
          </div>
        )}
        <h1 className="max-w-2xl font-heading text-3xl font-extrabold text-ink sm:text-4xl">
          {h1}
        </h1>
        <p className="max-w-xl text-text-muted">{intro}</p>
      </div>
    </section>
  );
}
