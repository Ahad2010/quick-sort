import { SITE_NAME, absoluteUrl } from "@/config/site";

/** Renders schema.org JSON-LD. Only true facts about the page go in here (CLAUDE.md, SEO rules). */
export default function JsonLd({ data }: { data: object | object[] }) {
  // "<" escaped so text can never close the script tag.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

/** Home > {name} breadcrumb for a top-level page. */
export function breadcrumb(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name, item: absoluteUrl(path) },
    ],
  };
}

export const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: absoluteUrl("/"),
  logo: absoluteUrl("/logo/icon.png"),
};
