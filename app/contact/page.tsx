import type { Metadata } from "next";
import JsonLd, { breadcrumb, organization } from "@/components/seo/JsonLd";
import Link from "next/link";
import { Mail } from "lucide-react";
import Logo from "@/components/layout/Logo";
import ContactForm from "./ContactForm";
import ContactFallingWords from "@/components/contact/ContactFallingWords";
import ContactFaq from "@/components/contact/ContactFaq";

export const metadata: Metadata = {
  title: "Contact Us - Questions, Feedback and Tool Requests | Quick Sort",
  description: "Get in touch with Quick Sort: questions, feedback, a bug report or a request for a new free tool. We read every message and reply by email.",
  alternates: { canonical: "/contact/" },
  openGraph: { url: "/contact/" },
};

export default function ContactPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <JsonLd data={[breadcrumb("Contact", "/contact/"), organization]} />
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-text-muted">
        <Link href="/" className="hover:text-primary">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink">Contact</span>
      </nav>

      <div className="grid overflow-hidden rounded-3xl border border-border-decorative bg-surface lg:grid-cols-2">
        <div className="relative flex flex-col justify-between gap-10 overflow-hidden bg-surface-raised p-6 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-0"
            style={{
              backgroundImage:
                "repeating-radial-gradient(circle at 85% 20%, var(--color-primary-soft) 0, var(--color-primary-soft) 1px, transparent 1px, transparent 46px)",
            }}
          />
          <div className="relative flex flex-col gap-4">
            <Link href="/" aria-label="Quick Sort - home" className="w-fit">
              <Logo />
            </Link>
            <h1 className="font-heading text-2xl font-extrabold text-ink sm:text-3xl">We&apos;d love to help</h1>
            <p className="max-w-sm text-text-muted">
              Found a bug, have feedback, or want to see a new tool? Send a message and we&apos;ll read it -
              there&apos;s no account or ticket system here, just a real inbox.
            </p>
          </div>
          <a
            href="mailto:quick.sort15@gmail.com"
            className="relative inline-flex w-fit items-center gap-2 rounded-full border border-border-control bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            quick.sort15@gmail.com
          </a>
        </div>

        <div className="p-6 sm:p-10">
          <ContactForm />
        </div>
      </div>

      <ContactFallingWords />
      <ContactFaq />
    </main>
  );
}
