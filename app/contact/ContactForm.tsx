"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { Mail } from "lucide-react";

const CONTACT_EMAIL = "quick.sort15@gmail.com";

/**
 * Phase 1 has no backend (CLAUDE.md: no server, no API routes), so this
 * form can't submit anywhere yet. It builds a mailto: link from what you
 * type instead, which opens your own email app with the message ready to
 * send - a real, working way to reach us without a server in between. A
 * proper inbox form (e.g. via Resend) is planned for launch, once an API
 * key is set up - see docs/DECISIONS.md.
 */
export default function ContactForm() {
  const firstNameId = useId();
  const lastNameId = useId();
  const emailId = useId();
  const messageId = useId();
  const termsId = useId();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [agreed, setAgreed] = useState(false);

  const fullName = [firstName, lastName].filter(Boolean).join(" ");
  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Message from ${fullName || "the Quick Sort contact form"}`,
  )}&body=${encodeURIComponent(`${message}\n\n- ${fullName}${email ? ` (${email})` : ""}`)}`;

  return (
    <form
      className="flex flex-col gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        window.location.href = mailtoHref;
      }}
    >
      <h2 className="font-heading text-2xl font-extrabold text-ink sm:text-3xl">
        Send us a <span className="text-primary">message</span>
      </h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={firstNameId} className="text-sm font-medium text-ink">
            First name
          </label>
          <input
            id={firstNameId}
            required
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="h-12 rounded-[10px] border border-border-control bg-surface-raised px-3 text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={lastNameId} className="text-sm font-medium text-ink">
            Last name
          </label>
          <input
            id={lastNameId}
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="h-12 rounded-[10px] border border-border-control bg-surface-raised px-3 text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={emailId} className="text-sm font-medium text-ink">
          Your email (so we can reply)
        </label>
        <input
          id={emailId}
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-12 rounded-[10px] border border-border-control bg-surface-raised px-3 text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={messageId} className="text-sm font-medium text-ink">
          Message
        </label>
        <textarea
          id={messageId}
          required
          rows={6}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-[10px] border border-border-control bg-surface-raised p-3 text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
        />
      </div>

      <label className="flex items-start gap-2.5 text-sm text-text-muted">
        <input
          id={termsId}
          type="checkbox"
          required
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-border-control text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
        />
        <span>
          I agree to the{" "}
          <Link href="/privacy-policy/" className="font-medium text-primary hover:underline">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link href="/terms/" className="font-medium text-primary hover:underline">
            Terms &amp; Conditions
          </Link>
          .
        </span>
      </label>

      <button
        type="submit"
        disabled={!agreed}
        className="inline-flex h-12 w-fit items-center gap-2 rounded-[12px] bg-primary px-8 font-heading font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Mail className="h-4 w-4" aria-hidden="true" />
        Send message
      </button>
      <p className="text-xs text-text-muted">
        This opens your own email app with your message ready to send to {CONTACT_EMAIL} - nothing is
        submitted to a server here.
      </p>
    </form>
  );
}
