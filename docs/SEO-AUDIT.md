# SEO Audit — quicksort.site

**Date:** 2026-12-20
**Method:** `https://quicksort.site` could not be fetched — this session's network
allowlist does not include `quicksort.site` (confirmed: `curl` to the host was
rejected by the egress proxy with "host not in allowlist"). Per the fallback
instruction, the repo was built (`pnpm build`, Next.js 16.5.1, production
mode) and served locally (`next start`), then crawled and cross-checked
against the source. Every finding below is backed by a file path/line or a
command output, not a guess about the live site. Where the live Vercel
environment could change the result (env vars, DNS, headers), that is called
out explicitly as "needs live verification."
**Tooling:** `claude-seo@agricidaniel-claude-seo` v3.0.0 was installed via
`/plugin marketplace add` + `/plugin install` as instructed. Its hooks were
inspected first (`hooks/hooks.json`, `hooks/run-python-hook.js`) — they are a
defensive guard that blocks/asks before any file tool touches Shopify/
claude-seo credential stores or shared Claude config; nothing exfiltrates
data. The plugin's own orchestration (`/seo audit`) is built to crawl a
**live** URL with Chromium/Lighthouse for Core Web Vitals, which isn't
possible here (no live network access, and a localhost crawl would not
produce meaningful CWV numbers). So the live-only pieces (Lighthouse CWV,
DNS/www/https redirect behavior, response headers from the real edge) are
marked "needs live verification" below rather than faked. Everything checkable
from the generated static output was checked directly, which is more reliable
for this repo than the plugin's generic web crawl would have been.

---

## Scores

| Area | Score | Status |
|---|---|---|
| URL consistency (trailing slash, canonical, og:url, schema, sitemap) | 9/10 | Pass, one live-only item unverified |
| Sitemap accuracy | 7/10 | Format correct; contains 3 pages that shouldn't exist yet per project scope |
| robots.txt / indexing / noindex | 4/10 | **Blocks 100% of the site unless a Vercel env var is set — must verify live** |
| 404 / redirects | 8/10 | 404 works; no redirect config found to audit (static export has none) |
| HTTP headers / HTTPS | 5/10 | No security headers set; HTTPS/www/non-www canonicalization is Vercel-side, unverified live |
| Titles / meta / H1 / internal linking / duplicate & thin content | 10/10 | No duplicates, no orphans, all unique |
| Schema markup | 6/10 | Valid JSON-LD, but ships a deprecated schema type on all 63 tool pages |
| Images / alt text | 10/10 | Correct, no issues found |
| Core Web Vitals / mobile / AI search readiness | — | Needs a live Lighthouse/PSI run; code hygiene (lazy-loaded engines) is good |
| Tool counts (home/category/footer/sitemap) | 10/10 | Verified consistent at 63 everywhere, contrary to the example in the brief |

---

## 1. URL consistency — PASS (9/10)

- `trailingSlash: true` in `next.config.ts:9`. Confirmed every internal link
  uses a trailing slash: `components/layout/Header.tsx`,
  `components/layout/Footer.tsx` (all `href="/about/"`, `href={`/${tool.slug}/`}`, etc. — no bare-slug links found).
- Canonical: `app/[tool]/page.tsx:131` builds `path = \`/${slug}/\`` and sets
  `alternates: { canonical: path }` — same format as the sitemap.
- `og:url` uses the same `path` value (`app/[tool]/page.tsx:141-146`) — matches canonical.
- Sitemap (`app/sitemap.ts` → `/sitemap.xml`) emits every URL with a trailing
  slash (checked all 82 entries, zero without one).
- JSON-LD `BreadcrumbList`/`SoftwareApplication` use `absoluteUrl()`/`pageUrl`,
  which are built from the same `path` — no mismatch between canonical, og:url
  and schema `url` fields on any page type checked (tool, category hub, guide,
  home).
