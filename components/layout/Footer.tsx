import Link from "next/link";
import { publishedTools } from "@/tools/registry";
import Logo from "./Logo";
import CookieSettingsLink from "@/components/consent/CookieSettingsLink";
import ElasticLetters from "@/components/home/elastic/ElasticLetters";

const CONVERTER_CATEGORIES = new Set(["image", "pdf", "document"]);
const MAX_FOOTER_LINKS = 8;

/**
 * Full site footer: brand + tagline, a flat "Tools" column (utility tools),
 * a flat "Converters" column (format converters, image/pdf/document), a
 * Company column, and the legal pages required for things like Google
 * AdSense review. No per-category sub-headers - just Tools / Converters.
 */
export default function Footer() {
  const tools = publishedTools();
  const utilityTools = tools.filter((tool) => tool.category === "utilities");
  const converterTools = tools.filter((tool) => CONVERTER_CATEGORIES.has(tool.category));

  return (
    <footer className="relative isolate mt-16 overflow-hidden border-t border-white/10 bg-ink text-white">
      {/* soft brand glow + dot texture behind the wordmark */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute bottom-[-12rem] left-1/2 h-[28rem] w-[min(70rem,120vw)] -translate-x-1/2 rounded-[50%] bg-primary/25 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgb(255_255_255/0.05)_1px,transparent_0)] [background-size:24px_24px]" />
      </div>
      <div className="mx-auto w-full max-w-[1320px] px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-3 lg:pr-6">
            <Link href="/" className="flex w-fit items-center">
              <Logo tone="dark" />
            </Link>
            <p className="text-sm text-white/60">
              Free PDF, image and utility tools that run fully in your browser. Nothing you
              convert is ever uploaded to a server - no sign-up, no watermark.
            </p>
            <a
              href="mailto:quick.sort15@gmail.com"
              className="w-fit text-sm font-medium text-white/85 underline decoration-primary decoration-2 underline-offset-4 hover:text-white"
            >
              quick.sort15@gmail.com
            </a>
          </div>

          <div>
            <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-white/45">Tools</h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {utilityTools.slice(0, MAX_FOOTER_LINKS).map((tool) => (
                <li key={tool.slug}>
                  <Link
                    href={`/${tool.slug}/`}
                    className="text-sm text-white/70 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/tools/" className="text-sm font-semibold text-white underline decoration-primary decoration-2 underline-offset-4 hover:decoration-white">
                  View all tools &rarr;
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-white/45">
              Converters
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {converterTools.slice(0, MAX_FOOTER_LINKS).map((tool) => (
                <li key={tool.slug}>
                  <Link
                    href={`/${tool.slug}/`}
                    className="text-sm text-white/70 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/tools/" className="text-sm font-semibold text-white underline decoration-primary decoration-2 underline-offset-4 hover:decoration-white">
                  View all converters &rarr;
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-white/45">Browse by category</h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              <li>
                <Link href="/tools/pdf/" className="text-sm text-white/70 transition-colors hover:text-white">
                  PDF Tools
                </Link>
              </li>
              <li>
                <Link href="/tools/image/" className="text-sm text-white/70 transition-colors hover:text-white">
                  Image Tools
                </Link>
              </li>
              <li>
                <Link href="/tools/document/" className="text-sm text-white/70 transition-colors hover:text-white">
                  Document Converters
                </Link>
              </li>
              <li>
                <Link href="/tools/utilities/" className="text-sm text-white/70 transition-colors hover:text-white">
                  Utilities
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-white/45">Company</h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              <li>
                <Link href="/" className="text-sm text-white/70 transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/tools/" className="text-sm text-white/70 transition-colors hover:text-white">
                  All Tools
                </Link>
              </li>
              <li>
                <Link href="/about/" className="text-sm text-white/70 transition-colors hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link href="/guides/" className="text-sm text-white/70 transition-colors hover:text-white">
                  Guides
                </Link>
              </li>
              <li>
                <Link href="/help/" className="text-sm text-white/70 transition-colors hover:text-white">
                  Help
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="text-sm text-white/70 transition-colors hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Big wordmark you can grab, stretch and let go (it bounces back), fading into the bottom bar. */}
      <div className="overflow-x-clip px-4 pt-6 sm:px-6 sm:pt-4">
        <ElasticLetters
          words={[
            { text: "Quick", className: "bg-gradient-to-b from-white via-white/80 to-white/5 bg-clip-text text-transparent" },
            { text: "Sort", className: "bg-gradient-to-b from-primary via-primary/80 to-primary/5 bg-clip-text text-transparent" },
          ]}
          className="mx-auto mb-5 max-w-[1320px] sm:mb-6 select-none whitespace-nowrap text-center font-heading text-[18.5vw] font-extrabold leading-[1] tracking-[-0.04em] xl:text-[15.5rem]"
        />
      </div>

      <div className="relative mx-auto w-full max-w-[1320px] px-4 pb-6 sm:px-6">
        <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-sm text-white/60 backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:rounded-full sm:px-6">
          <p>&copy; {new Date().getFullYear()} Quick Sort. All processing happens on your device.</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/privacy-policy/" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/cookie-policy/" className="transition-colors hover:text-white">
              Cookie Policy
            </Link>
            <Link href="/terms/" className="transition-colors hover:text-white">
              Terms &amp; Conditions
            </Link>
            <Link href="/disclaimer/" className="transition-colors hover:text-white">
              Disclaimer
            </Link>
            <Link href="/licenses/" className="transition-colors hover:text-white">
              Licenses
            </Link>
            <CookieSettingsLink className="transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" />
          </nav>
        </div>
      </div>
    </footer>
  );
}
