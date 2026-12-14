import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import JsonLd, { breadcrumb } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Cookie Policy - How and Why Quick Sort Uses Cookies",
  description:
    "How Quick Sort uses cookies, including for site functionality and (where enabled) advertising such as Google AdSense, and how to control them.",
  alternates: { canonical: "/cookie-policy/" },
  openGraph: { url: "/cookie-policy/" },
};

export default function CookiePolicyPage() {
  return (
    <>
    <JsonLd data={[breadcrumb("Cookie Policy", "/cookie-policy/")]} />
    <LegalPage
      title="Cookie Policy"
      updated="13 December 2026"
      intro="This policy explains what cookies are, which ones Quick Sort may use, and how you can control them - wherever you're visiting from."
      sections={[
        {
          heading: "What a cookie is",
          paragraphs: [
            "A cookie is a small text file placed on your device by a website you visit. Cookies are widely used to make websites work, to remember your preferences, and to understand how a site is used. Similar technologies (like local storage) work in a comparable way.",
          ],
        },
        {
          heading: "Cookies Quick Sort uses",
          paragraphs: ["Quick Sort sets no cookies at all today - the tools themselves don't need an account or server-side session, and your cookie-consent choice is remembered using local storage on your own device instead of a cookie. If that changes, cookies on this site would fall into these categories:"],
          list: [
            "Essential - today this is local storage, not a cookie, used only to remember your consent choice. It stays on even if you reject the other two, since the site needs it to avoid asking you again on every page.",
            "Analytics cookies - not active today. If we add an analytics tool and you accept it, it would help us understand how visitors use the site in aggregate, so we can improve it.",
            "Advertising cookies - not active today. If this site later carries advertising (for example, Google AdSense) and you accept it, Google and its partners may use cookies to serve ads based on your visits to this and other sites.",
          ],
        },
        {
          heading: "Google AdSense and advertising cookies",
          paragraphs: [
            "If Quick Sort displays ads through Google AdSense, Google may use cookies (including the DoubleClick cookie) to serve ads based on your prior visits to this or other websites. You can opt out of personalised advertising by visiting Google's Ads Settings at adssettings.google.com, or by visiting www.aboutads.info to opt out of third-party vendors' use of cookies for personalised advertising.",
          ],
        },
        {
          heading: "How to control cookies",
          paragraphs: [
            "When you first visit, a banner lets you accept all, reject all, or choose per purpose (analytics, advertising). Non-essential cookies stay off until you agree, and Google services on this site are told your choice through Google Consent Mode. You can change it at any time with \"Cookie settings\" at the bottom of every page. Your choice is saved on your device for up to 12 months.",
            "Most browsers let you see what cookies are stored and delete them individually, or block cookies from particular or all sites. Blocking all cookies may affect the functionality of this and most other websites. Check your browser's help section for instructions specific to the browser you use."],
        },
        {
          heading: "Changes to this policy",
          paragraphs: [
            "We may update this policy as the cookies and services used on this site change. The \"Last updated\" date at the top reflects the most recent version.",
          ],
        },
        {
          heading: "Contact us",
          paragraphs: ["Questions about this policy can be sent via our Contact page, or directly at quick.sort15@gmail.com."],
        },
      ]}
    />
    </>
  );
}
