# Quick Sort - decisions log

Short log of decisions made after docs/PRD.md was written. Newest at the bottom.

- **2026-12-12** - docs/PRD.md mentions Codex and AGENTS.md, but we build with
  Claude Code. The same rules now live in `CLAUDE.md` at the repo root instead
  of `AGENTS.md`.
- **2026-12-12** - The Launch checklist section of docs/PRD.md says "27 launch
  pages", but the Launch sitemap section lists 57 pages with a full
  breakdown. 57 is the correct number and is what we build against.
- **2026-12-12** - Use pnpm as the package manager (docs/PRD.md, Core stack
  table, says pnpm), not npm.
- **2026-12-12** - Added 3 home page hero reference screenshots to
  `docs/assets/refs/`, for layout and spacing ideas only (not colors, fonts,
  text or images):
  - `hero-ref-mindly.png` - calm hero, floating cards under the headline.
  - `hero-ref-synth-era.png` - big headline type, oversized background text.
  - `hero-ref-dribbble-grid.png` - a gallery grid of hero styles for general
    layout ideas.
  Quick Sort's hero still uses our own logo, copy, light theme and the
  docs/PRD.md color tokens (`#D7262B` red, `#1F2427` ink). No dark themes,
  no third-party colors, text or images are copied from these references.
- **2026-12-12** - License exception: the home hero background will use the
  React Bits "MicroSlats" WebGL component (dependency: `ogl`). React Bits
  component code is MIT + Commons Clause, not plain MIT/Apache-2.0/BSD/ISC,
  so this is a named exception to the Tool rules license list in `CLAUDE.md`,
  approved by the owner. `ogl` itself is plain MIT. Reasoning this is low
  risk: Commons Clause only blocks selling a product whose value comes
  mainly from the licensed code, and Quick Sort's value is the converter
  tools, not a decorative hero background, so the clause does not bite here.
  If this ever changes (for example the effect becomes a paid/branded
  feature on its own), re-check the license first.
  The original component source (dark theme, purple default) is staged at
  `docs/assets/refs/react-bits-microslats/` (MicroSlats.jsx, MicroSlats.css)
  for the Home page milestone. It is not wired into the app yet. When built,
  adapt it per the owner's brief:
  - Light theme only: subtle brand red (`#D7262B`) slats on a white/bg
    surface, never the component's dark/purple defaults.
  - Low opacity/contrast so the H1, subtitle and search box stay easy to
    read (contrast checked, not just "looks fine").
  - Home page hero only. Never load `ogl` or this component on tool,
    category, guide or legal pages.
  - Fully static (no animation, no pointer/fluid interaction) when
    `prefers-reduced-motion: reduce` is set.
  - A lighter version on mobile (smaller/fewer slats, or disabled, to protect
    INP/CLS and battery on phones - test real devices before deciding).
  Built on the home page as a temporary "Coming soon" page
  (`components/home/HeroBackground.tsx`, `ComingSoonCard.tsx`): preset
  "swell", red `#D7262B` slats with a brighter red glint color so wave
  crests read as a visible glow and low areas fade to light pink over the
  white background, `prefers-reduced-motion` fully disables it (component
  returns `null`), and a `max-width: 640px` check swaps in fewer/larger
  slats with interactivity turned off on mobile. Verified in a real Chrome
  tab: WebGL2 available, reduced-motion not forcing the static path, and
  the wave visibly rolling across repeated screenshots.
- **2026-12-12** - Tool content is plain typed TypeScript modules
  (`content/tools/{slug}.ts`, see `content/tools/types.ts`) instead of the
  `.mdx` files docs/PRD.md describes, so this phase doesn't need an MDX
  toolchain/dependency yet. Same shape (H1, meta description, how-to-use,
  features, limits, FAQ). Can migrate to real `.mdx` later without touching
  the registry, engines or page template.
