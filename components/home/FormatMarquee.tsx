const FORMATS = [
  "PDF", "JPG", "PNG", "WEBP", "HEIC", "AVIF", "SVG", "GIF", "BMP", "ICO",
  "CSV", "XLSX", "JSON", "XML", "YAML", "Markdown", "HTML", "TXT", "DOCX", "Base64",
];

/** A slow, endless strip of the formats the live tools read and write. CSS only; static under reduced motion. */
export default function FormatMarquee() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-3 pr-3">
      {FORMATS.map((format) => (
        <li
          key={format}
          className="flex items-center gap-3 font-heading text-lg font-bold text-ink/35 sm:text-2xl"
        >
          {format}
          <span className="text-primary/60" aria-hidden="true">✦</span>
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="File formats supported" className="border-y border-border-decorative bg-surface py-5 sm:py-6">
      <div className="qs-marquee-mask flex overflow-hidden">
        <div className="qs-marquee flex shrink-0">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  );
}