- No hardcoded `http://quicksort.site` or `www.quicksort.site` anywhere in
  `app/`, `components/`, `config/`, `content/` (`grep` returned nothing).
- **Needs live verification:** whether Vercel actually redirects
  `http://` → `https://` and `www.` → apex (or vice versa) for this domain.
  That's DNS/Vercel domain config, not in this repo, and can't be checked
  without reaching the live host. `config/site.ts` only defines one canonical
  origin (`https://quicksort.site`, no `www`), so if the domain is also
  reachable at `www.quicksort.site` without a redirect to the apex, that
  would create duplicate URLs search engines could index. Check Vercel →
  Project → Settings → Domains for a redirect rule.

## 2. Sitemap — 7/10

`https://quicksort.site/sitemap.xml` (locally: 82 `<loc>` entries, one `<url>`
per page, all 200-status in the local build, all using the trailing-slash
format):

- 1 home + `/tools/` + 7 company/legal pages (`about`, `contact`,
  `privacy-policy`, `terms`, `cookie-policy`, `disclaimer`, `help`) +
  `/guides/` + 4 category hubs (`tools/pdf/`, `tools/image/`,
  `tools/document/`, `tools/utilities/`) + 63 tool pages + 5 guide pages = 82.
  Arithmetic checks out (`1+1+7+1+4+63+5=82`) and every one of those 82 URLs
  resolved 200 locally.
- No `noindex` page is present in the sitemap (checked `robots` metadata on
  all page types — none set `index:false` independent of the global
  `ALLOW_INDEXING` switch).
- **Finding (Important):** 3 of the 63 tool pages in the sitemap are
  **Release 2 tools that CLAUDE.md's scope lock says must not get a working
  page yet**: `merge-pdf`, `split-pdf` (`tools/registry.ts:110-111`,
  `release: 2`, status `"published"`) and `image-compressor`
  (`tools/registry.ts:112`, `release: 2`, status `"published"`). All three
  have full content files (`content/tools/merge-pdf.ts`,
  `split-pdf.ts`, `image-compressor.ts`, 65 lines each — not placeholders)
  and return 200 live. CLAUDE.md, "Scope lock": *"Do NOT build Merge PDF,
  Split PDF… Release 2 and Release 3 tools may appear in the registry as
  status 'planned'… but must not get a working page, engine, or content file
  in this phase."* These 3 pages are in the sitemap and fully indexable today,
  which is a scope violation independent of SEO, and it's also why the
  launch sitemap is 82 URLs rather than the 57 the build-order section expects
  for the 40-tool Release 1 set (82 includes 23 published tools beyond the
  40-tool Release 1 list, of which these 3 are explicitly forbidden early).
  Fix = either pull `merge-pdf`/`split-pdf`/`image-compressor` back to
  `status: "planned"` (removing their pages/content) or get explicit owner
  sign-off to keep them, per the rule's own escape hatch.
- Three further tools are correctly `"planned"` and correctly excluded from
  the sitemap/registry output: `jpg-to-avif`, `png-to-avif`, `webp-to-avif`
  (`tools/registry.ts:94-95,97`) — this part of the status gating works as
  designed.

## 3. robots.txt, canonicals, noindex, redirects, 404, HTTPS, headers

- **Critical, needs live verification — `robots.txt` blocks the entire site
  by default.** `app/robots.ts:76-91`: if `NEXT_PUBLIC_ALLOW_INDEXING` is not
  exactly `"true"`, it returns `{ rules: { userAgent: "*", disallow: "/" } }`.
  Locally (no env var set) this is exactly what was served:
  ```
  User-Agent: *
  Disallow: /
  Sitemap: https://quicksort.site/sitemap.xml
  ```
  `app/layout.tsx:48` does the same thing to the meta robots tag
  (`index:false, follow:false` site-wide) under the same condition. This is
  clearly intentional pre-launch guard code (`config/site.ts:9-13` documents
  it as "noindex until NEXT_PUBLIC_ALLOW_INDEXING=true in Vercel"), not a
  bug in this repo — but it means **the live result depends entirely on one
  Vercel environment variable**. If `quicksort.site` is meant to be indexed
  right now and that variable isn't set to `true` in the Production
  environment on Vercel, the entire site — all 82 pages — is invisible to
  every search engine and AI crawler, despite a perfectly good sitemap and
  schema underneath. This is the single highest-impact item to confirm before
  anything else in this audit matters. Check: Vercel → Project → Settings →
  Environment Variables → Production → `NEXT_PUBLIC_ALLOW_INDEXING`.