- **2026-12-12** - Momentix-Tool converter catalogue (reviewed via a
  read-only shallow clone, not copied): Momentix is mostly a UK tax/date/
  business calculator site; its only real file converters live in
  `lib/converters.ts` + `lib/content/*` + `lib/image/*`. Of those:
  - Reused only the general approach (decode with `createImageBitmap`, draw
    to canvas, re-encode with `canvas.toBlob`) - `engines/image/convert.ts`
    is written fresh, not copied, per the owner's "write new content" rule.
  - Added as new registry entries beyond the original 40 (own clean URLs):
    `jpg-to-avif`, `png-to-avif`, `avif-to-png`, `webp-to-avif`,
    `avif-to-webp`, `favicon-generator` (image to ICO), `case-converter`.
  - Left out, because they overlap a Release 2/3 tool under the Scope Lock:
    `merge-pdf`, `split-pdf`, `image-compressor`, `image-resizer`,
    `compress-image-to-100kb`, `qr-code-generator`, `qr-code-reader`,
    `json-formatter`, `word-counter`.
  - Left out as not a format converter (generator/creator/compare tools):
    `invoice-generator`, `notes-image-maker`, `font-preview-tool`,
    `color-palette-generator`, `text-diff-checker`, `merge-json`.
  - Nothing inspected needed a server - no tool was skipped for that reason.
- **2026-12-12** - AVIF *encoding* is not something a browser `<canvas>` can
  do today: `canvas.toBlob("image/avif")` has no real support in current
  Chrome, Firefox, Edge or Safari (AVIF *decoding*, i.e. opening/displaying
  an AVIF file, is well supported everywhere). `engines/image/convert.ts`
  already feature-detects this (`canEncodeTo`) and the workspace shows a
  plain "your browser can't save this format" message instead of a silent
  failure, so nothing is broken today. But it means `jpg-to-avif`,
  `png-to-avif` and `webp-to-avif` (still `status: "planned"`, not built)
  cannot actually ship on canvas alone. Before building those three: either
  add a WASM AVIF encoder (`@jsquash/avif`, Apache-2.0, wraps libavif - a
  real added dependency and bundle cost) or drop those three and keep only
  `avif-to-png` / `avif-to-webp` (decode-only, which canvas handles fine).
  Owner decision needed before that batch.
- **2026-12-12** - Owner's fuller tool list (pasted 2026-12-12): checked
  against the existing registry, duplicates skipped. New Release-1 entries
  added, all `status: "planned"` (not built yet): `image-converter` (a
  format-agnostic converter: detect the real file type, offer a dropdown of
  valid output formats - a new tool, not one of the original 40), `gif-to-png`,
  `gif-to-jpg`, `jpg-to-bmp`, `png-to-bmp`, `image-to-base64`,
  `base64-to-image`, `xml-to-json`, `json-to-xml`, `yaml-to-json`,
  `json-to-yaml`. The Phase 2 list in that message (Merge/Split/Crop PDF,
  Photo Editor, Word/Character Counter, QR/Barcode, Password/Hash/UUID/JWT,
  etc.) is Release 2/3 under the Scope Lock and was deliberately **not**
  added to the registry - it's a backlog reference only.
  Feasibility notes from that check:
  - **BMP output** (`jpg-to-bmp`, `png-to-bmp`): no browser can encode BMP
    via `canvas.toBlob` either, same as AVIF above. Unlike AVIF, BMP is a
    simple uncompressed format we can hand-write from the canvas's raw pixel
    data ourselves (no extra dependency, no license question) - just needs
    a small custom encoder, not `convertImage`'s canvas path.
  - **GIF input** (`gif-to-png`, `gif-to-jpg`): `createImageBitmap` can
    decode a GIF, but only ever reads its first frame. Fine for a static
    GIF; an animated one silently loses its animation. The tool's content
    must say this plainly, not hide it.
  - **Convert Image to 300 DPI**: canvas has no concept of DPI, so this
    isn't a `convertImage` job - it means writing/patching the DPI metadata
    chunk directly in the output bytes (JFIF density field for JPG, `pHYs`
    chunk for PNG). Fully doable in the browser, just its own small encoder,
    not the shared image-convert engine.
  - **Image to/from Base64**: no library needed - `FileReader.readAsDataURL`
    and a data-URL fetch/decode cover both directions.
  - **XML/YAML to/from JSON**: fully client-side. Needs small parser
    dependencies not yet installed - `fast-xml-parser` (MIT) or the native
    `DOMParser`/`XMLSerializer` for XML, `js-yaml` (MIT) for YAML.
  - Nothing in this list needs a server; nothing was skipped for that reason.
  - The `image-converter` auto-detect tool (sniff real file type from
    content, searchable "Convert to" dropdown limited to valid targets, each
    file able to pick its own output format) is a real UI feature, not a
    config-only addition like the other entries above - it changes how a
    workspace picks its target format for every image pair tool. Registered
    as `planned`; not built as part of the first 3 tools.
