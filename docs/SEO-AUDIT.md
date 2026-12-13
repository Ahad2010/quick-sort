# Quick Sort - SEO audit

Date: 2026-12-13. Branch: `claude/optimistic-maxwell-8jjssn` (commit 2c1ef65).
No code was changed for this audit. This file is the only change.

## How this audit was done

- **Repo:** read `app/layout.tsx`, `app/[tool]/page.tsx`, `app/page.tsx`,
  `app/tools/page.tsx`, the company/legal pages, `app/sitemap.ts`,
  `app/robots.ts`, `app/llms.txt/route.ts`, `config/site.ts`, `.env.example`,
  the Footer/Header and the SEO sections of `docs/PRD.md`.
- **Pages:** ran a production build (`pnpm build`, `NEXT_PUBLIC_SITE_URL` set
  to the Vercel URL, indexing left off, like the live site) and crawled every
  URL in its sitemap (71 pages + one 404 test) with Playwright, **JavaScript
  off**, so the results show what a crawler gets from the first HTML.
  Checked: status, title, meta description, robots, canonical, Open Graph,
  Twitter tags, H1/H2 counts, heading order, JSON-LD types, images, internal
  links, word count inside `<main>`, and repeated text between pages
  (5-word shingles, Jaccard similarity).
- **Core Web Vitals (mobile):** lab test only. Playwright with a Moto G4
  profile, 4x CPU slowdown, about 1.6 Mbps and 150 ms latency, 2 runs per
  page. Lighthouse is not installed and nothing was installed.
- **Checklist:** categories from
  [AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo)
  (technical, on-page, content/E-E-A-T, schema, sitemap, images, CWV,
  GEO/AI search). Read only, nothing installed.

### What could not be checked

- **The live site https://quick-sort-virid.vercel.app/ could not be opened
  from this session.** This cloud container's network blocks that host, and
  the web fetch tool could not resolve it either. All page results below
  come from a local production build of the same commit. Things that only
  the live site can show still need a manual check (see "Live-site checks
  to do by hand" at the end), mainly: which `NEXT_PUBLIC_SITE_URL` value
  Vercel uses (so which host the canonicals point at), response headers
  such as `x-robots-tag`, and real CDN speed.
- **Field Core Web Vitals** (real users, CrUX) do not exist yet. The site
  has no traffic and is still `noindex`.

## Score at a glance

| Area | Result |
| --- | --- |
| Status codes, trailing slash, 404 | Good. All 71 pages return 200, `/jpg-to-png` 308-redirects to `/jpg-to-png/`, unknown URLs return a real 404 with `noindex` |
| Titles | Good. 71 unique, all include "Quick Sort". 9 are longer than 60 characters |
| Meta descriptions | OK. 71 unique. 23 are shorter than 115 characters |
| H1 | Good. Exactly one H1 on every page. No skipped heading levels |
| Canonical | Good in code. Every page has a self canonical with the trailing slash, built from `SITE_URL` |
| robots / noindex | Correct for pre-launch: `noindex, nofollow` on every page and `Disallow: /` in robots.txt |
| Sitemap | Builds from the registry (published only). Missing the planned hubs and guides. `lastmod` is fake (build time) |
| Schema | Valid JSON-LD on all key pages. Some types will not give rich results (see M6) |
| Share images | **Missing everywhere** |
| Internal links | Weak for about half of the tool pages |
| Content | Image tools strong (1,100-1,300 words). 14 data/document tools thin (270-340 words) |
| Images | Only the logo is used. Has width and height. `alt=""` is right because the text "Quick Sort" sits next to it |
| CWV (lab, mobile) | LCP 0.8-1.1 s, CLS 0.00. TBT 81-140 ms on tool pages, **419 ms on home** |

---

## Problems, sorted by priority

### Critical (fix before launch)

**C1. No share image on any page (`og:image`, `twitter:image`).**
- Found: 0 of 71 pages have `og:image` or `twitter:image`. `twitter:card` is
  `summary`. There is no `app/opengraph-image.*` and no image in metadata.
- Why it matters: links shared on WhatsApp, Facebook, LinkedIn, X and Slack
  show as plain text with no picture. `docs/PRD.md` (Technical SEO
  checklist) asks for "one image per tool (1200x630, made at build time
  with the tool icon, name and brand red)".
- Fix: add a site-wide default `app/opengraph-image.tsx` (1200x630) and a
  per-tool `app/[tool]/opengraph-image.tsx` made at build time with
  `next/og` (part of Next.js, no new library). Switch `twitter.card` to
  `summary_large_image`. Add `alt` text for each image.
