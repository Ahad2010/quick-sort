import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { ALLOW_INDEXING, SITE_NAME, SITE_URL } from "@/config/site";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { CONSENT_BOOT_SCRIPT } from "@/components/consent/consent";
import "./globals.css";

/**
 * Client-only and loaded off the main bundle: the banner already waits ~1s
 * after load before it can open (components/consent/CookieBanner), so there
 * is no point shipping its JS (plus the Motion animation library) in the
 * critical bundle every page pays for. Consent Mode itself still defaults
 * to "denied" immediately via the inline boot script below, before this
 * chunk even starts loading.
 */
const CookieBanner = dynamic(() => import("@/components/consent/CookieBanner"));

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "File Converters: PDF, image & more, free - Quick Sort",
  description:
    "Free PDF, image and file converters that work in your browser. Convert, compress and edit files with no sign-up, no watermark and no uploads.",
  applicationName: SITE_NAME,
  openGraph: { siteName: SITE_NAME, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image" },
  // Indexing is on by default; set NEXT_PUBLIC_ALLOW_INDEXING="false" in
  // Vercel to noindex a deploy that must stay out of search (config/site.ts).
  robots: ALLOW_INDEXING ? { index: true, follow: true } : { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        {/* Google Consent Mode v2: everything "denied" until the visitor chooses (components/consent). */}
        <script dangerouslySetInnerHTML={{ __html: CONSENT_BOOT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-ink font-body">
        <Header />
        <div className="flex min-w-0 flex-1 flex-col">{children}</div>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
