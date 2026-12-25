"use client";

import { useEffect, useId, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BarChart3, ChevronDown, Cookie, Megaphone, ShieldCheck } from "lucide-react";
import { onConsentChange, onConsentOpen, readConsent, saveConsent } from "./consent";

// "unknown" on the server and during hydration: the banner is in the static HTML,
// and CONSENT_BOOT_SCRIPT marks <html> so CSS hides it for a saved choice.
const snapshot = () => (readConsent() ? "decided" : "undecided");
const serverSnapshot = () => "unknown" as const;

function Switch({
  checked,
  onChange,
  disabled,
  labelledBy,
}: {
  checked: boolean;
  onChange?: (v: boolean) => void;
  disabled?: boolean;
  labelledBy: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-labelledby={labelledBy}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-not-allowed ${
        checked ? "bg-success" : "bg-border-control"
      } ${disabled ? "opacity-70" : ""}`}
    >
      <span
        className={`inline-block h-5 w-5 rounded-full bg-surface shadow transition-transform duration-200 ${checked ? "translate-x-6" : "translate-x-1"}`}
      />
    </button>
  );
}

/**
 * Cookie consent banner (all pages). Accept all and Reject all are equal
 * buttons (no dark patterns); "Customize" opens per-purpose switches. The
 * choice is stored on this device only and feeds Google Consent Mode v2 for
 * when ads/analytics are added. It paints with the page (mounting it late
 * made its text the Largest Contentful Paint), and can be reopened from the
 * footer's "Cookie settings".
 */
export default function CookieBanner() {
  const reduce = useReducedMotion();
  const state = useSyncExternalStore(onConsentChange, snapshot, serverSnapshot);
  const [reopened, setReopened] = useState(false);
  const [custom, setCustom] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [ads, setAds] = useState(false);
  const titleId = useId();
  const bodyId = useId();

  useEffect(
    () =>
      onConsentOpen(() => {
        const saved = readConsent();
        setAnalytics(saved?.analytics ?? false);
        setAds(saved?.ads ?? false);
        setCustom(true);
        setReopened(true);
      }),
    [],
  );

  const open = state !== "decided" || reopened;

  const decide = (choice: { analytics: boolean; ads: boolean }) => {
    saveConsent(choice);
    setReopened(false);
    setCustom(false);
  };

  const purposes = [
    { id: "necessary", Icon: ShieldCheck, title: "Essential", text: "Keeps the site working and remembers this choice. Always on.", checked: true, set: undefined },
    { id: "analytics", Icon: BarChart3, title: "Analytics", text: "Anonymous visit counts that help us see which tools to improve.", checked: analytics, set: setAnalytics },
    { id: "ads", Icon: Megaphone, title: "Advertising", text: "Lets ad partners such as Google show ads that keep Quick Sort free.", checked: ads, set: setAds },
  ];

  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="false"
          aria-labelledby={titleId}
          aria-describedby={bodyId}
          data-nosnippet
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 30, scale: 0.97 }}
          transition={reduce ? { duration: 0.15 } : { type: "spring", stiffness: 380, damping: 32 }}
          className={`fixed inset-x-3 bottom-3 z-[60] sm:inset-x-auto sm:bottom-6 sm:left-6 sm:w-[420px] ${reopened ? "" : "qs-consent-auto"}`}
        >
          {/* Without JavaScript the buttons can't work, so don't show it. */}
          <noscript>
            <style>{".qs-consent-auto{display:none}"}</style>
          </noscript>
          <div className="qs-scroll relative max-h-[calc(100dvh-1.5rem)] overflow-y-auto overflow-x-hidden overscroll-contain rounded-2xl bg-surface p-4 shadow-[0_24px_60px_-12px_rgb(31_36_39/0.35),0_0_0_1px_rgb(31_36_39/0.06)] sm:rounded-3xl sm:p-6">
            {/* soft brand glow */}
            <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/10 blur-2xl" />

            <div className="relative flex items-start gap-3 sm:gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary sm:h-12 sm:w-12 sm:rounded-2xl">
                <Cookie className="h-5 w-5 motion-safe:animate-[qs-wobble_2.4s_ease-in-out_1.4s_2] sm:h-6 sm:w-6" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 id={titleId} className="font-heading text-base font-extrabold text-ink sm:text-lg">
                  Cookies, your call
                </h2>
                <p id={bodyId} className="mt-1 text-xs leading-relaxed text-text-muted sm:text-sm">
                  We use essential storage to run the site. With your OK we&apos;d also use cookies for analytics and
                  ads that keep Quick Sort free. Your files are never part of this.{" "}
                  <Link href="/cookie-policy/" className="font-semibold text-ink underline decoration-primary decoration-2 underline-offset-2 hover:text-primary">
                    Cookie Policy
                  </Link>
                </p>
              </div>
            </div>

            <AnimatePresence initial={false}>
              {custom && (
                <motion.div
                  key="purposes"
                  initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="relative overflow-hidden"
                >
                  <ul className="mt-4 flex flex-col gap-2">
                    {purposes.map(({ id, Icon, title, text, checked, set }) => (
                      <li key={id} className="flex items-center gap-3 rounded-2xl border border-border-decorative bg-bg p-3">
                        <Icon className="h-5 w-5 shrink-0 text-ink" aria-hidden="true" />
                        <span className="min-w-0 flex-1">
                          <span id={`${titleId}-${id}`} className="block text-sm font-semibold text-ink">
                            {title}
                          </span>
                          <span className="block text-xs leading-snug text-text-muted">{text}</span>
                        </span>
                        <Switch checked={checked} onChange={set} disabled={!set} labelledBy={`${titleId}-${id}`} />
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="relative mt-4 grid grid-cols-2 gap-2 sm:mt-5">
              {custom ? (
                <>
                  <button
                    type="button"
                    onClick={() => decide({ analytics, ads })}
                    className="h-12 rounded-xl border border-border-control bg-surface font-heading text-sm font-semibold text-ink transition-colors hover:bg-surface-raised focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                  >
                    Save choices
                  </button>
                  <button
                    type="button"
                    onClick={() => decide({ analytics: true, ads: true })}
                    className="h-12 rounded-xl bg-primary font-heading text-sm font-semibold text-white transition-colors hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                  >
                    Accept all
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => decide({ analytics: false, ads: false })}
                    className="h-12 rounded-xl border border-border-control bg-surface font-heading text-sm font-semibold text-ink transition-colors hover:bg-surface-raised focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                  >
                    Reject all
                  </button>
                  <button
                    type="button"
                    onClick={() => decide({ analytics: true, ads: true })}
                    className="h-12 rounded-xl bg-primary font-heading text-sm font-semibold text-white transition-colors hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                  >
                    Accept all
                  </button>
                </>
              )}
            </div>
            {!custom && (
              <button
                type="button"
                onClick={() => setCustom(true)}
                aria-expanded={custom}
                className="relative mx-auto mt-3 flex items-center gap-1 text-sm font-semibold text-text-muted transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                Customize
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