- **2026-12-12** - Added a smaller, scoped version of that auto-detect idea
  to the shared `ConverterWorkspace` right away (owner asked for this
  specifically, separate from the `image-converter` tool above): a
  "Convert to" dropdown (JPG, PNG, WEBP, PDF) plus real content-sniffed
  format detection (`engines/image/convert.ts`'s `detectRealFormat`, reads
  the file's first bytes - PNG/JPG/GIF/BMP signatures, the WEBP RIFF
  container, the PDF `%PDF` header - not the file name or MIME type) shown
  per file. Each of the 3 tool pages keeps its own fixed `from` validation
  and messaging unchanged (so nothing about the existing 3 tools' behavior
  changes by default); the dropdown is purely additive and defaults to the
  page's own `to` format. Picking "PDF" uses a new, small
  `engines/pdf/images-to-pdf.ts` (built on `pdf-lib`, already an approved
  stack library): normalizes the image to PNG with the existing canvas
  engine, then embeds it as a single-page PDF - reused, not duplicated,
  logic.
- **2026-12-12** - `playwright.config.ts`'s `webServer` originally ran
  `next start`, which fails outright on this project because
  `output: "export"` has no server to start ("next start does not work
  with output: export"). Fixed by serving the static `out/` folder instead
  (`pnpm build && pnpm exec serve -l 3100 out`, `serve` added as a small
  devDependency). Also fixed the e2e spec itself, which had never actually
  been run before Chromium finished installing: it waited for a "Ready:"
  label that the workspace never shows before conversion, and it tried to
  catch the browser `download` event on the Convert button's click instead
  of the Download link's click that follows it once conversion succeeds.
  All 6 tests (3 tools x real-conversion + wrong-file-type) now pass against
  a real Chromium, with `sharp` confirming the downloaded file's true
  format, width and height.
- **2026-12-12** - Added an optional `comparisonTable` field to
  `content/tools/types.ts` (caption + columns + rows) and a matching table
  section in `app/[tool]/page.tsx`, shown only when a tool's content
  includes one - not every tool needs this, per the owner's "table ho na
  ho, jo optimize lage" note. All 3 built tools got a short, factual
  before/after table (format support, compression, typical use) - no
  invented numbers, same "no fake data" rule as the rest of the content.
- **2026-12-12** - Tool content in `content/tools/*.ts` is a short
  placeholder for now (enough to prove the page template), not the
  500-700 word, 5-7 FAQ content docs/PRD.md's Tool page template asks for.
  Full content is written after the tools themselves are built and working,
  tool by tool, so content is never written against a workspace that still
  changes. Also removed specific, untested performance claims from the
  placeholder content (`png-to-jpg`'s "much smaller file", `jpg-to-webp`'s
  "noticeably smaller"/"25-35% smaller") per CLAUDE.md's "no fake data"
  rule - we haven't measured our own output sizes, so content only states
  format facts (lossy vs. lossless, browser support) instead of unverified
  numbers.
- **2026-12-12** - Added `docs/CONTENT-BLUEPRINT.md`: the content structure
  we write converter page content against (quick answer box, exactly 3 "how
  to use" steps, a 500-700 word / 5-9 H2 guide section, 5-6 FAQs at 30-50
  words each, no byline/methodology/blog-guides block for now), adapted from
  a blueprint of section order and lengths measured off a reference site -
  structure only, no copied sentences, our own file paths and limits
  (3 files/50 MB). Extended `content/tools/types.ts`
  (`ToolContent.quickAnswer`, `ToolContent.guideSections`) and
  `app/[tool]/page.tsx` (renders the quick-answer box and guide sections,
  added FAQPage JSON-LD alongside the existing WebSite/BreadcrumbList/
  SoftwareApplication schema) to support it.
  `png-to-jpg` got the full treatment first, as asked: quickAnswer 55
  words, 7 guide sections totalling 645 words, 6 FAQs (30-37 words each),
  howTo trimmed to exactly 3 steps - verified by counting words
  programmatically, not by eye. Screenshots at 1440px and 375px confirmed
  no sideways scroll and a readable layout (including the comparison table,
  which already had `overflow-x-auto`).
  `jpg-to-png` and `jpg-to-webp` only got the minimum needed to satisfy the
  now-required `quickAnswer`/`guideSections` fields and keep the build
  green (short, honest placeholder guide text, explicitly marked as
  "placeholder" in the file, FAQs expanded to 5) - not the full blueprint
  treatment. Waiting for the owner's OK on `png-to-jpg` before giving them
  the same full pass.
- **2026-12-12** - Owner asked (mid-session) to build the header and footer
  now, instead of waiting for their own later milestone as CLAUDE.md
  originally said - explicit scope change, confirmed by the owner's
  follow-up: "Header, menu, footer and the new page structure on
  /png-to-jpg/ first... show screenshots and wait for OK", "Menu and
  footer must link only to working tools."
  Built `components/layout/Header.tsx` (sticky, logo + nav, 76px desktop /
  64px mobile per CLAUDE.md, a Motion-animated mobile menu respecting
  `useReducedMotion`) and `components/layout/Footer.tsx` (logo/tagline,
  a "Tools" column, copyright line), wired into `app/layout.tsx`. Both
  read `publishedTools()` from `tools/registry.ts` directly instead of a
  hand-written link list, so the nav can never point at a tool that isn't
  really published - it updates itself as tools go live. No mega menu,
  category hubs, search or mobile drawer yet (those still don't exist as
  pages), and no company/legal links (about/privacy/terms aren't built) -
  a dead link would fail the "menu must link only to working tools" rule,
  so they're left out rather than stubbed.
  Verified: typecheck, lint, 16 unit tests, 6 Playwright e2e tests and the
  static build all still pass with the new layout. Screenshots at 1440px
  and 375px (including the mobile menu open and the footer) show no
  sideways scroll and the existing /png-to-jpg/ content blueprint section
  unaffected. Waiting for the owner's OK before starting the first batch
  of 5 tools.
- **2026-12-12** - Contact page: pill (fully rounded) buttons on the "Send
  message" submit button and the email link, per an owner reference
  screenshot of a rounded "Book Free Call" button. This is an explicit,
  owner-approved deviation from CLAUDE.md's documented "10-12 px radius"
  button rule, scoped to the Contact page only (as asked) - every other
  button on the site keeps the standard 10-12px radius.
  Also added a Contact-page-only sticky two-column FAQ
  (`components/contact/ContactFaq.tsx`): a "FAQ" pill badge and "Contact
  Questions" heading stay sticky in the left column while a right-column
  accordion (one answer open at a time, +/- icon toggle) scrolls past it,
  recolored into Quick Sort's own light tokens (not the dark reference the
  owner showed). Every other page keeps its existing plain, single-open
  `FaqAccordion` - this sticky layout is Contact-only, by the owner's own
  instruction.
- **2026-12-12** - Added a small playful "drag these tiles" banner to the
  Contact page (`components/contact/ContactFallingWords.tsx`): short
  phrases about Quick Sort (no login, no upload, 100% in your browser,
  totally free...) fall in and can be dragged, built directly on
  `matter-js` (MIT licensed, a real new dependency). This is a fresh,
  from-scratch implementation of the "falling draggable text" idea the
  owner asked for (a React Bits "FallingText" integration prompt was
  pasted in full) rather than an adaptation of that component's exact
  source, since that source wasn't available to vendor byte-for-byte at
  build time - writing it fresh on `matter-js` directly also sidesteps the
  MicroSlats-style Commons Clause question entirely (no React Bits code is
  used here). Fully static (plain wrapped pills, no physics, no drag) when
  `prefers-reduced-motion: reduce` is set. Home-page-hero-only rule in
  CLAUDE.md is unaffected - this only ever renders on `/contact/`.
  Fixed one real bug while building this: the physics world initially had
  a top "ceiling" wall meant to keep dragged tiles from flying off-screen,
  but every tile starts well above the visible box and has to fall down
  *through* that space to land in it - so the tiles collided with their
  own ceiling and froze a few dozen pixels above the box, never visible.
  Removed the ceiling (floor + tall side walls only); verified with a
  single Playwright session reading each tile's transform at several
  points in time (not just comparing separate page loads, which hid the
  bug behind normal per-load randomness).
- **2026-12-12** - License exception: added the React Bits "HoldButton"
  component (JS + CSS variant, dependency: none beyond React itself) to
  replace every plain `<a download>` button with a "hold to download"
  interaction across all converter tools and the Contact page's PDF
  downloads, per the owner's request and pasted component source. Same
  named exception as MicroSlats in CLAUDE.md's Tool rules license list
  (React Bits code is MIT + Commons Clause, not plain MIT/Apache-2.0/BSD/
  ISC) - approved by the owner, low risk for the same reason as MicroSlats:
  Quick Sort's value is the converter tools, not a button's hold
  animation. Vendored (not rewritten) at
  `components/tools/converter/hold-button/HoldButton.tsx` (converted to
  TypeScript) and `HoldButton.css` (unchanged), wrapped by
  `components/tools/converter/HoldDownloadButton.tsx` which themes it with
  Quick Sort's own red fill instead of the component's purple default and
  triggers the real file download (a hidden `<a download>`) only once the
  hold completes - a quick click no longer downloads anything by itself,
  verified in a real browser (quick click: no download; holding past the
  900ms threshold: download fires).
- **2026-12-12** - Fixed the "no loading ring" bug the owner reported on
  Markdown to PDF (and, on inspection, on Text to PDF and the images-to-PDF
  tools too): those three workspaces never had the blurred
  percent-ring loading overlay CLAUDE.md's Workspace flow section asks
  for - they only swapped the button's own label to "Converting...". The
  image-based converters already had this overlay, so it was pulled out
  into one shared `components/tools/converter/ProgressOverlay.tsx`
  (`ProgressRing`, `ProgressOverlay`, `useFakeProgress` for a single
  whole-file task with no real step count, and `ensureMinDuration` so even
  a near-instant one-file conversion still shows the overlay for a short,
  honest moment instead of flashing) and wired into all four converter
  workspaces, so every converter tool now shows the same ring, title,
  progress bar and (where cancellable) Cancel button.
- **2026-12-12** - Scope Lock override (owner decision): CLAUDE.md's Scope
  Lock forbids any Release 3 tool (image edit / text / QR / barcode) in
  this phase, "even if a sample prompt... mentions one of those tools."
  The owner explicitly asked to build QR Code Generator, QR Code Reader
  and a Font Maker (font preview) tool anyway, acknowledging the Scope
  Lock conflict directly ("koi issue nhi"). These three are added to
  `tools/registry.ts` as Release 3, `status: "published"` once built,
  outside the normal Release 1 build order - the rest of the Scope Lock
  (no Merge/Split/Compress/Sign PDF, no Momentix "Create & Design" tools
  beyond the Font Maker the owner specifically named) still stands.
  New dependencies, both allowed by CLAUDE.md's license list: `qrcode`
  (MIT) for the generator, `jsqr` (Apache-2.0) for the reader - both
  run fully client-side, same as every other tool (no camera upload, no
  server). The Font Maker needs no new dependency: it uses the browser's
  built-in FontFace API to preview an uploaded font file locally.
- **2026-12-13** - Second Scope Lock override (owner decision): CLAUDE.md's
  Scope Lock names Merge PDF, Split PDF and Compress/Image Compressor as
  Release 2 tools that must not be built in this phase, "even if a sample
  prompt... mentions one of those tools." The owner asked for a 5-group
  converter build-out and explicitly put Merge PDF, Split PDF and Image
  Compressor in it as "Group 2" - flagged back to the owner via
  AskUserQuestion given the direct conflict with this rule, and the owner
  confirmed: override the Scope Lock for these three only, build them
  last (after Groups 1, 3, 4 and 5), and note it here. All three are
  added to `tools/registry.ts` as Release 2, `status: "published"` once
  built. The rest of the Scope Lock still stands: no Rotate/Sign PDF, no
  Release 3 tool beyond what the first override above already named.
  Merge PDF and Split PDF use the existing `pdf-lib` (MIT, already a
  dependency). Image Compressor needs no new dependency either - it
  re-encodes through canvas at a lower JPG/WEBP quality, the same
  mechanism every other image converter here already uses.
- **2026-12-13** - New home page (owner request: replace the old intro +
  pendulum hero and the red MicroSlats background with a new, premium home
  page; preloader left for later). Decisions:
  - MicroSlats and its `ogl` dependency are removed from the project
    entirely (the owner found the red background too loud). The old
    `components/home/intro/*`, `HeroBackground`, `ComingSoonCard` and
    `lib/logoMarkVisibility.ts` are deleted; the header logo is a plain
    image again.
  - The owner supplied and approved these React Bits components for the
    home page: CircularText, RotatingText, InfiniteMenu (MIT + Commons
    Clause, same reasoning as the earlier MicroSlats exception: we use them
    as decoration inside our own site, we don't sell them). They're ported
    to TypeScript in `components/home/` with notes at the top of each
    file. InfiniteMenu's tiles are our own artwork, painted on a canvas from
    the design tokens for each published tool (no stock photos, no
    external image requests), and the front tile links to that tool.
  - FadeContent and ScrollReveal (also owner-supplied) depend on GSAP.
    GSAP's license is not MIT/Apache/BSD/ISC, so instead of adding it we
    rebuilt the effects we use (fade / focus / develop, and per-word
    unblur + fill + tilt on scroll) on Motion, which is already in the
    bundle. If the owner later wants GSAP itself, that needs a separate
    license approval.

## 2026-12-13: Home page round 2 (owner feedback)

- **TextLoop (React Bits, MIT + Commons Clause)** - owner pasted it and asked to use it for the format strip. Ported to TypeScript in `components/home/text-loop/` without GSAP (rAF loop + plain easing). Home page only, like the other React Bits ports.
- **Elastic lettering** - the owner asked for React Bits Pro "Elastic Lettering". That needs a paid licence key and the Pro registry, which we don't have, so `components/home/elastic/ElasticLetters.tsx` is our own build on Motion (no Pro code used).
- **Tool sphere loading** - tiles are now canvases drawn straight into the WebGL atlas (no PNG encode/decode), the engine chunk is prefetched on idle, and a placeholder shows until the first frame. It went from several seconds of empty space to about 1 s.
- **Image editor flip** - flip was applied to the export but not the preview, so the buttons looked broken. The cropper now gets the same flip transform as the export.

## 2026-12-13: Launch setup (owner request)

- **Domain:** https://quicksort.site (config/site.ts; `NEXT_PUBLIC_SITE_URL` can override it). Canonicals, Open Graph, JSON-LD, sitemap.xml, robots.txt and llms.txt all use it.
- **Indexing switch:** pages stay `noindex` and robots.txt says `Disallow: /` until `NEXT_PUBLIC_ALLOW_INDEXING=true` is set in Vercel on launch day.
- **Contact form via Resend:** the owner asked for form messages to arrive by email. That needs a server, so `output: "export"` is dropped and one route, `/api/contact`, calls the Resend REST API with `fetch` (no new library). It validates input, has a honeypot and a per-IP rate limit, logs nothing, and falls back to a mailto: link if it isn't configured. Env vars are listed in `.env.example`. The privacy policy now says what the form sends.
- **Closing CTA on tool pages:** the home page's "Ready to ___ your files?" band (RotatingText + CircularText) now sits above the footer on every tool page and /tools/, as the owner asked. CLAUDE.md's named exception is updated to match.
- **Footer:** now dark (ink), with the grab-and-stretch "Quick Sort" wordmark (own Motion build) above the legal bar, as in the owner's "Automate Rise" reference, in our colours.
- **Schema:** tool pages: BreadcrumbList (Home > Tools > tool), SoftwareApplication (free offer), HowTo (the 3 real steps), FAQPage (the real FAQ). Home: WebSite, Organization, FAQPage. /tools/: BreadcrumbList + ItemList of published tools. About/Contact: BreadcrumbList + Organization. All URLs absolute.

## 2026-12-13: Cookie banner and share images (owner request)

- **Cookie banner** (`components/consent/`): Accept all / Reject all as equal buttons, plus Customize with switches for Analytics and Advertising. The choice is kept in localStorage for 12 months and can be reopened from "Cookie settings" in the footer. Google Consent Mode v2 defaults are set in `<head>` before anything else ("denied" until the visitor agrees), so AdSense will respect the choice once it is added. Note: for EEA/UK ad traffic Google asks for a Google-certified CMP; when AdSense is approved, turn on AdSense's own "Privacy & messaging" consent message (or a certified CMP) and keep this banner for everything else.
- **Open Graph images** (`app/opengraph-image.tsx`, `app/[tool]/opengraph-image.tsx`): 1200x630 cards rendered at build with next/og, in the token colours, with each tool's real name and intro in its category colour. Fonts come from `@fontsource/plus-jakarta-sans` (OFL-1.1, same family of font packages already used). Twitter cards are `summary_large_image`.

## 2026-12-14: Allow every AI crawler, training included (owner decision)

- **The question:** once indexing goes live, should `robots.txt` block the AI crawlers that train on web content (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended), or allow them like the search/answer bots (OAI-SearchBot, ChatGPT-User, Claude-User, Claude-SearchBot, PerplexityBot, Perplexity-User, Bingbot, Applebot)?
- **Decision:** allow all of them. The owner chose not to opt out of AI training. `app/robots.ts` gives every named bot - search/answer and training alike - the same `allow: "/", disallow: "/api/"` rule, applied only once `NEXT_PUBLIC_ALLOW_INDEXING` is on; `noindex` itself is untouched until the owner says go live.
- **Who's named, and why:** each crawler was added only after checking that vendor's own current documentation for the exact token and what it's used for (sources are listed in the `app/robots.ts` comment and in `docs/PROGRESS.md`'s 2026-12-14 entries):
  - Search/answer group: OAI-SearchBot, ChatGPT-User (OpenAI); Claude-User, Claude-SearchBot (Anthropic); PerplexityBot, Perplexity-User (Perplexity); Googlebot, GoogleOther (Google); Bingbot (Microsoft); Applebot (Apple); Amzn-SearchBot, Amzn-User (Amazon); MistralAI-User (Mistral); DuckAssistBot (DuckDuckGo).
  - Training group: GPTBot (OpenAI); ClaudeBot (Anthropic); Google-Extended (Google); Applebot-Extended (Apple); Meta-ExternalAgent (Meta); MistralAI-Training (Mistral); CCBot (Common Crawl); Amazonbot (Amazon).
  - **xAI/Grok left unnamed:** no official crawler-name documentation could be found for it as of this check, so it isn't listed either way - it still gets the general `"*"` allow rule like any other bot nobody has named, the same treatment every unlisted crawler already gets.
- Nothing except `/api/` is blocked for any of them. The general `User-agent: *` rule stays the catch-all for everything not named above.

## 2026-12-20: SEO/AEO audit fixes (owner-approved, docs/SEO-AUDIT.md)

- **Indexing is now safe-by-default.** `config/site.ts`'s `ALLOW_INDEXING`
  used to default to blocked (`=== "true"`), so a missing or misspelled
  `NEXT_PUBLIC_ALLOW_INDEXING` on Vercel would silently noindex the whole
  site. The owner decided the safe default should be the opposite: indexing
  is now ON unless `NEXT_PUBLIC_ALLOW_INDEXING` is explicitly set to the
  literal string `"false"` (`!== "false"`). Set that env var to `"false"`
  only for a deploy that must stay out of search (e.g. a preview branch).
- **Named AI/answer-engine and training bots (app/robots.ts) are always
  allowed**, independent of the indexing switch above. Previously, turning
  general indexing off also silently blocked GPTBot, ClaudeBot,
  PerplexityBot and every other bot named in the 2026-12-14 decision above
  via the same blanket `Disallow: /`. Now the named-bot `allow` rules are
  unconditional, and only the general `"*"` rule follows `ALLOW_INDEXING`.
- **Merge PDF, Split PDF and Image Compressor stay published.** These are
  Release 2 tools (`tools/registry.ts`) that went live ahead of the Scope
  Lock in CLAUDE.md. Audited and found fully built (real engine, real
  content, no placeholder) and working, so the owner chose to keep them
  published rather than revert them to `"planned"`. The Scope Lock section
  of CLAUDE.md is updated to name this exception. All tool counts (home
  page, category hubs, footer, `/tools/`, sitemap.xml, `/llms.txt`) are
  computed from `publishedTools()` at build time, so they already include
  these 3 and already agreed before and after this decision - no count
  needed to change.
- **Dropped the `HowTo`/`HowToStep` JSON-LD block** from every tool page
  (`app/[tool]/page.tsx`). Google retired `HowTo` rich results in September
  2023; the block had no SEO/AEO value left and was pure dead weight. The
  visible "How do you use…" accordion on the page (`HowToAccordion`,
  still backed by `content.howTo`) is unchanged - only the structured-data
  block was removed. The page's remaining schema (`BreadcrumbList`,
  `SoftwareApplication`, `FAQPage`) is unchanged and is the correct set per
  the audit; no replacement type was added, and no rating/review data was
  added anywhere.
