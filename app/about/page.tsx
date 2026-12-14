import type { Metadata } from "next";
import JsonLd, { breadcrumb, organization } from "@/components/seo/JsonLd";
import Link from "next/link";
import { publishedTools } from "@/tools/registry";

export const metadata: Metadata = {
  title: "About Quick Sort - Our Free, Browser-Based File Tools",
  description:
    "Quick Sort converts images, PDFs and text entirely in your browser. No uploads, no sign-up, no watermark - find out how and why it's built that way.",
  alternates: { canonical: "/about/" },
  openGraph: { url: "/about/" },
};

export default function AboutPage() {
  const toolCount = publishedTools().length;

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-4 py-12 sm:px-6 sm:py-16">
      <JsonLd data={[breadcrumb("About", "/about/"), organization]} />
      <nav aria-label="Breadcrumb" className="text-sm text-text-muted">
        <Link href="/" className="hover:text-primary">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink">About</span>
      </nav>

      <div className="flex flex-col gap-4">
        <h1 className="font-heading text-3xl font-extrabold text-ink sm:text-4xl">About Quick Sort</h1>
        <p className="text-lg text-text-muted">
          Quick Sort is a free collection of file tools - currently {toolCount} of them - that convert
          images, PDFs and text entirely inside your own browser tab.
        </p>
      </div>

      <section className="flex flex-col gap-3">
        <h2 className="font-heading text-xl font-bold text-ink">Why everything runs in your browser</h2>
        <p className="text-text-muted">
          Every tool on this site decodes, converts and re-encodes your file using your browser&apos;s own
          built-in capabilities - the Canvas API for images, pdf-lib for PDFs. Nothing you add to a tool is
          ever uploaded to a server: the conversion happens on your device, and the result is handed
          straight back to you to download.
        </p>
        <p className="text-text-muted">
          That means your files stay private by construction, not just by policy - there is no server for
          them to be sent to in the first place. A tool only needs the network once, briefly, the first
          time you open it, to load the small library it uses to convert that file type; after that, the
          actual conversion runs offline on your device.
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="font-heading text-xl font-bold text-ink">What you can expect</h2>
        <ul className="flex flex-col gap-2 text-text-muted">
          <li>No account, no sign-up, and no watermark on anything you convert.</li>
          <li>Clear limits stated on every tool page - file size, file count, and format support - instead of a surprise failure partway through.</li>
          <li>Honest wording about what a tool can and can&apos;t do, including real limitations like lossy formats or non-selectable scanned text.</li>
          <li>No fake reviews, fake usage stats, or manufactured urgency anywhere on this site.</li>
        </ul>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="font-heading text-xl font-bold text-ink">Questions or feedback</h2>
        <p className="text-text-muted">
          If a tool didn&apos;t work the way you expected, or you&apos;d like to see a new one,{" "}
          <Link href="/contact/" className="font-semibold text-primary hover:underline">
            get in touch
          </Link>
          .
        </p>
      </section>
    </main>
  );
}
