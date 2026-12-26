# Quick Sort - Release 1 progress

One line per tool. Status moves: planned -> in progress -> done -> tested
(or problem, with a note, if it gets stuck). Keep this current so work can
pick up again after a break or a usage limit. Full list and phase order
below are the owner's canonical list (given 2026-12-12), saved here and
mirrored into `tools/registry.ts` (status: planned/published). Work
proceeds in groups of 5, in phase order (CLAUDE.md, "Release 1 build
order", as updated by the owner's instruction to build tools first and
leave header/footer for later).

## How to read this file

- **tested**: built, and verified with a real sample file in a real
  browser (upload -> convert -> download -> the downloaded file checked
  for the correct format/size), per `docs/TEST-REPORT.md`.
- **done**: built (registry + content + reuses the shared engine/workspace)
  but not yet run through the full test pass below.
- **planned**: not started - registry entry exists (`status: "planned"`),
  no content file, no page.
- **problem**: stuck - see the note for why, and the related entry in
  `docs/DECISIONS.md`.
- **skip (reason)**: cannot be done honestly with a free, in-browser,
  properly licensed library - not published, not faked. See the note.

## Phase 1A: Image (28 tools)

| # | Tool | URL | Status | Notes |
| --- | --- | --- | --- | --- |
| 1 | Image Converter | /image-converter/ | tested | new `AnyImageConverterWorkspace` (any image format in, detected from bytes, not a fixed `from`) + `any-image-convert` engine kind; Playwright-verified detect -> convert -> hold-to-download |
| 2 | JPG to PNG | /jpg-to-png/ | tested | full content blueprint applied; Playwright + sharp verified |
| 3 | PNG to JPG | /png-to-jpg/ | tested | full content blueprint applied; Playwright + sharp verified |
| 4 | JPG to WEBP | /jpg-to-webp/ | tested | full content blueprint applied (placeholder guide text replaced); Playwright + sharp verified |
| 5 | WEBP to JPG | /webp-to-jpg/ | tested | group 1, full content blueprint applied |
| 6 | PNG to WEBP | /png-to-webp/ | tested | group 1, full content blueprint applied |
| 7 | WEBP to PNG | /webp-to-png/ | tested | group 1, full content blueprint applied |
| 8 | SVG to PNG | /svg-to-png/ | tested | group 2 - added SVG decode support to the shared engine (rasterized via an `<img>` element, since `createImageBitmap(file)` can't read SVG directly in every browser); a "paste SVG code" box was also added for this tool, not just file upload |
| 9 | SVG to JPG | /svg-to-jpg/ | tested | group 2, same SVG decode support and paste-code box as SVG to PNG |
| 10 | HEIC to JPG | /heic-to-jpg/ | tested | `heic2any` (MIT, no runtime deps) added; `engines/image/heic-convert.ts` + `HeicConverterWorkspace`; verified with a real downloaded HEIC sample (ISO Media / HEIF Image, confirmed via `file`) converting to a real JPG in a real browser |
| 11 | HEIC to PNG | /heic-to-png/ | tested | same engine/workspace, PNG output, verified the same way |
| 12 | BMP to JPG | /bmp-to-jpg/ | tested | group 2 - BMP decode confirmed working via `createImageBitmap(file)` directly, no engine change needed |
| 13 | AVIF to JPG | /avif-to-jpg/ | tested | group 1, full content blueprint applied |
| 14 | AVIF to PNG | /avif-to-png/ | tested | group 2, full content blueprint applied |
| 15 | JPG to AVIF | /jpg-to-avif/ | skip (AVIF encode not supported) | confirmed via a real browser test: `canvas.toBlob(..., "image/avif")` silently falls back to PNG in Chromium - needs `@jsquash/avif` (Apache-2.0, WASM) added as a new dependency before this can really work; not built or published until that's in and tested |
| 16 | PNG to AVIF | /png-to-avif/ | skip (AVIF encode not supported) | same AVIF-encode blocker as above |
| 17 | WEBP to AVIF | /webp-to-avif/ | skip (AVIF encode not supported) | same AVIF-encode blocker as above |
| 18 | AVIF to WEBP | /avif-to-webp/ | tested | group 2, full content blueprint applied |
| 19 | GIF to PNG | /gif-to-png/ | tested | group 1, full content blueprint applied; only the first frame of an animated GIF converts (documented on the page) |
| 20 | GIF to JPG | /gif-to-jpg/ | tested | group 3, full content blueprint applied; Playwright + sharp verified |
| 21 | JPG to BMP | /jpg-to-bmp/ | tested | added a small hand-written 24-bit BMP encoder in `engines/image/convert.ts` (`encodeBmp`, reads canvas pixel data directly, no dependency) since `canvas.toBlob` can't produce real BMP - verified the downloaded file starts with the real "BM" BMP magic bytes, not a disguised PNG |
| 22 | PNG to BMP | /png-to-bmp/ | tested | same BMP encoder, verified the same way |
| 23 | Image to ICO | /image-to-ico/ | tested | group 3, hand-written ICO encoder (16/32/48px, verified with PIL); full content blueprint applied |
| 24 | Image to Base64 | /image-to-base64/ | tested | group 3, `FileReader.readAsDataURL`; full content blueprint applied |
| 25 | Base64 to Image | /base64-to-image/ | tested | group 3, decodes data URI or raw base64; full content blueprint applied |
| 26 | Convert to 300 DPI | /convert-image-to-300-dpi/ | tested | group 3, hand-written PNG `pHYs` chunk patch (verified with sharp, pixels byte-identical); full content blueprint applied |
| 27 | HTML to Image | /html-to-image/ | tested | `html2canvas` (MIT), `engines/image/html-to-image.ts`; verified by rendering real HTML (colored background, border, heading) and confirming the captured PNG visually matches it |
| 28 | Image to Text (OCR) | /image-to-text/ | tested | `tesseract.js` (Apache-2.0), `engines/image/ocr.ts`; verified with a generated image reading "HELLO WORLD" - OCR output matched exactly |

## Phase 1B: PDF (11 tools)

| # | Tool | URL | Status | Notes |
| --- | --- | --- | --- | --- |
| 1 | JPG to PDF | /jpg-to-pdf/ | planned | `engines/pdf/images-to-pdf.ts` (pdf-lib) already exists and is reused by the converter workspace's "Convert to PDF" option - needs its own registry/content pass |
| 2 | PNG to PDF | /png-to-pdf/ | planned | same engine as above |
| 3 | Image to PDF | /image-to-pdf/ | planned | same engine, accepts any image format |
| 4 | Text to PDF | /text-to-pdf/ | tested | Rebuilt as a Word-like rich editor (owner request) - see the dedicated changelog entry below |
| 5 | Markdown to PDF | /markdown-to-pdf/ | planned | needs `marked` (MIT) + jsPDF |
| 6 | HTML to PDF | /html-to-pdf/ | tested | DOM-text extraction (`engines/pdf/html-to-pdf.ts`) reusing the existing `textToPdf` engine - text content only, no CSS/layout |
| 7 | PDF to JPG | /pdf-to-jpg/ | tested | `pdfjs-dist` renders each page to canvas (`engines/pdf/pdf-to-image.ts`), shared `PdfToImageWorkspace`, ZIP for multi-page |
| 8 | PDF to PNG | /pdf-to-png/ | tested | same engine/workspace as above, PNG format |
| 9 | PDF to Text | /pdf-to-text/ | tested | `pdfjs-dist` text extraction (`engines/pdf/pdf-to-text.ts`), text PDFs only |
| 10 | PDF to HTML | /pdf-to-html/ | tested | `pdfjs-dist` text extraction wrapped in simple escaped HTML (`engines/pdf/pdf-to-html.ts`) |
| 11 | PDF to Markdown | /pdf-to-markdown/ | tested | `pdfjs-dist` text extraction wrapped per-page in Markdown (`engines/pdf/pdf-to-markdown.ts`) |

## Phase 1C: Document and data (13 tools)

| # | Tool | URL | Status | Notes |
| --- | --- | --- | --- | --- |
| 1 | CSV to Excel | /csv-to-excel/ | tested | `papaparse` + `xlsx` (`engines/data/spreadsheet.ts`), `SpreadsheetFileWorkspace`; verified a real .csv -> real .xlsx with correct "PK" zip header |
| 2 | Excel to CSV | /excel-to-csv/ | tested | `xlsx`, same workspace; verified a real .xlsx -> .csv with the right rows |
| 3 | JSON to CSV | /json-to-csv/ | tested | `papaparse` (`engines/text/csv-json.ts`), `TextConvertWorkspace`; verified round-trip |
| 4 | CSV to JSON | /csv-to-json/ | tested | `papaparse`, same workspace; verified round-trip |
| 5 | Excel to JSON | /excel-to-json/ | tested | `xlsx`, `SpreadsheetFileWorkspace`; verified a real .xlsx -> JSON with the right rows |
| 6 | Markdown to HTML | /markdown-to-html/ | tested | `marked` (`engines/text/markdown-html.ts`), `TextConvertWorkspace`; verified real Markdown -> HTML |
| 7 | TXT to HTML | /txt-to-html/ | tested | plain TypeScript (`engines/text/txt-html.ts`), no library |
| 8 | HTML to TXT | /html-to-txt/ | tested | `DOMParser` (shared `engines/text/html-text-extract.ts`, also reused by HTML to PDF), no library |
| 9 | Text to Word | /text-to-word/ | tested | `docx` (MIT), extended `TextToPdfWorkspace` with a "word" kind; verified the downloaded .docx's `word/document.xml` contains the real paragraph text |
| 10 | XML to JSON | /xml-to-json/ | tested | `fast-xml-parser` (`engines/text/xml-json.ts`), `TextConvertWorkspace`; verified round-trip |
| 11 | JSON to XML | /json-to-xml/ | tested | `fast-xml-parser`, same workspace; verified round-trip |
| 12 | YAML to JSON | /yaml-to-json/ | tested | `js-yaml` (`engines/text/yaml-json.ts`); verified round-trip |
| 13 | JSON to YAML | /json-to-yaml/ | tested | `js-yaml`; verified round-trip |

## Phase 1D: Utilities (6 tools)

| # | Tool | URL | Status | Notes |
| --- | --- | --- | --- | --- |
| 1 | Base64 Encoder/Decoder | /base64-encoder-decoder/ | planned | native, no library |
| 2 | URL Encoder/Decoder | /url-encoder-decoder/ | planned | native, no library |
| 3 | Color Converter | /color-converter/ | planned | plain TypeScript |
| 4 | Unit Converter | /unit-converter/ | planned | plain TypeScript |
| 5 | Timestamp Converter | /timestamp-converter/ | planned | native Date API |
| 6 | Case Converter | /case-converter/ | tested | plain TypeScript, 8 cases, verified via Playwright screenshot |

## Release 3 tools built ahead of schedule (owner Scope Lock override, 2026-12-12)

See docs/DECISIONS.md for the override note. Not part of the normal Release 1
build order above - added because the owner explicitly asked for them.

| # | Tool | URL | Status | Notes |
| --- | --- | --- | --- | --- |
| 1 | QR Code Generator | /qr-code-generator/ | tested | `qrcode` (MIT); PNG+SVG hold-to-download verified |
| 2 | QR Code Reader | /qr-code-reader/ | tested | `jsqr` (Apache-2.0); verified full round trip (generate -> download -> re-upload -> decode matches) |
| 3 | Font Maker | /font-maker/ | tested | no library, browser FontFace API; verified with a real .ttf upload |

## Phase 2 (reference only - do not build now)

Kept here as the owner's full list, for registry/menu-hiding reference. Not
in `tools/registry.ts` yet. Scope-locked out of this phase by CLAUDE.md.

- **PDF:** Merge, Split, Organize, Remove Pages, Extract Pages, Rotate,
  Crop, Page Numbers, Header and Footer, Watermark, Add Text and Shapes,
  Annotate, Sign, Fill Forms, Create Forms, Create PDF, Extract Images,
  Edit Metadata, Bookmarks, Bates Numbering, Flatten, Redact, Compress,
  Protect and Unlock (known password), OCR PDF, Scan to PDF
- **Image:** Crop, Resize, Rotate and Flip, Photo Editor, Add Text,
  Filters, Compress, Border and Round Corners, Watermark, Transparent
  Background, Color Picker, EXIF Viewer and Remover, Compare Slider,
  Collage, Passport Photo
- **Other:** Word Counter, Character Counter, JSON Formatter, Text Diff,
  QR Generator, QR Reader, Barcode, Password, Hash, UUID, JWT, Regex Tester

## Rules for this build phase (owner's instructions, kept here so they
survive a break or a new session)

