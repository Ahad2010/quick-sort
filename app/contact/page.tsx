import type { Metadata } from "next";
import Link from "next/link";
import { Mail } from "lucide-react";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Quick Sort",
  description: "Get in touch with Quick Sort - questions, feedback, or a tool request.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-4 py-12 sm:px-6 sm:py-16">
      <nav aria-label="Breadcrumb" className="text-sm text-text-muted">
        <Link href="/" className="hover:text-primary">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink">Contact</span>
      </nav>

      <div className="flex flex-col gap-3">
        <h1 className="font-heading text-3xl font-extrabold text-ink sm:text-4xl">Contact us</h1>
        <p className="text-lg text-text-muted">
          Found a bug, have feedback, or want to see a new tool? Send us a message below, or email us
          directly.
        </p>
        <a
          href="mailto:quick.sort15@gmail.com"
          className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary hover:underline"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          quick.sort15@gmail.com
        </a>
      </div>

      <ContactForm />
    </main>
  );
}