- How to check: every page has an absolute `og:image` on the production
  host that returns a 1200x630 PNG.

**C2. The Vercel URL will stay open as a copy of the site after the domain is connected.**
- Found: nothing in the code or config redirects `quick-sort-virid.vercel.app`
  to the real domain. Once `NEXT_PUBLIC_ALLOW_INDEXING=true` is set,
  both hosts will serve the same indexable pages.
- Why it matters: duplicate host. Canonicals help, but Google can still
  crawl and show the wrong host, and links split between two hosts.
- Fix: a host-based 308 redirect from the `.vercel.app` host (and `www`, if
  apex is chosen) to `https://quicksort.site`, same path. In Vercel this can
  be done in Domains settings or with a `redirects()` rule in
  `next.config.ts` using `has: [{ type: "host", value: "quick-sort-virid.vercel.app" }]`.
  See the domain checklist below.

### High

**H1. Planned launch pages are missing: 4 category hubs, `/faq/`, `/guides/` and 3 guides.**
- Found: `/tools/pdf/`, `/tools/image/`, `/tools/document/`,
  `/tools/utilities/` and `/guides/` all return 404. No `/faq/` page. The
  sitemap has 71 URLs (8 site pages + 63 tools), not the planned layout in
  `docs/PRD.md` "Launch sitemap" (40 tools + 4 hubs + home + /tools/ + 7
  company/legal + guides hub + 3 guides).
- Why it matters: hubs are the "cluster" pages in the PRD keyword plan. They
  rank for broad terms ("pdf converter", "image converter"), pass links to
  every tool in the category, and give the breadcrumb its middle step.
- Fix: build the hubs and guides milestone (needs owner go-ahead per
  CLAUDE.md). Then add them to the sitemap and to the BreadcrumbList.

**H2. About half of the tool pages get only 1-2 internal links.**
- Found (from the crawl, links in the first HTML): `/html-to-image/`,
  `/gif-to-jpg/`, `/text-to-word/`, `/font-maker/` are linked from only 1
  other page; `/pdf-to-markdown/`, `/svg-to-png/`, `/svg-to-jpg/`,
  `/heic-to-png/`, `/convert-image-to-300-dpi/`, `/image-to-text/`,
  `/image-converter/`, `/gif-to-png/` and others from only 2. The home page
  links to 32 of the 63 tools, and the footer is capped by
  `MAX_FOOTER_LINKS`. Only `/tools/` links to every tool.
- Why it matters: pages with few internal links are found and refreshed
  more slowly and get less link value.
- Fix: the category hubs (H1) solve most of this. Also: make sure each tool's
  `related` list in the registry has 4-6 entries and that every tool is in at
  least one other tool's `related` list; consider footer columns per
  category from the registry.

**H3. Thin content on 14 data and document tool pages.**
- Found (words inside `<main>`): `markdown-to-html` 271, `json-to-yaml` 272,
  `yaml-to-json` 279, `txt-to-html` 283, `html-to-txt` 283, `csv-to-json`
  287, `xml-to-json` 291, `html-to-image` 297, `json-to-xml` 299,
  `json-to-csv` 304, `text-to-word` 308, `excel-to-json` 310,
  `excel-to-csv` 313, `csv-to-excel` 338. Also shortish: `split-pdf` 362,
  `image-to-text` 375, `merge-pdf` 383. Compare: image tools 1,100-1,300.
- Why it matters: the PRD says "Google and AdSense both want useful,
  original pages, not thin pages with only a button". These pages have not
  had the full `docs/CONTENT-BLUEPRINT.md` pass the image tools got.
- Fix: apply the full content blueprint to these pages, with text unique to
  each format pair (real examples, edge cases, limits, a comparison table).

**H4. Heavy JavaScript on every page, and a slow main thread on the home page (INP risk).**
- Found: every tool page loads about 1.1 MB of JS (about 330 KB gzipped);
  the largest shared chunk is 370 KB (102 KB gzipped). Home page Total
  Blocking Time was **419 ms** in the lab test (4x CPU), tool pages 88-136 ms.
- Why it matters: PRD target is INP 200 ms or less on real visits. High TBT
  on the home page is the best lab sign that INP will be poor on cheaper
  phones. Big shared chunks also slow every tool page.
