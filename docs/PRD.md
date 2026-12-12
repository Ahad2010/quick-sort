# Quick Sort - PRD and Design System

Dec 12, 2026 · @Automate

## Overview

Quick Sort is a free online tools site, like iLovePDF, where every tool runs in the user's browser. Phase 1 starts with 40 converter tools in Release 1, then the core PDF tools and the image tools, with no backend, no sign-up and no watermarks. Later goals are AdSense approval, then a paid SaaS plan.

**Tagline (from client):** Everything you need, all in one place.

**Main selling point:** Files never leave your device. Nothing is uploaded, so there is nothing to delete and no privacy risk.

| Decision | Value |
| --- | --- |
| Name | Quick Sort (we rank on specific tool keywords) |
| Version | V2: this doc now includes the owner's V2 report (12 Dec 2026). This doc is the one main version. |
| Files per batch | 3 at a time (client's limit). 50 MB per file and 200 pages per PDF, to be confirmed by device tests |
| Backend | None in Phase 1 (static site). No database, login, payment, cloud storage or AI API |
| Stack | Next.js static export, TypeScript, Tailwind CSS, Motion (Framer Motion) for UI, GSAP on the home page only if it helps |
| Price for users | Free, no watermark, no registration |
| Theme | Light theme only. No dark mode in this scope |
| Launch plan | Release 1: 40 converter tools from the owner's list. Release 2: core PDF tools. Release 3: image and text tools |
| Ads | None in the first release. AdSense is considered later |
| Language | English first. Other languages and right-to-left later |

**Who uses it:**

- Office workers who merge, split, sign and compress PDFs every day
- Students who convert images and documents
- Small business owners who need QR codes, passport photos and quick edits
- The client himself and friendly offices (his own words in the brief)

**Brand color (decided):** the owner chose the logo's red #D7262B and ink black #1F2427, with a light theme only (12 Dec 2026). The purple, navy and dark mode from the client's PDF are not used.

## V2 change log and open decisions

The owner shared a V2 report. I compared it with this doc section by section. The table shows what changed. "Confirmed" means the owner decided it. "Proposed" means it is a good default that can still change. "Approval needed" means the client must decide.

| Area | V1 (this doc before) | V2 (now) | Why | Status |
| --- | --- | --- | --- | --- |
| Brand color | Logo red, with the client's purple kept as option B | Logo red #D7262B and ink black #1F2427 only. Purple and navy removed | Owner decision (12 Dec) | Confirmed |
| Theme | Light plus a dark mode switch | Light theme only. Dark tokens, toggle and next-themes removed | Owner decision, confirmed again on 12 Dec (the client's PDF had asked for dark mode) | Confirmed |
| Launch | 36 tools all at once | Release 1 is 40 converter tools chosen from the owner's frontend tools PDF. Core PDF tools come in Release 2, image and text tools in Release 3 | Owner decision: converters first, keep it simple | Confirmed (list chosen by Claude) |
| URLs | /merge-pdf and hubs at /pdf-tools | Tools at the root with a slash at the end (/merge-pdf/). Hubs at /tools/pdf/ | Owner decision. Works well with static export | Confirmed |
| Folder tree | \[category\] and \[tool\] routes side by side | Category pages under /tools/\[category\]/ | The two dynamic routes clash in Next.js | Confirmed (fix) |
| Content length | 600 to 900 words per tool page | No fixed word count. Helpful, specific content only | Avoid filler pages | Confirmed |
| Ads | Ad slots planned from launch | No ads in the first release | Trust, speed, and AdSense needs a finished site | Proposed |
| Motion | GSAP scroll effects on many pages, Lenis | CSS transitions by default, Motion for UI states, GSAP on the home page only if it helps, no Lenis | Speed and accessibility | Proposed |
| Home page | Stats with count up, Use cases tabs | Removed. No fake numbers, reviews or rankings. Recent tools and a filterable tool list added | Trust | Confirmed |
| Hero H1 | "Every PDF and file tool you need, free and private" | "Free PDF, image and file converters that work in your browser" | Launch has 40 converters, not every tool, so "every" would not be true | Proposed |
| Claims | "about a second", "up to 80% smaller", 100 MB | Removed. Limits 50 MB and 200 pages, after tests | No claims we have not tested | Confirmed |
| Buttons and layout | Pill buttons 44 px, max width 1200 px | Buttons 10 to 12 px radius, 48 px tall. Container 1320 px. Header 76 px desktop, 64 px mobile | Owner's design spec | Proposed |
| Colors | Basic light tokens | Added control border #879099, focus #2563EB, error #B91C1C and tint for each category | Accessibility (WCAG 2.2 AA) | Confirmed |
| New sections | - | Mega menu and search, workspace templates and states, tool rules, Definition of Done, registry status, privacy rules, testing, analytics, SEO workflow per release, launch sitemap, P0 to P2 backlog | From the owner's report | Confirmed |

**Kept from V1 (not in the V2 report):** meta title and description templates with examples, the full Merge PDF sample content, the "What next" workflow link map, keyword clusters, the palette image and font picks, the library for each tool, the Phase 2 server tools list, AGENTS.md and step-by-step Codex prompts, Dribbble and premium references.

### Open decisions (not solved, need an answer)

1. **Release 1 list:** Claude chose the 40 converters below from the owner's PDF. The owner can swap any tool.
2. **Domain and main host:** with or without www. Pick one before launch.
3. **Hosting:** Cloudflare Pages or Vercel, after a real build test with workers and fonts.
4. **Contact channel:** a real email address, or an approved form service with a privacy note.
5. **"PC tool" reference:** the client mentioned it, but we do not have the link.
6. **Background removal library:** @imgly/background-removal is AGPL. Find another option or get approval before it is added (after Release 3).
7. **Passport photo:** which countries and sizes to support first (Release 3).
8. **Keyword research:** no search volume in this doc is measured. Do real research before each release and note the source, date and country.

## PRD (product requirements)

Phase 1 starts with 40 converter tools that work fully in the browser. The owner asked for converters first and a simple plan, so Claude chose these 40 from the owner's list (Quick Sort Frontend Only Tools PDF). Release 1 launches them together. Release 2 adds the core PDF tools and Release 3 the image and text tools (see the list under the table). After that, add 2 to 4 tested tools a week. This is a plan, not a fixed deadline. A tool that fails its checks waits, and the next ready tool takes its place. Tools that need a server wait for Phase 2.

### Release 1: 40 converter tools

| # | Tool | URL | Hub | Workspace template | Main library |
| --- | --- | --- | --- | --- | --- |
| 1 | JPG to PDF | /jpg-to-pdf/ | PDF | Converter | pdf-lib |
| 2 | PNG to PDF | /png-to-pdf/ | PDF | Converter | pdf-lib |
| 3 | Image to PDF (JPG, PNG, WEBP) | /image-to-pdf/ | PDF | Converter | pdf-lib, Canvas |
| 4 | Text to PDF | /text-to-pdf/ | PDF | Converter | pdf-lib or jsPDF |
| 5 | Markdown to PDF | /markdown-to-pdf/ | PDF | Converter | marked, jsPDF (simple layouts only) |
| 6 | HTML to PDF (pasted code) | /html-to-pdf/ | PDF | Converter | html2pdf.js (simple HTML only, not web pages) |
| 7 | PDF to JPG | /pdf-to-jpg/ | PDF | Converter | pdfjs-dist, JSZip |
| 8 | PDF to PNG | /pdf-to-png/ | PDF | Converter | pdfjs-dist, JSZip |
| 9 | PDF to Text | /pdf-to-text/ | PDF | Converter | pdfjs-dist (text PDFs only) |
| 10 | PDF to HTML | /pdf-to-html/ | PDF | Converter | pdfjs-dist (text only, no layout) |
| 11 | PDF to Markdown | /pdf-to-markdown/ | PDF | Converter | pdfjs-dist (text only, no layout) |
| 12 | JPG to PNG | /jpg-to-png/ | Image | Converter | Canvas |
| 13 | PNG to JPG | /png-to-jpg/ | Image | Converter | Canvas |
| 14 | JPG to WEBP | /jpg-to-webp/ | Image | Converter | Canvas toBlob |
| 15 | WEBP to JPG | /webp-to-jpg/ | Image | Converter | Canvas |
| 16 | PNG to WEBP | /png-to-webp/ | Image | Converter | Canvas toBlob |
| 17 | WEBP to PNG | /webp-to-png/ | Image | Converter | Canvas |
| 18 | SVG to PNG | /svg-to-png/ | Image | Converter | Canvas |
| 19 | SVG to JPG | /svg-to-jpg/ | Image | Converter | Canvas |
| 20 | HEIC to JPG | /heic-to-jpg/ | Image | Converter | heic2any (test first) |
| 21 | HEIC to PNG | /heic-to-png/ | Image | Converter | heic2any (test first) |
| 22 | BMP to JPG | /bmp-to-jpg/ | Image | Converter | Canvas |
| 23 | AVIF to JPG | /avif-to-jpg/ | Image | Converter | Canvas (test Safari) |
| 24 | Convert Image to 300 DPI | /convert-image-to-300-dpi/ | Image | Converter | Canvas plus pHYs edit (sets the DPI value only) |
| 25 | HTML to Image (pasted code) | /html-to-image/ | Image | Converter | html-to-image (simple code only) |
| 26 | Image to Text (OCR) | /image-to-text/ | Image | Advanced workspace | tesseract.js (heavy, build last) |
| 27 | CSV to Excel | /csv-to-excel/ | Document | Converter | PapaParse, SheetJS |
| 28 | Excel to CSV | /excel-to-csv/ | Document | Converter | SheetJS |
| 29 | JSON to CSV | /json-to-csv/ | Document | Converter | PapaParse |
| 30 | CSV to JSON | /csv-to-json/ | Document | Converter | PapaParse |
| 31 | Excel to JSON | /excel-to-json/ | Document | Converter | SheetJS |
| 32 | Markdown to HTML | /markdown-to-html/ | Document | Text workspace | marked |
| 33 | TXT to HTML | /txt-to-html/ | Document | Text workspace | plain TypeScript |
| 34 | HTML to TXT | /html-to-txt/ | Document | Text workspace | DOMParser |
| 35 | Text to Word | /text-to-word/ | Document | Converter | docx (makes a new .docx) |
| 36 | Base64 Encoder/Decoder | /base64-encoder-decoder/ | Utilities | Text workspace | native |
| 37 | URL Encoder/Decoder | /url-encoder-decoder/ | Utilities | Text workspace | native |
| 38 | Color Converter | /color-converter/ | Utilities | Text workspace | plain TypeScript |
| 39 | Unit Converter | /unit-converter/ | Utilities | Text workspace | plain TypeScript |
| 40 | Timestamp Converter | /timestamp-converter/ | Utilities | Text workspace | Date API |

Release 1 counts: 11 PDF converters, 15 image converters, 9 document and data converters and 5 utility converters. Hubs at launch: /tools/pdf/ (11), /tools/image/ (15), /tools/document/ (9) and /tools/utilities/ (5). Four tools are close variants of items on the owner's list and use the same libraries: BMP to JPG, AVIF to JPG, CSV to JSON and Excel to JSON. Build the easy Canvas converters first and the heavy ones (HEIC, OCR) last. If OCR fails its checks, it moves to Release 2. The 100+ tools idea is a long-term direction, not a promise to make low-value pages.

**Release 2 (core PDF tools):** Merge PDF, Split PDF, Rotate PDF, Remove PDF Pages, Extract PDF Pages, Organize PDF, Add PDF Page Numbers, Add PDF Watermark, Sign PDF and Compress PDF (basic, prototype first).

**Release 3 (image and text tools):** Compress Image, Resize Image, Crop Image, Rotate and Flip Image, Add Watermark to Image, Passport Photo, Word Counter, Character Counter, JSON Formatter, QR Code Generator, Password Generator and Barcode Generator.

**Then weekly adds** from the rest of the owner's list: Crop PDF, headers and footers, annotate, fill and create forms, metadata, Bates numbering, flatten, redact (basic), protect and unlock with a known password, OCR PDF, scan to PDF, photo editor, filters, collage, EXIF tools, background removal (after a license check), upscaler, document compare, hash, UUID, JWT and regex tools. Each new tool page also helps SEO.

### Positioning and success

- **Who:** office workers, students, small businesses and professionals with everyday PDF and image tasks.
- **Promise:** free, simple, fast, privacy-friendly browser tools. Local processing is our strong point, but many sites do it, so do not call it unique. Never say "zero risk".
- **Privacy line:** show "Processed on your device. No file uploads" on a tool only after a network test proves it for that tool.
- **Home message:** keep the client's tagline, plus one clear line on what tools are live now.
- **Measure:** successful processing, download started, returning users, tool discovery, error rate, organic clicks and indexed pages. Set goals only after we have real numbers from launch. Page views alone do not show success.
- **Competitors to study:** iLovePDF, Smallpdf, PDF24, iLoveIMG, TinyWow, Sejda, 10015 Tools and PDFSimpli. Study flow and mobile use. Never copy layouts, assets or text.

### Tool rules (acceptance criteria)

- **Merge:** needs at least 2 PDFs. Keeps the order the user set. Check the output page count. Tell users that forms, bookmarks and existing signatures may not carry over.
- **Split, extract, remove:** three different flows. Check page ranges. Never make a file with 0 pages. Test ranges, order and multi-file ZIP.
- **Rotate, organize:** show a preview of edits. Reorder works with keyboard too. Downloaded file has the right order and rotation.
- **JPG to PDF:** keeps the right orientation. Page size and order options. No surprise cropping.
- **PDF to JPG and PNG:** correct rendering, page choice, output resolution and ZIP. Test big pages and locked or broken files.
- **Image compress, resize, crop, convert:** check size, format, transparency, aspect ratio, EXIF rotation and real output size. Warn when transparency is lost or the file cannot get smaller.
- **Compress PDF:** build a prototype first. Explain lossy and lossless. Never promise a size drop. Never break selectable text or links without telling the user.
- **Sign PDF:** a drawn or typed signature is not a certified digital signature. Say so. Editing may break existing signatures.
- **PDF to Text:** reads the text layer only. Scanned PDFs need OCR. Do not call it OCR.
- **Passport photo:** user picks a country size. Clear limits. No promise that a government will accept it.
- **Background removal, OCR, HEIC:** check license, memory, browser support, model loading and quality before release.
- **CSV and Excel:** handle delimiters, encoding, sheets and formulas. Protect against formula injection. Say what is kept and what is lost.
- **Password generator:** secure random (Web Crypto). Never log or save passwords.
- **QR and barcode:** test that the output scans (decode test).
- **JSON and Base64:** handle bad input, Unicode and size limits.

### Definition of Done (every tool)

A tool goes live only when all of these are true:

1. The design and mobile layout are approved, with every state (see Page structure).
2. Unit tests and end-to-end tests pass: normal, bad input, edge cases, cancel and download.
3. The output is checked for correctness, and known limits are written on the page.
4. It works on Chrome, Firefox, Safari and mobile, with memory limits in place.
5. A network test proves no file data leaves the device. Licenses are approved.
6. Keyboard, focus and screen reader checks pass.
7. SEO is ready: URL, meta, canonical, internal links, sitemap and registry entry.
8. A production smoke test passes and there is a way to roll back. No placeholder buttons.
9. After launch, errors are watched. A tool with a serious problem is turned off and removed from menus and the sitemap.

### Features beyond tools

| Feature | How it works in Phase 1 |
| --- | --- |
| Search | Search box in the header and a Ctrl/Cmd+K popup. Fuse.js fuzzy search over published tools and their other names (aliases). Do not store what people type. |
| Drag and drop | Drop zone on file tools. Also click to browse. Keyboard option for every drag action. |
| Batch | Up to 3 files where it makes sense. A 4th file shows a friendly message. |
| File preview | PDF page thumbnails (pdf.js) and image previews. The preview must match the real output. |
| Download | Safe file names. One file, or one ZIP for a batch (JSZip). Originals are never changed. |
| Favorites and recent | Star on each tool card, saved in the browser (tool IDs only). "Recent tools" shows only when there are some. No account. |
| Multi-language | English first. Other languages and right-to-left (Urdu, Arabic) later, without changing English URLs. |
| Mobile | Mobile first. Touch targets at least 44 px. Test at 320, 375, 768, 1024 and 1440 px. |
| Privacy note | "Processed on your device. No file uploads", only after a network test for that tool. |
| Limits | 50 MB per file and 200 pages per PDF, to be confirmed by device tests. Clear message when a limit is hit. |
| Speed | Heavy work in Web Workers where possible. Big libraries load only on the tool that needs them. |
| Theme | Light only. No theme switch. |

### Every tool page has the same layout

- Breadcrumb, tool name (H1) and one line on what it does
- The workspace right away, built from the right template for that tool (not one forced upload box)
- Options panel (for example page range, quality)
- Process button with honest progress (a percent only when we can measure it)
- Result panel with preview and download
- How to use (3 or 4 steps)
- Features and limits of this tool
- FAQ (real questions)
- Related tools and guide links

Long SEO text always sits below the workspace.

### AdSense requirements (later, not in the first release)

- No ads in the first release. Apply only when content, tools and legal pages are ready. Approval is never guaranteed.
- Check Google's current rules at that time: eligibility, consent, ads.txt and ad placement.
- Original, helpful content on every tool page. Empty tool pages often get rejected.
- Required pages: About, Contact, Privacy Policy, Terms and Conditions, Disclaimer, FAQ, Cookie Policy.
- Privacy Policy must explain cookies and Google ads once ads are added.
- A Google-certified consent banner (CMP) for visitors from the EU, UK and Switzerland.
- An ads.txt file at the site root.
- Own domain (not a vercel.app or pages.dev address). No "coming soon" pages.
- Ad places: under the result panel and in the content area. Never next to the Download or Process button, and never styled like a button. No third-party ad scripts inside the tool workspace.

### Phase 2 (needs a server, becomes paid SaaS)

| Feature | Why it needs a server |
| --- | --- |
| PDF to Word, PowerPoint, Excel (with formatting) | Needs LibreOffice or a paid conversion API |
| Word, PowerPoint, Excel to PDF | Same |
| PDF to PDF/A, Repair PDF, strong compression | Needs Ghostscript or qpdf on a server |
| Webpage to PDF, EPUB to PDF | Needs a headless browser on a server |
| All AI tools (summarize, chat with PDF, translate, resume and contract analyzer, text to image) | API keys must stay secret on a server |
| Request e-signatures | Needs email sending and a database |
| Accounts, history, cloud import (Drive, Dropbox) | Needs login and storage |

**Money plan in 3 stages:** Stage 1: free, no account, no ads. Build quality and get real usage numbers. Stage 2: consider AdSense when the site is ready. Stage 3: test if people want a paid plan, then add bigger batches, server tools, no ads and advanced workflows. Before any upload tool, label local and cloud tools clearly and write a file delete policy. Prices and payment providers (for example Paddle or Lemon Squeezy, check which work from Pakistan) need separate research.

### Non-goals (we will not build)

- Remove watermark tools (PDF and image). Copyright risk, and the client wants a trouble-free site.
- Any tool that breaks password protection without the password.
- Uploading user files to a server in Phase 1.
- Copying the look of iLovePDF or Smallpdf. We take ideas, not designs.

### Copyright and license check

- Use only fonts and icons with free commercial licenses (all picks in this doc are).
- Check each library license before use. Avoid GPL and AGPL libraries in a closed site. For example, @imgly/background-removal is AGPL, so check its license terms or pick another remover before launch.
- Write all tool text ourselves. Do not copy text from other tool sites.

## Page structure

The site has 6 page types: Home, Category, Tool, Guide (blog), Legal and info, and 404. Each type has a fixed order of sections, so Codex can build them from one template each.

### Home page (premium, section by section)

The home page must show the problem, the solution and the tools in the first screen. Every section below has a job.

| # | Section | What it shows | Motion |
| --- | --- | --- | --- |
| 1 | Header | Logo, All Tools, PDF Tools, Image Tools, Guides, search. More categories appear only when they have live tools. No theme switch. | Soft shadow after scroll (CSS) |
| 2 | Hero (compact, search first) | H1: "Free PDF, image and file converters that work in your browser". Tagline: "Everything you need, all in one place." Big search box ("What do you want to do? e.g. JPG to PDF"). Trust row: Free, No watermark, No sign up, Processed on your device (only after the privacy test). Right side: the logo ribbon with a few file icons. The first tool links sit above or near the fold. | Optional GSAP: ribbon draws in once. Off with reduced motion |
| 3 | Recent tools | Only shows when the user has used tools before (saved in the browser) | Fade in |
| 4 | Essential tools | 8 to 12 of the most useful live converters as cards. No fake "most popular" labels | Cards fade up (CSS or Motion) |
| 5 | Tool directory | Filter chips (All, PDF, Image, then more when live) and the full grid of published tools | Grid re-sorts smoothly (Motion layout) |
| 6 | Categories | One tile per live category with icon, accent, tool count and a link to its hub | Hover lift |
| 7 | Problems we solve | 4 cards, "problem to tool", using live tools only. Example: "iPhone photos will not open" to HEIC to JPG. "Need a spreadsheet from a CSV" to CSV to Excel. "Need the words out of a PDF" to PDF to Text. "Need images as one PDF" to JPG to PDF | Fade up |
| 8 | Local processing explainer | Simple diagram: your file stays in your browser. Honest words, no "zero risk" claim | Simple path draw (optional) |
| 9 | How it works | 3 steps: choose a tool, add up to 3 files, download the result | Steps reveal in order |
| 10 | Benefits | Free, no sign up, no watermark, works on phone and computer | None |
| 11 | New tools | Shows after each new release (when there are new tools) | None |
| 12 | Helpful guides | 3 guide cards | Fade up |
| 13 | FAQ | 6 to 8 questions on safety, limits, cost and mobile | Accordion |
| 14 | Footer | See footer below | None |

Join sections that repeat each other (for example Essential tools and Tool directory). No fake numbers, testimonials or user counts.

### Header, mega menu, mobile menu and search

- **Desktop header:** logo (180 to 200 px wide), All Tools, PDF Tools, Image Tools, Guides, search. Add Document, Utilities, Developer and Smart only when they have live tools. When there are many categories, put the smaller ones under All Tools or More. Legal and company links go in the footer.
- **Mega menu:** white surface, thin border, soft shadow, 900 to 1150 px wide and kept inside the screen. Links grouped by task (Organize, Convert, Optimize, Edit). 2 to 4 columns based on real tools, with icons and a real "View all PDF tools" link. Never fill empty columns with fake or coming-soon tools.
- **Accessible menu:** a real nav, buttons with an open or closed state, real links, works by click and by hover (but never needs hover), closes with Escape or a click outside, full keyboard use, no flicker gap. The category page link also works on its own.
- **Mobile menu:** drawer with accordions, search at the top, scrolls inside, page behind does not scroll, focus goes back to the menu button on close, big touch targets. Logo 135 to 155 px wide.
- **Search:** fuzzy local search over published tools, their aliases and categories. Arrow keys and Enter, a clear "no results" state, an accessible popup, Ctrl/Cmd+K. Do not store what people type.
- **Favorites:** the star on a tool card is its own button, not inside the card link.

### Category page (for example /tools/pdf/)

- Breadcrumb (Home > Tools > PDF Tools)
- H1 "PDF Tools" and a short, clear intro
- Filter or search when the list is long
- Tool links grouped by task (Organize, Convert, Edit, Optimize), as real crawlable links
- "Popular workflows" (for example Merge, then Compress, then Sign) using live tools only
- Supporting guides and related categories
- FAQ for the category
- Only published tools show. A category with no live tools has no page and is not in the sitemap. Filter URLs (with ?) are not indexed.

The All Tools page (/tools/) lists every published tool, grouped by category.

### Tool page (for example /merge-pdf)

- Breadcrumb (Home > PDF Tools > Merge PDF)
- H1, one line on what it does, privacy note (after test)
- Workspace from the right template: drop zone or input, file list, options, process button, progress, result with preview and download
- "What next?" row: 3 next-step tools (after Merge: Compress PDF, Sign PDF, Add PDF Page Numbers), only if they are live
- How to use (numbered steps)
- Features and limits (for example: forms and bookmarks may not carry over)
- FAQ
- Related tools (up to 6 cards) and guide links
- No ads in the first release

### Workspace templates and states

Each tool uses the template that fits it.

| Template | Tools |
| --- | --- |
| File processing | Merge, Split, Compress PDF, page numbers, watermark |
| PDF page editor | Organize, Rotate, Extract, Remove pages, Sign |
| Image editor | Crop, Resize, Rotate and flip, Compress image, Passport photo |
| Converter | JPG to PDF, PDF to JPG, PDF to PNG, image format changes, CSV and Excel, Text to PDF |
| Text workspace | Word counter, Character counter, JSON formatter, Base64, unit and color converters |
| Generator | QR code, Password, Barcode |
| Advanced workspace | OCR, Background removal (prototype first) |

**Every tool must handle these states:** empty, choosing files, drag over, checking files, ready, wrong options, processing, cancel, success, partial success (if supported), failure, browser or format not supported, too big for the device, and start over.

- Show a percent only when we can measure it. Otherwise show an honest "working" state.
- Show errors next to the file or control, not only in a toast.
- Every drag action also works by keyboard (for example move up and move down buttons).
- Keep focus in the right place and announce status for screen readers (live region).
- Downloads use safe file names. Offer a ZIP where it helps. Never overwrite the original file.

### Footer

Logo and short description, published category and tool links, Guides, About, Contact, Privacy Policy, Terms, Disclaimer, Cookie Policy, FAQ and the copyright year. When the tool list grows, link to category hubs and selected tools, not hundreds of links.

### Guide page (blog, for example /guides/compress-pdf-for-email)

H1, short answer first, steps with screenshots, a box that links to the tool, FAQ, related guides. Guides target long questions people search ("how to reduce PDF size for Gmail").

### Legal and info pages

About, Contact, Privacy Policy, Terms, Disclaimer, Cookie Policy and FAQ. Simple layout: H1, table of contents, text. Contact needs a real way to reach us: a checked email address, or an approved form service with a privacy note. Never show a fake "message sent" screen.

### 404 page

Friendly message, search box and the 8 popular tools, so the visitor does not leave.

## SEO plan

Goal: every tool page ranks for its own keyword ("merge pdf", "compress jpg"). Each page has one job, one keyword, and real content. Google and AdSense both want useful, original pages, not thin pages with only a button.

### URL structure

Rules: lowercase, words joined with a hyphen, short, no dates, no IDs, no ".html". Every URL ends with a slash (/merge-pdf/). In Next.js set trailingSlash: true, so each page is a folder with index.html, which every static host serves well. Pick one main host (with or without www) before launch and redirect the other. English has no language folder. Other languages get a folder later.

| Page | URL | Example |
| --- | --- | --- |
| Home | / | quicksort.com/ |
| All tools | /tools/ | /tools/ |
| Category hub | /tools/{category}/ | /tools/pdf/, /tools/image/, /tools/document/, /tools/utilities/ at launch (later /tools/developer/) |
| Tool page | /{tool-slug}/ | /merge-pdf/, /compress-pdf/, /jpg-to-pdf/, /compress-image/ |
| Guide list | /guides/ | /guides/ |
| Guide | /guides/{guide-slug}/ | /guides/how-to-merge-pdf-files/ |
| Company and legal | /{page}/ | /about/, /contact/, /privacy-policy/, /terms/, /disclaimer/, /cookie-policy/, /faq/ |
| Other language (later) | /{lang}/{same-slug}/ | /es/merge-pdf/ |

- Tool slug = the main keyword people type. Use "jpg-to-pdf", not "image-to-pdf-converter-tool".
- Tool pages sit at the root (/merge-pdf/), not inside the category (/tools/pdf/merge-pdf/). Short URLs match the keyword better, and the category link lives in the breadcrumb.
- Reserved slugs: tools, guides, about, contact, privacy-policy, terms, disclaimer, cookie-policy, faq, es, fr, ur and other language codes. The build fails if a tool uses one.
- Never change a URL after launch. If you must, add a 301 redirect at the host.

### Meta title and description

**Title template (50 to 60 characters):** `{Keyword} - {Benefit} | Quick Sort`

**Description template (140 to 160 characters):** `{What it does} {in which way}. Free, no sign up, no watermark. Files stay on your device. {CTA}.`

| Page | Meta title | Meta description |
| --- | --- | --- |
| Home | Quick Sort - Free PDF and Image Tools Online | Merge, split, convert and edit PDF and image files in your browser. Free, no sign up, no watermark. Everything you need, all in one place. |
| PDF tools hub | Free PDF Tools Online - Merge, Split, Organize | Free PDF tools in one place: merge, split, rotate, organize and convert PDF files in your browser. No sign up and no watermark. |
| Merge PDF | Merge PDF - Combine PDF Files Free Online | Combine up to 3 PDF files into one PDF. Drag to set the order. Free, no sign up, no watermark, and processed on your device. Try it now. |
| Compress PDF | Compress PDF - Make PDF Files Smaller Free | Make your PDF smaller for email or upload. Choose the balance of size and quality. Free, no sign up, no watermark, processed in your browser. |
| JPG to PDF | JPG to PDF - Convert Images to PDF Free | Turn JPG images into one PDF. Set page size, margins and order. Free, no sign up, no watermark. Your images stay on your device. |
| Compress image | Compress Image - Reduce JPG and PNG Size Free | Make JPG and PNG images smaller for web, email or forms. Pick the quality you want. Free, private and fast, with no upload to a server. |
| Guide | How to Merge PDF Files (Free and Easy) | Learn how to combine PDF files into one in a few simple steps, free, on phone or computer, without installing anything. |

Only write "processed on your device" after the privacy test passes for that tool.

Rules:

- One unique title and description per page. Never copy them.
- Keyword at the start of the title.
- Say "Free", "No sign up" or "Private" because these get clicks.
- Keep all meta data in one file per tool (content/tools/{slug}.mdx front matter), so Codex builds it from data, not by hand.

### Headings (H1 to H3)

- One H1 per page. It holds the keyword: "Merge PDF files".
- The subtitle under the H1 is a short line, not a heading: "Combine PDFs in the order you want. Free and private."
- H2 for each content block: "How to merge PDF files", "Why use Quick Sort to merge PDFs", "Frequently asked questions".
- H3 for steps, features and FAQ questions.
- Never skip a level (no H2 then H4).

### Tool page content template

The tool sits on top. The content sits under it. There is no fixed word count: write what truly helps (clear steps, real limits, real questions). Most tool pages end up around 400 to 900 words, written by a person, not copied, with no filler.

| Block | What goes in it | Size |
| --- | --- | --- |
| 1. H1 and subtitle | Keyword plus one line benefit | 1 line each |
| 2. Tool area | Drop zone, file limits (3 files, max size), options, button | - |
| 3. Trust row | Free, No watermark, No sign up, Files stay on your device | 4 icons |
| 4. How to use | H2 "How to {keyword}" and 3 or 4 numbered steps with a small picture | 80 to 120 words |
| 5. What next | 3 to 4 tool cards: the next step people usually do (see internal links) | cards |
| 6. Why Quick Sort | 4 short points: privacy, speed, free use, works on phone | 100 to 150 words |
| 7. About this tool | What the tool does, when to use it, file types, tips, limits | 200 to 300 words |
| 8. FAQ | 5 to 7 real questions people ask (use Google "People also ask") | 150 to 250 words |
| 9. Related tools | 6 tools from the same category | cards |
| 10. Related guide | 1 or 2 links to guides about this task | links |

Writing rules: short sentences, simple words, the keyword in the first 100 words, then 2 to 4 more times naturally. Use related words too (combine, join, put together). No keyword stuffing.

### Sample content: Merge PDF

**H1:** Merge PDF files

**Subtitle:** Combine up to 3 PDFs into one file in the order you want. Free, private, no sign up.

**H2: How to merge PDF files**

1. Click "Select PDF files" or drop up to 3 PDFs into the box.
2. Drag the files to set the order. You can remove any file.
3. Click "Merge PDF".
4. Download your new PDF. Nothing is uploaded, so it is ready right away.

**H2: Why merge PDFs with Quick Sort**

- **Private:** your files are joined inside your browser. They are not uploaded (checked by our privacy test).
- **Free:** no watermark, no sign up.
- **No waiting for uploads:** work starts as soon as you click.
- **Works anywhere:** phone, tablet, Windows, Mac and Linux, in a modern browser.

**H2: About the Merge PDF tool**

Merge PDF puts several PDF files together into one document. It is useful when you need to send one file instead of many, like a job application with a CV, cover letter and certificates, or monthly invoices for your accountant. The pages keep their size, text and images. Form fields, bookmarks and existing digital signatures may not carry over. You can merge up to 3 files at a time. To merge more, merge the first 3, then merge the result with the next files. If the new file is too big for email, try Compress PDF next.

**H2: Frequently asked questions**

- **Are my files uploaded?** No. The files are processed in your browser on your device.
- **Can I change the order of pages?** Yes. Set the file order before you merge. To move single pages, use Organize PDF.
- **Can I merge password protected PDFs?** Not at the moment. Open the file with its password in your PDF app and save a copy without a password first.
- **Is there a file size limit?** Up to 50 MB per file and 200 pages per PDF. Very big files depend on your device memory.
- **Will the quality drop?** No. Merging does not re-compress the pages.

**What next cards:** Compress PDF, Organize PDF, Sign PDF, Add page numbers.

### Internal linking

Internal links help Google find every page and help users finish their work. Five kinds of links:

1. **Breadcrumb** on every tool and guide page: Home > PDF Tools > Merge PDF.
2. **Category hubs** link to every tool in the category, with one line about each.
3. **What next (workflow links):** after a task, show the tool people usually need next. These are the strongest links because they match real use.
4. **Related tools:** 6 tools from the same category at the bottom.
5. **Guides to tools:** every guide links to 1 to 3 tool pages with keyword anchor text ("compress your PDF", not "click here").

Also: the footer links to all category hubs and the top 10 tools. The home page links to the top 12 tools and all hubs. No tool page should be more than 2 clicks from the home page.

**Workflow map (What next)**

| After this tool | Show these next (only if live) |
| --- | --- |
| Merge PDF | Compress PDF, Organize PDF, Sign PDF, Add PDF Page Numbers |
| Split PDF | Merge PDF, PDF to JPG, Compress PDF |
| Remove or Extract PDF Pages | Merge PDF, Organize PDF, Compress PDF |
| Organize or Rotate PDF | Merge PDF, Add PDF Page Numbers, Compress PDF |
| Compress PDF | Merge PDF, Add PDF Watermark, PDF to JPG |
| JPG to PDF | Merge PDF, Compress PDF, Rotate PDF |
| PDF to JPG | Compress Image, Resize Image, Crop Image |
| Sign PDF | Add PDF Page Numbers, Compress PDF, Merge PDF |
| Compress Image | Resize Image, Crop Image, JPG to PDF |
| Resize Image | Compress Image, Crop Image, JPG to PDF |
| JPG to PNG | Compress Image, Resize Image, PNG to JPG |
| HEIC to JPG | Compress Image, JPG to PDF |
| Word Counter | Character Counter, Text to PDF |
| QR Code Generator | Barcode Generator, Compress Image |

Anchor text rule: use the tool name or the task ("Compress PDF", "make your PDF smaller"). Mix them. Never use "click here".

Build it from data: each tool file has a `next` list and a `related` list of slugs, so links are added and checked automatically.

### Schema (structured data)

Add JSON-LD in the page head.

| Page | Schema |
| --- | --- |
| Home | Organization, WebSite (with SearchAction for site search) |
| Tool page | SoftwareApplication or WebApplication when its rules are met (name, applicationCategory, operatingSystem, offers price 0), BreadcrumbList |
| Category hub | CollectionPage, ItemList of tools, BreadcrumbList |
| Guide | Article, BreadcrumbList |
| FAQ block | FAQPage is optional. Google shows FAQ rich results mostly for government and health sites, so do not expect dropdowns in search. HowTo rich results are removed. Keep the content anyway: it helps users and AI answers. |

Structured data must be true. It never promises rich results.

No fake ratings. Only add aggregateRating if real users rate the tool on the page.

### Technical SEO checklist

- **Canonical:** every page points to itself, with the slash at the end and the main host.
- **hreflang (later):** each language page lists all its versions plus x-default (English).
- **Sitemap:** build sitemap.xml from the registry and guides. Only published tools, live categories and guides. No drafts, search pages or preview sites. Submit it in Google Search Console and Bing Webmaster Tools.
- **robots.txt:** allow all and point to the sitemap. Preview sites get noindex.
- **Open Graph and Twitter cards:** title, description, and one image per tool (1200x630, made at build time with the tool icon, name and brand red).
- **Speed (Core Web Vitals):** LCP 2.5 s or less, INP 200 ms or less, CLS 0.1 or less, at the 75th percentile of real visits. No heavy PDF, OCR or AI libraries in the home page bundle.
- **Images:** WebP or AVIF, width and height set, alt text on every picture.
- **404 page** with search and essential tools. No broken links (run a link checker before each release).
- **HTTPS, mobile friendly, no popups** that cover the tool.
- **Static export note:** Next.js static export cannot do server redirects or headers. Set them at the host (Vercel, Netlify or Cloudflare Pages).

### Keyword clusters

Each cluster = one hub page + its tool pages + guides that link to them.

| Cluster | Hub | Main tool keywords | Guide ideas |
| --- | --- | --- | --- |
| PDF convert (Release 1) | /tools/pdf/ | jpg to pdf, png to pdf, image to pdf, pdf to jpg, pdf to png, pdf to text, text to pdf | how to turn photos into one pdf |
| Image convert (Release 1) | /tools/image/ | heic to jpg, webp to jpg, jpg to png, png to jpg, svg to png, avif to jpg | how to open iphone heic photos on windows |
| Data and document convert (Release 1) | /tools/document/ | csv to excel, excel to csv, json to csv, markdown to html, text to word | how to open a csv file in excel |
| Utility converters (Release 1) | /tools/utilities/ | unit converter, color converter, timestamp converter, base64 encode decode | how to convert hex to rgb |
| PDF organize and edit (Release 2) | /tools/pdf/ | merge pdf, split pdf, compress pdf, sign pdf, organize pdf | how to merge pdf files |
| Image edit and text (Release 3) | /tools/image/, /tools/document/ | compress image, resize image, passport photo, word counter, qr code generator | how to resize an image |

These keywords are a starting list, not measured data. Check real volume, difficulty and the search results before each release.

Long keywords ("merge pdf on iphone", "compress pdf to 200kb") can get their own page later only if research shows a real, different need and the page helps. Never make pages that only swap keywords (doorway pages).

### Guides plan

- Launch with 3 guides that match the converters: how to turn photos into one PDF, how to open iPhone HEIC photos on Windows, and how to open a CSV file in Excel.
- Then 1 to 2 guides a week, each answering one real question. Guides answer "how" questions. Tool pages are for doing the task. Skip a guide if the tool page already answers it best.
- Every guide links to 1 to 3 tools and 1 related guide, with a small "Try it now" tool box.
- Add an author name and an updated date.
- Publishing often does not rank a site by itself. Quality does. AdSense approval is never guaranteed.

### Tracking

- Google Search Console: see which keywords show the pages. Improve the title of pages with a low click rate.
- Google Analytics 4 or Plausible: track "file added", "tool done" and "download" events, never file names or content.

### Launch sitemap (57 pages)

40 tool pages + 4 category hubs (/tools/pdf/, /tools/image/, /tools/document/, /tools/utilities/) + home + All Tools (/tools/) + 7 company and legal pages (about, contact, privacy-policy, terms, disclaimer, cookie-policy, faq) + guides hub + 3 guides = 57 pages. The 404 page and files like robots.txt are not counted.

### SEO workflow for every release

1. **Research:** real keyword volume and difficulty where available, search intent, who ranks now, other words people use and common questions. Write down the source, date and target country. Pick tools by demand, how easy they are to build, competition, shared code and value to users.
2. **One intent, one URL:** write a unique title, description, H1, clear steps, real limits, helpful FAQs and internal links. No filler.
3. **Build check:** static HTML with real links. Check canonical, status code, robots, breadcrumb, sitemap and social tags. Add true structured data only.
4. **Registry:** set the tool to published. Menus, search, related links and the sitemap update from the registry. Drafts and empty categories stay hidden.
5. **After deploy:** check the live site, submit the sitemap in Search Console and Bing, inspect key URLs and watch indexing. Indexing speed and rankings are never guaranteed.
6. **Improve:** track clicks, impressions, click rate, queries, crawl problems, tool success and errors. Improve existing pages based on data, not only add new ones.

## Design system

The brand red #D7262B comes straight from the logo. Ink #1F2427 is the logo's black. **Light theme only** in this scope. Use mostly white and off-white surfaces. Red is for actions and highlights only. Avoid full-color cards, heavy gradients, red glows, fake stats, needless stock photos and a generic template look.

### Color palette

The palette image below shows every color with its hex code, the light theme tokens, the functional colors and the fonts. The owner confirmed the logo's red and ink black, and a light theme only. The client's purple option is removed.

&#91;image: Quick Sort palette: brand red, ink, category accents, light theme tokens, functional colors and fonts\]

### Color tokens

| Token | Hex | Use |
| --- | --- | --- |
| primary | #D7262B | Main buttons, brand accent |
| primary-hover | #B31E22 | Hover and active buttons |
| primary-soft | #FEF2F2 | Selected card, drag-over drop zone |
| ink (text) | #1F2427 | Headings and body text |
| bg | #F8FAFC | Page background |
| surface | #FFFFFF | Header, cards, workspace |
| surface-raised | #F1F3F5 | Neutral secondary areas, inputs |
| text-muted | #5B636A | Descriptions, captions |
| border-decorative | #E3E6E9 | Card dividers that are not essential |
| border-control | #879099 | Inputs, drop zone, checkboxes (must be visible) |
| success | #15803D | Done messages |
| warning | #B45309 | Limits and fixable warnings |
| error | #B91C1C | Errors, always with text and an icon |
| focus / info | #2563EB | Keyboard focus ring and info messages |

Contrast (WCAG 2.2 AA, checked): white on #D7262B is 5.0 to 1, white on #B31E22 is 6.7, #5B636A on #F8FAFC is 5.8, #D7262B text on #FEF2F2 is 4.6, focus blue on white is 5.2. The control border #879099 is 3.2 on white and 3.1 on #F8FAFC, which meets the 3 to 1 rule for controls. The light #E3E6E9 border is decoration only and must never be the only edge of a control. Test real pairs again in the built site, including focus, selected and disabled states.

### Category accents

Each category gets one accent color for its icon, tag and card hover border. The icon sits on a 10% tint of the same color.

| Category | Accent | Tint (icon background) |
| --- | --- | --- |
| PDF | #D7262B | #FEF2F2 |
| Image | #7C3AED | #F5F3FF |
| Document | #2563EB | #EFF6FF |
| Utilities | #15803D | #F0FDF4 |
| Developer | #BE185D | #FDF2F8 |
| Smart / AI | #B45309 | #FFFBEB |

Use accents only for icons, tint backgrounds and small labels.

### Fonts

All three are free Google Fonts under the SIL Open Font License, so they are safe for a commercial site. Load them with next/font, which self-hosts them (fast, no Google request).

| Font | Use | Weights |
| --- | --- | --- |
| Plus Jakarta Sans | Headings, hero, tool names, logo-like text | 600, 700, 800 |
| Inter | Body, buttons, menus, forms (client asked for Inter) | 400, 500, 600 |
| JetBrains Mono | Developer tools, code, hex values, file sizes | 400, 500 |

Other good heading choices if the client wants a change: Manrope, Sora or Outfit.

### Type scale

| Element | Desktop (size / line height) | Mobile | Font |
| --- | --- | --- | --- |
| Home H1 | 56 / 64 px | 36 / 44 px | Plus Jakarta Sans 800 |
| Tool H1 | 40 / 48 px | 30 / 38 px | Plus Jakarta Sans 700 |
| H2 | 32 / 40 px | 26 / 34 px | Plus Jakarta Sans 700 |
| H3 | 24 / 32 px | 22 / 30 px | Plus Jakarta Sans 600 |
| Card title | 18 / 26 px | 16 / 24 px | Plus Jakarta Sans 600 |
| Body | 16 / 24 px | 16 / 24 px | Inter 400 |
| Small and caption | 12 to 14 px | 12 to 14 px | Inter 400 to 500 |
| Code | 14 px | 14 px | JetBrains Mono 400 to 500 (only where useful) |

Self-host all fonts (next/font does this).

### Spacing, radius, shadows

- **Spacing scale:** 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96 px.
- **Widths:** main container 1320 px. Simple tool workspace 900 to 1100 px. Wide editor 1200 to 1320 px. Reading text 760 to 850 px.
- **Gutters:** 32 px desktop, 16 px mobile. No sideways scrolling on any page.
- **Header:** 76 px tall on desktop, 64 px on mobile.
- **Radius:** cards 14 to 16 px, buttons 10 to 12 px, inputs 10 px, drop zone 20 px, modals 20 px.
- **Buttons:** 48 px tall.
- **Tool grid:** 4 columns on wide desktop, 3 on smaller desktop, 2 on tablet, 1 or 2 on mobile.
- **Shadows:** sm 0 1px 2px rgba(23,27,30,0.06). md 0 4px 12px rgba(23,27,30,0.08). lg 0 12px 32px rgba(23,27,30,0.12). No red glow.
- **Icons:** Lucide, 20 to 24 px, 1.75 px stroke. Icon-only buttons need a text label for screen readers.

### Logo assets

- Use the client's logo as it is (ribbon arrow and wordmark). No redesign.
- Trim extra white space. Make a horizontal logo, a mobile logo and a symbol-only version (for favicon and app icon).
- Use the original SVG if the client has one. If not, use clean, optimized PNG or WebP files and do not call them vector.
- Header logo about 180 to 200 px wide on desktop and 135 to 155 px on mobile, keeping the shape.
- Check that the favicon is still clear at 16 and 32 px.

### Components

| Component | Look and behaviour |
| --- | --- |
| Header | White, sticky, thin bottom border. Logo left, category menus middle, search right. Soft shadow after scrolling. No theme switch. |
| Mega menu | White panel, thin border, soft shadow. Task groups in 2 to 4 columns with icons, plus "View all" link. Keyboard and click friendly (see Page structure). |
| Mobile drawer | Accordion categories, search on top, locks page scroll, returns focus on close. |
| Search (Ctrl/Cmd+K) | Popup with input, results grouped by category, arrow keys and Enter, clear "no results" state. |
| Tool card | White card, 14 to 16 px radius, category icon on its tint, name and one line. Hover: lifts 2 to 4 px and border turns category color. Star is its own button, not inside the link. |
| Category filter | Chips above the tool grid. Active chip is red with white text. |
| Drop zone | 20 px radius, dashed border in #879099. Drag-over: border red, background #FEF2F2. Shows limits ("Up to 3 files, 50 MB each"). Also a normal "Select files" button. |
| File list | Row or tile with thumbnail, name, size, remove button, drag handle and move up or down buttons for keyboard. Error text shows on the file row. |
| Progress | Bar with percent only when measurable. Otherwise an honest "working" state. Cancel button. |
| Result panel | Green check, real output info (for example new size), Download (primary), "Start over" and next tools. |
| Buttons | Primary: red, white text. Secondary: white with control border. Ghost: text only. 48 px tall, 10 to 12 px radius. Every state: hover, active, focus, disabled, loading. |
| Focus ring | 2 px #2563EB ring with 2 px offset on every interactive element. Never removed. |
| Messages | Inline messages near the control. Toasts only for extra info, never the only error. |
| Footer | Logo, short description, category and tool links, guides, company and legal pages. |

### Animation rules

Use CSS transitions by default. Use Motion (Framer Motion) only for meaningful UI state changes. GSAP is optional and only on the home page, if it really helps. No Lenis smooth scroll. Never hide important content behind an animation, and never animate one element with two libraries.

| Where | Library | Example |
| --- | --- | --- |
| Home hero (optional) | GSAP | Logo ribbon arrow draws in once |
| Section reveals | CSS or Motion | Simple fade and small rise as sections enter |
| Tool card hover and press | CSS | Lift on hover, small press effect |
| Drop zone drag-over | CSS | Border color and tint change |
| File list add, remove, reorder | Motion (AnimatePresence, layout) | Files slide in, others move smoothly |
| Modal, search popup, mega menu, toasts | Motion | Fade and scale from 0.96 |
| Progress and success | Motion or CSS | Bar fill, check mark draw |

- Durations: micro (hover, press) 150 ms. Small (toast, menu) 200 to 250 ms. Medium (modal, list) 300 to 400 ms. Hero 600 to 900 ms.
- Easing: enter cubic-bezier(0.22, 1, 0.36, 1). Exit cubic-bezier(0.4, 0, 1, 1). Springs: stiffness 300, damping 30.
- Reduced motion: when the user has "reduce motion" on, turn off GSAP and movement, keep simple fades or nothing.
- Performance: animate only transform and opacity. Load GSAP only on the home page if used. Keep tool pages light.

## Tech stack and folder structure

The site is a Next.js static export. It needs no server, so hosting on Cloudflare Pages, Vercel or Netlify is enough. Pick the host only after a real test build that checks workers, WASM files, fonts and headers. Static export has no server actions, so every page is built ahead of time with generateStaticParams.

### Core stack

| Part | Choice |
| --- | --- |
| Framework | Next.js (App Router) with output: "export" and trailingSlash: true |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS (design tokens as CSS variables, light theme only) |
| UI animation | Motion (Framer Motion) for UI states, CSS transitions by default |
| Page animation | GSAP, optional, home page only |
| Base UI parts | shadcn/ui (Radix based, accessible), restyled with our tokens |
| Icons | Lucide React |
| State | Zustand only where useful (file queue, favorites) |
| Search | Fuse.js |
| Workers | Web Workers with Comlink |
| PDF | pdf-lib, pdfjs-dist |
| ZIP download | JSZip |
| Content pages | MDX files per tool and guide |
| Languages | English first. next-intl or similar later, without changing English URLs |
| Testing | Vitest (unit, with sample files) and Playwright (end-to-end, all browsers) |
| Code quality | ESLint, TypeScript type check, Git with small commits, preview deploys |
| Analytics | Privacy-friendly (Cloudflare Web Analytics or Plausible), with consent where needed |

### Library per tool type

| Tool type | Library |
| --- | --- |
| Merge, split, rotate, remove, extract, organize, page numbers, watermark, metadata, forms | pdf-lib |
| PDF thumbnails, PDF to JPG and PNG, extract text and images | pdfjs-dist (pdf.js) |
| Create PDF, text to PDF, Markdown to PDF | jsPDF or pdf-lib, marked |
| Sign PDF | signature\_pad + pdf-lib |
| Annotate, draw, add shapes, photo editor | Fabric.js or Konva |
| Protect and unlock PDF (known password) | qpdf-wasm (lazy loaded) |
| Image compress | browser-image-compression |
| Image resize, crop, rotate, convert, border, watermark | Canvas API + react-easy-crop |
| HEIC to JPG | heic2any |
| Remove background | @imgly/background-removal (check AGPL license first) |
| OCR (image to text) | tesseract.js (lazy loaded) |
| QR code, barcode | qrcode, JsBarcode |
| CSV and Excel | SheetJS (install from its own CDN), PapaParse |
| Text compare | jsdiff |
| Word file output | docx |
| Hash, password | Web Crypto API |

### Folder structure

```text
quick-sort/
  app/
    layout.tsx               # header, footer, fonts (light theme only)
    page.tsx                 # home
    [tool]/page.tsx          # every tool at the root, e.g. /merge-pdf/
    tools/page.tsx           # All Tools directory, /tools/
    tools/[category]/page.tsx  # category hubs, /tools/pdf/, /tools/image/
    guides/page.tsx          # /guides/
    guides/[slug]/page.tsx   # /guides/how-to-merge-pdf-files/
    about/ contact/ privacy-policy/ terms/ disclaimer/ cookie-policy/ faq/
    not-found.tsx
    sitemap.ts  robots.ts
  components/
    layout/    # Header, MegaMenu, MobileDrawer, Footer, Breadcrumb
    ui/        # Button, Card, Input, Dialog, Toast (shadcn based)
    home/      # Hero, EssentialTools, ToolDirectory, Categories, HowItWorks, FAQ
    search/    # SearchDialog, useToolSearch
    tools/     # ToolCard, PrivacyNote, RelatedTools, WhatNext
    seo/       # JsonLd, Meta helpers
  templates/   # FileProcessing, PdfPageEditor, ImageEditor, Converter,
               # TextWorkspace, Generator, AdvancedWorkspace
  tools/
    registry.ts             # single source of truth (no heavy imports)
    pdf/merge-pdf/          # config.ts, run.ts, Tool.tsx
    image/compress-image/   ...
    document/ utilities/ developer/
  engines/
    pdf/ image/ conversion/ # shared processing code
  workers/                  # pdf.worker.ts, image.worker.ts (Comlink)
  content/
    tools/merge-pdf.mdx     # meta, how to use, limits, FAQ, next, related
    guides/how-to-merge-pdf-files.mdx
  config/      # site.ts, limits.ts (3 files, 50 MB, 200 pages), reserved-slugs.ts
  hooks/ lib/ store/ styles/
  tests/
    fixtures/  # small sample PDFs and images
    unit/ e2e/
  public/
    logo/  og/  pdf.worker.min.mjs
  next.config.ts            # output: "export", trailingSlash: true, images.unoptimized
```

The V1 tree had \[category\] and \[tool\] side by side at the same level. Next.js cannot tell them apart, so category pages now live under /tools/\[category\]/.

### Build rules

- One tool registry drives the menu, search, category pages, sitemap and related tools.
- Each registry entry has: id, slug, name, aliases, category and group, icon, status, published date, featured flag, processing mode (local), limits, formats, workspace template, related and next tool IDs, content file and a lazy loader.
- Status steps: planned, development, testing, published (and withdrawn if needed). Only published tools make pages, menu items, search results, sitemap entries and related links.
- The build fails on duplicate slugs, reserved slugs, missing content or links to tools that are not published.
- The registry never imports heavy libraries. Each tool loads its own code only when opened.
- File limits live in config/limits.ts, so a paid plan can raise them later in one place.

### Processing and privacy rules

- Load each tool's engine only when needed. Run heavy work in a worker where possible. Some canvas work may need the main thread: test it, do not promise.
- Check file type (by its real signature, not only the name), size, count, page count and image pixel size. Three 50 MB files can use much more memory once opened, so test on real devices and fail with a clear message.
- Support cancel. Clean up workers, memory and object URLs after each job. Do not save files in the browser by default.
- Handle broken, locked, unsupported and too-big files safely.
- Never send file contents, file names, passwords, extracted text or typed input to analytics or logs. Tools labeled local make no outside requests with file data. Prove it with a network test. A model download (for OCR) must not include any document data.
- Use security headers and a Content Security Policy that still allows the needed workers and WASM. Run a dependency audit. Use safe file names and safe rendering.
- Check open-source and model licenses before commercial use, mainly background removal and WASM libraries. Not every library is safe for a closed-source business.
- Keep the original file. Tell users when output quality changes. No security promises we have not checked.

### Testing, accessibility and speed

- Accessibility goal: WCAG 2.2 AA. Test keyboard, screen reader names and status, focus, contrast, touch targets, reduced motion and zoom.
- Browsers: Chrome, Firefox, Safari, and mobile Safari and Chrome on real devices.
- A tool passes only when its real output is correct, not just when the screen says "done".
- Speed: LCP 2.5 s or less, INP 200 ms or less, CLS 0.1 or less on real visits. Lighthouse 95+ (and SEO 100) is a helpful check, not proof.
- Set JavaScript size and memory budgets from the first real build. No heavy PDF, OCR or AI library in the home page bundle.

### Analytics events

Use privacy-friendly analytics with consent where the law needs it.

| Event | When |
| --- | --- |
| tool\_open | A tool page opens |
| file\_selected | User adds files |
| processing\_started | User clicks the process button |
| processing\_completed | The job finishes |
| processing\_failed | The job fails (with a fixed error code) |
| download\_initiated | User clicks download (we cannot know if the file was saved) |
| tool\_search | A search leads to a tool (tool ID only, not the typed words) |
| related\_tool\_clicked | User opens a What next or related tool |

Allowed data: tool ID, rough time and size groups, and fixed error codes. Never file data. Connect Search Console and Bing at launch.

## Building with Codex

Codex works best with small, clear steps and one rules file it reads every time. Do one milestone per Codex task, check it in the browser, then commit and move on.

### Step 0: set up the repo

1. Make an empty GitHub repo called quick-sort.
2. Export this doc as Markdown and save it in the repo as `docs/PRD.md` (one file, the one main version). A copy is saved as Quick\_Sort\_PRD\_V2\_Final.md in the project files.
3. Add the logo files and the palette image to `docs/assets/`, and reference screenshots to `docs/assets/refs/`.
4. Add the AGENTS.md file below at the root. Codex reads AGENTS.md before every task.
5. Keep a short `docs/DECISIONS.md` log. Add a line each time you decide something new.

### AGENTS.md (copy this into the repo)

```markdown
# Quick Sort - rules for Codex

## Project
Free online file tools (PDF, image, document, utilities) like iLovePDF.
Phase 1 is frontend only. NO backend, NO API routes, NO database, NO login,
NO payments, NO cloud storage, NO AI API, NO ads.
All file work happens in the browser. Files are never uploaded.
Read docs/PRD.md before every task. docs/DECISIONS.md lists later decisions.

## Stack
- Next.js App Router, output: "export", trailingSlash: true
- TypeScript strict mode, pnpm
- Tailwind CSS with design tokens as CSS variables (docs/PRD.md, Design system)
- LIGHT THEME ONLY. No dark mode, no theme toggle, no next-themes.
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

## Design rules
- Use only the tokens. No random hex values.
- Primary #D7262B, ink #1F2427, control border #879099, focus #2563EB.
- Plus Jakarta Sans (headings), Inter (body), JetBrains Mono (code), self-hosted.
- Buttons 48 px tall, 10-12 px radius. Container 1320 px. Header 76 px / 64 px.
- WCAG 2.2 AA. Visible focus ring. Respect prefers-reduced-motion.
- Test 320, 375, 768, 1024 and 1440 px. No sideways scrolling.

## SEO rules
- One H1 per page. Title, description, canonical and OG from content/tools/{slug}.mdx.
- True JSON-LD only (WebSite, BreadcrumbList, SoftwareApplication when valid).
- Internal links (next, related) come from the registry and MDX.
- Images need alt text, width and height.

## Quality
- pnpm lint, type check, unit tests and build must pass before you finish.
- Small changes. Do not touch files outside the task unless needed.
- Explain what you changed and how you tested it.
```

### Build backlog (P0, P1, P2)

P0 must be done for the first public launch. P1 is the next releases. P2 needs its own plan and approval.

| # | Priority | Work package | Done when |
| --- | --- | --- | --- |
| 1 | P0 | Repo, Next.js setup, tokens, fonts, routes, lint, tests, CI | Clean build, lint and type check pass, no route clash |
| 2 | P0 | Logo assets, header, mega menu, mobile drawer, footer, search | Works on desktop, mobile and keyboard. No empty categories |
| 3 | P0 | Tool registry, static page generation, SEO helpers, sitemap | Only published routes. Registry checks have tests |
| 4 | P0 | Home, category and tool page designs | Owner approves desktop and mobile designs with all states |
| 5 | P0 | Shared file checks, worker setup, cancel, downloads, error parts | Limits, cancel and privacy tests pass |
| 6 | P0 | PDF, image and data converter engines | Output tests with sample files pass in all browsers |
| 7 | P0 | The 40 Release 1 converters with their SEO content | Every tool meets the Definition of Done |
| 8 | P0 | Company and legal pages, guides hub, 3 guides, working contact | Correct content and a real contact channel |
| 9 | P0 | Production QA and deploy, Search Console and Bing | No release blockers. Sitemap submitted |
| 10 | P1 | Release 2: 10 core PDF tools with SEO | Each tool passes its own checks |
| 11 | P1 | Release 3: 12 image and text tools with SEO | Each tool passes its own checks |
| 12 | P1 | Weekly adds, with OCR PDF and background removal tested first (license check) | Each tool passes its own checks |
| 13 | P2 | More tools, more languages, AdSense, paid SaaS | Separate plan and approval |

Never build all 40 tools in one big change. Build them in small groups: easy Canvas converters first, HEIC and OCR last. Keep main always ready to deploy and use preview deploys.

### Prompts per step

Send one prompt per milestone. Always start with: "Read AGENTS.md and docs/ first."

1. **Setup:** "Read AGENTS.md and docs/PRD.md first. Create a Next.js App Router project with TypeScript strict, Tailwind, static export and trailingSlash: true. Add the light theme tokens from the Design system as CSS variables. Load Plus Jakarta Sans, Inter and JetBrains Mono with next/font. Add ESLint, Vitest, Playwright and a CI check. Light theme only, no dark mode."
2. **Routes and registry:** "Create the folder tree from docs/PRD.md. Make tools/registry.ts with the 40 Release 1 converters plus the Release 2 and 3 tools, their release number and status (all planned for now), slugs, categories, icons, templates, next and related IDs. Add build checks for duplicate and reserved slugs and links to unpublished tools. Generate pages only for published tools."
3. **Layout:** "Build the header (logo, All Tools, PDF Tools, Image Tools, Guides, search), an accessible mega menu, a mobile drawer, the footer and a breadcrumb, as described in Page structure. Categories with no published tools must not show. Use tokens only."
4. **Search:** "Build a Ctrl/Cmd+K search dialog with Fuse.js over published tools and aliases, grouped by category, with arrow key support and a no-results state. Do not store queries."
5. **Workspace templates:** "Build the shared parts and the File processing template: drop zone, file list with keyboard reorder, limit of 3 files, file checks, options slot, progress, cancel, result, download, start over, and all states listed in docs/PRD.md. Heavy work runs in a Web Worker with Comlink. Test it with a fake tool."
6. **First tools:** "Build Merge PDF, Split PDF and JPG to PDF with pdf-lib, using the templates. Load libraries only when a file is added. Nothing is uploaded. Add unit tests with sample files and a Playwright test. Check each tool against its rules and the Definition of Done in docs/PRD.md."
7. **Tool page template:** "Make the tool page from the SEO plan: breadcrumb, H1, workspace, how to use, features and limits, FAQ, What next, related tools. Text comes from content/tools/{slug}.mdx. Add meta, canonical, OG and JSON-LD. Write merge-pdf.mdx from the sample content."
8. **Home page:** "Build the home page sections from Page structure: compact search hero, recent tools, essential tools, tool directory, categories, problems we solve, local processing, how it works, benefits, guides, FAQ. CSS transitions and Motion only. No fake numbers. Respect reduced motion."
9. Next prompts follow the same shape: what to build, which doc section to follow, which libraries, and how to test it.

### Tips for working with Codex

- One milestone per task. Big prompts give messy code.
- Ask Codex to show the plan first, then build.
- After each task: run the site, test on phone size, then commit.
- If something breaks, paste the exact error and ask Codex to fix only that.
- Keep AGENTS.md updated when you decide something new.

### Launch checklist

- The 40 Release 1 converters pass the Definition of Done on Chrome, Firefox, Safari and phones.
- Batch limit of 3 and the 50 MB and 200 page limits work and show clear messages.
- A network test proves no file data leaves the device for each tool.
- Every page has a unique title, description and H1, and helpful content (no filler).
- The 27 launch pages are live. Sitemap, robots.txt, canonical and OG images work. Drafts and preview sites are not indexed.
- Legal pages: Privacy Policy, Terms, Cookie Policy, Disclaimer, About, Contact, FAQ. Contact works for real.
- Consent banner only where the analytics or law needs it. No ads yet.
- Core Web Vitals targets met in testing. Lighthouse 95+ as a check.
- Search Console and Bing connected.
- No console errors, no broken links, no placeholder buttons. A rollback plan is ready.

## Premium reference sites

These live sites are worth studying for layout, flow and motion. Take ideas only, never copy their design or text. All links were opened on 12 Dec 2026.

| Site | What to borrow |
| --- | --- |
| [iLovePDF](https://ilovepdf.com) | Category filter chips (Organize, Optimize, Convert, Edit, Security) above a grid of tool cards. One task per page. |
| [Smallpdf](https://smallpdf.com/) | Calm hero, only 6 popular tools first, lots of white space, clear pricing section (good model for the future SaaS). |
| [iLoveIMG](https://www.iloveimg.com/features) | How image tools are grouped and how bulk editing is explained. |
| [PDFSimpli](https://pdfsimpli.com/pdf-editor/compress-pdf) | Client's pick for animation. Big "Drop PDF here" zone, 3-step how it works, processing state, FAQ under the tool. |
| [PDF24 Tools](https://tools.pdf24.org/) | Huge free tool list with short descriptions. Good model for SEO coverage. |
| [TinyWow](https://tinywow.com/) | Category tabs (PDF, Image, Write, Video, File), featured tools, and a free plus premium model. |
| [10015 Tools](https://10015.io/) | 21 category groups, icon-led category cards, and an "Add to favorites" button on every tool. |
| [Sejda PDF editor](https://sejda.com/pdf-editor) | Clean editor screen for edit and annotate tools. Sejda uploads files; our "files never leave your device" promise is a stronger selling point. |

### Design system and animation references

| Site | What to borrow |
| --- | --- |
| [Vercel Geist](https://examples.vercel.com/geist) | How a premium design system documents colors, type, grid and components. Copy the method, not the look. |
| [Magic UI](https://magicui.design/) | 150+ free animated React components built with Tailwind and Motion. Same stack as ours, so ideas move over easily. |

The client also mentioned "PC tool" as an interface they like. I could not find which site that is, so ask the client for the link.

### Dribbble and inspiration galleries

I opened these on 12 Dec 2026, except the file converter tag page, which I found by search. Use them for layout and feel only. Do not copy a design exactly.

| Reference | What it shows | What to borrow for Quick Sort |
| --- | --- | --- |
| [Creadocs - PDF Tools Website (Dribbble)](https://dribbble.com/shots/20200801-Creadocs-Landing-Page-PDF-Tools-Website) | Dark PDF tools landing page, big hero, upload dashboard mockup, supported formats row | Hero with a real product mockup, a formats row under the hero. Borrow the layout only, not the dark look (we are light only) |
| [Convertzone - File Converter Landing (Dribbble)](https://dribbble.com/shots/18092511-Convertzone-File-Converter-Landing-Page) | Light landing page: hero, stats (300k+ files), recommended tools grid, how to convert, FAQ | The home page order: hero, tools grid, how it works, FAQ. Close to our plan. Skip the stats row until we have real numbers |
| [File Converter Web by Ronas IT (Dribbble)](https://dribbble.com/shots/25478312-File-Converter-Web) | Calm, minimal converter: dashed drop zone, converted file list, recent history | The tool area: drop zone, file list and "recent files" panel. Clean and easy |
| [PDF landing page search (Dribbble)](https://dribbble.com/search/pdf-landing-page) | Many PDF tool home pages: all-in-one PDF tools grids, dark PDF editors, "Most popular tools" sections | Ideas for the popular tools grid and card style. Browse and save the ones you like |
| [File converter tag (Dribbble)](https://dribbble.com/tags/file-converter) | More converter screens and flows | Upload, progress and download screens |
| [Lapa Ninja - SaaS landing pages](https://www.lapa.ninja/category/saas/) | 700+ real SaaS landing pages | Section ideas: trust rows, feature blocks, CTA blocks, footers |
| [SaaS UI - best landing page inspiration](https://www.saasui.design/best-saas-landing-page-inspiration) | 90+ screenshots of top SaaS home pages | Hero layouts and spacing for a premium feel |

**How to use them:** pick 1 hero, 1 tools grid and 1 tool area you like, take screenshots, put them in `docs/assets/refs/`, and tell Codex "follow the layout of this screenshot, but use our tokens and colors".
