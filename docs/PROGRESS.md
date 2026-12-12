# Quick Sort - Release 1 progress

One line per tool. Status moves: planned -> in progress -> done -> tested
(or problem, with a note, if it gets stuck). Keep this current so work can
pick up again after a break or a usage limit. Order and batches follow
CLAUDE.md, "Release 1 build order".

## Project status (2026-12-12)

**Done:**
- `docs/PRD.md`, `docs/assets/logo.jpeg`, `docs/assets/design-system.jpeg`
  reviewed. Conflicts resolved in favor of docs/PRD.md (light theme only,
  red #D7262B / ink #1F2427 only, 57 launch pages not 27) - see
  `docs/DECISIONS.md`.
- `CLAUDE.md` written at the repo root (replaces the PRD's Codex/AGENTS.md
  instructions for this project, since we build with Claude Code).
- Hero layout references saved to `docs/assets/refs/` (Mindly, Synth Era,
  a Dribbble grid) - layout and spacing ideas only, not colors/text/images.
- React Bits "MicroSlats" component staged at
  `docs/assets/refs/react-bits-microslats/` for the future home hero
  background (not wired into the app yet). License exception recorded in
  `docs/DECISIONS.md` and `CLAUDE.md`.
- Next.js scaffold created (Next 16, TypeScript strict, Tailwind, ESLint,
  App Router, static export) and its source files (`app/`, `public/`,
  config files) moved into this repo. Local `pnpm install` was not finished
  before we moved to Claude Code on the web (laptop storage), so
  **`node_modules` and any lockfile are not present yet** - run
  `pnpm install` first, on the web session.
- Package manager is pnpm (not npm) - `package.json` has
  `"packageManager": "pnpm@12.29.0"`.

- `pnpm install` done, `pnpm build`/`pnpm dev` both verified. Design tokens,
  fonts (Plus Jakarta Sans, Inter, JetBrains Mono), Vitest + Playwright
  config are all in place.
- `tools/registry.ts` and `tools/types.ts` written: the 40 Release 1 tools,
  plus Momentix-sourced extras and the owner's fuller tool list (new
  entries, all `status: "planned"` until built) - see `docs/DECISIONS.md`
  for exactly what was added and why, and the feasibility notes (AVIF
  encode, BMP encode, GIF input, 300 DPI, XML/YAML) for tools that need more
  than the plain canvas engine before they can be built.
- Shared image engine (`engines/image/convert.ts`): decode/draw/re-encode,
  `outputFileName`, `validateImageFile`, `canEncodeTo` feature-detection.
  `config/limits.ts` holds the shared file limits.
- First 3 tools (JPG to PNG, PNG to JPG, JPG to WEBP): registry entries,
  content files, the shared `ConverterWorkspace` component (animated drop
  zone, thumbnails, blurred processing overlay, cancel, ZIP for multi-file
  success, Start over, related tools), and the `app/[tool]/page.tsx`
  dynamic route (metadata, canonical, JSON-LD) are all built. `pnpm build`
  generates all 3 as static pages. Playwright e2e tests with real sample
  files are the one remaining step before these move from "in progress" to
  "tested" below.
- Temporary home page: a "Coming soon" page using the MicroSlats hero
  background (see `docs/DECISIONS.md`) is live at `/`. **This must be
  replaced with the real home page before launch** - it has no header,
  footer, tool grid or search, which the real home page needs per
  docs/PRD.md.
- Logo: `docs/assets/logo.jpeg` has a baked-in white background; a one-off
  script (`scripts/process-logo.mjs`, uses `sharp`) produced a real
  transparent `public/logo/logo.png` for use on cards/dark-enough surfaces.
  Keep `sharp` as a devDependency - PRD's build-time OG image generation
  will likely want it too.

**Pending / not started yet (in this order, per CLAUDE.md):**
- Playwright e2e tests (real sample files, real output checks) for the
  first 3 tools, then lint + typecheck + unit tests + build + commit/push,
  then stop for the owner's approval before the next batch (per CLAUDE.md,
  Release 1 build order).
- The rest of the 40 Release 1 tools, the Momentix extras, and the owner's
  fuller-list additions - batches of 5, order in CLAUDE.md.
- Header, mega menu, mobile drawer, footer, global search and the real home
  page are explicitly **deferred** - not part of the current milestone.

**Current instructions for the tool-building phase (from the owner, kept
here so they survive a break or a new session; the full rules are in
`CLAUDE.md`):**
- Build only tool pages for now. No header, footer, mega menu or home page
  yet.
- Premium workspace flow on every tool page: animated drop zone, file
  thumbnails, a blurred loading overlay while converting, a success check
  mark, and a large Download button. Keep it smooth and lightweight (CSS
  transitions by default, Motion only for these state changes, respect
  prefers-reduced-motion).
