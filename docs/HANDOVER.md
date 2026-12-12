# Handover - Quick Sort

Written 2026-12-12, moving from Claude Code CLI to Claude Code on the web.
Read this together with `CLAUDE.md` (project rules - still the source of
truth and unchanged by this handover), `docs/PRD.md` (product spec),
`docs/DECISIONS.md` (full decision log with reasoning - this file only
summarizes it) and `docs/PROGRESS.md` (one line per tool).

## What is done

- **Setup**: Next.js 16.5.1 App Router, static export (`output: "export"`,
  `trailingSlash: true`), TypeScript strict, Tailwind v4 with the CLAUDE.md
  design tokens, pnpm, Vitest + Testing Library, Playwright. `pnpm dev`,
  `pnpm build`, `pnpm lint`, `pnpm run typecheck`, `pnpm test`,
  `pnpm test:e2e` all work.
  - `pnpm start` (`next start`) does **not** work and will not be fixed -
    this project is `output: "export"`, which has no server to start. To
    preview a production build locally, serve the `out/` folder instead,
    e.g. `pnpm build && pnpm exec serve out` (`serve` is already a
    devDependency, used by `playwright.config.ts`'s `webServer`).
- **Tool registry** (`tools/registry.ts`): 58 entries. Only 3 are
  `status: "published"` - `jpg-to-png`, `png-to-jpg`, `jpg-to-webp`. The
  other 55 are `status: "planned"` (Release 1 table from `docs/PRD.md`,
  plus genuinely browser-only extras found while reviewing the
  Momentix-Tool reference site and a later owner-supplied tool list - see
  DECISIONS.md for exactly which ones and why). `assertRegistryIsValid`
  checks for duplicate/reserved slugs and broken `next`/`related` links;
  it passes. PDF-to-Word, Word-to-PDF, Excel-to-PDF and similar
  server-needing tools were checked against `docs/PRD.md`'s own "needs a
  server" table and are correctly **absent** from the registry.
- **Shared engines**:
  - `engines/image/convert.ts` - canvas-based convert (JPG/PNG/WEBP/AVIF
    decode, GIF/BMP recognized), `validateImageFile`, `outputFileName`,
    `canEncodeTo` (feature-detects canvas encode support, e.g. AVIF encode
    is never supported - see Open decision below), and
    `detectRealFormat` (reads the file's real magic bytes - PNG/JPG/GIF/
    BMP/WEBP/PDF - ignoring file name and MIME type).
  - `engines/pdf/images-to-pdf.ts` - `imageToPdf(file)`, built on `pdf-lib`:
    normalizes any readable image to PNG via the canvas engine, embeds it
    as a single-page PDF. Reused by the dropdown's "PDF" target below.
- **Shared tool page template** (`app/[tool]/page.tsx` +
  `components/tools/ToolHero.tsx`, `TrustRow.tsx`, `FaqAccordion.tsx`):
  breadcrumb, hero with format badges, workspace, numbered "how to use"
  cards, icon feature cards, optional comparison table, animated FAQ
  accordion, related-tool cards. SEO: per-tool title/description/canonical/
  OG from `content/tools/{slug}.ts`, WebSite/BreadcrumbList/
  SoftwareApplication JSON-LD only (no fake JSON-LD).
- **Shared converter workspace** (`components/tools/converter/
  ConverterWorkspace.tsx`): animated drop zone (click or drag, red
  "Select files" button), per-file thumbnails, blurred processing overlay
  with cancel, success panel with check mark and large Download button
  (ZIP for 2+ files), "Start over", related-tool pills. Handles empty,
  wrong-type, oversized, cancelled and failed states. A **"Convert to"
  dropdown** (JPG/PNG/WEBP/PDF) lets the user override the page's default
  target format; each file shows its real detected format (via
  `detectRealFormat`) next to its size. Picking PDF routes through
  `imageToPdf` instead of the canvas path. This is additive - the 3
  published tools behave exactly as before if the dropdown is left alone.
- **Content**: `content/tools/{slug}.ts` (plain `.ts` modules, not `.mdx` -
  see DECISIONS.md for why) for the 3 published tools. Each has an
  optional `comparisonTable` (caption + columns + rows) rendered as a real
  `<table>` in an `overflow-x-auto` wrapper - only on tools where it adds
  something, not forced everywhere.
- **Temporary home page** (`app/page.tsx` + `components/home/*`): a
  "Coming soon" page using the MIT+Commons-Clause React Bits "MicroSlats"
  WebGL background (approved exception, home-hero-only, see CLAUDE.md and
  DECISIONS.md), light-theme-tuned, with the real transparent logo. This
  **must be replaced** before launch with the real home page (header, mega
  menu, search, hero) - it is a placeholder only.
- **Tests**: 16 Vitest unit tests (image engine: `outputFileName`,
  `validateImageFile`, `detectRealFormat`; plus the home page). 6
  Playwright e2e tests (`tests/e2e/converters.spec.ts`): for each of the 3
  tools, a real sample file is uploaded through the real `<input
  type="file">`, converted, downloaded through a real browser `download`
  event, and the saved file is verified with `sharp` (real format, real
  120x80 dimensions, `hasAlpha` for the JPEG case). A second test per tool
  uploads a `.txt` file and checks it is rejected with a clear message and
  Convert stays disabled.
- Disk space: cleaned without asking, as pre-approved (npm cache, pnpm
  store prune, my own temporary clone folder) when free space dropped to
  ~3.1 GB during Playwright/pdf-lib installs. Currently ~4.5 GB free on
  `C:` (111 GB total, 96% used) - still tight. Two cleanup opportunities
  were shown to the owner and are awaiting a yes/no, not yet done: old
  unused Playwright Chromium cache versions (~2.3 GB total, only the
  newest is in use) and the Windows Temp folder (~359 MB). Recycle Bin is
  empty.

## What is tested

- `jpg-to-png`, `png-to-jpg`, `jpg-to-webp`: real browser upload -> convert
  -> download, verified byte-for-byte correct (format, dimensions, alpha)
  via Playwright + sharp. Wrong-file-type rejection also verified.
- Pure logic (`outputFileName`, `validateImageFile`, `detectRealFormat`,
  home page content) covered by Vitest.
- Full quality gate (typecheck, lint, unit tests, build) passes as of the
  last commit.

## What is NOT tested

- The "Convert to" dropdown and PDF-output path are implemented and pass
  typecheck/lint/build, but have **not** been driven through a real
  browser or added to the Playwright suite yet (no e2e test picks a
  non-default target or downloads a PDF and checks it with `pdf-lib`/
  `pdfjs-dist`). Do this before calling the dropdown feature done.
- Mobile responsiveness is believed correct from code review (Tailwind
  `sm:`/`grid`/`flex-wrap` classes, `overflow-x-auto` on the comparison
  table) but has **not** been visually confirmed at 320/375/768 px in a
  real mobile viewport. The Chrome automation tool's window-resize did not
  actually change the tab's viewport in this environment (tried twice);
  this needs a real device, browser DevTools device mode, or a working
  resize tool to actually verify CLAUDE.md's "test 320, 375, 768, 1024,
  1440" rule.
- The comparison-table content structure has only been applied to the 3
  published tools, as a proof of the pattern - not yet to any other tool
  (there are no other built tool pages yet).
- Any tool beyond the 3 published ones: registry entries exist as
  `planned` only - no page, engine, or content file. Do not assume they
  work.
- AVIF output tools (`jpg-to-avif`, `png-to-avif`, `webp-to-avif`): not
  built. Confirmed no browser can encode AVIF via `canvas.toBlob` - needs
  `@jsquash/avif` (Apache-2.0, WASM) or should be dropped to decode-only
  (`avif-to-png`, `avif-to-webp`). **Owner decision needed**, logged in
  DECISIONS.md, not decided unilaterally.

## Pending / not started

- Playwright run for the "Convert to" dropdown + PDF path (see above).
- Visual mobile check (see above).
- The rest of Release 1 (CLAUDE.md "Release 1 build order", batches of 5,
  after the first-3-tools approval): remaining easy image converters ->
  utility converters -> document/data converters -> PDF converters ->
  HEIC/OCR last.
- The Momentix-Tool-derived extras and the owner's fuller tool list
  (BMP/GIF/Base64/XML/YAML/etc., all `status: "planned"` in the registry)
  - feasibility notes already recorded in DECISIONS.md (BMP needs a
    hand-rolled encoder, GIF decode only reads the first frame, DPI
    metadata needs manual patching, XML/YAML need small new deps).
- Header, mega menu, mobile drawer, footer, global search, real home page
  - explicitly deferred to their own later milestone per CLAUDE.md.
- Disk cleanup follow-through (old Playwright Chromium versions, Windows
  Temp) - awaiting owner's yes/no, listed above.
- Deleting the temporary Momentix-Tool reference clone - already done
  (it lived in this machine's session scratchpad, now removed); nothing
  outstanding there.

## Owner's latest requirements (apply to all future work, not just the 3 tools)

These were given after the first 3 tools were built and are **not**
elaborated on elsewhere in the docs - follow them for every tool from now
on, same as the rules already in `CLAUDE.md`:

- **UI**: every tool page uses the shared "premium" template as built for
  the 3 tools - centered hero with soft red glow and format badges, a
  bigger drop zone with a visible red "Select files" button and hover/drag
  animation, animated file cards, a blurred processing overlay, a success
  check mark with a large Download button, "How to use" as 3-4 numbered
  cards, "Features" as icon cards, an animated FAQ accordion, a trust row,
  and related-tool cards. Do not build a plainer one-off page for a new
  tool - extend the shared template/components instead.
- **Content structure**: keep content short for now (not yet the full
  500-700 words / 5-7 FAQs - that comes later, tool by tool, once tools
  are stable). But where a side-by-side comparison genuinely helps (e.g.
  format A vs format B), add a `comparisonTable` to that tool's content
  module and it will render automatically - this is optional per tool, not
  mandatory, and must never contain invented numbers or untested claims
  (CLAUDE.md's "no fake data" rule - this is why earlier claims like "much
  smaller file" or "25-35% smaller" were removed).
- **Mobile responsive**: everything built from now on must work at
  320-1440 px with no sideways scroll, per CLAUDE.md - the owner has
  explicitly re-emphasized this. Verify it for real (see "not tested"
  above) before marking a tool done, not just by inspecting Tailwind
  classes.
- **Converter workspace rule**: the shared `ConverterWorkspace` now
  supports a "Convert to" dropdown with real content-sniffed format
  detection (not file name or MIME type) - reuse this component and its
  `detectRealFormat`/`imageToPdf` building blocks for new tools rather
  than duplicating format-detection or PDF-embedding logic.
- **Scope discipline reaffirmed**: the owner asked, in the same
  conversation, to eventually build "all" the PDF and image converters
  from their fuller list - this has **not** been approved as the next
  step. The explicit, still-standing instruction is to stop after the
  first 3 tools and wait for a go-ahead before any further batch. Do not
  start a large new batch of tools without that go-ahead, even though the
  owner has expressed enthusiasm for the fuller list.
- **Housekeeping habit the owner expects**: check free disk space before
  installing any package and say so if it's under 3 GB (standing
  instruction from earlier in the project); only clean npm cache / pnpm
  store / your own temp clones without asking, list anything else with
  sizes and wait for a yes (Windows temp, browser cache, Recycle Bin, old
  files) - never touch Documents, Desktop, Downloads, Pictures, OneDrive,
  other projects, passwords or Claude settings.

## Environment notes

- Node v24.14.0, pnpm 12.29.0. `pnpm test` logs harmless jsdom
  "HTMLCanvasElement's getContext() ... not implemented" warnings - this
  is expected, jsdom has no real Canvas/WebGL; real image work is only
  verified by the Playwright e2e suite in a real Chromium.
- Git remote: `https://github.com/Ahad2010/quick-sort.git`, branch `main`.
  Local git identity for this repo only: `user.name "Ahad2010"` /
  `user.email "ahadnoor442@gmail.com"`.
