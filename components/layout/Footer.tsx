import Link from "next/link";
import Image from "next/image";
import { publishedTools } from "@/tools/registry";

/**
 * Site footer: links only to tools that are actually published (same rule
 * as the header). Company/legal pages (about, privacy, terms...) aren't
 * built yet, so they're deliberately left out rather than linked as dead
 * pages - add them here once their own milestone ships.
 */
export default function Footer() {
  const tools = publishedTools();

  return (
    <footer className="mt-16 border-t border-border-decorative bg-surface">
      <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-10 px-4 py-12 sm:px-6 md:flex-row md:justify-between">
        <div className="flex max-w-sm flex-col gap-3">
          <Link href="/" className="flex items-center gap-2 font-heading text-lg font-extrabold text-ink">
            <Image src="/logo/logo.png" alt="Quick Sort" width={28} height={28} className="h-7 w-7" />
            Quick Sort
          </Link>
          <p className="text-sm text-text-muted">
            Free file tools that run fully in your browser. Nothing you convert is
            ever uploaded to a server.
          </p>
        </div>

        {tools.length > 0 && (
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wide text-ink">
              Tools
            </h2>
            <ul className="mt-4 flex flex-col gap-2">
              {tools.map((tool) => (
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
        )}
      </div>

      <div className="border-t border-border-decorative">
        <div className="mx-auto w-full max-w-[1320px] px-4 py-5 text-sm text-text-muted sm:px-6">
          &copy; {new Date().getFullYear()} Quick Sort. All processing happens on your device.
        </div>
      </div>
    </footer>
  );
}