- Reuse shared components, workspace templates and per-type engines
  (image, pdf, data, text). A new tool should only need its registry entry,
  config, run logic and content file - no duplicated processing code.
- Speed: heavy work in Web Workers, heavy libraries lazy-loaded only when
  that tool needs them, free memory and object URLs after each job, support
  cancel, keep first load small.
- Quality: handle wrong, broken, empty and too-large files; tests with
  sample files that check the real output; after each group, lint + type
  check + tests + build must pass, then commit with git.
- Build order: first 3 simple Canvas-based image tools (wait for approval),
  then batches of 5 without stopping, in this order: remaining easy image
  tools -> utility tools -> document/data tools -> PDF tools -> HEIC and
  OCR last. Stop early only for an unfixable error, a license question, or
  a decision only the owner can make.

| # | Tool | URL | Status | Notes |
| --- | --- | --- | --- | --- |
| 1 | JPG to PDF | /jpg-to-pdf/ | planned | |
| 2 | PNG to PDF | /png-to-pdf/ | planned | |
| 3 | Image to PDF (JPG, PNG, WEBP) | /image-to-pdf/ | planned | |
| 4 | Text to PDF | /text-to-pdf/ | planned | |
| 5 | Markdown to PDF | /markdown-to-pdf/ | planned | |
| 6 | HTML to PDF (pasted code) | /html-to-pdf/ | planned | |
| 7 | PDF to JPG | /pdf-to-jpg/ | planned | |
| 8 | PDF to PNG | /pdf-to-png/ | planned | |
| 9 | PDF to Text | /pdf-to-text/ | planned | |
| 10 | PDF to HTML | /pdf-to-html/ | planned | |
| 11 | PDF to Markdown | /pdf-to-markdown/ | planned | |
| 12 | JPG to PNG | /jpg-to-png/ | tested | page + workspace + content built; real upload-convert-download verified with Playwright + sharp |
| 13 | PNG to JPG | /png-to-jpg/ | tested | page + workspace + content built; real upload-convert-download verified with Playwright + sharp; full blueprint content (docs/CONTENT-BLUEPRINT.md) applied 2026-12-12, awaiting owner OK before the same pass on other tools |
| 14 | JPG to WEBP | /jpg-to-webp/ | tested | page + workspace + content built; real upload-convert-download verified with Playwright + sharp |
| 15 | WEBP to JPG | /webp-to-jpg/ | planned | |
| 16 | PNG to WEBP | /png-to-webp/ | planned | |
| 17 | WEBP to PNG | /webp-to-png/ | planned | |
| 18 | SVG to PNG | /svg-to-png/ | planned | |
| 19 | SVG to JPG | /svg-to-jpg/ | planned | |
| 20 | HEIC to JPG | /heic-to-jpg/ | planned | build last, license/perf check first |
| 21 | HEIC to PNG | /heic-to-png/ | planned | build last, license/perf check first |
| 22 | BMP to JPG | /bmp-to-jpg/ | planned | |
| 23 | AVIF to JPG | /avif-to-jpg/ | planned | test Safari |
| 24 | Convert Image to 300 DPI | /convert-image-to-300-dpi/ | planned | |
| 25 | HTML to Image (pasted code) | /html-to-image/ | planned | |
| 26 | Image to Text (OCR) | /image-to-text/ | planned | build last, heavy (tesseract.js) |
| 27 | CSV to Excel | /csv-to-excel/ | planned | |
| 28 | Excel to CSV | /excel-to-csv/ | planned | |
| 29 | JSON to CSV | /json-to-csv/ | planned | |
| 30 | CSV to JSON | /csv-to-json/ | planned | |
| 31 | Excel to JSON | /excel-to-json/ | planned | |
| 32 | Markdown to HTML | /markdown-to-html/ | planned | |
| 33 | TXT to HTML | /txt-to-html/ | planned | |
| 34 | HTML to TXT | /html-to-txt/ | planned | |
| 35 | Text to Word | /text-to-word/ | planned | |
| 36 | Base64 Encoder/Decoder | /base64-encoder-decoder/ | planned | |
| 37 | URL Encoder/Decoder | /url-encoder-decoder/ | planned | |
| 38 | Color Converter | /color-converter/ | planned | |
| 39 | Unit Converter | /unit-converter/ | planned | |
| 40 | Timestamp Converter | /timestamp-converter/ | planned | |

**Legend:** planned = not started. in progress = being built. done = built,
not yet tested against the Definition of Done. tested = passes the
Definition of Done in docs/PRD.md. problem = stuck, see note.