- Fix: run `@next/bundle-analyzer` (needs owner OK to add) or `next build
  --debug` to see what is in the shared chunks. Make sure heavy parts that
  are not needed for first paint (the InfiniteMenu sphere, the footer
  wordmark physics, the CTA band animations, Motion features) load with
  `dynamic()` / on idle / when scrolled into view, not in the first bundle.
  Keep converter libraries (xlsx, heic2any, pdf.js) strictly on-demand.

### Medium

**M1. Near-duplicate text between sibling tool pages.**
- Found (shared 5-word phrases, Jaccard): png-to-pdf / image-to-pdf 0.45,
  jpg-to-bmp / png-to-bmp 0.45, jpg-to-pdf / png-to-pdf 0.41,
  avif-to-jpg / avif-to-png 0.40, pdf-to-jpg / pdf-to-png 0.38,
  svg-to-png / svg-to-jpg 0.38, avif-to-png / avif-to-webp 0.35,
  heic-to-jpg / heic-to-png 0.34, avif-to-jpg / avif-to-webp 0.34,
  excel-to-csv / excel-to-json 0.32, jpg-to-pdf / image-to-pdf 0.31.
  No other pair is above 0.30.
- Fix: rewrite the shared paragraphs so each page talks about its own
  output format (why PNG vs JPG for a PDF page, BMP use cases for JPG vs PNG
  sources, etc.). Below about 0.25 is a good target.

**M2. Short meta descriptions.**
- Found: 23 descriptions are under 115 characters, e.g. `excel-to-csv` 96,
  `excel-to-json` 97, `image-to-pdf` 101, `jpg-to-pdf` 102,
  `png-to-pdf` 102, `split-pdf` 103, `timestamp-converter` 104,
  `pdf-to-text` 104, `csv-to-json` 105, `text-to-word` 105,
  `xml-to-json` 105, `json-to-xml` 105, `pdf-to-markdown` 107,
  `yaml-to-json` 107, `json-to-yaml` 107, `terms` 108.
- Fix: aim for 140-160 characters with the main keyword, the main benefit
  (no upload, free, no sign-up) and one detail (limits, batch, quality).

**M3. Long or repetitive titles.**
- Over 60 characters (Google may cut them): `image-converter` 65,
  `case-converter` 65, `contact` 63, `tools` 63, `markdown-to-html` 63,
  `markdown-to-pdf` 62, `image-to-base64` 62, `base64-to-image` 62,
  `image-compressor` 61.
- About 40 titles share the same pattern "X to Y Converter - Free, in Your
  Browser | Quick Sort". Not wrong, but bland. Consider leading with the
  search phrase people use, e.g. "Convert JPG to PNG Online, Free and
  Private | Quick Sort".

**M4. `og:url` is missing on 8 non-tool pages.**
- Pages: `/`, `/tools/`, `/about/`, `/contact/`, `/privacy-policy/`,
  `/terms/`, `/cookie-policy/`, `/disclaimer/`. Tool pages have it.
- Fix: add `openGraph.url` (and a page-specific `openGraph.title` /
  `description`) to each of these pages' `metadata`.

**M5. Sitemap details.**
- `lastModified` is `new Date()` at build time for every URL, so every
  deploy says every page changed. Google learns to ignore a `lastmod` that
  is always "now".
- `priority` and `changeFrequency` are ignored by Google (harmless).
- Fix: use a real date per page (e.g. an `updated` field in each content
  file, or the last git commit date of the content file). Add hubs and
  guides when they exist (H1).

**M6. Schema: valid, but some types will not give rich results.**
- `SoftwareApplication` on tool pages: Google's software app rich result
  needs `aggregateRating` or `review`. We have neither, and must not fake
  them (CLAUDE.md "No fake data"). The markup is still valid and fine to keep,
  just do not expect stars.
- `HowTo`: Google stopped showing HowTo rich results (2023). Harmless to keep.
- `FAQPage`: Google shows FAQ rich results only for a small set of
  authoritative government/health sites since 2023. Still useful for AI
  search and Bing, harmless to keep.
- `Organization` (home, about, contact) has only `name`, `url`, `logo`. Add
  `email` / `contactPoint` (the contact address) and `sameAs` once real
  social profiles exist. Consider one shared `@id` (e.g.
  `https://quicksort.site/#organization`) referenced from `WebSite` and
  from `SoftwareApplication.publisher`.
- `BreadcrumbList` on tool pages is Home > Tools > Tool. When category hubs
  exist it should be Home > Tools > Category > Tool, and must match the
  visible breadcrumb.
