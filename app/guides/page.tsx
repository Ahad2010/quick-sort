import type { Metadata } from "next";
import Link from "next/link";
import JsonLd, { breadcrumb } from "@/components/seo/JsonLd";
import { GUIDES } from "@/content/guides";
import { absoluteUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "Guides - How to Get Common File Tasks Done | Quick Sort",
  description:
    "Plain-English guides for real file problems - merging PDFs, opening iPhone HEIC photos, shrinking photos for email and more, each linking to the right free tool.",
  alternates: { canonical: "/guides/" },
  openGraph: { url: "/guides/" },
};

export default function GuidesPage() {
  const jsonLd = [
    breadcrumb("Guides", "/guides/"),
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Quick Sort guides",
      numberOfItems: GUIDES.length,
      itemListElement: GUIDES.map((guide, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: guide.h1,
        url: absoluteUrl(`/guides/${guide.slug}/`),
      })),
    },
  ];

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-4 py-12 sm:px-6 sm:py-16">
      <JsonLd data={jsonLd} />
      <nav aria-label="Breadcrumb" className="text-sm text-text-muted">
        <Link href="/" className="hover:text-primary">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink">Guides</span>
      </nav>

      <div className="flex flex-col items-center gap-3 text-center">
        <h1 className="font-heading text-3xl font-extrabold text-ink sm:text-4xl">Guides</h1>
        <p className="max-w-xl text-text-muted">
          Short, plain-English answers to real file problems - each one points you straight at the free
          tool that solves it.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {GUIDES.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}/`}
            className="group flex flex-col gap-2 rounded-2xl border border-border-decorative bg-surface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:shadow-[0_8px_24px_rgba(31,36,39,0.08)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            <h2 className="font-heading text-lg font-bold text-ink group-hover:text-primary">{guide.h1}</h2>
            <p className="text-sm text-text-muted">{guide.summary}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
