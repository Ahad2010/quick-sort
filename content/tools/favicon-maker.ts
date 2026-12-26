import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "favicon-maker",
  title: "Favicon Maker: PNG to favicon.ico, free ZIP - Quick Sort",
  metaDescription:
    "Make a favicon from a PNG, JPG or SVG logo. Get favicon.ico, all PNG sizes, Apple and Android icons, a web manifest and HTML tags in one ZIP.",
  h1: "Favicon Maker",
  intro: "One picture in, a complete set of website icons out.",
  quickAnswer:
    "Upload a square logo, ideally 512 px or larger, adjust the spacing, corners or background while watching the previews, then press Make favicon. The ZIP holds favicon.ico, five PNG sizes, a site.webmanifest and a text file with the HTML lines to paste into your page's head.",
  screenshot: {
    src: "/screenshots/favicon-maker.png",
    alt: "Previews of a blue play-button logo at 16, 32 and 180 pixels above the button to download the favicon ZIP",
    width: 1340,
    height: 710,
    caption: "A 1024 px logo produced 8 files in a 34 KB ZIP.",
  },
  comparisonTable: {
    caption: "What is inside the ZIP",
    columns: ["File", "Size", "Used for"],
    rows: [
      { label: "favicon.ico", values: ["16, 32 and 48 px", "Browser tabs and older software"] },
      { label: "favicon PNGs", values: ["16 and 32 px", "Current browser tabs"] },
      { label: "apple-touch-icon", values: ["180 px", "iPhone and iPad home screen"] },
      { label: "android-chrome", values: ["192 and 512 px", "Android home screen and install prompts"] },
    ],
  },
  howTo: [
    "Upload a PNG, JPG, SVG or WEBP of your logo or symbol.",
    "Tune spacing, corner shape and background, checking the small previews.",
    "Press Make favicon, download the ZIP and copy the HTML lines.",
  ],
  features: [
    "Wide or tall artwork is centred, never stretched",
    "Transparency is kept in the tab and Android icons",
    "Each file can also be downloaded on its own",
    "Manifest carries the website name you type",
  ],
  limits: [
    "It resizes your artwork; it does not design a logo",
    "No text or emoji icon generator",
    "Very thin lines disappear at 16 px",
    "One source picture at a time, up to 50 MB",
  ],
  guideSections: [
    {
      heading: "Picking artwork that reads at 16 pixels",
      paragraphs: [
        "A tab icon is tiny. A full logo with a company name turns into a grey smudge, so use the symbol alone, or a single initial. Strong contrast and thick shapes hold up best.",
        "Watch the 16 px preview as you work. If you cannot recognise it there, simplify the source picture rather than the settings.",
      ],
    },
    {
      heading: "Which favicon sizes do you need?",
      paragraphs: [
        "For browser tabs, 16 and 32 px, usually bundled with 48 px inside favicon.ico. For an iPhone home screen, 180 px. For Android and installable web apps, 192 and 512 px. This tool makes all of them from one upload.",
        "For the icon beside your site in Google results, Google asks for a square image and recommends one larger than 48 by 48 pixels. Google decides whether and when to show it.",
      ],
    },
    {
      heading: "Putting the files on your site",
      paragraphs: [
        "Unzip and upload everything except the text file to the root folder, so that favicon.ico sits at yourdomain.com/favicon.ico. Then paste the four link tags between the head tags of your pages.",
        "Browsers cache icons hard. If the old one is still showing, open the icon's address directly, refresh it, and reopen the tab.",
      ],
    },
    {
      heading: "Why the iPhone icon gets a white backing",
      paragraphs: [
        "iOS fills see-through areas with black and rounds the corners itself. So the 180 px file is always square and opaque: white by default, or the background colour you chose. The other PNGs stay transparent unless you set a colour.",
      ],
    },
    {
      heading: "Only need the .ico?",
      paragraphs: [
        "For a Windows shortcut or a single legacy file, [Image to ICO](/image-to-ico/) does just that. Your logo is processed on your own device with either tool.",
      ],
    },
  ],
  faq: [
    {
      question: "What size should my source image be?",
      answer:
        "Square and at least 512 by 512 pixels, because the largest icon is that size. Smaller pictures still work, with a warning that the big Android icon will look soft. An SVG stays sharp at every size.",
    },
    {
      question: "Do I really need all these files?",
      answer:
        "A favicon.ico alone covers browser tabs. The extra files matter when visitors save your site to a phone home screen, where a 16 px image would look badly blurred. Keeping the full set costs only a few kilobytes.",
    },
    {
      question: "Can I use it with WordPress?",
      answer:
        "WordPress has its own Site Icon setting that makes the sizes from one upload, so you normally do not need the ZIP there. You can upload the 512 px PNG from this package as that image.",
    },
    {
      question: "Can I make the icon round?",
      answer:
        "Yes. Choose Circle or Rounded under Corners and the previews update at once. The Apple icon stays square regardless, since the phone applies its own rounded shape to it.",
    },
    {
      question: "What is site.webmanifest?",
      answer:
        "A small text file that tells Android browsers your site's name and where the 192 and 512 px icons are. Edit it in any text editor if you want a different theme or background colour.",
    },
    {
      question: "Why is my favicon not showing?",
      answer:
        "Check that favicon.ico opens at your domain's root and that the link tags sit inside the head of the page. Then clear the browser cache or try a private window, because browsers keep old icons for a long time.",
    },
    {
      question: "Can I make a favicon from a JPG or SVG?",
      answer:
        "Yes. PNG, JPG, SVG, WEBP, GIF and BMP are accepted. A JPG has no transparency, so its background appears in every icon; use a transparent PNG or SVG if you want only the symbol.",
    },
  ],
  updated: "2026-12-26",
};

export default content;
