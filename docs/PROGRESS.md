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

**Pending / not started yet (in this order, per CLAUDE.md):**
- `pnpm install` and a first `pnpm build`/`pnpm dev` smoke test.
- Design tokens as CSS variables, fonts (Plus Jakarta Sans, Inter, JetBrains
  Mono) via `next/font`, Vitest and Playwright setup, CI.
- `tools/registry.ts` with the 40 Release 1 tools (see table below) plus
  Release 2/3 tools as status "planned" only.
- Workspace templates and the shared engines (image, pdf, data, text).
- The 40 Release 1 tool pages themselves (see **Current instructions**
  below for the exact build rules), starting with 3 tools, then batches of
  5 - tracked one by one in the table below.
- Header, mega menu, mobile drawer, footer, global search and the home page
  are explicitly **deferred** - not part of the current milestone.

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
| 12 | JPG to PNG | /jpg-to-png/ | planned | candidate for the first 3 |
| 13 | PNG to JPG | /png-to-jpg/ | planned | candidate for the first 3 |
| 14 | JPG to WEBP | /jpg-to-webp/ | planned | candidate for the first 3 |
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