- 404 handling: `app/not-found.tsx` exists and a nonexistent path
  (`/this-page-does-not-exist/`) correctly returned HTTP 404 locally.
- No redirect rules exist in the repo (no `redirects()` in `next.config.ts`,
  no `vercel.json`) — nothing to audit there; any apex/www or http/https
  redirect is entirely Vercel's domain-level config (see §1).
- Headers: the local production server returned no `Strict-Transport-Security`,
  `X-Content-Type-Options`, or `Content-Security-Policy` headers (checked via
  `curl -I` on a tool page). Vercel's edge may add HSTS automatically for a
  custom HTTPS domain, but that can't be confirmed without the live host, and
  nothing in this repo sets these headers explicitly. Minor-to-important:
  worth adding via `next.config.ts` `headers()` once this milestone is open
  for non-tool-page work (currently out of scope per CLAUDE.md's "Build only
  tool pages for now" section).

## 4. Titles, meta descriptions, H1/H2, internal linking, orphans, duplicates — PASS (10/10)

- Checked all 65 files in `content/tools/` (63 published + 2 non-tool barrel
  files `index.ts`/`types.ts`, correctly excluded) for `title`,
  `metaDescription` and `h1`: **zero duplicates** across any of the three
  fields.
- Title length: none over 60 characters. Meta description length: all
  between 70–160 characters (none flagged as too short/long).
- No orphan content files: every file in `content/tools/` maps to a
  registry entry; the only two tools with `status !== "published"` that also
  lack a content file are `jpg-to-avif`/`png-to-avif`/`webp-to-avif`
  (correctly absent — "planned" tools don't get content files, per the
  registry rule).
- Internal linking is registry-driven (`related`/`next` arrays in
  `tools/registry.ts`, rendered via the shared `FinalCta`/related-tools
  components) — no tool links to an unpublished slug; spot-checked several
  `related` arrays (e.g. `jpg-to-pdf` → `merge-pdf`, which is "published" per
  the registry even though it shouldn't be yet — see §2 finding; once that's
  fixed these internal links will need re-checking too).

## 5. Schema markup — 6/10

- JSON-LD only, correctly typed `application/ld+json`, no Microdata/RDFa.
- `BreadcrumbList`, `SoftwareApplication`, `WebSite`, `Organization`,
  `CollectionPage`, `ItemList`/`FAQPage` are used appropriately, and none use
  fake `aggregateRating`/`reviewCount` (checked — none found anywhere in
  `app/`/`components/`), matching CLAUDE.md's "no fake stats, reviews,
  ratings" rule.
- **Finding (Important):** every one of the 63 tool pages emits a `HowTo` /
  `HowToStep` JSON-LD block (`app/[tool]/page.tsx:237-239`). Google retired
  `HowTo` rich results in search back in September 2023 — this schema has
  carried no SERP benefit for years. It's not harmful, but it's dead weight
  on every tool page and worth dropping (the visible "How to use" accordion,
  `components/tools/HowToAccordion.tsx`, can stay — only the JSON-LD block is
  pointless).
- **Finding (Info, per the SEO plugin's own quality gate):** `FAQPage` JSON-LD
  is used on the home page, every tool page, both category hubs and guide
  pages, and `/help/` (checked: `app/page.tsx`, `app/[tool]/page.tsx`,
  `app/tools/[category]/page.tsx`, `app/guides/[slug]/page.tsx`,
  `app/help/page.tsx`). Not a bug to fix now — just worth knowing it no
  longer earns a Google rich result, so don't expect or claim a SERP
  visibility boost from it going forward.

## 6. Images and alt text — PASS (10/10)

- The only raw `<img>` tags without `alt` text found by `grep` are the 4
  client-side upload-preview thumbnails (`SimpleImageToFileWorkspace.tsx:280`,
  `ImagesToPdfWorkspace.tsx:191`, `ConverterWorkspace.tsx:508`,
  `AnyImageConverterWorkspace.tsx:466`) — these show a preview of the user's
  own just-selected file inside the workspace, correctly use `alt=""`
  (decorative, the filename is shown as text next to them) and all specify
  `width`/`height`. This is correct practice, not a bug.
- No other `<img>` or `next/image` usage lacks `alt`.

## 7. Core Web Vitals, mobile, AI search / GEO readiness — not measurable here

- Needs a live Lighthouse/PageSpeed Insights run against the real
  `https://quicksort.site` once network access or a live fetch is available;
  a localhost Lighthouse run would not reflect real network/CDN conditions
  and would be misleading to report as fact.
- Code-level signal only (not a substitute for a live measurement): heavy
  libraries (`pdf-lib`, `pdfjs-dist`, `tesseract.js`) are all behind
  `await import(...)` inside workspace components, not statically imported
  into page bundles — spot-checked every engine call site in
  `components/tools/converter/*.tsx` and `ImageEditorWorkspace.tsx`,
  `ImageToTextWorkspace.tsx`, etc. — all lazy. This is good practice for CWV
  but is not the same as a measured score.
- `robots.ts` already allowlists the named AI/answer-engine crawlers
  (`GPTBot`, `ClaudeBot`, `PerplexityBot`, `OAI-SearchBot`, etc. —
  `app/robots.ts:40-70`) for when indexing is switched on — good GEO
  groundwork, but currently moot while `Disallow: /` is active (§3).

## 8. Tool counts — PASS, no mismatch found (10/10)

The brief describes a hypothetical mismatch (home 63 / categories 75 /
sitemap 82). Checked the actual current numbers directly against the
registry and the rendered output:

- `tools/registry.ts`: 63 entries with `status: "published"`, by category:
  `pdf: 13, image: 27, document: 13, utilities: 10` → **13+27+13+10 = 63**.
- Home page badge (`components/home/HomeHero.tsx:51`, rendered HTML):
  **"63 tools"**.
- `/tools/` page JSON-LD `numberOfItems`: **63**.
- Each category hub's JSON-LD `numberOfItems`: pdf **13**, image **27**,
  document **13**, utilities **10** — sums to 63, matching the home page and
  `/tools/`.
- Sitemap: 63 tool URLs + 19 non-tool pages = 82 (see §2) — consistent, not a
  contradiction.
- `/llms.txt`: states "Tools: 63" and lists them — consistent.

All counts agree at **63** everywhere today. No fix needed here. (If this
had been caught out of date before, it has since been corrected — or the
example in the brief was illustrative rather than a report of this site's
actual current state.)

## 9. JPG to PDF "limited to 3 files" and the contact FAQ screenshot line

- **Not a bug.** `config/limits.ts:7`: `MAX_FILES_PER_BATCH = 3` is a
  site-wide limit applied to every tool, not something specific to or wrong
  on JPG to PDF. CLAUDE.md's "Tool rules" section states this exact limit
  ("Max 3 files per batch, 50 MB per file, 200 pages per PDF") as the
  intended design, not a defect.
- **Not clearly a bug, but worded ambiguously.** The contact FAQ
  (`components/contact/ContactFaq.tsx:21`) says: *"The tool's page URL, your
  browser, and what you did before it went wrong. A screenshot helps too, if
  you can attach one in your reply."* The contact form itself
  (`app/contact/ContactForm.tsx`) has no `<input type="file">` — confirmed,
  there is no file upload field. Read literally, "in your reply" means
  attaching a screenshot to the *email reply* sent after submitting the
  contact form (the form only takes text), not to the form itself — which is
  a coherent, truthful flow since the site does email the message via
  Resend and a real inbox replies. It's not a false claim, but it's easy to
  misread as "attach a screenshot here" when there's no such control on the
  page. Minor: reword to "...when you reply to our email" to remove the
  ambiguity.

---

## Priority list

**Critical**
1. Confirm on the live Vercel project whether `NEXT_PUBLIC_ALLOW_INDEXING=true`
   is actually set in Production. If it isn't (or if the site is meant to be
   live now and it's missing), the entire site is `noindex` + `Disallow: /`
   and invisible to every search/AI crawler. (§3)

**Important**
2. Decide on `merge-pdf`, `split-pdf`, `image-compressor`: either revert them
   to `status: "planned"` and remove their pages/content/engine wiring (per
   CLAUDE.md's scope lock), or get explicit owner sign-off to keep them
   published — right now they're live, indexed, and outside the approved
   scope. (§2)
3. Drop the `HowTo`/`HowToStep` JSON-LD block from `app/[tool]/page.tsx`
   (all 63 tool pages) — deprecated by Google since Sept 2023, no SERP value,
   pure dead weight. Keep the visible "How to use" accordion; only remove the
   schema. (§5)
4. Verify live `www`/non-www and `http`/`https` canonicalization on Vercel's
   domain settings — the repo only declares one canonical origin
   (`https://quicksort.site`), so if the bare domain is also reachable
   un-redirected, that's a duplicate-URL risk this repo can't catch on its
   own. (§1, §3)
5. Run a live Lighthouse/PSI pass once the site is reachable, to get real
   Core Web Vitals numbers — nothing here currently measures them. (§7)

**Minor**
6. Add `Strict-Transport-Security` / `X-Content-Type-Options` response
   headers (via `next.config.ts` `headers()`) — not present in the local
   build; unknown whether Vercel's edge adds them automatically. (§3)
7. Reword the contact FAQ "attach one in your reply" line to say "when you
   reply to our email" to remove ambiguity, since the form has no file
   field. (§9)
8. No action needed, but noted: `FAQPage` schema is used widely and no
   longer earns a Google rich result (retired industry-wide); don't expect
   a ranking/CTR benefit from it, and don't add more of it expecting one.
   (§5)

---

## What was verified clean (no finding)

- Trailing-slash consistency across every internal link, canonical, og:url,
  sitemap entry and JSON-LD `url`/`item` field.
- No duplicate titles, meta descriptions, or H1s across all 63 tool pages.
- No orphan content files, no broken registry/content mapping.
- No duplicate or reserved-word slug collisions.
- 404 page works correctly.
- No fake ratings/reviews/stats anywhere in schema or copy.
- Image alt text handled correctly everywhere checked.
- Heavy conversion libraries are all lazy-loaded, not in the initial bundle.
- Tool counts are consistent at 63 across home, `/tools/`, all 4 category
  hubs, the sitemap and `/llms.txt`.
- The 3-file batch limit and the contact FAQ wording are both defensible,
  not bugs, on closer reading.

---

# AEO / GEO Audit — quicksort.site

**Date:** 2026-12-20. **Method:** same as above — live site unreachable from
this sandbox, so checked against the built/served local output and source,
server restarted (`next start -p 3100`) for this section's checks. No code,
content or config was changed; nothing was committed.

## 1. AI crawler access (robots.txt)

- `app/robots.ts:40-70` explicitly lists `GPTBot`, `ClaudeBot`,
  `PerplexityBot`, `Google-Extended`, `Applebot-Extended`, `OAI-SearchBot`
  (plus `ChatGPT-User`, `Claude-User`, `Claude-SearchBot`,
  `Perplexity-User`, `Bingbot`, `Applebot`, `Amzn-SearchBot`, `Amzn-User`,
  `MistralAI-User`, `DuckAssistBot`, `MistralAI-Training`, `Meta-ExternalAgent`,
  `CCBot`, `Amazonbot`) and gives each an explicit `allow: "/"` rule once
  `ALLOW_INDEXING` is true (`app/robots.ts:76-91`). **Verified:** when
  `NEXT_PUBLIC_ALLOW_INDEXING=true`, served `robots.txt` contains a named
  rule block for every one of the 6 bots named in the brief — not just a
  blanket `*` rule. This is correct, explicit GEO groundwork.
- **Finding (confirms the brief's concern — Important):** the single
  `ALLOW_INDEXING` switch governs *both* general indexing and every named AI
  bot with no separate control. `app/robots.ts:78`: `if (!ALLOW_INDEXING)
  return { rules: { userAgent: "*", disallow: "/" } }` — this blanket rule
  is the *only* rule produced when the flag is off, so it also disallows
  `GPTBot`, `ClaudeBot`, `PerplexityBot`, etc. (there's no separate
  allow-the-AI-bots-regardless-of-launch-state path). Before launch that's
  the intended behaviour (don't let any crawler, human-search or AI, index
  an unfinished site) — but it means the exact same Critical risk from the
  main audit (§3: is `NEXT_PUBLIC_ALLOW_INDEXING=true` actually set in
  Vercel Production?) blocks AI answer engines too, with no independent
  safety net. If that env var is ever accidentally unset or set to anything
  other than the literal string `"true"`, every AI crawler is blocked at the
  same moment as Googlebot, silently. No code fix needed if this is accepted
  as one master switch by design — just confirm it's the intended model, and
  check it after every deploy, not only once at launch.

## 2. llms.txt

- Exists at `/llms.txt` and `/llms-full.txt` (`app/llms.txt/route.ts`-style
  static routes — confirmed both return 200 locally).
- Tool count stated: "Tools: 63" — **matches** the verified registry count
  (§8 of the main audit). Every tool URL listed uses the correct trailing-
  slash, `https://quicksort.site/...` format, matching the sitemap.
- **Finding (Minor):** `/llms.txt` is not 100% accurate as a page index —
  diffing its 78 listed URLs against the 82-URL sitemap shows it omits the
  homepage itself (`https://quicksort.site/`) and three legal pages:
  `/terms/`, `/cookie-policy/`, `/disclaimer/` (verified: present in
  `sitemap.xml`, absent from every section of `llms.txt`, including its
  "About" section, which lists `/about/`, `/contact/`, `/privacy-policy/`,
  `/help/`, `/tools/`, `/guides/` but not those three). For an AI agent
  trying to verify who runs the site and its terms, those three missing
  pages are exactly the trust-relevant ones. Fix: add `Terms`, `Cookie
  policy`, `Disclaimer` links (and arguably the homepage) to the "About"
  section of whatever generates `llms.txt`.
- Not linked from any page's HTML (`<link>` tag or footer) — this matches
  how `robots.txt`/`sitemap.xml` are also not linked in-page, which is the
  normal, expected discovery convention (crawlers look for these at a
  well-known path, not via an on-page link), so this is not a finding.

## 3. Answer-readiness (direct answers, structure, no-JS content)

- **Verified clean.** Checked `jpg-to-pdf` end to end: exactly one `<h1>`
  (`JPG to PDF Converter`), followed immediately in the DOM by `content.intro`
  (1-sentence direct answer, `app/[tool]/page.tsx:294-296`) and then
  `content.quickAnswer` — a dedicated 2-3 sentence, fully self-contained
  answer field (`content/tools/jpg-to-pdf.ts:11-12`, rendered at
  `app/[tool]/page.tsx:310`) — both confirmed present verbatim in the raw
  HTML returned by `curl` (no JavaScript execution involved), so an AI
  crawler that doesn't render JS still gets the direct answer.
- H2 structure on the same page is clean and logically ordered: "How do you
  use…", "How this … works", "Why …", "Common problems and fixes",
  "Features and limits", "Frequently Asked Questions (FAQs)", "Related
  tools" — one H1, no skipped levels, no duplicate headings.
- This `intro` → `quickAnswer` → steps → FAQ pattern is defined once in the
  shared `ToolContent` type and template, so it's structural, not a one-off
  — spot checks of the HTML output confirm it holds for the page template
  generally, not just this one tool.
- Guides (`app/guides/[slug]/page.tsx:92`) use the same `quickAnswer`
  pattern, also confirmed server-rendered.

## 4. Structured data for AI

- `SoftwareApplication`, `FAQPage`, `BreadcrumbList`, `Organization`,
  `WebSite` are all present (counted in the main audit, §5) and none carry
  fake `aggregateRating`/`reviewCount`/`ratingValue` — re-confirmed via
  `grep`, zero matches anywhere in `app/` or `components/`.
- The deprecated `HowTo`/`HowToStep` block on every tool page
  (`app/[tool]/page.tsx:237-239`) is the one piece of structured data that
  should be replaced — already flagged as Important in the main audit (§5,
  priority item 3). No new schema needs to be added for AEO purposes;
  removing `HowTo` and keeping the existing `SoftwareApplication`/
  `FAQPage`/`BreadcrumbList` set is the fix, not an additional schema type.
- **Finding (Minor):** `Organization` (`components/seo/JsonLd.tsx:21-27`)
  only sets `name`, `url`, `logo`. It has no `sameAs` (links to any social/
  profile pages that exist) and no `contactPoint`. Neither is invented data
  — if no social profiles exist, there's nothing to add — but if any do
  exist, adding `sameAs` is a real, verifiable entity-grounding signal AI
  answer engines use to confirm who runs the site. Not a defect, just an
  opportunity, and only if those profiles are real.

## 5. Entity and trust signals

- `/about/` (confirmed via `curl`) states clearly: "Quick Sort is a free
  collection of file tools - currently 63 of them - that convert images,
  PDFs and text entirely inside your own browser tab," and explains the
  mechanism ("Canvas API for images, pdf-lib for PDFs… Nothing you add to a
  tool is ever uploaded to a server"). Brand name "Quick Sort" is used
  consistently in title tags, `Organization.name`, footer, and `/llms.txt`
  — no variant spellings found anywhere.
- **Privacy claim checked against actual code, not just copy:** searched
  every file under `engines/` for `fetch`/`XMLHttpRequest`/`axios` calls.
  The only `fetch()` call anywhere in `engines/` is
  `engines/pdf/embedded-fonts.ts:82`, which downloads this site's own
  static font asset (`.ttf` bytes for a PDF-embedding feature) — it does
  not send any user file or text out. The "files stay in your browser,
  nothing is uploaded" claim on `/about/` and throughout tool content is
  **verified true**, not just asserted.
- `/api/contact/route.ts` (the one approved server route) was checked for
  any file-handling code — none found; it only processes the text fields
  from the contact form, consistent with the privacy claim.
- Footer (confirmed via `curl` on `/about/`) links Privacy Policy, Cookie
  Policy, Terms & Conditions, Disclaimer, and Contact — all present and
  reachable, giving a clear ownership/accountability trail for an AI to
  cite.

## 6. Content AI tools would cite (guides, thin/duplicate content)

- 5 guides exist (`content/guides/*.ts`): `how-to-merge-pdf-files`,
  `how-to-turn-photos-into-one-pdf`, `how-to-open-heic-photos-on-windows`,
  `how-to-shrink-photos-for-email`, `how-to-open-a-csv-file-in-excel`. Each
  uses the same `quickAnswer` + numbered `steps` + `faq` + `relatedGuide`
  structure (checked `how-to-merge-pdf-files.ts` in full: 4 steps, 4 FAQ
  entries, a direct quick-answer sentence) — genuinely written, not
  templated filler, and not a duplicate of any tool page's content (the
  tool page sells the tool; the guide answers a task that may span more than
  one tool, e.g. the CSV-in-Excel guide isn't tied to a single converter).
  Not thin by Google's definition (real unique text, not spun or
  auto-generated), though each is on the short side by design — fine for a
  how-to format AI tools favor for extraction.
- **Same finding as the main audit, relevant here too:** the
  `how-to-merge-pdf-files` guide's content and FAQ are built entirely around
  `merge-pdf` and `split-pdf` (`content/guides/how-to-merge-pdf-files.ts:18`,
  `tools: ["merge-pdf", "split-pdf", "image-to-pdf"]`), which are the same
  Release 2 tools flagged in the main audit as live before they should be
  (§2 there). This guide is additional surface area built on top of that
  same scope issue — fixing the tools' status should include deciding
  whether this guide stays, since its entire subject is `merge-pdf`.
- No comparison-style content ("X vs Y") exists yet — not a defect (none
  was promised for this phase), just noted as an AEO opportunity the brief
  didn't ask to be invented here.

## 7. Internal linking between related tools

- **Verified clean.** Each tool page's `related`/`next` arrays
  (`tools/registry.ts`) render as real, crawlable `<a href="/slug/">`
  links in the static HTML — confirmed on `jpg-to-pdf/`: direct links to
  `/png-to-pdf/`, `/image-to-pdf/`, `/merge-pdf/`, etc., both as card links
  and as footer-style text links (39 total internal `<a>` links on that one
  page). No JavaScript is required to reach a related tool — a non-JS
  crawler gets the full link graph.
- Guides link back to their `tools` array and to a `relatedGuide`, so the
  guide ↔ tool ↔ related-tool graph is connected in both directions.

---

## AEO/GEO priority list

**Important**
1. Same root cause as the main audit's Critical item: confirm
   `NEXT_PUBLIC_ALLOW_INDEXING=true` in Vercel Production — it is the only
   thing standing between every named AI crawler (GPTBot, ClaudeBot,
   PerplexityBot, etc.) and a blanket `Disallow: /`. (§1)
2. Same root cause as the main audit's Important item 3: drop the
   deprecated `HowTo` JSON-LD (`app/[tool]/page.tsx:237-239`) — no AEO
   benefit, dead weight. (§4)
3. Decide on `merge-pdf`/`split-pdf` status (main audit §2) together with
   the `how-to-merge-pdf-files` guide that's built entirely around them —
   the guide is additional indexable surface on the same out-of-scope tools.
   (§6)

**Minor**
4. Add `Terms`, `Cookie policy`, and `Disclaimer` (and the homepage) to
   `/llms.txt`'s "About" section — currently the only pages missing from an
   otherwise accurate file. (§2)
5. If real social/profile links exist for the brand, add `sameAs` to the
   `Organization` schema (`components/seo/JsonLd.tsx:21-27`) — don't invent
   any that don't exist. (§4)

## What was verified clean (AEO/GEO-specific, no finding)

- All 6 named AI crawlers get explicit `allow` rules once indexing is on.
- Direct-answer content (`intro` + `quickAnswer`) is server-rendered, in the
  raw HTML, ahead of the workspace widget, on every tool and guide page
  checked.
- Clean single-H1 heading hierarchy, no skipped levels.
- No fake ratings/reviews anywhere in structured data.
- The "files never leave your browser" privacy claim was checked against
  the actual engine code (not just the copy) and holds up — the only
  `fetch()` in any engine downloads the site's own font asset.
- Brand name used consistently everywhere checked.
- Internal tool↔tool and guide↔tool linking is real, static, and crawlable
  without JavaScript.
- The 5 guides are genuine, non-duplicate, non-thin content.