- Legal pages have no JSON-LD. Low value, optional (BreadcrumbList).
- Validate a few pages in Google's Rich Results Test and the Schema.org
  validator after launch.

**M7. World Clock is aimed at Pakistan only.**
- Title "World Clock - Time Zone Comparison vs Pakistan", description and
  intro all compare against Pakistan time. The H1 does not say Pakistan.
- Owner decision: if the audience is Pakistan, keep it and make the H1
  match; if it is global (like the rest of the site), make it "compare any
  two time zones" so it can rank outside Pakistan.

### Low

- **L1. No `apple-touch-icon` and no web manifest.** Only `favicon.ico`.
  Add `app/apple-icon.png` (180x180) and `app/manifest.ts` (name, icons,
  theme colour). Helps bookmarks/home-screen and brand look in search.
- **L2. `meta keywords` on tool pages.** Ignored by Google and Bing. Safe to
  remove, or leave.
- **L3. Privacy Policy title "Privacy Policy - Quick Sort (UK & US)".** The
  "(UK & US)" looks odd in results. Suggest "Privacy Policy | Quick Sort".
- **L4. Weak H1 on Contact** ("We'd love to help"). Fine for users, but
  "Contact Quick Sort" carries the brand and intent.
- **L5. Logo file.** `/logo/icon.png` is a 33 KB PNG, preloaded on every
  page and shown small. A smaller WebP/AVIF or SVG version would cut it to a
  few KB. Not a real CWV problem today (LCP is text, not the logo).
- **L6. Contact email is a Gmail address** (`quick.sort15@gmail.com`) in the
  footer and schema. An address on the domain (e.g. hello@quicksort.site)
  looks more trustworthy (E-E-A-T) once the domain works.
- **L7. AI crawlers.** `llms.txt` exists and lists published tools - good.
  At launch, decide whether to name AI bots (GPTBot, ClaudeBot,
  Google-Extended, PerplexityBot) in robots.txt. Default "allow all" is fine
  if the goal is to be cited in AI answers.
- **L8. E-E-A-T.** About page is 237 words. Add who runs the site, why it was
  built, how files are handled (no upload), and the date pages were last
  checked. Real facts only.

---

## What already works well (keep it)

- One H1 per page, no skipped heading levels on any of the 71 pages.
- Every title and meta description is unique.
- Self-referencing canonicals with trailing slash, built from one setting
  (`SITE_URL`), so the domain switch is one env var.
- Indexing switch (`NEXT_PUBLIC_ALLOW_INDEXING`) flips both the robots meta
  and robots.txt together.
- Sitemap, related links, footer, `/tools/` and llms.txt all read from the
  registry, so unpublished tools never leak.
- Real 404 status with `noindex` on unknown URLs; 308 redirect to the
  trailing-slash URL.
- Valid JSON-LD with absolute URLs, matching visible content (FAQ, steps).
- `lang="en"`, mobile viewport, fonts self-hosted through `next/font` with
  preload.
- CLS is 0.00-0.002 on every page tested. LCP is fast because the LCP
  element is server-rendered text.
- Long SEO text sits below the workspace, as the PRD asks.

## Core Web Vitals (mobile, lab)

Lab numbers, not real-user data. Local server, so no CDN distance; the real
site on Vercel's CDN should be similar or faster for HTML, but real phones
vary. Run PageSpeed Insights on the live URL to compare.

| Page | FCP | LCP | CLS | TBT | JS (raw) | LCP element |
| --- | --- | --- | --- | --- | --- | --- |
| / | 1.05 s | 1.05 s | 0.002 | **419 ms** | 1,177 KB | Hero H1 |
| /tools/ | 0.97 s | 0.97 s | 0.000 | 140 ms | 1,122 KB | Intro paragraph |
| /jpg-to-png/ | 0.81 s | 0.81 s | 0.000 | 106 ms | 1,122 KB | Hero intro text |
| /text-to-pdf/ | 0.82 s | 0.82 s | 0.000 | 136 ms | 1,122 KB | Hero intro text |
| /pdf-to-jpg/ | 0.88 s | 0.88 s | 0.000 | 88 ms | 1,122 KB | Hero intro text |
| /csv-to-excel/ | 0.88 s | 0.88 s | 0.000 | 124 ms | 1,122 KB | Hero intro text |
| /contact/ | 0.91 s | 0.91 s | 0.000 | 87 ms | 815 KB | Intro text |
| /about/ | 0.91 s | 0.91 s | 0.000 | 81 ms | 721 KB | Intro text |