- Work in groups of 5, in phase order (1A image first, then 1B PDF, 1C
  document/data, 1D utilities). Reuse the shared engine, components and
  page template - never duplicate processing code per tool.
- Test each tool with a real file in a real browser before calling it
  "tested": it must actually convert and the downloaded file must actually
  be correct (checked with `sharp`/`pdf-lib`, not just "no crash").
- Every page gets the full `docs/CONTENT-BLUEPRINT.md` structure, with
  text unique to that page - never template-swapped.
- Everything runs in the browser. Max 3 files, 50 MB each
  (`config/limits.ts`).
- Commit, push, and update this file after every group.
- If a tool cannot work properly in the browser with a free, properly
  licensed library, do not fake or publish it - mark it `planned` with a
  clear note (see AVIF-encode, BMP-encode and SVG above) and move on to the
  next tool, flagging it for an owner decision in `docs/DECISIONS.md`.
- Don't stop between groups unless something fails.
- Header, mega menu, mobile drawer, footer, global search and the real
  home page are **left for later**, per the owner's instruction to build
  tools first (2026-12-12) - the header/footer built earlier this session
  stay as they are for now, not extended further until that's revisited.

## Group log

- **Group 1 (2026-12-12):** webp-to-jpg, png-to-webp, webp-to-png,
  gif-to-png, avif-to-jpg. All 5 use existing `ImageFormat` values already
  in `engines/image/convert.ts`, so no engine changes were needed beyond
  the already-existing shared code - only registry status, content files,
  and tests were added. Skipped ahead of "Image Converter" (item 1 on the
  owner's list) because it needs a generalised workspace (see its note
  above); will come back to it once the simple pairs are through. See
  `docs/TEST-REPORT.md` for the full test results for this group.
- **Group 2 (2026-12-12):** svg-to-png, svg-to-jpg, bmp-to-jpg,
  avif-to-png, avif-to-webp. Added SVG decode support to
  `engines/image/convert.ts` (rasterized via an `<img>` element first,
  since `createImageBitmap(file)` can't read SVG directly in some
  browsers) plus an "SVG code" paste box on both SVG tools so an SVG can
  be pasted as text, not only uploaded as a file. Confirmed by a real
  browser test, not assumption, that `canvas.toBlob` cannot encode AVIF or
  BMP in Chromium (both silently produce a PNG instead) - so JPG/PNG/WEBP
  to AVIF and JPG/PNG to BMP stay marked "skip" and are not built, per the
  rule not to fake a conversion. BMP *decode* works fine via
  `createImageBitmap`, so BMP to JPG was built normally. The owner also
  asked, mid-group, to rebuild the shared tool page and converter
  workspace to match the structure of a reference site (Momentix) one-for-
  one, in Quick Sort's own red/ink colours - this was done at the shared
  `ConverterWorkspace` level (centred card, filled "Convert to" picker,
  adaptive "Add more images" heading, Ctrl+V paste support, a centred
  modal with a circular percentage ring while converting, and a per-file
  row showing the size change, dimensions and its own Download button),
  so it applies to every converter tool automatically, not just this
  group's five. See `docs/TEST-REPORT.md` for this group's test results.
- **Group 3 (2026-12-12):** gif-to-jpg, image-to-ico, image-to-base64,
  base64-to-image, convert-image-to-300-dpi. Added two hand-written
  encoders with no external library: `engines/image/to-ico.ts` (packs
  16/32/48px PNGs into a real ICO container, verified against an
  independent Python/PIL parser) and `engines/image/png-dpi.ts` (patches a
  PNG's `pHYs` chunk to 300 DPI with its own CRC32 implementation, verified
  with `sharp` that pixels stay byte-identical and only the density
  metadata changes). Added two new shared components for the tools that
  don't fit `ConverterWorkspace`'s "pick a target format" shape:
  `SimpleImageToFileWorkspace` (one fixed output - ICO, 300 DPI PNG) and
  `Base64Workspace` (encode/decode, text in and out, no canvas). Also
  fixed a real, confirmed layout bug found while testing this group at
  375px: the comparison table forced 10px of sideways scroll on every tool
  page on mobile, caused by a flexbox automatic-minimum-size quirk letting
  the table's unwrapped content widen its flex-column ancestor even
  through an `overflow-x-auto` wrapper - fixed by setting the table to
  `table-fixed` with a constrained label column, which also fixed it for
  every other tool page sharing the same template, not just this group's
  five. Replaced two placeholder guide sections left over from the first
  3 pipeline-proof tools (jpg-to-png, jpg-to-webp) with the full content
  blueprint, since they were spotted still showing "placeholder" text live.
  Full e2e run before merge: 150 passed, 3 skipped (Firefox/WEBP), 0
  failed; typecheck/lint/unit all green; build succeeded with 18 published
  tool pages. See `docs/TEST-REPORT.md` for this group's test results.
- **Group 4 (2026-12-12):** base64-encoder-decoder, url-encoder-decoder,
  color-converter, unit-converter, timestamp-converter - the five planned
  utility tools. Added text engines with no external library:
  `engines/text/base64.ts`, `engines/text/url.ts` (wrap the browser's own
  encode/decode functions with clear error messages), `engines/text/color.ts`
  (hex/rgb()/hsl() parsing and conversion), `engines/text/unit.ts`
  (length/weight via a common base unit, temperature via the standard
  formulas), and `engines/text/timestamp.ts`. Added four new shared
  components for the `text-workspace` template: `TextTransformWorkspace`
  (generic encode/decode textarea, reused by both Base64 and URL tools),
  `ColorConverterWorkspace`, `UnitConverterWorkspace`,
  `TimestampConverterWorkspace`. **Found and fixed a real bug**: the
  `[tool]/page.tsx` engine-kind allowlist used to gate which tools render
  (vs. 404) was never updated for the 5 new engine kinds, so all 5 pages
  built but rendered as 404 at runtime despite correct metadata - caught by
  testing the actual rendered page in a browser, not just the build output
  or a raw grep of the static HTML (which still showed old cached/partial
  content and nearly masked the bug). Fixed by adding the 5 kinds to the
  allowlist. Also moved `TextTransformWorkspace`'s Base64/URL transform
  functions from props (a server-to-client function pass, which Next
  rejects) to an internal `kind` lookup. Smoke-tested all 5 tools in a
  real headless browser with real input (base64 round-trip, URL
  percent-encoding, a color conversion, a unit conversion, a timestamp
  parse) - all correct, zero console errors. This turn also added the
  `ConverterHero` component (two format badges + arrow + highlighted H1),
  restyled the converter dropzone to match a reference layout, reordered
  mobile content so the drop zone is visible without scrolling, made the
  quick-answer box more compact, and smoothed the loading percentage ring.
  Now 23 published tool pages.

**Owner decision (2026-12-12):** build only tools that run reliably on the
frontend alone, with free (MIT/Apache-2.0/BSD/ISC) licensed libraries - no
server, no paid API. PDF tools (JPG/PNG/Image/Text/Markdown/HTML to PDF, and
PDF to JPG/PNG/Text/HTML/Markdown) are next, right after Group 4, and must
all be finished and tested with real multi-page files, with limits (e.g.
scanned PDFs have no selectable text) stated honestly on the page. Any
planned tool that would be slow, unreliable, or poor quality purely in the
browser gets skipped (not published) and logged with its reason in
`docs/TEST-REPORT.md` instead of being built.

- **PDF batch 1 (2026-12-12):** jpg-to-pdf, png-to-pdf, image-to-pdf,
  text-to-pdf, markdown-to-pdf - 5 of the 11 PDF tools. Added
  `engines/pdf/images-to-pdf.ts` (`imagesToPdf`: combines several images
  into one multi-page PDF, one page per image sized to its own pixels -
  kept the original single-image `imageToPdf` too, since
  `ConverterWorkspace`'s generic "Convert to PDF" option on every
  image-convert tool already used it per-item), `engines/pdf/text-to-pdf.ts`
  (wraps plain text across US-Letter pages with a real embedded font - real
  selectable text, not a rasterized image) and
  `engines/pdf/markdown-to-pdf.ts` (a line-by-line structural reader -
  headings bold/larger, list items bulleted, inline `**bold**`/`*italic*`/
  `` `code` ``/links stripped to plain text - explicitly not a full
  CommonMark renderer). New components: `ImagesToPdfWorkspace` (ordered
  file list, up to `MAX_FILES_PER_BATCH`, one combined PDF out) and
  `TextToPdfWorkspace` (paste or upload a .txt/.md file, shared by both
  text-to-pdf and markdown-to-pdf). **Skipped html-to-pdf** - see
  `docs/TEST-REPORT.md`, "Skipped tools", for why. Verified with real
  files, not just "no crash": generated a 2-image PDF and confirmed with
  an independent Python `pypdf` read that it has 2 pages, each page sized
  to match its source image's pixels; generated a text PDF and confirmed
  the extracted text matches what was typed across multiple pages;
  generated a Markdown PDF and confirmed headings, a stripped `**bold**`,
  and a bullet character all extract correctly. Typecheck/lint/unit tests
  all green; build succeeded with 28 published tool pages. Next: the 6
  pdf-to-X tools (JPG, PNG, Text, HTML, Markdown) and the remaining
  non-PDF planned tools, in upcoming batches.

- **Header/footer/legal pages (2026-12-12, owner-requested, overrides the
  "build header/footer later" milestone rule for now):** Rebuilt the
  wordmark as `components/layout/Logo.tsx` - the real ribbon/arrow icon
  cropped once from `docs/assets/logo.jpeg` into `public/logo/icon.png`
  (not redrawn), next to real "Quick"/"Sort" text in ink/primary, matching
  the source image's own two-tone colouring exactly. Added a "Home" link
  and About/Contact links to the header nav (desktop and mobile drawer),
  and an open/close rotate animation on the hamburger icon.
  **Found and fixed a real layout bug**, caught only by screenshotting the
  actual open drawer, not by reading the code: the header's `backdrop-blur`
  (a CSS filter) was making its `fixed` descendants (the drawer backdrop
  and the drawer itself) positioned relative to the *header's own box*
  instead of the viewport, so the dimmed backdrop only covered a small
  area near the header instead of the whole page. Fixed by moving the
  backdrop/drawer to be siblings of `<header>` instead of children.
  Rebuilt `Footer.tsx` into a full, multi-column, mobile-responsive footer:
  logo, tagline, contact email, one column per tool category (from the
  registry, so it only ever lists published tools), a Company column, and
  a legal-links bar. Added `/about/`, `/contact/` (a working mailto-based
  form - Phase 1 has no backend, so it opens the visitor's own email app
  pre-filled rather than submitting anywhere; a real inbox form via Resend
  is planned for launch, see docs/DECISIONS.md), `/privacy-policy/`,
  `/terms/`, `/cookie-policy/`, and `/disclaimer/` pages (the legal pages
  needed for Google AdSense review), via a shared `LegalPage` layout.
  Privacy Policy covers UK/EU GDPR and US (CCPA) rights and AdSense/cookie
  disclosure, since the owner asked for both UK and US coverage. Author
  and Blog pages explicitly skipped for now (owner's instruction - future
  use). Verified: all 6 new pages return 200 and build; typecheck/lint/
  unit tests green; real screenshots confirmed the logo, the fixed drawer,
  and the full footer all render correctly on both mobile and desktop.

## Tools directory, header split, footer and hover polish (2026-12-12, owner-requested)

