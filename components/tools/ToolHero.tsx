export default function ToolHero({
  h1,
  intro,
}: {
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
        <h1 className="max-w-2xl font-heading text-3xl font-extrabold text-ink sm:text-4xl">
          {h1}
        </h1>
        <p className="max-w-xl text-text-muted">{intro}</p>
      </div>
    </section>
  );
}