Targets (PRD): LCP 2.5 s or less, INP 200 ms or less, CLS 0.1 or less.
LCP and CLS pass easily. INP cannot be measured in the lab; TBT is the
stand-in, and the home page is the one to fix (H4).

---

## Checklist: what must change when quicksort.site is connected

Most URLs come from one place (`config/site.ts` -> `SITE_URL`), so the code
needs no edits, but these steps must all happen, in this order.

1. **Vercel domains:** add `quicksort.site` and `www.quicksort.site`. Pick
   one main host (PRD: decide with or without `www`; the code default is
   without). Set it as the production domain and 308-redirect the other.
2. **Redirect the Vercel URL:** 308 from `quick-sort-virid.vercel.app/*` to
   `https://quicksort.site/*`, same path (C2). Check that Preview
   deployments still send `x-robots-tag: noindex` (Vercel normally adds it
   to preview URLs; verify with `curl -I`).
3. **Environment variables (Production only), then redeploy** - these are
   `NEXT_PUBLIC_*` values, read at build time, so a new build is required:
   - `NEXT_PUBLIC_SITE_URL`: remove it, or set it to
     `https://quicksort.site` (no trailing slash). If it still says the
     Vercel URL, every canonical will point at the wrong host.
   - `NEXT_PUBLIC_ALLOW_INDEXING=true` - **Production only**, never Preview.
4. **Canonical URLs:** after deploy, check a few pages: `<link
   rel="canonical">` must be `https://quicksort.site/<path>/` with the
   trailing slash. Same for `og:url` (and add it on the 8 pages missing it,
   M4).
5. **noindex:** check `<meta name="robots">` is now `index, follow` on all
   pages, and that the 404 page still has `noindex`.
6. **robots.txt:** must now be `Allow: /`, `Disallow: /api/` and
   `Sitemap: https://quicksort.site/sitemap.xml`.
7. **sitemap.xml:** every `<loc>` must start with `https://quicksort.site/`.
   Submit it in Google Search Console (add a Domain property, verify by DNS
   TXT) and Bing Webmaster Tools.
8. **Share images:** once C1 is built, `og:image` / `twitter:image` are
   absolute URLs from `metadataBase` (= `SITE_URL`), so they must show the
   new host. Test with the Facebook Sharing Debugger, LinkedIn Post
   Inspector and an X/WhatsApp message. Use "Scrape again" to clear old
   caches.
9. **JSON-LD:** `url`, `item`, `logo` and `publisher.url` values must all use
   the new host (check with the Rich Results Test).
10. **llms.txt:** links must use the new host.
11. **Contact form (Resend):** verify `quicksort.site` in Resend (SPF and
    DKIM DNS records), then set `CONTACT_FROM_EMAIL` to e.g.
    `Quick Sort <hello@quicksort.site>`. Optionally move the public contact
    email off Gmail (L6).
12. **HTTPS:** Vercel issues the certificate; confirm `http://` -> `https://`
    redirect and no mixed content.
13. **After launch:** in Search Console, inspect the home page and 3-5 tool
    URLs and request indexing; watch the Pages report for "Duplicate,
    Google chose different canonical" (sign the Vercel redirect is not
    working). Run PageSpeed Insights on mobile for home and 2 tool pages.

## Live-site checks to do by hand (could not be done from this session)

Open these on https://quick-sort-virid.vercel.app/ and compare with this report:

- `/robots.txt` should say `Disallow: /` (indexing still off).
- View source of `/` and `/jpg-to-png/`: `<meta name="robots"
  content="noindex, nofollow">`, and note the canonical host. If it shows
  `https://quicksort.site/...`, `NEXT_PUBLIC_SITE_URL` is not set on Vercel
  - fine while noindex, but nothing on that host works yet.
- `/sitemap.xml`: count of `<url>` should be 71.
- PageSpeed Insights (mobile) for `/` and `/jpg-to-png/`.

If you want me to check the live site myself, the session's network needs
to allow `quick-sort-virid.vercel.app`.

## Suggested fix order

1. C1 share images, M4 og:url (one small SEO metadata change).
2. H4 JS weight on home page.
3. H3 + M1 + M2 + M3 content pass on the data/document and sibling pages.
4. H1 + H2 category hubs, guides, FAQ (its own milestone, needs approval).
5. M5 sitemap dates, M6 Organization schema, L-items.
6. C2 + the domain checklist on launch day.