- Built `/tools/` (`app/tools/page.tsx` + `components/tools/ToolsDirectory.tsx`):
  a real "All Tools" page - search box with live count, jump-to-category
  pills, and a card grid per category (Image Converters / PDF Tools /
  Text & Code Tools), built from PUBLISHED registry entries only. Fixes the
  footer/related-tools/header links that pointed at `/tools/` before it
  existed (was 404ing on the live preview).
- Split the header's single "Tools" dropdown into two, matching Momentix's
  own Tools/Converters nav split: "Tools" (utility tools: Base64, URL,
  Color, Unit, Timestamp) and "Converters" (image + PDF, grouped by
  category with a search box), each a separate desktop dropdown and a
  separate collapsible accordion section in the mobile drawer (tap to
  expand/collapse, not always-open flat lists as before).
- Renamed category labels across header/tools-page/footer to match
  Momentix's own naming: "Image Converters", "PDF Tools", "Text & Code
  Tools" (was "Utilities").
- Rebuilt the footer's tool columns: dropped the per-file-category labels
  ("Image Tools"/"PDF Tools") and replaced with a flat "Tools" column
  (utilities) and a flat "Converters" column (image+pdf+document), each
  capped and ending in a "View all tools"/"View all converters" link, plus
  the existing Company column - matches the reference footer layout.
- Added a subtle hover "lift" (translate-y + soft shadow + icon
  micro-scale) to the related-tools cards and the new tools-directory
  cards, and a "View all tools" link under every tool page's Related
  tools section.
- Verified with a real headless browser: `/tools/` desktop and mobile,
  the Converters dropdown open, the mobile drawer's Converters accordion
  expanded, and the footer/related-tools layout - all screenshotted, not
  just "build succeeded".
- typecheck/lint/unit tests/build all green.

## Mega menu rebuild, format badges everywhere, New tags, contact redesign (2026-12-12, owner-requested)

- Converters dropdown was one long 18-row "Image Converters" column next to
  a short 5-row PDF column - split the image category into 3 short
  sub-groups (Popular Formats / Other Formats / Encoding & Icons) so it now
  renders as 4 balanced columns, like Momentix's own multi-column menu.
  Dropdown now opens on hover (with a short close delay so moving from the
  button to the panel doesn't flicker) as well as on click, and the
  Converters panel is centered under the nav instead of pinned to the left
  edge, with each row keeping its category-accent color and icon.
- Each tool page's hero now shows the two-format badge pair (file icon +
  colored format label, e.g. "JPG -> PDF") for every real format-conversion
  tool, not just the image-convert ones - added to images-to-pdf,
  text-to-pdf, markdown-to-pdf, image-to-ico, image-to-base64 and
  base64-to-image via a small `getFormatPair()` helper in
  app/[tool]/page.tsx. A tool that isn't a format conversion (DPI setting)
  correctly keeps the plain ToolHero.
- Added an `isNew` registry flag, a pulsing `NewBadge` component, and a
  `newFirst()` sort helper: the 5 PDF converters and 3 of the newer image
  tools (avif-to-png, avif-to-webp, image-to-ico) are flagged, show a small
  red "New" pill, and sort first within their menu/column/grid everywhere
  they're listed (header dropdowns + mobile accordions, /tools/ directory).
- Header gained a centered nav (logo left, links centered, "Explore now" CTA
  button on the right, gently pulsing, linking to /tools/) and the
  breadcrumb "Tools" crumb on every tool page is now a real link to /tools/
  (it was plain text before that page existed).
- Markdown to PDF got an optional colour panel (body text, H1, other
  headings, page background) - markdownToPdf() now accepts a colors object
  and fills/colors each page accordingly; default colors keep the old
  near-black-on-white output unchanged when the panel isn't touched.
- Contact page rebuilt as a two-panel layout (branded left panel with logo,
  email and a decorative dot pattern; form on the right with First/Last
  name, email, message, a required Privacy Policy/Terms checkbox) -
  inspired by two reference screenshots the owner shared, adapted to our
  tokens and with no fake avatars, logos or stats (CLAUDE.md: no fake data).
- Verified with a real headless browser: the 4-column hover Converters
  menu, the centered nav + CTA, format badges on a PDF/MD/ICO/Base64 tool
  page each, New badges + new-first ordering on /tools/, and the new
  contact page layout.
- typecheck/lint/unit tests/build all green.

- Contact page: pill-style buttons (Contact-page-only, an explicit owner
  override of CLAUDE.md's 10-12px button radius rule), plus a Contact-only
  sticky two-column FAQ section (FAQ badge + heading stay sticky, answers
  accordion scrolls past, one open at a time, our own light tokens) - every
  other page keeps the existing plain stacked FaqAccordion.
- Added a playful "drag these tiles" physics banner to the Contact page
  (matter-js, MIT, a new dependency), fully static under
  prefers-reduced-motion. Found and fixed a real bug while building it: a
  "ceiling" wall was blocking every tile from ever falling into view since
  they all start above it - removed the ceiling, confirmed falling/landing/
  dragging all work in a real browser.
- Fixed the reported "no loading ring" bug on Markdown to PDF (and Text to
  PDF, images-to-PDF, which had the same gap): pulled the ring/percent/
  progress-bar/Cancel overlay out of ConverterWorkspace into a shared
  `ProgressOverlay` + `useFakeProgress` + `ensureMinDuration`, and wired it
  into all four converter workspaces, so a single-file conversion always
  shows a short, smooth "working" overlay instead of either nothing or an
  instant flash.
- Added the React Bits "HoldButton" component (named license exception,
  same reasoning as MicroSlats - see docs/DECISIONS.md) as the new
  "Hold to download" button everywhere a converted file is ready to
  download, themed in Quick Sort red. Verified: a quick click does not
  download anything; holding past the threshold does.
- typecheck/lint/unit tests/build all green; verified visually (contact
  page, markdown-to-pdf overlay + hold-to-download, jpg-to-png full
  convert + hold-to-download) in a real headless browser.

- Fixed two bugs the owner reported in the Contact-page falling-tiles
  banner: tiles could spin to an unreadable upside-down angle (now the
  displayed angle is wrapped and clamped to a small, always-readable
  tilt), and the box/text were too small (box grown from h-56/h-64 to
  h-72/h-80, tile text from text-sm to text-base with more padding).
- Upgraded the Color Converter tool (engines/text/color.ts +
  ColorConverterWorkspace.tsx) with a native color picker, a "Random"
  button, six color harmony schemes (complementary/analogous/triadic/
  tetradic/split/monochromatic, swatches clickable to re-center the tool
  on that color) and a WCAG text-contrast checker - inspired by Momentix's
  "Colour Palette Generator" (read-only reference), written fresh with our
  own standard HSL/contrast math, not copied code.
- Added an underlined active/hover state to the header's main nav links
  (Home/About/Contact, plus the Tools/Converters dropdown triggers when a
  tool in that menu is the current page) - same idea as Momentix's own
  active-link underline, in our own red.
- Owner asked about adding more tools from Momentix's menu (Merge/Split
  PDF, Image Compressor/Resizer, QR Generator/Reader, JSON Formatter,
  Word Counter, Text Diff Checker, Merge JSON): confirmed these are
  Release 2/3 tools the Scope Lock in CLAUDE.md explicitly forbids
  building in this phase. Owner chose to build only what doesn't conflict
  with the Scope Lock: the already-`planned` `image-converter`
  (auto-detect format) and `case-converter` tools - next up.

## Group 2: Merge PDF, Split PDF, Image Compressor (owner Scope Lock override, 2026-12-13)

Built last, after Groups 1/3/4/5, per the owner's explicit override confirmed
via AskUserQuestion (see docs/DECISIONS.md, 2026-12-13 entry).

| # | Tool | URL | Status | Notes |
| --- | --- | --- | --- | --- |
| 1 | Merge PDF | /merge-pdf/ | tested | `pdf-lib` (already a dependency), `engines/pdf/merge-pdf.ts`, new `MergePdfWorkspace` with up/down reordering; verified by merging two real 1-page PDFs and confirming the output has 2 pages |
| 2 | Split PDF | /split-pdf/ | tested | `pdf-lib`, `engines/pdf/split-pdf.ts`, new `SplitPdfWorkspace` with a ZIP of all pages; verified by splitting a real 3-page PDF into 3 separate downloadable pages |
| 3 | Image Compressor | /image-compressor/ | tested | `engines/image/compress.ts` (canvas re-encode at a chosen JPG/WEBP quality, same mechanism as every other image converter here, no new dependency), new `ImageCompressorWorkspace` with a quality slider; verified on a real detailed PNG, 72 KB -> 20 KB (72% smaller) at 50% quality |

## Text to PDF: rebuilt as a Word-like rich editor (owner request, 2026-12-13)

Owner asked for Text to PDF to become "a simple editor like Microsoft Word":
a formatting toolbar, a live A4 preview, a PDF that matches the preview with
selectable text and correct page breaks, only MIT-type libraries loaded on
this page only, and a mobile Edit/Preview toggle with a scrollable toolbar.

- New `engines/pdf/rich-text-to-pdf.ts`: lays a block/run model (paragraphs,
  headings, bullet/numbered list items, each with alignment and line
  height; runs carry bold/italic/underline/strikethrough/color/
  highlight/font family/font size) onto real A4 pages using pdf-lib's
  built-in Standard-14 fonts (Helvetica, Times New Roman, Courier New,
  each in regular/bold/italic/bold-italic) - always selectable text, no
  font files to load, no license to track.
- New `engines/text/rich-text-parse.ts`: walks the editor's live
  contenteditable DOM into that same block/run model, recursing past the
  wrapper `<div>`s the browser's own list/heading commands sometimes
  insert.
