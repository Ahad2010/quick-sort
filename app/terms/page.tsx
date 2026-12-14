import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import JsonLd, { breadcrumb } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Terms and Conditions for Using Quick Sort - Free Tools",
  description:
    "The terms and conditions for using Quick Sort's free, browser-based PDF, image and utility tools - what you can expect and your responsibilities.",
  alternates: { canonical: "/terms/" },
  openGraph: { url: "/terms/" },
};

export default function TermsPage() {
  return (
    <>
    <JsonLd data={[breadcrumb("Terms and Conditions", "/terms/")]} />
    <LegalPage
      title="Terms and Conditions"
      updated="12 December 2026"
      intro={`These terms govern your use of Quick Sort (the "Service"). By using any tool on this site, you agree to these terms. If you don't agree, please don't use the Service.`}
      sections={[
        {
          heading: "What Quick Sort is",
          paragraphs: [
            "Quick Sort provides free, browser-based tools for converting images, PDFs and text between formats. Every conversion runs inside your own browser - we don't require an account, and we don't charge for the tools currently offered.",
          ],
        },
        {
          heading: "Acceptable use",
          paragraphs: ["You agree to use Quick Sort only for lawful purposes. You must not use the Service to:"],
          list: [
            "Convert or process content you don't have the legal right to use.",
            "Attempt to disrupt, overload, or gain unauthorised access to the Service or its infrastructure.",
            "Use the Service in a way that infringes anyone else's intellectual property, privacy, or other rights.",
          ],
        },
        {
          heading: "Your content and files",
          paragraphs: [
            "You retain all rights to any file you add to a Quick Sort tool. As explained in our Privacy Policy, your files are processed entirely inside your own browser and are never uploaded to us - so we never gain any rights to, or copy of, your content.",
            "You are solely responsible for the files you choose to convert and for complying with any laws that apply to that content.",
          ],
        },
        {
          heading: "No warranty",
          paragraphs: [
            "Quick Sort is provided \"as is\" and \"as available\", without warranties of any kind, express or implied. We don't guarantee that any tool will be error-free, uninterrupted, or fit for a particular purpose. Format conversion can involve inherent limitations (for example, lossy compression, or a scanned PDF having no selectable text) - these are described honestly on each tool's own page.",
          ],
        },
        {
          heading: "Limitation of liability",
          paragraphs: [
            "To the fullest extent permitted by law, Quick Sort and its operator aren't liable for any indirect, incidental, special, or consequential damages arising from your use of, or inability to use, the Service - including loss of data, loss of profits, or business interruption - even if advised of the possibility of such damages.",
          ],
        },
        {
          heading: "Changes to the Service",
          paragraphs: [
            "We may add, change, or remove tools and features at any time, and may update these terms as the Service evolves. Continued use of the Service after a change means you accept the updated terms.",
          ],
        },
        {
          heading: "Governing law",
          paragraphs: [
            "These terms are governed by applicable local consumer protection law in your country or state of residence, without prejudice to any mandatory statutory rights you may have as a consumer (for example, under UK or EU consumer law, or US state law).",
          ],
        },
        {
          heading: "Contact us",
          paragraphs: ["Questions about these terms can be sent via our Contact page, or directly at quick.sort15@gmail.com."],
        },
      ]}
    />
    </>
  );
}
