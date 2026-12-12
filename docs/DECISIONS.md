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
