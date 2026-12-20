# Quick Sort - rules for Claude Code

## Project
Free online file tools (PDF, image, document, utilities) like iLovePDF.
Phase 1 is frontend only. NO backend, NO API routes, NO database, NO login,
NO payments, NO cloud storage, NO AI API, NO ads.
All file work happens in the browser. Files are never uploaded.
One owner-approved exception (2026-12-13): the contact form posts to a
single server route, app/api/contact/route.ts, which emails the message via
Resend. No other API routes, no database, no file data on the server.
Read docs/PRD.md before every task. docs/DECISIONS.md lists later decisions.

## Scope lock (read this first)
- Release 1 = the 40 converter tools listed in docs/PRD.md only.
- Do NOT build Rotate PDF, Compress PDF, Sign PDF, or any other Release 2
  tool. Do NOT build any Release 3 (image edit / text / QR / barcode) tool.
  This applies even if a sample prompt, workflow link, or "What next" card in
  docs/PRD.md mentions one of those tools.
  **Owner-approved exception (2026-12-20, docs/DECISIONS.md and
  docs/SEO-AUDIT.md):** Merge PDF, Split PDF and Image Compressor went live
  ahead of this rule; audited, found fully built and working, and the owner
  chose to keep them published rather than revert them. No other Release 2
  or Release 3 tool gets this exception.
- Release 2 and Release 3 tools may appear in the registry as status "planned"
  (for routing/menu-hiding tests) but must not get a working page, engine, or
  content file in this phase, except the three named above.

## Build only tool pages for now
- For now, build complete tool pages only (workspace plus the Tool page
  content template from docs/PRD.md: breadcrumb, workspace, how to use,
  features and limits, FAQ, related tools).
- Do NOT build the header, mega menu, mobile drawer, footer, global search
  or home page yet. Those are their own later milestone. A bare layout
  (no site chrome) is fine until that milestone starts.

## Stack
- Next.js App Router, trailingSlash: true. Every page is prerendered static
  HTML; `output: "export"` was dropped on 2026-12-13 only so the contact
  route can run on Vercel (see docs/DECISIONS.md).
- TypeScript strict mode
- Tailwind CSS with design tokens as CSS variables (docs/PRD.md, Design system)
- LIGHT THEME ONLY. No dark mode, no theme toggle, no next-themes, no dark
  tokens anywhere in code (docs/assets/design-system.jpeg shows a dark-mode
  and "Option B" purple/navy variant - both are rejected; docs/PRD.md wins).
- shadcn/ui for base parts, Lucide icons, Fuse.js search
- CSS transitions by default. Motion (Framer Motion) for UI state changes.
  GSAP only on the home page and only if asked. No Lenis.
- Zustand only where useful. Web Workers with Comlink. pdf-lib, pdfjs-dist, JSZip.
- Vitest for unit tests, Playwright for end-to-end tests.

## Routes (do not change)
- Tools at the root: app/[tool]/page.tsx -> /merge-pdf/
- All tools: app/tools/page.tsx -> /tools/
- Category hubs: app/tools/[category]/page.tsx -> /tools/pdf/
- Guides: app/guides/ and app/guides/[slug]/
- Company and legal pages: about, contact, privacy-policy, terms, disclaimer, cookie-policy, faq
- Build pages with generateStaticParams from PUBLISHED registry entries only.
- Launch sitemap is 57 pages (40 tools + 4 category hubs + home + /tools/ +
  7 legal pages + guides hub + 3 guides). Ignore the "27 pages" figure in the
  Launch checklist section of docs/PRD.md - it conflicts with the Launch
  sitemap section and 57 is the number to build against.

## Tool registry
- tools/registry.ts is the single source of truth. No heavy imports in it.
- Status: planned -> development -> testing -> published (or withdrawn).
- Only published tools appear in pages, menus, search, sitemap and related links.
- Build must fail on duplicate slugs, reserved slugs, missing content or links to unpublished tools.

## Tool rules
- Max 3 files per batch, 50 MB per file, 200 pages per PDF (config/limits.ts).
- Check real file type, size, count, pages and pixel size. Fail with a clear message.
- Load heavy libraries with dynamic import only when the tool needs them.
- Heavy work in a Web Worker where possible. Support cancel and clean up memory.
- Use the right workspace template for each tool (see docs/PRD.md).
- Handle every state: empty, drag over, checking, ready, wrong options, processing,
  cancel, success, failure, not supported, too big, start over.
- Errors next to the file or control. Keyboard option for every drag action.
- Safe download names. Never overwrite the original. ZIP for many outputs.
- Never send file data, file names, passwords or typed text to analytics or logs.
- Only MIT, Apache-2.0, BSD or ISC libraries. Ask before any GPL or AGPL library.
- No fake data: no fake stats, reviews, ratings or "popular" labels.
- Named exception: the home page may use these React Bits components
  (MIT + Commons Clause), owner-approved on 2026-12-13: CircularText,
  RotatingText and InfiniteMenu (ported to TypeScript in components/home/).
  FadeContent and ScrollReveal are rebuilt on Motion, so no GSAP. See
  docs/DECISIONS.md for why and the adaptation rules. Home page only,
  never on tool pages - except the shared closing CTA band
  (components/home/FinalCta.tsx, RotatingText + CircularText), which the
  owner asked for above the footer on every tool page and /tools/
  (2026-12-13). TextLoop is also owner-approved for the home page. Any other Commons Clause or non-standard-license
  component still needs the same kind of explicit owner approval and a
  DECISIONS.md entry before use.

