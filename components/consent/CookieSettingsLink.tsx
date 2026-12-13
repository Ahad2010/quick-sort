"use client";

import { openConsentSettings } from "./consent";

/** Footer link that reopens the cookie banner's settings. */
export default function CookieSettingsLink({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openConsentSettings} className={className}>
      Cookie settings
    </button>
  );
}
