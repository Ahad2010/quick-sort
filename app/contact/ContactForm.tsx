"use client";

import { useId, useState } from "react";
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
  const nameId = useId();
  const emailId = useId();
  const messageId = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Message from ${name || "the Quick Sort contact form"}`,
  )}&body=${encodeURIComponent(`${message}\n\n- ${name}${email ? ` (${email})` : ""}`)}`;

  return (
    <form
      className="flex flex-col gap-4 rounded-3xl border border-border-decorative bg-surface p-5 sm:p-6"
      onSubmit={(e) => {
        e.preventDefault();
        window.location.href = mailtoHref;
      }}
    >
      <div className="flex flex-col gap-1.5">
        <label htmlFor={nameId} className="text-sm font-medium text-ink">
          Name
        </label>
        <input
          id={nameId}
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="h-12 rounded-[10px] border border-border-control bg-surface-raised px-3 text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
        />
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
      <button
        type="submit"
        className="inline-flex h-12 w-fit items-center gap-2 rounded-[12px] bg-primary px-8 font-heading font-semibold text-white transition-colors hover:bg-primary-hover"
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
