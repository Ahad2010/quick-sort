import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import JsonLd, { breadcrumb } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Open source licenses and credits - Quick Sort",
  description:
    "Credits for open source software used by Quick Sort, including libheif and libde265 (LGPL), which open HEIC photos, with license texts and source code links.",
  alternates: { canonical: "/licenses/" },
  openGraph: { url: "/licenses/" },
};

export default function LicensesPage() {
  return (
    <>
      <JsonLd data={[breadcrumb("Licenses", "/licenses/")]} />
      <LegalPage
        title="Open Source Licenses"
        updated="25 December 2026"
        intro="Quick Sort is built with open source software. The HEIC converters rely on the libraries below."
        sections={[
          {
            heading: "libheif",
            paragraphs: [
              "libheif reads HEIC and HEIF files. Copyright (c) Dirk Farin and contributors. It is used under the GNU Lesser General Public License, version 3 or later. The build used here reports version 1.10.0.",
            ],
            links: [
              { label: "libheif license text", href: "/licenses/libheif-COPYING.txt" },
              { label: "libheif 1.10.0 source code", href: "https://github.com/strukturag/libheif/tree/v1.10.0" },
            ],
          },
          {
            heading: "libde265",
            paragraphs: [
              "libde265 decodes the HEVC video format that HEIC photos are stored in. Copyright (c) struktur AG, Dirk Farin and contributors. It is used under the GNU Lesser General Public License, version 3 or later.",
            ],
            links: [
              { label: "libde265 license text", href: "/licenses/libde265-COPYING.txt" },
              { label: "libde265 source code", href: "https://github.com/strukturag/libde265" },
            ],
          },
          {
            heading: "heic2any",
            paragraphs: [
              "Both libraries are compiled into heic2any 0.0.4, Copyright (c) 2020 Alex Corvi, released under the MIT License. Quick Sort uses it unmodified.",
            ],
            links: [{ label: "heic2any source code", href: "https://github.com/alexcorvi/heic2any" }],
          },
        ]}
      />
    </>
  );
}
