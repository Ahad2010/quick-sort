/**
 * Cookie consent state, kept in localStorage (no cookie, nothing sent
 * anywhere). Wired to Google Consent Mode v2: app/layout.tsx sets every
 * Google signal to "denied" before anything else runs, and saving a choice
 * here sends the matching "update". Nothing Google is loaded today, so
 * this only matters once AdSense/analytics are added - they will read it.
 */
export type Consent = { analytics: boolean; ads: boolean; at: number; v: 1 };

export const CONSENT_KEY = "qs-consent";
/** Ask again after 12 months (common guidance for consent records). */
const MAX_AGE = 365 * 24 * 60 * 60 * 1000;
const OPEN_EVENT = "qs-consent-open";
const CHANGE_EVENT = "qs-consent-change";

export function readConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const value = JSON.parse(raw) as Consent;
    if (value?.v !== 1 || Date.now() - value.at > MAX_AGE) return null;
    return value;
  } catch {
    return null;
  }
}

type Gtag = (...args: unknown[]) => void;

export function saveConsent(choice: { analytics: boolean; ads: boolean }) {
  const value: Consent = { ...choice, at: Date.now(), v: 1 };
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(value));
  } catch {
    /* private mode: the choice still applies for this visit */
  }
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  gtag?.("consent", "update", {
    analytics_storage: choice.analytics ? "granted" : "denied",
    ad_storage: choice.ads ? "granted" : "denied",
    ad_user_data: choice.ads ? "granted" : "denied",
    ad_personalization: choice.ads ? "granted" : "denied",
  });
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** Opens the banner's settings view again (footer "Cookie settings" link). */
export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onConsentOpen(cb: () => void) {
  window.addEventListener(OPEN_EVENT, cb);
  return () => window.removeEventListener(OPEN_EVENT, cb);
}

export function onConsentChange(cb: () => void) {
  window.addEventListener(CHANGE_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(CHANGE_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

/**
 * Runs in <head> before anything else (see app/layout.tsx): Consent Mode
 * defaults to denied, then a saved choice is re-applied on every visit.
 */
export const CONSENT_BOOT_SCRIPT = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=window.gtag||gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});
try{var c=JSON.parse(localStorage.getItem('${CONSENT_KEY}')||'null');if(c&&c.v===1&&Date.now()-c.at<${MAX_AGE}){document.documentElement.setAttribute('data-consent-decided','');gtag('consent','update',{analytics_storage:c.analytics?'granted':'denied',ad_storage:c.ads?'granted':'denied',ad_user_data:c.ads?'granted':'denied',ad_personalization:c.ads?'granted':'denied'});}}catch(e){}`;
