import type { GuideContent } from "./types";

const content: GuideContent = {
  slug: "how-to-add-a-favicon-to-your-website",
  title: "Add a Favicon to Your Website: files and tags - Quick Sort",
  metaDescription:
    "Make the icon files, upload them to your site's root folder, add four link tags and clear the cache. A plain walkthrough for any website.",
  h1: "How to Add a Favicon to Your Website",
  summary: "From a logo file to an icon showing in the browser tab.",
  quickAnswer:
    "Create the icon set from a square logo, upload the files to the root folder of your site, and paste the link tags inside the head section of your pages. Then reload with a fresh cache to see the new icon.",
  steps: [
    "Make the package in Favicon Maker and unzip it on your computer.",
    "Upload the icons and site.webmanifest to the folder that holds your home page.",
    "Paste the lines from favicon-html.txt between <head> and </head>, or into your theme's header settings.",
    "Visit yourdomain.com/favicon.ico to confirm it loads, then reload your home page.",
  ],
  tools: ["favicon-maker", "image-to-ico"],
  faq: [
    {
      question: "How long until Google shows my icon in search?",
      answer:
        "There is no fixed time. Google picks it up when it next recrawls your home page, which can take days or weeks. It needs to be square and reachable without a login.",
    },
    {
      question: "Why is the old icon still showing?",
      answer:
        "Browsers hold on to favicons for a long time. Open the icon file's address and refresh it, try a private window, and check that no older link tag still points elsewhere.",
    },
    {
      question: "Can I make a favicon from a PNG logo?",
      answer:
        "Yes. Upload the PNG to Favicon Maker, and it produces favicon.ico, the PNG sizes, a manifest and the HTML lines. A square, transparent PNG of 512 pixels or more gives the sharpest result.",
    },
    {
      question: "Where do I put the favicon tags in WordPress?",
      answer:
        "You usually do not need them. Upload the 512 pixel PNG as the Site Icon in your WordPress settings and it creates the sizes and tags for you.",
    },
  ],
  relatedGuide: "how-to-shrink-photos-for-email",
  updated: "2026-12-26",
};

export default content;
