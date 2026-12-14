"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, Mail } from "lucide-react";
import { CONTACT_EMAIL } from "@/config/site";


/**
 * Sends the message to our inbox through /api/contact (Resend). If that
 * isn't reachable (not set up yet, or offline), it offers the old
 * fallback: a mailto: link that opens your own email app with the message
 * ready to send.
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
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState<{ field?: string; text: string; fallback?: boolean } | null>(null);

  const fullName = [firstName, lastName].filter(Boolean).join(" ");
  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Message from ${fullName || "the Quick Sort contact form"}`,
  )}&body=${encodeURIComponent(`${message}\n\n- ${fullName}${email ? ` (${email})` : ""}`)}`;

  const fieldError = (field: string) =>
    error?.field === field ? (
      <p id={`${field}-error`} className="text-sm text-error">
        {error.text}
      </p>
    ) : null;
  const invalid = (field: string) =>
    error?.field === field ? { "aria-invalid": true, "aria-describedby": `${field}-error` } : {};

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 rounded-2xl border border-border-decorative bg-surface p-6">
        <CheckCircle2 className="h-10 w-10 text-success" aria-hidden="true" />
        <h2 className="font-heading text-2xl font-extrabold text-ink">Message sent - thank you!</h2>
        <p className="text-text-muted">
          We&apos;ve got it and will reply to <span className="font-medium text-ink">{email}</span> as soon as we can.
        </p>
        <button
          type="button"
          onClick={() => {
            setMessage("");
            setStatus("idle");
          }}
          className="font-semibold text-primary hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      className="relative flex flex-col gap-5"
      onSubmit={async (e) => {
        e.preventDefault();
        if (status === "sending") return;
        setStatus("sending");
        setError(null);
        try {
          const res = await fetch("/api/contact/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ firstName, lastName, email, message, company }),
          });
          const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; field?: string; fallback?: boolean };
          if (res.ok && body.ok) {
            setStatus("sent");
            return;
          }
          setError({ field: body.field, text: body.error ?? "We couldn't send your message.", fallback: body.fallback ?? !body.field });
        } catch {
          setError({ text: "We couldn't reach the server. Check your connection and try again.", fallback: true });
        }
        setStatus("error");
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
            autoComplete="given-name"
            maxLength={100}
            {...invalid("firstName")}
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="h-12 rounded-[10px] border border-border-control bg-surface-raised px-3 text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
          />
          {fieldError("firstName")}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={lastNameId} className="text-sm font-medium text-ink">
            Last name
          </label>
          <input
            id={lastNameId}
            autoComplete="family-name"
            maxLength={100}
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
          autoComplete="email"
          maxLength={200}
          {...invalid("email")}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-12 rounded-[10px] border border-border-control bg-surface-raised px-3 text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
        />
        {fieldError("email")}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={messageId} className="text-sm font-medium text-ink">
          Message
        </label>
        <textarea
          id={messageId}
          required
          rows={6}
          minLength={10}
          maxLength={5000}
          {...invalid("message")}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-[10px] border border-border-control bg-surface-raised p-3 text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
        />
        {fieldError("message")}
      </div>

      {/* Honeypot: hidden from people and screen readers; bots fill it in.
          The label deliberately avoids real autofill-profile words (like
          "Company" or "Website") - browser and password-manager autofill
          reads the raw label text even when it's visually hidden, so a
          common field name here was silently filling this for real users
          and making their genuine messages look like spam. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this field blank
          <input tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} />
        </label>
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

      {error && !error.field && (
        <div role="alert" className="rounded-xl border border-error/30 bg-primary-soft p-4 text-sm text-error">
          {error.text}
          {error.fallback && (
            <>
              {" "}
              You can still{" "}
              <a href={mailtoHref} className="font-semibold underline">
                send it from your email app
              </a>{" "}
              to {CONTACT_EMAIL}.
            </>
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={!agreed || status === "sending"}
        className="inline-flex h-12 w-fit items-center gap-2 rounded-full bg-primary px-8 font-heading font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
      >
        {status === "sending" ? (
          <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
        ) : (
          <Mail className="h-4 w-4" aria-hidden="true" />
        )}
        {status === "sending" ? "Sending..." : "Send message"}
      </button>
      <p className="text-xs text-text-muted">
        Your message is emailed straight to us and isn&apos;t stored on the site. We only use your email to reply.
      </p>
    </form>
  );
}