## Design rules
- Use only the tokens below. No random hex values. No purple/navy brand colors.
- Primary #D7262B, primary-hover #B31E22, ink #1F2427, control border #879099,
  focus #2563EB, error #B91C1C, success #15803D, warning #B45309.
- Category accents: PDF #D7262B, Image #7C3AED, Document #2563EB,
  Utilities #15803D, Developer #BE185D, Smart/AI #B45309 (docs/PRD.md table
  wins over the #DB2777 Developer swatch shown in docs/assets/design-system.jpeg).
- Plus Jakarta Sans (headings), Inter (body), JetBrains Mono (code), self-hosted.
- Buttons 48 px tall, 10-12 px radius. Container 1320 px. Header 76 px / 64 px.
- WCAG 2.2 AA. Visible focus ring. Respect prefers-reduced-motion.
- Test 320, 375, 768, 1024 and 1440 px. No sideways scrolling.

## Workspace flow (premium, smooth and lightweight)
Every tool's workspace follows this flow. Keep it smooth and light: CSS
transitions by default, Motion only for the state changes below, no extra
animation library. Respect prefers-reduced-motion (see Animation rules in
docs/PRD.md).
- Animated drop zone: drag-over animates border and tint (docs/PRD.md Drop
  zone spec). Click-to-browse always works too, not drag-only.
- File thumbnails in the file list once files are added (PDF page thumbnail
  via pdf.js, real image preview for images). The preview must match the
  real output.
- A blurred loading overlay while converting, not a blank spinner page.
  Percent only when it can be measured, otherwise an honest "working" state.
- Success state: a check mark animation and a large, primary Download
  button, plus "Start over" and next tools (see docs/PRD.md Result panel).

## SEO rules
- One H1 per page. Title, description, canonical and OG from content/tools/{slug}.mdx.
- True JSON-LD only (WebSite, BreadcrumbList, SoftwareApplication when valid).
- Internal links (next, related) come from the registry and MDX, and only
  point at tools that are actually published in this phase.
- Images need alt text, width and height.

## Release 1 build order
Goal: build all 40 Release 1 converters listed in docs/PRD.md (table in
"Release 1: 40 converter tools"). This section's approval rhythm replaces the
general "stop after each milestone" rule in Quality, but only for this
per-tool build phase - earlier milestones (setup, registry, layout, search,
templates, tool page template, home page) still stop for approval every time.

1. **First 3 tools:** pick 3 simple Canvas-based image converters to prove
   the full pipeline end to end (registry entry, workspace template, worker,
   content file, tests, SEO). Stop after these 3 and wait for the owner's
   approval before continuing.
2. **After that approval, keep going without stopping for approval**, in
   batches of 5 tools, in this category order:
   a. Remaining easy image converters (Canvas-based, excluding HEIC and OCR)
   b. Utility converters (Base64, URL encode/decode, color, unit, timestamp)
   c. Document and data converters (CSV, Excel, JSON, Markdown, TXT, HTML, Word)
   d. PDF converters
   e. HEIC converters and Image to Text (OCR) - last, smaller batches if
      needed, since they carry their own license, memory and quality checks
      (see Open decisions in docs/PRD.md).
3. **Stop and ask the owner** only when:
   - An error cannot be fixed after reasonable attempts.
   - A library or its license needs approval.
   - Something needs an owner decision (an Open decision from docs/PRD.md, or
     a new one that comes up).

Per tool:
- URL, title, meta description and H1 are unique and match the exact URL in
  the docs/PRD.md Release 1 table (for example /jpg-to-png/). The build fails
  on a duplicate slug (see Tool registry).
- A new tool adds only its registry entry, config, run logic and content
  file (content/tools/{slug}.mdx). It reuses the shared workspace template
  and the shared engine for its tool type (image, pdf, data, text) - never a
  copy of another tool's processing code.
- Follow the Tool rules above (workers, lazy-loaded libraries, memory and
  object URL cleanup, cancel support, every state handled).
- Tests use sample files, cover wrong, broken, empty and too-large input, and
  check the real output, not just "no crash".

Per batch (including the first 3):
- Run lint, type check, unit tests and build. Fix every error before moving
  on or asking for approval.
- Commit the batch with git.

Progress tracking:
- Keep docs/PROGRESS.md with one line per tool: status (planned, in
  progress, done, tested, problem) and a short note. Update it as each tool
  moves, so work can pick up again after a break or a usage limit without
  re-deriving where things stood.

## Quality
- Type check, lint, unit tests and build must pass before you finish a milestone.
- Small changes, one milestone at a time. Do not touch files outside the task unless needed.
- Stop after each milestone and wait for approval before starting the next one
  (see Release 1 build order for the one approved exception, during per-tool
  building).
- Explain what you changed and how you tested it.
