import Link from "next/link";

export type LegalSection = {
  heading: string;
  paragraphs: string[];
  list?: string[];
  links?: { label: string; href: string }[];
};

/** Shared layout for the legal pages (privacy, terms, cookies, disclaimer) - breadcrumb, H1, intro, dated sections. */
export default function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-4 py-12 sm:px-6 sm:py-16">
      <nav aria-label="Breadcrumb" className="text-sm text-text-muted">
        <Link href="/" className="hover:text-primary">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink">{title}</span>
      </nav>

      <div className="flex flex-col gap-3">
        <h1 className="font-heading text-3xl font-extrabold text-ink sm:text-4xl">{title}</h1>
        <p className="text-sm text-text-muted">Last updated: {updated}</p>
        <p className="text-lg text-text-muted">{intro}</p>
      </div>

      {sections.map((section) => (
        <section key={section.heading} className="flex flex-col gap-3">
          <h2 className="font-heading text-xl font-bold text-ink">{section.heading}</h2>
          {section.paragraphs.map((paragraph, i) => (
            <p key={i} className="text-text-muted">
              {paragraph}
            </p>
          ))}
          {section.list && (
            <ul className="flex flex-col gap-2 text-text-muted">
              {section.list.map((item, i) => (
                <li key={i} className="flex gap-2">
                  <span aria-hidden="true">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
          {section.links && (
            <ul className="flex flex-col gap-2">
              {section.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="font-semibold text-ink underline underline-offset-2 hover:text-primary">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </main>
  );
}
