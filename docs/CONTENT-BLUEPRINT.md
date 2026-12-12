# Converter page content blueprint

Saved 2026-12-12. This is the structure we write Quick Sort converter page
content against, adapted from a blueprint measured off a reference site
(Momentix) on 12 December 2026. We use the STRUCTURE only - section order,
section purpose, rough lengths. We never copy Momentix sentences, facts
written for their tools, or their file paths (their code lives in
`lib/converters.ts` / `lib/content/*`; ours lives in `content/tools/*.ts`,
see "Where it lives in our code" at the end).

## Our changes to the source blueprint

- Guide text: **500 to 700 words** per page (not 400-500).
- FAQs: **5 to 6 questions**, each answer **30 to 50 words**.
- No byline, author, methodology link or "guides that use this tool" block
  for now.
- Meta titles end with **"| Quick Sort"**.
- File limits in content must match our real limits: **max 3 files, 50 MB
  each** (`config/limits.ts`), not Momentix's numbers.
- Never copy Momentix sentences. Every page needs unique text.
- Only claim what the tool really does - check the claim against the
  engine/workspace code before writing it (for example: do we have a
  quality slider? can we encode this format? does the dropdown offer other
  targets?).
- Follow our own design system (CLAUDE.md tokens, components). Everything
  must be mobile responsive (320-1440 px, no sideways scroll).

## 1. What is on one converter page, top to bottom

1. Breadcrumb (Home / Tools / tool name) - already built.
2. **H1**: the tool name as people search it ("PNG to JPG Converter").
3. **Subtitle**: one or two sentences, 15 to 30 words, saying what the tool
   does and what the visitor can set.
4. **Quick answer box**: 46 to 60 words. Answers "how do I convert X to Y"
   completely on its own (what to add, any setting, what you download,
   that files stay in the browser).
5. ~~Byline~~ - skipped for now (see changes above).
6. **The tool itself** (ConverterWorkspace - already built, runs fully in
   the browser).
7. **"How do you use the `<tool>`?"**: exactly **3** numbered steps (name +
   one sentence each).
8. **Guide text under the tool**: 5 to 9 H2 sections, 500 to 700 words.
9. **FAQ**: 5 to 6 questions, 30 to 50 words per answer.
10. **Related tools**: 3 to 4 links - already built.
11. ~~Guides that use this tool~~ - skipped for now.

## 2. What a pair page's guide text covers (image format pairs)

Each direction (PNG to JPG, JPG to PNG, WEBP to JPG ...) gets its own text,
because the right advice differs by direction. Suggested section pool (pick
5 to 9 that fit the pair and add up to 500-700 words):

1. How to convert A to B with this tool (what the drop zone/options give
   you; 60 to 80 words).
2. What changes when A becomes B (transparency, compression type, who can
   open the result - a short comparison table where it genuinely helps).
3. When this conversion is the right call, and when it isn't (point to the
   better tool/format for the "not" case).
4. Quality: either explain the setting we actually have, or say plainly we
   use a fixed, good default and there's no slider (check the code first -
   do not invent a setting).
5. Using the result afterwards (compatibility; link to the reverse
   converter and/or the "Convert to" dropdown if relevant).
6. A practical, concrete example (about 80 words).
7. Common problems and fixes (short points, grounded in what the tool
   actually does on error, e.g. real validation messages).
8. Any format-specific extra a reader needs (e.g. why AVIF needs more
   explaining) - only if genuinely needed.

FAQs on a pair page: a mix of pair-specific questions (transparency?
quality loss? "is JPEG the same as JPG"?) plus general ones ("can I convert
several images at once?", "are my images uploaded anywhere?") - 5 to 6
total, 30 to 50 words each.

Facts used must be stable, true format facts (JPG is lossy with no
transparency, PNG is lossless with transparency, WebP can be lossy or
lossless and keeps transparency) - never invented file-size percentages,
since real output size depends on the picture and we haven't measured ours
(CLAUDE.md "no fake data" rule, also DECISIONS.md 2026-12-12 note).

## 3. Tone and rules for writing

- Plain English, short sentences.
- Say what the tool does and what it cannot do. Never claim a feature the
  tool doesn't have - check `engines/image/convert.ts`,
  `components/tools/converter/ConverterWorkspace.tsx` and `config/limits.ts`
  before writing a claim.
- No invented numbers. A number is either computed by the tool's own code,
  a stable format fact, or left out.
- Avoid template swapping ("convert X to Y" with only the names changed) -
  write the pair-specific facts in different words on every page.
- No "best", "world's leading", "unlock the power" filler. No fake stats,
  reviews, ratings or "popular" labels (CLAUDE.md).

## 4. Schema and meta on every converter page

- JSON-LD: WebSite, BreadcrumbList, SoftwareApplication (already built in
  `app/[tool]/page.tsx`) - true claims only.
- One H1, canonical URL, Open Graph tags, unique title and description per
  page.
- Meta title ends with "| Quick Sort". Meta description states what the
  tool does, the 3-file/50MB limit where it fits naturally, and that files
  stay on the device.

## 5. Where it lives in our code (not Momentix's paths)

- Page content type: `content/tools/types.ts` (`ToolContent`).
- One content module per published tool: `content/tools/{slug}.ts`.
- Page template that renders it: `app/[tool]/page.tsx`.
- Shared tool-page components: `components/tools/*`.
- Shared converter workspace: `components/tools/converter/ConverterWorkspace.tsx`.
- Shared image engine (what the tool can really do): `engines/image/convert.ts`.
- File limits: `config/limits.ts`.
- Tool registry (next/related links): `tools/registry.ts`.
