import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import JsonLd, { breadcrumb } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Privacy Policy - How Quick Sort Handles Your Data, UK & US",
  description:
    "Quick Sort's privacy policy: your files are processed in your browser and never uploaded. Covers UK GDPR, EU GDPR, US (CCPA) rights and cookies.",
  alternates: { canonical: "/privacy-policy/" },
  openGraph: { url: "/privacy-policy/" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
    <JsonLd data={[breadcrumb("Privacy Policy", "/privacy-policy/")]} />
    <LegalPage
      title="Privacy Policy"
      updated="12 December 2026"
      intro="This policy explains what happens to your files and your data when you use Quick Sort, wherever you're visiting from - including your rights under the UK GDPR, the EU GDPR, and US state privacy laws such as the California Consumer Privacy Act (CCPA)."
      sections={[
        {
          heading: "The short version",
          paragraphs: [
            "Quick Sort converts files entirely inside your own browser. When you add a file to a tool on this site, it is never uploaded to our servers or to any third party - the conversion happens on your device using your browser's own capabilities, and the result is handed straight back to you to download.",
            "We don't require an account, we don't store your files anywhere, and we don't read, scan or retain the content of anything you convert.",
          ],
        },
        {
          heading: "Information we don't collect",
          paragraphs: ["Because every conversion happens on your device, we never receive, see, or store:"],
          list: [
            "The files you upload, convert, or download.",
            "Any text, passwords, or other content you type into a tool.",
            "Any personal information contained inside a file you convert.",
          ],
        },
        {
          heading: "Information that may be collected automatically",
          paragraphs: [
            "Like most websites, our hosting provider automatically receives standard technical information on every visit - such as your IP address, browser type, device type, approximate location (derived from your IP address), the pages you visit, and referring/exit pages. This is standard web server log information, not something our tools read from your files.",
            "This site does not currently run any analytics or advertising service. If we add one in future (for example, Google AdSense or an analytics tool), that service may also receive similar information and may set cookies, as described in our Cookie Policy.",
          ],
        },
        {
          heading: "When you contact us",
          paragraphs: [
            "If you use the contact form, the name, email address and message you type are sent to us by email through our email delivery provider, Resend, so we can read and answer it. We use these details only to reply to you. The form doesn't store your message on this website, and you can ask us to delete our copy of your emails at any time.",
          ],
        },
        {
          heading: "Cookies and advertising",
          paragraphs: [
            "This site does not set any cookies today. Your cookie-consent choice itself is remembered using local storage on your own device (not a cookie), and nothing in that choice is sent to us. If we later add analytics or advertising, third-party vendors - including Google - may then use cookies to serve ads based on your visits to this and other sites, as described in our Cookie Policy.",
            "Once any such service is active, you'll be able to opt out of personalised advertising by visiting Google's Ads Settings, and you can always manage or disable cookies generally in your browser settings.",
          ],
        },
        {
          heading: "Your rights under UK and EU GDPR",
          paragraphs: [
            "If you're in the UK or the European Economic Area, data protection law gives you the right to access, correct, delete, or restrict the processing of any personal data we hold about you, and the right to object to processing or to data portability where applicable. Because we don't collect file content or require accounts, the personal data we may process is limited to the technical and analytics information described above.",
            "To exercise any of these rights, or to ask a question about how this applies to you, contact us using the details on our Contact page.",
          ],
        },
        {
          heading: "Your rights under US state privacy laws (including the CCPA)",
          paragraphs: [
            "If you're a resident of California or another US state with a comprehensive privacy law, you may have the right to know what personal information is collected about you, to request deletion of that information, to opt out of the sale or sharing of personal information, and to not be discriminated against for exercising these rights.",
            "Quick Sort does not sell personal information. Any \"sharing\" that may occur through third-party advertising or analytics cookies can be controlled through your browser settings and the opt-out tools described in our Cookie Policy.",
          ],
        },
        {
          heading: "Data retention",
          paragraphs: [
            "Since your files and their content are never sent to us, there is nothing of yours for us to retain or delete on request. Standard server and analytics logs, where collected, are retained only as long as needed for security, performance, and analytics purposes, consistent with our hosting and analytics providers' own retention practices.",
          ],
        },
        {
          heading: "Children's privacy",
          paragraphs: [
            "Quick Sort is not directed at children under 13 (or the relevant minimum age in your jurisdiction), and we do not knowingly collect personal information from children.",
          ],
        },
        {
          heading: "Changes to this policy",
          paragraphs: [
            "We may update this policy as the site changes - for example, if we add analytics or advertising. The \"Last updated\" date at the top of this page will always reflect the most recent version.",
          ],
        },
        {
          heading: "Contact us",
          paragraphs: [
            "Questions about this policy or your data can be sent to us via our Contact page, or directly at quick.sort15@gmail.com.",
          ],
        },
      ]}
    />
    </>
  );
}