- New `components/tools/converter/RichTextPdfWorkspace.tsx`: a
  `contenteditable` A4 page doubles as both the typing surface and the
  live preview, driven by `document.execCommand` for
  bold/italic/underline/strikethrough/headings/alignment/lists/undo/redo/
  clear-formatting, plus two small from-scratch helpers for font size
  (execCommand's legacy "fontSize" only offers 7 fixed steps) and line
  spacing (no execCommand for that at all). Dashed page-break guides are
  computed from the editor's own real rendered block heights. On narrow
  screens the toolbar scrolls horizontally and an Edit/Preview toggle
  switches between editing and a toolbar-free view of the same page.
- Text to PDF's `text-to-pdf` engine kind in `app/[tool]/page.tsx` now
  renders `RichTextPdfWorkspace` instead of the old plain-textarea
  `TextToPdfWorkspace` (which Markdown to PDF, HTML to PDF and Text to
  Word keep using, unchanged).
- Content file rewritten to describe the new formatting toolbar, live
  preview and page-break behaviour.
- Verified with real Playwright runs: heading + bold + underline + red
  text color + green highlight + a two-item bullet list downloaded and
  rendered correctly (bullet markers, correct line breaks, matching
  colors) once two real bugs found during testing were fixed:
  (1) `execCommand('fontSize')` writes a CSS keyword (e.g. "xxx-large")
  straight onto a span instead of the expected legacy `<font size="7">`
  wrapper whenever `styleWithCSS` is on - fixed by switching
  `styleWithCSS` off for just that one command, then back on; (2) a
  native `<input type="color">` steals focus to open its picker, which
  collapsed the text selection before the color could apply - fixed with
  a `document.addEventListener("selectionchange", ...)`-driven saved
  Range that every formatting control restores before running its
  command. Also verified: font family + font size changes over a real
  selection, a numbered list, a long document correctly splitting into 2
  real PDF pages (pypdf page count), and the mobile toolbar scrolling
  horizontally with no page overflow at 320px and 375px (the Preview
  toggle had hidden the whole page instead of just the toolbar - fixed).

## All tools: conversion loader timing fix (owner request, 2026-12-13)

Owner asked that every tool's progress overlay run smoothly from 0% to 100%
and finish completely before the success state appears, staying visible at
least 1.5 seconds without adding long fake delays.

- `ProgressOverlay.tsx`: raised the shared minimum visible time from 550ms
  to 1500ms (`MIN_OVERLAY_MS`), used by every workspace that shows the
  overlay.
- Found and fixed 8 workspaces (Split PDF, Merge PDF, QR Reader, Image
  Compressor, the spreadsheet converters, HTML to Image, Image to Text)
  that drove the ring from `useFakeProgress` but never called
  `setPercent(100)` once the real work finished - so the ring capped at
  90% and the success panel appeared with the ring still visibly
  climbing. Each now sets 100% right before the minimum-duration wait.
- HEIC conversion switched from the fake ramp to its own real
  `done/total` percent (it already tracked that for the status line), the
  same honest-percent pattern the batch image converter already used.
- Verified with a real Playwright run on Merge PDF: the ring climbs
  smoothly 0% -> 90%+ over about 1.2s, then holds past 100% before the
  success panel appears at ~1.7s total - comfortably over the 1.5s floor,
  with no added artificial delay beyond it.

## Responsive audit at 320px, 375px and 768px (owner request, 2026-12-13)

Owner asked to check every tool page and the header at 320px, 375px and
768px and fix overflow, small buttons and layout problems.

- Wrote a Playwright script that loaded all 64 registry slugs at all three
  widths (every one that resolves to a real page), checking for page-level
  horizontal overflow, elements whose content visually overflows their own
  box without a page-level scrollbar forming (the real bug class found
  here), and tap targets under WCAG 2.2 AA's 24x24px minimum.
- Found and fixed 3 real bugs:
  1. **Color Converter**: the color input + hex/rgb/hsl text field +
     "Random" button sat in one non-wrapping flex row, so the Random
     button was pushed off the right edge below ~420px wide - the row now
     wraps the text input onto its own line first on narrow screens
     (`flex-wrap`, `basis-full sm:basis-auto` on the input).
  2. **Every tool page's guide section** (`<section className="mx-auto
     max-w-3xl ...">` in `app/[tool]/page.tsx`): without `w-full`, this
     flex item sized itself by shrink-to-fit, which (per the CSS spec)
     uses an element's *min-content* width whenever that is larger than
     the available space - and a single unbroken technical term in a
     Features/Limits list item (e.g. "encodeURIComponent/
     decodeURIComponent") was wide enough to force the whole section 65px
     wider than the viewport at 320px, even though nothing visibly
     "scrolled". Fixed with `w-full` on the section, plus `break-words` on
     every paragraph/heading/list-item/intro that renders raw content
     text (guide paragraphs and headings, FAQ answers, how-to steps,
     quick answer, hero intros, features/limits list items) so no future
     long word or filename in any tool's content can reintroduce this.
  3. **Text to PDF's mobile Edit/Preview toggle**: restyled from a single
     bordered segmented-control pill into two separate, spaced-out
     outlined buttons per the owner's reference screenshot.
- Re-ran the full 64-slug x 3-viewport sweep after the fixes: 0 pages with
  page-level overflow, 0 with a visually-overflowing element. The only
  remaining "small target" hits are ordinary 17-20px-tall text links in
  the header/footer nav and content body (Home, Tools, footer tool
  links, "Upload a file instead", etc.) - these are inline text links,
  which WCAG 2.2's 2.5.8 Target Size minimum explicitly exempts, not
  buttons or icon-only controls.
- Spot-checked the mobile nav drawer at 320px: comfortable spacing, no
  overflow, no issues.

## Markdown to PDF / HTML to PDF: reuse the Text to PDF rich editor (owner request, 2026-12-13)
- Markdown to PDF and HTML to PDF no longer use the old plain-text workspace.
  Both now render `RichTextPdfWorkspace` with a new `importKind` prop
  (`"markdown"` or `"html"`) - the exact same editor component Text to PDF
  uses, per the owner's "reuse the editor everywhere" instruction. No
  editor code was duplicated.
- Both tools get one extra first step: paste or upload the Markdown/HTML,
  click "Load into editor". Markdown is converted to real HTML with the
  existing `marked`-based `markdownToHtml()`; HTML is used as typed. Either
  way the HTML is run through a small `sanitizeHtmlForEditor()` helper
  (strips `<script>`/`<style>`/`<iframe>` tags and inline `on*=` handlers)
  before it's loaded into the contenteditable page, so the user can adjust
  fonts, colors, alignment, headings and lists with the same toolbar before
  converting - the same way Text to PDF already works.
- Verified with real files: pasted Markdown with a heading, bold/italic and
  a bullet list - `marked` parsed it correctly, the PDF came out with real
  heading size, bold/italic and bullet glyphs (checked with `pdftotext` and
  a rendered PNG). Pasted HTML containing a `<script>alert(1)</script>` tag
  plus a colored `<strong>` span and a list - confirmed the script tag was
  stripped from the editor's HTML while formatting (bold, color, list) came
  through untouched, then converted to a correctly-formatted PDF.
- Content files for `markdown-to-pdf` and `html-to-pdf` rewritten to
  describe the new paste/upload -> editor -> convert flow instead of the
  old "text content only" copy.

## Rich editor: page margins control + more compact mobile toolbar (owner request, 2026-12-13)
- Added a "Margins" dropdown (Narrow / Normal / Wide) to the rich editor's
  toolbar, shared by Text to PDF, Markdown to PDF and HTML to PDF. It
  changes the live A4 preview's padding and is passed straight through to
  `richTextToPdf()` as `marginPt`, so the exported PDF always matches what
  was previewed - `rich-text-to-pdf.ts` now takes an optional
  `{ marginPt }` option instead of a single hard-coded 54pt margin.
  Page-break guide lines were updated to recompute against the chosen
  margin too.
- Made the toolbar more compact on mobile (smaller buttons/selects below
  the `sm:` breakpoint) so the single horizontally-scrollable toolbar row
  takes up less vertical space, leaving more room for the writing area -
  confirmed with a real 375px Playwright screenshot that the toolbar still
  renders as one row (not wrapped) and the Edit/Preview toggle buttons are
  separate and clearly spaced.

## /tools/ tool count check (owner question, 2026-12-13)
- The owner asked why 61 published tools only showed 58 on `/tools/`.
  Checked `tools/registry.ts` (61 entries with `status: "published"`,
  spread across all 4 of `/tools/`'s category groups - pdf, image,
  document, utilities) and a fresh production build: `/tools/` correctly
  renders "61 free tools" and all 61 tool routes are statically generated.
  No missing-tool bug found in the registry, menu or `/tools/` page as of
  this commit - the 58 the owner saw was from before the last batch (Merge
  PDF, Split PDF, Image Compressor) had been merged.

## Rich editor: Font and Size dropdowns were not clickable (owner bug report, 2026-12-13)
- The owner reported the Font and Size dropdowns in the rich editor (Text
  to PDF / Markdown to PDF / HTML to PDF) didn't do anything when clicked,
  while Style, Line spacing and Margins looked fine.
- Root cause: every toolbar `<select>` had `onMouseDown={(e) =>
  e.preventDefault()}`, copied from the icon toolbar buttons (where it's
  needed, to stop a button click from stealing focus away from the
  editor). On a native `<select>`, though, preventing the default
  mousedown is what actually opens its option list - so a real mouse click
  on Font or Size silently did nothing instead of opening the dropdown.
  Reproduced with a real Playwright click (not the `selectOption()` test
  helper, which bypasses this and made the bug invisible during earlier
  testing).
- Fixed by removing `onMouseDown` from all 5 toolbar selects (Font, Size,
  Style, Line spacing, Margins) - restoring the user's text selection
  after a select changes still works via the existing `restoreSelection()`
  call in each handler, so this didn't reintroduce the earlier
  selection-loss bug. Re-verified with a real click + keyboard selection
  on both Font and Size: both now correctly wrap the selected text in a
  styled span.

## 404 page (owner request, 2026-12-13)
- Added `app/not-found.tsx` - a themed 404 page using Next.js App Router's
  built-in not-found convention (shown for any unmatched route under the
  static export).
- The owner supplied a dark, mouse-spotlight-reveal reference design.
  Adapted it to the site's light theme (CLAUDE.md: light theme only, no
  dark tokens) and to accessibility: instead of a black overlay that hides
  the whole page until the mouse moves over it (unusable with no mouse -
  keyboard nav, touch devices, prefers-reduced-motion), it's a soft
  primary-tinted radial glow that follows the cursor behind content that
  is always fully visible. The mousemove listener is skipped entirely
  under `prefers-reduced-motion: reduce`.
- "Page not found" heading, message, a primary "Go Home" button and a
  "Browse all tools" link to `/tools/`, inside the existing Header/Footer
  layout. Verified with real Playwright screenshots at desktop (1280px,
  with the glow visible under the cursor) and mobile (375px, no overflow,
  buttons stacked and readable).

## 404 page: switched to the owner's "lost eyes" design (owner request, 2026-12-13)
- Replaced the earlier spotlight-glow 404 page with the owner's new
  reference design - two animated eyes, a "Looks like you're lost"
  heading, "404 error" subtitle and a bordered "back to home" button with
  a lifted box-shadow that flattens and fills on hover.
- Adapted to the site's light theme tokens instead of the reference's
  hard-coded hex colors: eyes use `bg-primary`/`bg-ink`, heading uses
  `text-primary`, button border/shadow use `var(--color-primary)`. The
  reference's dark-mode color-switcher button was dropped entirely -
  CLAUDE.md is light theme only, no dark mode, no theme toggle anywhere.
- Kept the pupil animation (moved into `app/globals.css` as
  `.qs-eye-pupil` / `@keyframes qs-move-pupil`), muted to a smaller
  6px travel so it reads as a cute idle look-around rather than being
  distracting, and turned off entirely under `prefers-reduced-motion:
  reduce` (verified with a real Playwright page using
  `reducedMotion: "reduce"` - `animationName` resolves to `none`).
- Verified with real screenshots at 1280px and 375px: no overflow, button
  and heading sit comfortably inside the header/footer layout on both.

## Branded download filenames + category-colored /tools/ icon tiles (owner request, 2026-12-13)
- Generic download names ("document.pdf", "merged.pdf", "images.pdf",
  "html-render.png", "compressed.{format}", "qrcode.png/svg") now carry a
  "quicksort-" prefix, matching the convention already used for ZIP
  downloads ("quicksort-files.zip" etc.) - per-file downloads that already
  reuse the uploaded file's own name are left as-is (CLAUDE.md: safe
  download names, never overwrite the original).