- **`/llms.txt`'s "About" section now lists every company/legal page.** It
  was missing the homepage, Terms, Cookie Policy and Disclaimer (present in
  `sitemap.xml` and on the site, just not in this file). Added all four
  (`app/llms.txt/route.ts`).
- **Sitemap and URL format:** audited and found already correct - every
  page in `app/sitemap.ts` matches a real, 200-status page, in the same
  trailing-slash format as every canonical, `og:url` and JSON-LD `url`
  field site-wide. No change was needed there.
- **2026-12-25** - Owner approved keeping `heic2any` (MIT) although its bundle
  contains libheif 1.10.0 and libde265, both LGPL-3.0-or-later, outside the
  allowed-licence list. Condition: credit both with licence and source links on
  `/licenses/` (linked from the footer). Applies to these two libraries only.

- **2026-12-26** - Owner asked for four more tools: `excel-to-pdf`,
  `word-to-pdf`, `text-diff-checker` and `favicon-maker`, each with a
  supporting guide, shown first on the home page with a "New" badge. This is a
  further Scope Lock exception. Excel and Word to PDF were listed as server
  features in docs/PRD.md; these versions run in the browser and rebuild the
  layout from the content, so the pages state what is not kept. New libraries:
  `mammoth` (BSD-2-Clause) and `diff` (BSD-3-Clause). "favicon generator" is
  now an alias of Favicon Maker rather than Image to ICO.
