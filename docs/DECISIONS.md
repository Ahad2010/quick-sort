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