- `/tools/` directory page: every tool's icon tile now uses its category's
  accent color (same `CATEGORY_ACCENT_TEXT`/`CATEGORY_ACCENT_BG` maps as
  the header's mega menu) instead of one flat primary-red tile for every
  category - PDF tools red, Image tools purple, Document tools blue,
  Utilities green. `DirectoryTool` gained a `category` field, threaded
  through from `app/tools/page.tsx`. Verified with real screenshots: Image
  Converters section renders purple tiles, PDF Tools renders red tiles.

## Rich editor: 21 more fonts + two real parsing/embedding bugs fixed (owner request, 2026-12-13)
- The owner asked for 20+ more fonts in the rich text editor (Text/Markdown/
  HTML to PDF), naming Arial, Georgia, Impact, Bradley Hand ITC and Mv Boli
  specifically. Those five are proprietary Microsoft/Monotype fonts under
  copyright - their font files cannot legally be redistributed/embedded, so
  the closest free, open-license (SIL OFL) Google Fonts are used instead
  and clearly labeled by their real name, not the proprietary one: Arimo
  (Arial-style), Gelasio (Georgia-style), Anton (Impact-style), Patrick
  Hand (Bradley Hand-style), Noto Sans Thaana (the actual Thaana/Dhivehi
  script Mv Boli covers). 16 more mainstream fonts were added on top:
  Inter, Roboto, Open Sans, Lato, Montserrat, Poppins, Merriweather,
  Playfair Display, Nunito, Oswald, Raleway, Source Sans 3, Ubuntu, PT
  Sans, Dancing Script, JetBrains Mono, Fira Sans - 21 new fonts (24 total
  with the 3 PDF-standard ones).
- New `engines/pdf/embedded-fonts.ts` fetches each font's regular/bold
  .ttf bytes from `/fonts/pdf/` on demand (only the families actually used
  in the document, not all 21 every time) and `rich-text-to-pdf.ts` embeds
  them via `@pdf-lib/fontkit` so the PDF text stays real, selectable text -
  not an image. The .ttf files themselves were converted once, at build
  time, from `@fontsource`'s `.woff2` files using `fonttools` (MIT/BSD) -
  `@fontsource` (the npm packaging, MIT-licensed) only ships woff/woff2,
  and pdf-lib's bundled fontkit can PARSE woff2 fine for text layout, but a
  PDF viewer's own renderer expects a plain TrueType/OpenType program as
  the embedded font, so poppler (and, by the PDF spec, any strict reader)
  rejected a woff2 byte stream embedded as-is even though pdf-lib accepted
  it without complaint - confirmed by rendering a test PDF both ways.
  `app/globals.css` gained self-hosted `@font-face` rules (`qs-<slug>`)
  from the same files, so the live preview renders the exact font the PDF
  will embed, no external request.
- Two real bugs surfaced while testing this and were fixed:
  1. **Concurrent `pdfDoc.embedFont()` calls corrupt pdf-lib's internal ref
     state.** Embedding a custom font's regular + bold weights via
     `Promise.all` (mirroring how the Standard-14 fonts load) intermittently
     produced a bogus "`font` must be of type ... but was NaN" error.
     Fixed by embedding them one at a time, and registering the fontkit
     instance once up front instead of lazily mid-loop.
  2. **Selecting the editor's entire contents and changing the font did
     nothing to the exported PDF** (silently fell back to Helvetica) even
     though the live preview looked right. Cause: selecting all of a
     single-paragraph editor and running `fontName` can leave the browser's
     DOM with a bare `<span style="font-family:...">` as the *only* direct
     child of the editor root, with no wrapping `<p>` - `parseRichEditor`'s
     walk treated that top-level span as a block *container* and only
     inspected its children, never the span's own inline style. Fixed by
     having `collectRuns` visit the container node itself as well as its
     children, which is a strict improvement for every other case too
     (a block element's own inline styles are no longer silently skipped).
  3. One of the originally chosen fonts (Caveat) rendered with overlapping,
     garbled glyphs once embedded, despite fontkit reporting sane
     individual glyph widths - some specific issue in that font file
     itself (not our width/layout code, confirmed against per-character
     and whole-word measurements matching). Swapped it for Patrick Hand,
     which renders cleanly and still reads as a casual handwriting style.
- Verified by generating real PDFs for several fonts (Anton, Dancing
  Script, Patrick Hand, and a one-page sample of all 21) and rendering
  them to PNG with `pdftoppm` - each font visibly renders in its own
  distinct style with clean, non-overlapping text; `pdftotext` confirms
  the text is real, extractable text, not an image.

## 2026-12-13: World Clock / Time Zone Comparison tool (new, Release 1 utilities)

- New tool at `/world-clock/`: compares live time across countries against a
  fixed Pakistan (Asia/Karachi) base, requested by name by the owner.
- `engines/text/timezone.ts`: `TIMEZONE_COUNTRIES` (54 countries with real
  IANA zone ids), `getOffsetMinutes` (live offset, correctly follows DST
  since it's computed per-instant rather than hard-coded), `formatOffsetDiff`
  (e.g. "3h 30m ahead of", "5h behind", "Same time as"), `formatZonedTime`.
- `components/tools/converter/TimezoneCompareWorkspace.tsx`: Pakistan is a
  fixed base card; add/remove any number of countries from a dropdown, each
  with a live-ticking clock (updates every second) and its offset vs
  Pakistan.
- Registry entry `world-clock` (category: utilities, icon: Globe), wired into
  `app/[tool]/page.tsx`'s `supportedEngineKinds` and render block, and into
  `content/tools/index.ts` (this was missed on the first pass and caused a
  404 until added - the registry/types/page wiring alone isn't enough, the
  content map entry is required too).
- `content/tools/world-clock.ts`: full content (title, intro, how-to,
  features, limits, guide sections, FAQ).
- Found and fixed a wording bug during verification: the offset line read
  "X ahead of Pakistan" (correct) but also "X behind of Pakistan" (wrong
  preposition) - `formatOffsetDiff` now returns the full phrase with the
  right preposition for each direction ("ahead of" / "behind" / "Same time
  as"), and the component appends "Pakistan" after it.
- Verified with a real Playwright run: added USA/UK/Dubai/Japan/Saudi
  Arabia, confirmed clocks tick live and offsets read correctly (e.g. "10h
  behind Pakistan", "4h ahead of Pakistan"), confirmed screenshots at
  1280px and 375px show no overflow and a clean layout.
- Full quality gate passed: typecheck, lint, 27/27 unit tests,
  `rm -rf out .next && pnpm run build` (73 static tool pages generated).

## 2026-12-13: Image Editor tool (new, owner-approved Release 3 scope override)

- New tool at `/image-editor/`: upload a photo, zoom/drag to frame it, crop
  to a preset shape or freely, rotate/flip, adjust brightness/contrast/
  saturation, export as PNG/JPG or as a PDF - requested by name by the
  owner, who explicitly approved overriding CLAUDE.md's Release 1 scope
  lock for this one tool (image edit is normally Release 3).
- Library: `react-easy-crop` (MIT) for the drag/pinch-zoom crop UI with
  aspect-ratio presets (Free, 1:1, 4:5, 3:4, 9:16, 16:9) - a mobile-style
  crop experience, matching the owner's request.
- `engines/image/crop.ts`: `cropImage()` draws the full image rotated/
  flipped onto an offscreen canvas first (bounding-box sized so nothing is
  clipped), then draws the crop region from that onto the final output
  canvas with `ctx.filter` set for brightness/contrast/saturation (applied
  via `drawImage`, since `putImageData` ignores canvas filters).
- `components/tools/converter/ImageEditorWorkspace.tsx`: crop/zoom/rotate/
  flip controls, 3 adjustment sliders, PNG/JPG output format picker, and
  two export buttons - "Export image" (PNG/JPG) and "Export as PDF" (reuses
  `imageToPdf()` from the images-to-pdf engine, so the PDF goes through the
  exact same embedding code as every other image-to-PDF tool).
- Registry entry `image-editor` (category: image, icon: Crop, template:
  image-editor), wired into `app/[tool]/page.tsx` and `content/tools/
  index.ts` (added the content map entry up front this time, having been
  bitten by missing it for World Clock earlier today).
- `content/tools/image-editor.ts`: full content (title, intro, how-to,
  features, limits, guide sections, FAQ).
- Verified with a real Playwright run using a generated test image: crop
  to 9:16 with zoom produces a correctly-cropped, correctly-proportioned
  PNG; rotate-left + flip-horizontal + brightness 130% all visibly apply
  correctly in both the live preview and the final export; "Export as PDF"
  produces a valid PDF (`pdftoppm`-rendered to confirm the edited image is
  embedded correctly, rotated and flipped as expected). Checked at 1280px
  and 375px - both clean, no overflow.
- Full quality gate passed: typecheck, lint, 27/27 tests, production build
  (74 static pages, up from 73).

## 2026-12-13: Logo image compression (performance)

- `public/logo/icon.png` (header logo, loaded on every single page) was
  450x460px / 111KB for a ~44px-tall display; `public/logo/logo.png`
  (homepage only) was 1344x756px / 352KB for a ~176px-wide display. Since
  `next.config.ts` sets `images.unoptimized: true` (required for static
  export), these files were served at their full original size regardless
  of how small they're actually displayed.
- Resized both to a sane 2x-retina size for their real display size
  (icon.png to 200x204, logo.png to 440x248) and re-compressed, cutting
  icon.png to 34KB (-70%) and logo.png to 61KB (-83%), with no visible
  quality loss (checked side by side).
- Checked the rest of the site's real-world speed with Lighthouse: most
  metrics (FCP/LCP ~0.1-0.2s, CLS 0) are excellent; the Total Blocking
  Time figure Lighthouse reported was absurdly high (~12s) for how little
  JS actually runs on the homepage, and got *worse*, not better, with
  Lighthouse's "provided" (unsimulated) throttling mode - concluded this is
  a CPU-throttling artifact of Lighthouse running inside this sandboxed
  build container, not a real issue; the one real, actionable finding was
  the oversized logo files above, which are now fixed. The only other
  Lighthouse flag (SEO: "blocked from indexing") is the deliberate
  site-wide noindex kept on during this testing phase, not a bug.

## 2026-12-13: Image Editor + progress ring bug fixes

Two real bugs reported by the owner right after shipping Image Editor,
both found and fixed:

1. **Brightness/contrast/saturation sliders had no visible effect.**
   `react-easy-crop`'s `Cropper` ignores a filter set via `mediaProps.style`
   - its internal render spreads `mediaProps` first, then *replaces* `style`
   entirely with `{...style.mediaStyle, transform: ...}` (confirmed by
   reading its bundled source), so anything passed through
   `mediaProps.style` is silently dropped. Fixed by passing the filter via
   the correct prop path instead: `style={{ mediaStyle: { filter: ... } }}`.
   Verified the live `<img>`'s computed `filter` now actually changes
   (`brightness(0.6) contrast(1) saturate(1)` for a 60% brightness slider)
   and the on-screen image visibly darkens/lightens.

2. **"Free" crop mode showed a narrow fixed box instead of the whole
   image.** `react-easy-crop`'s `aspect` prop defaults to `4/3` whenever
   it's left `undefined` - passing nothing for "Free" wasn't actually
   "no fixed shape", it silently fell back to a 4:3 frame. Fixed by
   capturing the uploaded image's own natural aspect ratio via
   `onMediaLoaded`, and using that as the frame's aspect whenever "Free"
   is selected, so the crop frame now starts matching the whole photo
   (and the user can zoom in from there to cut as much as they want), reset
   whenever a new image is loaded or "Start over" is pressed.
   (Note for the future: this library is zoom+pan cropping with a
   fixed-shape frame, not freehand corner-drag resizing like a native
   photo app - true freeform drag-resize would need a different
   implementation if ever asked for again.)

3. Separately, also fixed the shared progress overlay: `ensureMinDuration`
   only waited long enough to hit its *total* minimum duration, so for any
   operation that already took longer than that minimum, the overlay could
   flip to the success state the instant `setPercent(100)` was called -
   cutting off `ProgressRing`'s eased climb to 100% mid-flight (it visibly
   got stuck around 90%, since `useFakeProgress`'s own internal ramp was
   still running and kept re-clamping the percent back down to 90 until its
   own 1.1s timer finished, racing against the real `setPercent(100)`
   call). `ensureMinDuration` now always waits at least a fixed 600ms
   after being called, regardless of total elapsed time, giving the ring
   time to finish its visible climb before the overlay closes - fixes this
   for all 13 workspaces that share this helper, from one edit.

Verified with real Playwright runs: confirmed the live `<img>`'s computed
filter changes with the brightness slider, confirmed "Free" now shows the
full uploaded image inside the frame, and confirmed (by polling the ring's
displayed percent every 40ms during a real compress operation) that it now
reaches 100% before the overlay closes. Full quality gate passed:
typecheck, lint, 27/27 tests, production build (74 static pages).

## Home page intro + hero (owner-approved one-off override of the
"home page is a later milestone" scope lock in CLAUDE.md)

Built the real home page intro and hero the owner asked for, in place of
the temporary `ComingSoonCard` tool-list page:

- **Part 1 (intro):** the exact header logo file (`/logo/icon.png`, no
  wordmark) starts large and centred over a theme-dark "preloader" screen
  (a deep ink tone with a soft brand-red glow behind the logo - not flat
  black, per the owner's direction). As the visitor scrolls, a circular
  hole grows from that same centre point and expands outward live, frame
  for frame with scroll position (no timer), revealing the header and the
  animated red background pattern from the middle of the screen outward.
  The logo itself glides - as a single element, never duplicated - into
  the header's own logo slot, landing at its exact position and size. The
  header's own copy of the mark stays hidden (but keeps its layout space,
  via a small external store in `lib/logoMarkVisibility.ts` and a new
  `slot` prop on `Logo`) for as long as the intro is mounted, so there is
  only ever one copy of the mark on screen; the hero only fades in once
  the reveal is fully done.
- **Part 2 (hero):** a real pendulum - rope + a second, independent copy
  of the same logo mark - swings in front of a large centred headline
  (`angularAcc = -(g/length) * sin(angle)`, light damping, a small energy
  boost so it never settles flat). The headline shows one whole phrase at
  a time (never two blended mid-word): swinging past centre toward the
  right reveals that pair's answer, swinging back past centre moves on to
  the next pair's question, each swap a quick crossfade. Grab, drag and
  throw with mouse or touch; release keeps the throw speed. Five
  question/answer pairs, each checked against `tools/registry.ts` so only
  real, published tools are named (`png-to-jpg`, `merge-pdf` - published
  at release 2 - `heic-to-jpg`, `image-to-text`, plus one general "files
  stay on your device" claim). Below the headline: a live tool count from
  the registry, a search box (substring match, Enter/click navigates to
  the tool), "Explore tools" / "Popular converters" buttons, and chips for
  a handful of popular published tools.
- Reduced motion: no intro, no swinging - a single still headline pair,
  the header's own logo never hidden.
- Paused the rope's physics and the intro's scroll-tracking loop when the
  tab is hidden or the section is off screen (`visibilitychange` and
  `IntersectionObserver`, the latter feature-detected so it degrades
  safely where unavailable, e.g. in the jsdom unit test).

Bugs found and fixed while building this:
- The pendulum mark's own width collapsed to 1px: it's inside an
  absolutely-positioned 1px-wide rope div (the rope's own CSS width), so
  Tailwind preflight's `img { max-width: 100% }` resolved against that 1px
  containing block. Fixed with `max-w-none` on the mark image.
- An early version clipped two full-width headline layers at a fractional
  x position, which split individual words across the two phrases whenever
  the boundary landed mid-word (e.g. "Need JPG fron" / "econds."). Replaced
  with the whole-phrase crossfade described above once the owner flagged it
  via a screenshot.
- The reveal hole first showed plain white through its centre instead of
  the red background pattern, because the pattern only lived inside the
  intro's own sticky stage (which the hole's growing radius had already
  scrolled past at that point) and separately inside the hero section
  (not yet reached). Fixed by rendering one single `HeroBackground`
  instance, fixed behind the whole page from the start, so the hole
  always has the real pattern to reveal and the hero keeps the same
  pattern running afterward - never a second, separate copy.
- Updated the home page's unit test (`tests/unit/home.test.tsx`), which
  still asserted on the retired `ComingSoonCard` heading/content, to check
  the new H1, search box, Explore tools link, a popular-tool chip, and the
  no-uploads/no-sign-up copy instead; mocked `next/navigation`'s
  `useRouter` (search box navigation) since jsdom has no router context.

Verified with real Playwright runs against the production build (desktop
1280px and mobile 375px): screenshotted the preloader, several points
through the scroll reveal, and the fully-revealed hero with the pendulum
mid-swing; confirmed via `getBoundingClientRect`/computed-style checks that
exactly one `icon.png` sits at the header's position after the glide (plus
the separate, independent pendulum copy and the footer's own normal copy -
never a duplicate of the header's own). Full quality gate passed:
typecheck, lint, 28/28 tests (including the rewritten home test), full
production build (74 static pages).

## 2026-12-13: New home page (owner request; replaces intro + pendulum hero)

The old preloader/intro, pendulum hero and red MicroSlats background are
removed (plus `ogl`). New page, section by section (docs/PRD.md home page
plan), all from PUBLISHED registry entries:
1. Hero: PRD H1 with inline icon pills and a drawn underline, a
   RotatingText line, an accessible search combobox (arrow keys, Enter,
   Escape, no-results state, Ctrl/Cmd+K), quick picks and the trust row;
   on the right, the real logo inside a CircularText ring with floating
   file-type cards and a looping "converted on your device" card.
2. Formats marquee. 3. "Why Quick Sort" sentence that unblurs and fills
   word by word on scroll (ScrollReveal look, on Motion).
4. Problems we solve (6 problem -> tool cards). 5. Tool explorer:
   Essentials + category tabs with real counts, Motion layout grid.
6. How it works (3 steps, line draws on scroll). 7. FAQ (7 questions,
   same accordion as the contact page).
8. Dark finale that grows to full width as it scrolls in: InfiniteMenu
   sphere of every tool (lazy-loaded near the viewport, WebGL2 only),
   "your files never leave your device" explainer + benefits, and a
   final CTA with RotatingText + CircularText.
Reduced motion: no CSS keyframes, no rotation/autoplay, scroll effects
show final state. Checked: no sideways scroll at 320/375/768/1024/1440,
no console errors, typecheck, lint, tests and static build (74 pages).
Preloader / logo-into-header animation: not built yet (owner: later).
- 2026-12-13 (round 2): faster tool tabs, TextLoop ribbons in place of the CSS marquee, word-by-word heading animation, hero search typewriter + quick-pick icons, elastic "Quick Sort" wordmark, sphere loads in ~1 s with a placeholder, image editor flip preview fixed, meta title/description fixes (home canonical + own title, 404 title, long/short descriptions).

## 2026-12-13: SEO audit fixes + cookie banner PageSpeed check (docs/SEO-AUDIT.md)

Fixed the items from the SEO audit, pre-launch (still `noindex`, no design
changes): added missing `openGraph.url` on the 8 non-tool pages (og:image
was already covered by PR #36); shortened 7 tool titles over 60 characters
and lengthened 23 meta descriptions under 115 characters to 115-160 chars;
expanded `tools/registry.ts` `related[]` to 4-6 entries per tool so every
published tool (including `font-maker`) is linked from at least one other
tool; fixed `app/sitemap.ts` so `lastModified` is a fixed, hand-bumped date
instead of `new Date()` on every build; added a visible `focus-within` ring
to three search inputs that had `outline-none` with no replacement focus
indicator.

Also investigated the reported PageSpeed mobile drop (99 -> 87) after PR
#36. Could not reach the live site from this session (same limit as the
audit) so the exact live number wasn't confirmed, and local lab testing
(Moto G4 profile, 4x CPU throttle, slow 4G) did not reproduce the cookie
banner becoming the LCP element or a CLS/TBT regression outside noise.
Applied anyway as good practice: `CookieBanner` now loads via
`next/dynamic` instead of a static import in the root layout, and its
card is smaller (icon, heading, body text, padding) below the `sm`
breakpoint, with buttons kept at the 48 px design-system height. Consent
Mode's inline boot script is unchanged. Typecheck, lint, 29/29 tests and
a full production build all passed. Squash-merged into main; re-run
PageSpeed Insights on the live deploy to confirm the real number.

## 2026-12-14: Batch A-C (thin-page rewrites, SEO fixes, category hubs)

- **Batch A**: rewrote the remaining thin tool pages and fixed real
  claim/code mismatches found while rewriting them. Merged into main.
- **Batch B**: fixed 17 tool titles/descriptions to the 50-60 char
  title / 130-155 char description rule, and raised 15 tools under the
  3-inbound-link minimum via `related[]` edits in `tools/registry.ts`.
  Merged into main, confirmed on `origin/main`.
- **Batch C**: built the 4 category hub pages (`/tools/pdf/`,
  `/tools/image/`, `/tools/document/`, `/tools/utilities/`) via
  `app/tools/[category]/page.tsx` + `content/categories/*.ts`, linked
  from the header, footer and `/tools/`, added to `app/sitemap.ts`. Ran
  the same title/description/H1/canonical/schema check on the non-tool
  pages (home, `/tools/`, about, contact, 4 legal pages): fixed 7
  titles + 2 descriptions, added missing `BreadcrumbList` JSON-LD to
  all 4 legal pages. Owner caught 2 factual mismatches on the PDF hub
  (Split PDF's "pulls chosen pages" claim - it actually turns every
  page into its own file; Merge PDF's vague "up to several" - the real
  limit is 3 files) - fixed both, plus 3 more found the same way while
  auditing the other 3 hubs (Case Converter shows all 8 cases at once,
  not 4; World Clock's base is a fixed Pakistan time, not generic;
  Image Compressor lets you choose JPG/WEBP output, it doesn't "keep
  the existing format"). Merged into main, confirmed on `origin/main`.
- **Legal pages accuracy pass**: audited About, Cookie Policy and
  Privacy Policy against the real code (`grep` for `document.cookie`/
  `set-cookie`, installed packages, service worker, dynamic `import()`
  usage) and fixed 3 overstated claims: no cookies or analytics/ads
  service are active today (the consent choice itself is `localStorage`,
  not a cookie), and the site needs the network once per tool, briefly,
  to fetch that tool's code-split chunk - it isn't fully offline before
  that. Merged into main, confirmed on `origin/main`.
- **Header mega-menu rebuild**: replaced the separate Tools/Converters
  dropdowns (which produced a large blank area because 6 uneven-height
  groups were forced into a 4-column grid) with one "Tools" dropdown:
  5 balanced columns (PDF, Image split into 2, Document, Utilities),
  each heading linking to its category hub in the category's accent
  color, long tool names no longer wrap, an "All tools" link at the
  bottom, fits 1366x768 without page-level scrolling. Also fixed a real
  bug while building this: hovering opened the menu, then the click
  handler's own toggle immediately closed it again. Removed `isNew`
  from 28 over-used registry entries, kept it on 15 genuinely recent
  tools. Merged into main, confirmed on `origin/main`.
- **Batch D**: added `/help/` (every published tool grouped by
  category, one-line description + link each, plus common questions -
  file limits, privacy, mobile, download problems - pulling the real
  `MAX_FILES_PER_BATCH`/`MAX_FILE_SIZE_MB`/`MAX_PDF_PAGES` values from
  `config/limits.ts`) and `/guides/` + 5 guides (`content/guides/*.ts`):
  how to merge PDF files, turn photos into one PDF, open iPhone HEIC
  photos on Windows, shrink photos for email, and open a CSV as a real
  Excel workbook - each grounded in the same tool-engine facts already
  verified for the category hubs. Added Guides/Help to the footer and
  sitemap, and "help" to the registry's reserved-slug list. Merged into
  main, confirmed on `origin/main`.

### Pending / still open

- **Legal pages - needs the owner to confirm, not something code can
  answer**: (1) the contact form's stated reply time ("usually within a
  couple of days") is an operational promise, not verifiable from code;
  (2) Terms' "Governing law" section is deliberately left vague (no
  named jurisdiction) - say if a specific country/state should be
  named; (3) no registered business name or address appears anywhere in
  the codebase (confirmed via grep) - say if real company details
  should be added; (4) Resend's own data-retention policy for sent/
  received contact-form emails can't be verified from this repo; (5)
  most importantly, whether Vercel's dashboard has "Web Analytics" or
  "Speed Insights" switched on for this project outside the repo's own
  code - if either is on, the Cookie Policy/Privacy Policy's current
  "no analytics active today" wording would need to change, and this
  can only be checked in the Vercel dashboard itself, not from here.
- No other Batch E work has been scoped yet - next steps need the
  owner's direction once the above is confirmed.

## 2026-12-14: Final pre-launch pass (sitemap, robots.txt, llms.txt, schema)

No new tools, no AVIF, no new guides - launch prep only.

- **Sitemap/robots verified, not rebuilt**: `app/sitemap.ts` already
  covers every public page (home, `/tools/`, the 4 category hubs, 63
  published tools, `/help/`, `/guides/` + its 5 guides, and the 7
  legal/company pages) - 82 `<loc>` entries confirmed in a real build.
  `metadataBase`/`absoluteUrl` already default to `https://quicksort.site`
  unless `NEXT_PUBLIC_SITE_URL` overrides it in Vercel (owner to confirm
  that env var isn't set to something else). `app/robots.ts` now links
  `Sitemap:` in both branches (previously only once indexing was on).
- **llms.txt**: already existed, generated from the registry - added
  each category hub link, a Guides section and Help/Guides links to the
  About section so it stays complete as those pages were added.
- **llms-full.txt** (new, `app/llms-full.txt/route.ts`): same map, but
  with each tool's real quick-answer/features/limits and each guide's
  quick-answer inlined, pulled from the same content files the pages
  themselves render, so it can't drift from what the site actually says.
- **AI crawlers**: checked each vendor's current docs (OpenAI, Anthropic,
  Perplexity, Google, Microsoft, Apple - see the comment in
  `app/robots.ts` for the sources checked 2026-12-14) and split them
  into two groups. Search/answer bots (OAI-SearchBot, ChatGPT-User,
  Claude-User, Claude-SearchBot, PerplexityBot, Perplexity-User,
  Googlebot, GoogleOther, Bingbot, Applebot) now get an explicit `allow`
  group in `app/robots.ts` once indexing is on, so a future narrower
  rule can't catch them by accident. Training bots (GPTBot, ClaudeBot,
  Google-Extended, Applebot-Extended) were deliberately left alone -
  the owner asked to decide that separately.
- **Schema (JSON-LD)**: read every `@type` block on home, every tool
  page, the 4 category hubs, `/help/` and both guide pages - all match
  what's visibly rendered (same FAQ arrays, same titles/descriptions),
  and none of them invent an `AggregateRating` or `Review`.
- **Answer-friendly content**: every tool already has a `quickAnswer`
  rendered right under its H1, every category hub has an `intro`, and
  every guide has a `quickAnswer` - no page was found missing one, so
  nothing needed fixing here.
- **Batch D**: confirmed already merged into `origin/main` (commit
  `0d75543`, which also carries the `docs/PROGRESS.md` update) - no
  re-merge needed.
- **Search and 404 tested**: the hero search combobox was driven with a
  real Playwright run - typing "heic to jpg" showed the matching tool in
  the dropdown, and Enter navigated straight to `/heic-to-jpg/`. A
  non-existent URL correctly served the existing 404 page (HTTP 404).
- **Indexing**: left untouched - `NEXT_PUBLIC_ALLOW_INDEXING` was not
  set during this pass, `robots.txt` still serves `Disallow: /` by
  default, and the `allow`-branch code in `app/robots.ts` was verified
  by reading it, not by actually flipping indexing on in a build.
- Full quality gate (typecheck, lint, 29/29 tests, production build -
  158 pages including the 2 new `.txt` routes) passed.

### Still open (same owner questions as before, unchanged)

- Legal-page confirms from the previous entry (reply-time wording,
  Terms' governing-law jurisdiction, no invented company name/address,
  Resend's own retention policy, and whether Vercel Analytics/Speed
  Insights are on) - owner said they'll confirm these are off.
- `NEXT_PUBLIC_SITE_URL` in Vercel - confirm it's unset (or set to
  `https://quicksort.site`) so canonical URLs match.
- Launch day: set `NEXT_PUBLIC_ALLOW_INDEXING=true` in Vercel, then
  submit the sitemap in Google Search Console and Bing Webmaster Tools.

## 2026-12-14: Allow every AI crawler once indexing is on (owner decision)

The owner decided to allow the training bots too, rather than opt out
(answering the open question from the previous entry): `app/robots.ts`
now gives GPTBot, ClaudeBot, Google-Extended and Applebot-Extended the
same `allow: "/"` rule as the search/answer bots, once
`NEXT_PUBLIC_ALLOW_INDEXING` is on. `noindex` itself is untouched -
verified `/robots.txt` still serves `Disallow: /` by default.

Checked each other vendor's own docs before adding its crawler, per the
owner's "only if their official docs confirm the crawler name" rule:
- **Meta**: `Meta-ExternalAgent` (developers.facebook.com/docs/sharing/
  webmasters/crawler) - training.
- **Mistral**: `MistralAI-User` (docs.mistral.ai/robots - explicitly
  "not used to crawl the web... nor to train generative AI models") in
  the search/answer group, and `MistralAI-Training` (same page,
  explicitly a training crawler) in the training group.
- **Common Crawl**: `CCBot` (commoncrawl.org/ccbot) - training (its
  dataset is widely used to train language models).
- **Amazon**: `Amazonbot` (developer.amazon.com/amazonbot - Amazon's
  own docs say it "may be used to train Amazon AI models") in the
  training group, and `Amzn-SearchBot`/`Amzn-User` (same docs, not used
  for AI training) in the search/answer group.
- **DuckDuckGo**: `DuckAssistBot` (duckduckgo.com help pages, the bot
  behind AI-assisted answers) in the search/answer group.
- **xAI/Grok**: left out entirely - no official crawler-name
  documentation was found for it, so it isn't named either way (it
  still gets the default "*" allow rule once indexing is on, same as
  every other unnamed bot).

Typecheck, lint, 29/29 tests and a full production build passed.

## 2026-12-14: PageSpeed ARIA fix on the home page tool explorer

PageSpeed flagged `<ul role="tabpanel">` in `components/home/
ToolExplorer.tsx` as an invalid ARIA role for that element (`<ul>`'s
implicit role is "list", which doesn't allow being overridden to
"tabpanel"). Moved `role="tabpanel"` and its ARIA attributes onto a
wrapping `<div>` (keeping the same Motion mount/unmount animation and
stagger, since Framer Motion's variant propagation doesn't depend on
the DOM being a direct parent/child), and left the `<ul>` as a plain
list inside it. Also gave the tabs and panel real `id`/`aria-controls`/
`aria-labelledby` links (they previously only had a loose `aria-label`
echoing the tab's text, with no element actually pointing at another).
Checked every other `role="..."` in the codebase for the same kind of
mismatch - all of them (combobox on `<input type="search">`, listbox/
option, status, alert, dialog, switch, img, group, the shared
drop-zone `role="button"` divs with `tabIndex`/keyboard handling) use
roles their host elements actually allow, so nothing else needed
fixing. No visual or design change - verified with a real Playwright
run (tab click still switches panels, same grid layout, same
animation) and a screenshot. Typecheck, lint, 29/29 tests and a full
production build passed before merging into `origin/main`.

## 2026-12-14: Consistent clickable-card hover/focus effect

Added one shared CSS utility to `app/globals.css` - `.qs-card` (on the
link/card) and `.qs-card-icon` (on its icon's background span) - and
applied it to every clickable tool/guide card: the home page tool
explorer, `/tools/` (`ToolsDirectory.tsx`), the 4 category hub grids,
each tool page's "Related tools" cards, the `/guides/` cards, and the
`/help/` tool links. On hover: red border, a 2px lift and a soft
red-tinted shadow (all via `color-mix(in srgb, var(--color-primary) ...)`,
not a new hex value), plus a stronger red tint on the card's own icon
background - 200ms transition throughout. The same red border (and icon
tint) also applies on real keyboard focus (`:focus-visible`), on top of
the existing visible focus-ring outline, not instead of it.

The lift/shadow only fire under `@media (hover: hover) and (pointer:
fine)`, confirmed false on an emulated touch device, so touch screens
never get a stuck hover. The lift itself is skipped under
`prefers-reduced-motion: reduce` (confirmed via Playwright with
`reducedMotion: "reduce"` - border/shadow still change instantly,
`transform` stays `none`), per CLAUDE.md's animation rule. No new
library, no layout-affecting property animated (only `transform`,
`box-shadow`, `border-color`, `background-color`/`color`), so no
layout shift.

Left `components/home/ProblemsGrid.tsx`'s "Problems we solve" cards
alone - they're a deliberately distinct, owner-approved premium effect
(glow, rotating arrow pill, `hover:border-transparent`) from an earlier
milestone, and weren't named in this request's page list.

Typecheck, lint, 29/29 tests and a full production build passed.
Playwright-verified hover (red border + shadow + -2px transform),
keyboard Tab-focus (red border, no transform), reduced-motion hover
(red border, no transform) and touch-device `hover: hover` (false) on
real pages before merging into `origin/main`.

## 2026-12-14 - mobile drawer + mobile editor toolbar fixes

Owner-reported bugs from screenshots, fixed and merged into
`origin/main`:

1. **Mobile drawer had an extra "All tools" link** the desktop nav
   doesn't have as a top-level item (desktop only has it nested inside
   the Tools dropdown panel). Removed the standalone
   `components/layout/Header.tsx` mobile link, moved its `border-t`
   divider styling onto the adjacent "About" link so the visual divider
   is kept. The "All tools" link inside the Tools accordion's own panel
   was left alone - it matches desktop.
2. **Rich-text editor toolbar (Text to PDF / Markdown to PDF / HTML to
   PDF - `RichTextPdfWorkspace.tsx`, shared by all 3) didn't wrap on real
   phone widths** - it was a single `flex-nowrap overflow-x-auto` row
   below the `sm:` breakpoint, forcing a horizontal swipe to reach every
   button. Changed to `flex-wrap` at every width, so it now wraps into
   several short rows on mobile, matching the owner's reference image.
   The A4 page-preview container's own horizontal scroll (a different,
   intentional div) was left untouched.

Typecheck, lint, 29/29 tests and a full production build passed.
Playwright-verified both fixes at a 390x844 mobile viewport before
merging into `origin/main`.

## 2026-12-14 - contact form: fixed fake "Message sent" with no Resend activity

Owner reported `/contact/` showing "Message sent" with nothing arriving
in Resend and no API key activity at all - meaning Resend was never
even called.

**Cause:** the hidden honeypot field in `ContactForm.tsx` was labelled
"Company". Browser and password-manager autofill (Chrome, LastPass,
Dashlane, etc.) reads the raw label text even when the field is
visually hidden/`aria-hidden`, and "Company" is a common saved-profile
field - so autofill was silently filling it in for real people. The
honeypot check in `app/api/contact/route.ts` runs first and returns
`{ ok: true }` immediately, before ever calling Resend, which is why
the UI showed success while Resend logged nothing.

Fixed:
- Renamed the honeypot's label from "Company" to "Leave this field
  blank" - a phrase no autofill profile matches - so it only catches
  bots that blindly fill every field, not real users with saved
  profiles.
- `route.ts` now checks the Resend response body for a real message
  `id`, not just an OK status, before reporting success.
- Added `console.warn`/`console.error` logging for every path that was
  silently swallowing a message (honeypot tripped, missing
  `RESEND_API_KEY`, Resend returned a non-OK status, Resend returned OK
  with no id, the fetch itself threw) - each logs only a generic reason
  and status code, never the sender's name, email or message text.

Typecheck, lint, 29/29 tests and a full production build passed before
merging into `origin/main`.

## 2026-12-15 - one consistent title format site-wide

Owner asked to remove "|" and en-dash separators from every page title
and use a single format everywhere: "Keyword: short benefit - Quick
Sort", under 60 characters, main keyword first.

Updated `title` in all 64 published tool content files
(`content/tools/*.ts`), all 4 category hubs (`content/categories/*.ts`),
all 5 guides (`content/guides/*.ts`), every static page (about, contact,
cookie policy, disclaimer, guides hub, help, privacy policy, terms,
`/tools/`) and the home page (`app/page.tsx` plus the root layout's
fallback title in `app/layout.tsx`). Tool/category/guide pages already
read `content.title` for `<title>`, OpenGraph and Twitter card metadata
from one field, so this one edit per file covers all three. The
per-tool OG share image (`opengraph-image.tsx`) uses the page's `h1`,
not `title`, so it needed no change.

Added `tests/unit/page-titles.test.ts`, which checks every published
tool, category and guide title: ends with " - Quick Sort", has no "|"
or en-dash, is 60 characters or under, and has a "Keyword: benefit"
shape before the suffix - so a future title that breaks the format
fails the test suite, not just a manual read-through.

Typecheck, lint, 32/32 tests and a full production build passed before
merging into `origin/main`.

## 2026-12-15 - keyword research + content, batch 1 of 3 (PDF tools)

Owner asked for keyword research (competitor pages + autocomplete/PAA
style patterns, no paid tools) and a content pass per tool: unique meta
description, H1, 2-3 H2s and 4-6 FAQs answering real long-tail
questions. Title format/separators untouched, per the owner's
instruction - only the wording inside the existing "Keyword: benefit -
Quick Sort" shape could change, and only where research showed a
clearly better primary keyword (none did this batch, so no titles or
H1s changed).

Added `docs/KEYWORDS.md`: one primary keyword, 3-5 long-tail keywords
and the search intent for every published tool across all 4 categories,
plus the sitewide patterns the research kept surfacing (free/no
sign-up/no watermark as the #1 trust signal, "is my file uploaded"
privacy questions, size/page/batch limits, "without losing quality",
format-specific gotchas like transparency flattening or scanned PDFs
having no text layer, and "no install/offline"). Awaiting the next two
batches (image, then document/utilities) to fill in the rest.

Applied to all 13 published PDF tools (jpg/png/image-to-pdf, text/
markdown/html-to-pdf, pdf-to-jpg/png/text/html/markdown, merge-pdf,
split-pdf): refreshed meta descriptions with real long-tail phrasing,
and expanded the 7 thinnest pages (pdf-to-jpg, pdf-to-png, pdf-to-text,
pdf-to-html, pdf-to-markdown, merge-pdf, split-pdf - each previously
only 1 guide section and 3 FAQs) to 2-3 guide sections and 5 FAQs. Along
the way, fixed two inaccurate claims this surfaced: PDF to PNG's intro
wrongly implied PNG output keeps transparency (a PDF page is always
opaque, so it doesn't), and PDF to Text's FAQ now explicitly points a
scanned-PDF search to Image to Text (OCR), the one tool that actually
does OCR.

Typecheck, lint, 32/32 tests and a full production build passed. A
table of old vs. new meta description and H1 for every PDF tool is
with the owner for approval before this batch merges into
`origin/main`.

### Owner review found one real inaccuracy - fixed before merging

The owner approved the batch on the condition that every flagged claim
be checked against the real engine code first. Checking
`engines/pdf/images-to-pdf.ts` against pdf-lib's own `PngEmbedder`
source (`embedAlphaChannel` -> `SMask`) showed that PNG/WEBP/GIF
transparency is embedded into the PDF as a real alpha channel, not
flattened to opaque white pixels the way the JPG export path does (that
one explicitly fills white before drawing, confirmed in
`engines/image/convert.ts`). The existing PNG to PDF and Image to PDF
copy ("transparent areas are filled with white") was therefore
inaccurate about the mechanism, even though a typical PDF viewer still
*shows* white there (an empty PDF page has nothing else painted behind
it). Reworded every mention in both tools' meta description, limits,
guide section and FAQ to say transparency is kept/embedded, and that it
*looks* white in a viewer only because the page itself is blank there -
accurate about both the mechanism and what the user will actually see.

Other flagged claims checked out as already accurate and were left
alone: Split PDF's "up to 200 pages" matches `MAX_PDF_PAGES` in
`config/limits.ts` exactly; "without losing quality" on JPG to PDF and
Merge PDF is true (JPG to PDF decodes once and re-encodes losslessly as
PNG with no resize; Merge PDF uses pdf-lib's `copyPages`, which copies
pages without re-encoding anything); PDF to HTML's "one section per
page, no CSS clutter" matches `engines/pdf/pdf-to-html.ts` exactly (one
`<section>`/`<h2>`/`<p>` per page, no inline styles at all). PDF to
PNG's meta description changed from the vaguer "high-resolution" to the
precise, already-used-elsewhere "2x-resolution", matching the `scale =
2` default in `engines/pdf/pdf-to-image.ts`.

Typecheck, lint, 32/32 tests and a full production build passed again
after these fixes, and this batch merged into `origin/main`.

## 2026-12-15 - keyword research + content, batch 2 of 3 (image tools)

Owner approved batch 1 with conditions, then said to continue
unattended through the remaining batches, verifying every claim
against the real engine code before merging each one.

Reviewed all 27 published image tools. Most already had solid content
(6-7 guide sections, 5-6 FAQs, mostly accurate claims) from an earlier
pass. Expanded the 3 thinnest pages (heic-to-png, image-to-text,
image-compressor - each only 1 guide section and 3 FAQs) to 2+ sections
and 5 FAQs, and refreshed their meta descriptions with real long-tail
phrasing.

Fact-check pass found and fixed 3 real inaccuracies:
- JPG to PNG claimed it "keeps transparency" - a JPG has no alpha
  channel to keep, so this was reworded to the true claim (keeps every
  pixel of detail, lossless).
- Image Compressor claimed both JPG and WEBP output flatten
  transparency to white - checked `engines/image/compress.ts`: only
  the JPG branch fills white; WEBP keeps its alpha channel. Fixed
  everywhere this was claimed.
- PNG to BMP claimed transparent areas are "flattened onto a solid
  background" (implying white). Checked `engines/image/convert.ts`'s
  `encodeBmp`: it has no white-fill step for the BMP target and reads
  raw RGB straight from canvas `getImageData`, which is black for any
  area the source left fully transparent. The real result is black,
  not white - reworded the copy to say so and flagged it below as a
  genuine engine bug worth fixing, not just a wording issue.

Everything else checked out true against its engine file and was left
unchanged: JPG-target conversions filling white, PNG/WEBP/AVIF/GIF
targets keeping transparency, HEIC's "only the primary photo of a Live
Photo/burst converts" (heic2any's default), Image to ICO's three real
sizes (16/32/48px, matching `ICO_SIZES`), Image Editor's PDF export
filename (`quicksort-image.pdf`, matching `ImageEditorWorkspace.tsx`),
and Convert Image to 300 DPI only writing print-density metadata,
never resampling pixels (matching `png-dpi.ts`).

Typecheck, lint, 32/32 tests and a full production build passed. This
batch merged into `origin/main`.

**Flagged for a future engine fix (not done here - a content/copy task,
not a code change):** `engines/image/convert.ts`'s `encodeBmp` should
fill white before drawing for a BMP target, the same way the JPG branch
already does, so a transparent PNG converted to BMP comes out on a
white background instead of black.

## 2026-12-15 - keyword research + content, batch 3 of 3 (document + utilities)

Reviewed all 23 published document/data and utility tools. Unlike the
PDF and image batches, every one already had solid content (2-7 guide
sections, 4-6 FAQs) and an already-unique, already-under-155-character,
already-keyword-first meta description from an earlier pass - so this
batch was pure verification, no rewriting.

Checked every real-feature claim against its engine file: Excel to
CSV/JSON's "only the first sheet is read"
(`engines/data/spreadsheet.ts`), CSV to Excel's "one plain Sheet1, no
formulas/formatting" (same file), CSV to JSON/JSON to CSV's header-row
and array-of-objects assumptions (`engines/text/csv-json.ts`), Text to
Word's "plain paragraphs only, split on blank lines"
(`engines/pdf/text-to-word.ts`), QR Code Reader not claiming multi-code
detection (matches `jsQR`'s single-result decode), and World
Clock/Case Converter's narrower claims - all checked out true. Nothing
needed fixing, so no content file changed in this batch.

This closes out the 3-batch keyword research + content task (PDF,
image, document/utilities). See the final report below for the
site-wide summary and the pages still worth more work.

## 2026-12-15 - keyword research + content task: final report

**What changed, across all 3 batches:**
- Added `docs/KEYWORDS.md`: primary keyword, 3-5 long-tail keywords and
  search intent for every one of the 64 published tools, grounded in
  competitor research (iLovePDF, Smallpdf, Adobe Acrobat online,
  CloudConvert, Convertio, TinyPNG, Squoosh) and common
  autocomplete/"People also ask" patterns - written fresh in our own
  words, nothing copied.
- Rewrote meta descriptions and expanded thin guide-section/FAQ content
  for 13 PDF tools and 3 image tools that were previously under-built
  (1 guide section, 3 FAQs). All other tools already met the bar and
  only needed their claims checked, not rewritten.
- No title, H1, or title separator/format changed anywhere - no tool
  had a clearly better primary keyword than its current one, and the
  "Keyword: benefit - Quick Sort" format from the earlier title-unify
  task was left untouched throughout, per instruction.

**Real inaccuracies found and fixed (fact-check pass, all three
batches):**
1. PNG to PDF / Image to PDF claimed transparent areas are "filled with
   white." pdf-lib's `PngEmbedder` actually embeds a real alpha channel
   (`SMask`) - transparency is kept, not flattened. It only *looks*
   white in most viewers because an empty PDF page has nothing else
   painted behind it. Fixed everywhere this was claimed.
2. PDF to PNG's "high-resolution" was vague; tightened to the precise,
   already-used-elsewhere "2x-resolution" (`scale = 2` in
   `pdf-to-image.ts`).
3. JPG to PNG claimed it "keeps transparency" - a JPG has no alpha
   channel to keep. Reworded to the true claim (keeps every pixel of
   detail).
4. Image Compressor claimed both its JPG and WEBP outputs flatten
   transparency to white; only the JPG branch actually does
   (`engines/image/compress.ts`). Fixed.
5. PNG to BMP claimed transparency is "flattened onto a solid
   background" (implying a deliberate white fill, like the JPG and PDF
   paths). The BMP encoder (`engines/image/convert.ts`'s `encodeBmp`)
   has no white-fill step and reads raw RGB straight from canvas
   `getImageData`, which comes out **black** for a fully transparent
   source pixel, not white. Fixed the copy to state the real (black)
   result.

**Flagged as a genuine product bug, not fixed here (this was a content
task, not a code change):** `encodeBmp` in `engines/image/convert.ts`
should fill white before drawing for a BMP target, the same way the
JPG compression/conversion paths already do, so PNG to BMP (and Image
Converter's BMP output) produces a white background for a transparent
source image instead of black. Worth a small, separate code fix.

**Pages still weak / what to add next:**
- No tool is "weak" in the sense of missing the minimum bar (every
  published tool now has at least 2 guide sections and 4 FAQs, an
  accurate, unique, sub-155-character meta description, and no false
  claims found in this pass).
- The thinnest pages before this task - pdf-to-jpg, pdf-to-png,
  pdf-to-text, pdf-to-html, pdf-to-markdown, merge-pdf, split-pdf,
  heic-to-png, image-to-text, image-compressor - are now at 2-3 guide
  sections and 5 FAQs, matching the task's floor, but still have less
  depth than the richest pages on the site (6-7 sections, 6 FAQs, a
  comparison table, a worked example). They'd benefit most from a
  future pass adding a comparison table and a concrete "say you..."
  worked example, the way jpg-to-png, png-to-jpg, and the other
  heavily-built image converters already have.
- `world-clock`'s long-tail opportunity ("time difference calculator",
  "pakistan time vs other countries") is noted in `docs/KEYWORDS.md`
  but its H1/intro weren't revisited in this pass - worth checking
  separately whether its guide content already leans into the
  Pakistan-specific angle enough to rank for that, since it's the one
  tool flagged as worth a non-global angle.
- No competitor FAQ/PAA research was done per-tool for the 23
  document/utility tools in batch 3, since their existing content
  already matched the task's bar - a future, deeper keyword pass
  specifically for that category (most are developer-tool-shaped
  queries: "csv to json online free", "json to yaml for kubernetes")
  could still turn up more long-tail phrasing worth adding, even though
  nothing inaccurate was found.

## 2026-12-15 - BMP transparency bug fixed

The product bug flagged above is fixed. `convertImage` in
`engines/image/convert.ts` now fills the canvas white before drawing
for `toFormat === "bmp"` too, not just `"jpg"`, so a transparent source
pixel is flattened onto white before `encodeBmp` reads the canvas's
pixel data. This covers both PNG to BMP and the Image Converter tool's
BMP output, since both call the same shared `convertImage` function.
Added a unit test (`tests/unit/engines/image-convert.test.ts`) with a
mocked canvas/`createImageBitmap` that proves a transparent source
pixel comes out as white (255,255,255) in the encoded BMP bytes.
Updated `content/tools/png-to-bmp.ts`'s limits, guide section and FAQ
to describe the corrected white-fill behavior, and added a correction
note to the Batch 2 entry in `docs/KEYWORDS.md`. Typecheck, lint, tests
and build passed; merged into `origin/main`.

## Added 2026-12-26 (owner request)
- excel-to-pdf - tested - tables, header repeat, fit to 1-3 pages, xlsx pictures; no colours, merges or charts
- word-to-pdf - tested - headings, lists, tables, pictures, alignment, fit to 1-3 pages; no colour or font size
- text-diff-checker - tested - line and word diff, 10,000 lines a side
- favicon-maker - tested - ICO, PNG sizes, manifest, HTML tags, ZIP
