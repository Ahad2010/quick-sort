export default function ToolHero({
  h1,
  intro,
}: {
  h1: string;
  intro: string;
}) {
  return (
    <section className="flex flex-col items-center gap-3 px-4 text-center">
      <h1 className="max-w-2xl font-heading text-3xl font-extrabold text-ink sm:text-4xl">
        {h1}
      </h1>
      <p className="max-w-xl break-words text-text-muted">{intro}</p>
    </section>
  );
}
