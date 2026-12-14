import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import JsonLd, { breadcrumb } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Quick Sort Disclaimer - Limits of Our Free File Tools",
  description:
    "Quick Sort's disclaimer: our free file conversion tools are provided as-is, with honest limits and accuracy notes stated on each individual tool page.",
  alternates: { canonical: "/disclaimer/" },
  openGraph: { url: "/disclaimer/" },
};

export default function DisclaimerPage() {
  return (
    <>
    <JsonLd data={[breadcrumb("Disclaimer", "/disclaimer/")]} />
    <LegalPage
      title="Disclaimer"
      updated="12 December 2026"
      intro="This disclaimer covers the limits of what Quick Sort's tools can do, and your responsibility when using them."
      sections={[
        {
          heading: "No guarantee of fitness for a specific purpose",
          paragraphs: [
            "Quick Sort's tools convert files using standard, well-known methods available in your browser (such as the Canvas API for images and pdf-lib for PDFs). While we test each tool with real files before publishing it, format conversion has inherent limits - for example, a lossy format like JPG can't perfectly reproduce a lossless PNG, and text extracted from a scanned (image-based) PDF won't be selectable. These limits, where they apply, are stated directly on each tool's own page rather than left for you to discover by surprise.",
          ],
        },
        {
          heading: "Your responsibility for your files",
          paragraphs: [
            "You're responsible for making sure you have the right to use and convert any file you add to a Quick Sort tool, and for checking the converted result before relying on it for something important (printing, submitting to a third party, archiving, etc.).",
          ],
        },
        {
          heading: "No professional advice",
          paragraphs: [
            "Nothing on this site constitutes legal, financial, medical, or other professional advice. Any text content on guide or FAQ sections is provided for general informational purposes about how a given tool and file format work.",
          ],
        },
        {
          heading: "External links",
          paragraphs: [
            "Where a page links to another website (for example, a related tool or a source we reference), we aren't responsible for the content or practices of that external site.",
          ],
        },
        {
          heading: "Contact us",
          paragraphs: ["Questions about this disclaimer can be sent via our Contact page, or directly at quick.sort15@gmail.com."],
        },
      ]}
    />
    </>
  );
}
