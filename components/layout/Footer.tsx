import Link from "next/link";
import { publishedTools } from "@/tools/registry";
import type { ToolCategory } from "@/tools/types";
import Logo from "./Logo";

const CATEGORY_LABELS: Record<ToolCategory, string> = {
  image: "Image Tools",
  pdf: "PDF Tools",
  document: "Document Tools",
  utilities: "Utilities",
};

/**
 * Full site footer: brand + tagline, one column per tool category (only
 * published tools, same rule as the header), a Company column, and the
 * legal pages required for things like Google AdSense review.
 */
export default function Footer() {
  const tools = publishedTools();
  const grouped = new Map<ToolCategory, typeof tools>();
  for (const tool of tools) {
    const list = grouped.get(tool.category) ?? [];
    list.push(tool);
    grouped.set(tool.category, list);
  }
  const categoryOrder: ToolCategory[] = ["image", "pdf", "document", "utilities"];

  return (
    <footer className="mt-16 border-t border-border-decorative bg-surface-raised">
      <div className="mx-auto w-full max-w-[1320px] px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-3 lg:pr-6">
            <Link href="/" className="flex w-fit items-center">
              <Logo />
            </Link>
            <p className="text-sm text-text-muted">
              Free PDF, image and utility tools that run fully in your browser. Nothing you
              convert is ever uploaded to a server - no sign-up, no watermark.
            </p>
            <a
              href="mailto:quick.sort15@gmail.com"
              className="text-sm font-medium text-primary hover:underline"
            >
              quick.sort15@gmail.com
            </a>
          </div>

          {categoryOrder
            .filter((category) => grouped.has(category))
            .map((category) => (
              <div key={category}>
                <h2 className="font-heading text-xs font-bold uppercase tracking-wide text-ink">
                  {CATEGORY_LABELS[category]}
                </h2>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {grouped.get(category)!.map((tool) => (
                    <li key={tool.slug}>
                      <Link
                        href={`/${tool.slug}/`}
                        className="text-sm text-text-muted transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                      >
                        {tool.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

          <div>
            <h2 className="font-heading text-xs font-bold uppercase tracking-wide text-ink">Company</h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              <li>
                <Link href="/" className="text-sm text-text-muted transition-colors hover:text-primary">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about/" className="text-sm text-text-muted transition-colors hover:text-primary">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="text-sm text-text-muted transition-colors hover:text-primary">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-border-decorative">
        <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-4 px-4 py-5 text-sm text-text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>&copy; {new Date().getFullYear()} Quick Sort. All processing happens on your device.</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/privacy-policy/" className="hover:text-primary">
              Privacy Policy
            </Link>
            <Link href="/cookie-policy/" className="hover:text-primary">
              Cookie Policy
            </Link>
            <Link href="/terms/" className="hover:text-primary">
              Terms &amp; Conditions
            </Link>
            <Link href="/disclaimer/" className="hover:text-primary">
              Disclaimer
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
