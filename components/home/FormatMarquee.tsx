import TextLoop from "./text-loop/TextLoop";

const FORMATS = [
  "PDF", "JPG", "PNG", "WEBP", "HEIC", "AVIF", "SVG", "GIF", "BMP", "ICO",
  "CSV", "XLSX", "JSON", "XML", "YAML", "Markdown", "HTML", "TXT", "DOCX", "Base64",
];

/**
 * The formats the live tools read and write, as two crossing ribbons
 * (React Bits TextLoop). Pauses on hover, can be dragged, speeds up while
 * the page scrolls, and stands still under reduced motion. The SVG never
 * gets narrower than 880 px, so the type stays readable on phones (the
 * sides are cropped instead).
 */
export default function FormatMarquee() {
  return (
    <section aria-label="File formats supported" className="relative -mt-6 overflow-hidden sm:-mt-10">
      <TextLoop
        text={FORMATS.join(" ✦ ")}
        label={`File formats supported: ${FORMATS.join(", ")}`}
        shape="wave"
        viewHeight={200}
        curviness={22}
        ribbonWidth={64}
        fontSize={30}
        fontWeight={800}
        letterSpacing={1.5}
        speed={70}
        ribbonColor="var(--color-ink)"
        cross
        crossAngle={7}
        crossColor="var(--color-primary)"
        draggable
        scrollBoost={1}
        className="font-heading [&_.text-loop-svg]:relative [&_.text-loop-svg]:left-1/2 [&_.text-loop-svg]:w-[max(100%,880px)] [&_.text-loop-svg]:-translate-x-1/2"
      />
    </section>
  );
}
