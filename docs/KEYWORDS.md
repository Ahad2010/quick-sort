# Keyword research - Quick Sort

One primary keyword, 3-5 realistic long-tail keywords, and the search
intent for every published tool, plus the sitewide patterns the research
behind it kept surfacing. Grounded in web research (competitor pages -
iLovePDF, Smallpdf, Adobe Acrobat online, CloudConvert, Convertio,
TinyPNG, Squoosh - plus Google autocomplete / "People also ask" style
questions), not copied from any of them: the long-tails below describe
real, common searcher questions, answered in our own words with our own
tool's real features and limits.

Applied in batches (PDF, then image, then document/utilities) per
CLAUDE.md's "small changes, one milestone at a time" - see docs/PROGRESS.md
for which batch each tool's content was actually rewritten in.

## Patterns that kept recurring across competitor pages

- **"Free, no sign-up, no watermark"** is the #1 trust signal on every
  competitor FAQ - people compare tools on whether there's a catch.
- **"Is my file uploaded?" / privacy** is a near-universal FAQ question -
  we can answer it more honestly than most competitors, since our tools
  run in the browser and never upload at all.
- **File size / page count / batch limits** ("how many pages", "max file
  size") are asked constantly - answer with our real numbers
  (config/limits.ts: 3 files/batch, 50 MB/file, 200 pages/PDF), never a
  vague "generous limits".
- **"Without losing quality"** is a very common modifier for image and
  PDF conversions - answer honestly: some of our tools re-encode (lossy)
  and some don't (lossless placement), and the content should say which.
- **Format-specific gotchas** (transparency flattening to white,
  scanned/image-only PDFs having no text layer, HEIC needing a decoder)
  are genuine long-tail opportunities competitors often gloss over - we
  already handle most of these correctly in the engine, so the FAQ can
  state the real behaviour with confidence.
- **"Offline" / "without installing anything"** comes up a lot - we can
  honestly say the conversion itself needs no install and no upload,
  while being clear the page itself still needs to load once.

---

## PDF tools

### jpg-to-pdf - JPG to PDF
- Primary: `jpg to pdf`
- Long-tail: `convert jpg to pdf without losing quality`, `combine multiple jpg into one pdf`, `jpg to pdf free no watermark`, `turn photos into one pdf file`
- Intent: transactional - convert now, usually for a document or form attachment.

### png-to-pdf - PNG to PDF
- Primary: `png to pdf`
- Long-tail: `convert png to pdf online free`, `png to pdf without white background` (addressed honestly: transparency *is* filled white), `combine png screenshots into one pdf`
- Intent: transactional.

### image-to-pdf - Image to PDF
- Primary: `image to pdf`
- Long-tail: `convert multiple images to one pdf`, `jpg and png to pdf together`, `photos to pdf converter free`, `pictures to pdf without an app`
- Intent: transactional - the "mixed formats in one batch" angle is our real differentiator vs. the format-specific tools.

### text-to-pdf - Text to PDF
- Primary: `text to pdf`
- Long-tail: `write and convert to pdf online`, `txt to pdf with formatting`, `create a pdf without word`, `text to pdf with selectable text`
- Intent: informational -> transactional (people want to both write and convert).

### markdown-to-pdf - Markdown to PDF
- Primary: `markdown to pdf`
- Long-tail: `convert md file to pdf online`, `markdown to pdf with formatting`, `readme to pdf converter`, `markdown to pdf free no install`
- Intent: transactional, developer/writer audience.

### html-to-pdf - HTML to PDF
- Primary: `html to pdf`
- Long-tail: `convert html to pdf online free`, `html to pdf keep formatting`, `paste html get pdf`, `html to pdf without saving as image`
- Intent: transactional.

### pdf-to-jpg - PDF to JPG
- Primary: `pdf to jpg`
- Long-tail: `convert multi page pdf to jpg`, `pdf to jpg high quality`, `pdf2jpg online free`, `pdf to jpeg no sign up`
- Intent: transactional - "pdf2jpg" spelling variant is worth having naturally in body copy.

### pdf-to-png - PDF to PNG
- Primary: `pdf to png`
- Long-tail: `pdf to png high resolution`, `pdf page to image no blur`, `pdf to png for printing`, `convert pdf to transparent png` (addressed honestly: PDF pages render opaque, so this isn't possible - a real differentiator to state clearly)
- Intent: transactional, often design/print use.

### pdf-to-text - PDF to Text
- Primary: `pdf to text`
- Long-tail: `extract text from pdf free`, `pdf to text copy paste`, `why is my pdf to text empty`, `convert pdf to text without losing formatting` (we don't keep formatting - say so)
- Intent: informational + transactional; the "scanned PDF" confusion is the single biggest support-style question here.

### pdf-to-html - PDF to HTML
- Primary: `pdf to html`
- Long-tail: `convert pdf to html free`, `pdf to html for website`, `pdf to simple html no css`, `pdf text to html online`
- Intent: transactional, developer/CMS audience.

### pdf-to-markdown - PDF to Markdown
- Primary: `pdf to markdown`
- Long-tail: `pdf to md file`, `convert pdf to markdown for readme`, `pdf to markdown free online`, `pdf to obsidian notes`
- Intent: transactional, developer/note-taking audience.

### merge-pdf - Merge PDF
- Primary: `merge pdf`
- Long-tail: `combine pdf files into one free`, `merge pdf without losing quality`, `join pdf files online no sign up`, `merge pdf and choose page order`
- Intent: transactional, very high-volume category.

### split-pdf - Split PDF
- Primary: `split pdf`
- Long-tail: `split pdf into separate pages`, `split pdf without software`, `extract one page from pdf free`, `separate pdf pages online`
- Intent: transactional.

---

## Image tools

### jpg-to-png - JPG to PNG
- Primary: `jpg to png`
- Long-tail: `convert jpg to png free online`, `jpg to png no quality loss`, `jpg to png without background removal` (clarify we don't remove backgrounds, since searchers sometimes confuse the two)
- Intent: transactional.

### png-to-jpg - PNG to JPG
- Primary: `png to jpg`
- Long-tail: `png to jpg without transparency` (explain the white-fill behaviour), `convert png to jpg smaller file size`, `png to jpeg online free`
- Intent: transactional.

### jpg-to-webp / webp-to-jpg - JPG/WEBP
- Primary: `jpg to webp` / `webp to jpg`
- Long-tail: `convert webp to jpg for whatsapp`, `jpg to webp smaller file`, `why wont my webp open`, `webp to jpg free no app`
- Intent: transactional - WEBP-opening confusion is a very common "why won't this open" question.

### png-to-webp / webp-to-png - PNG/WEBP
- Primary: `png to webp` / `webp to png`
- Long-tail: `png to webp keep transparency` (we do keep PNG alpha when converting to WEBP), `convert webp to png free`, `webp to png no watermark`
- Intent: transactional.

### svg-to-png / svg-to-jpg - SVG to raster
- Primary: `svg to png` / `svg to jpg`
- Long-tail: `convert svg to png high resolution`, `svg to png transparent background`, `svg to jpg white background`, `svg to png for instagram`
- Intent: transactional, design audience.

### heic-to-jpg / heic-to-png - HEIC
- Primary: `heic to jpg` / `heic to png`
- Long-tail: `convert iphone photos to jpg`, `heic to jpg without losing quality`, `why won't my iphone photo open on windows`, `heic to jpg free no app`
- Intent: transactional - the "iPhone photo won't open" framing matches how people actually describe this problem.

### bmp-to-jpg / jpg-to-bmp - BMP
- Primary: `bmp to jpg` / `jpg to bmp`
- Long-tail: `convert bmp to jpg free`, `bmp to jpg smaller file size`, `old bitmap image to jpg`
- Intent: transactional, lower volume.

### png-to-bmp - PNG to BMP
- Primary: `png to bmp`
- Long-tail: `convert png to bmp online`, `png to bitmap converter free`
- Intent: transactional, niche/legacy software use.

### avif-to-jpg / avif-to-png / avif-to-webp - AVIF
- Primary: `avif to jpg` / `avif to png` / `avif to webp`
- Long-tail: `convert avif image free`, `avif file won't open fix`, `avif to jpg online no app`
- Intent: transactional - AVIF is new enough that "won't open" is a real, common complaint.

### gif-to-png / gif-to-jpg - GIF
- Primary: `gif to png` / `gif to jpg`
- Long-tail: `convert gif to png free`, `gif first frame to image`, `animated gif to still image`
- Intent: transactional - clarify we convert a static/first frame, not every frame, since that's a real limit worth stating.

### convert-image-to-300-dpi - Image to 300 DPI
- Primary: `convert image to 300 dpi`
- Long-tail: `make image print ready free`, `change dpi of image online`, `72 dpi to 300 dpi converter`, `image dpi for printing`
- Intent: transactional, print-prep audience.

### html-to-image - HTML to Image
- Primary: `html to image`
- Long-tail: `convert html to png free`, `html snippet to image online`, `turn html into a screenshot`
- Intent: transactional, developer audience.

### image-to-text - Image to Text (OCR)
- Primary: `image to text`
- Long-tail: `ocr image to text free online`, `extract text from a photo`, `picture to text converter no sign up`, `scanned image to editable text`
- Intent: transactional - this is the one tool that actually does OCR, so it's the right answer to "pdf to text not working on a scan".

### image-converter - Image Converter
- Primary: `image converter`
- Long-tail: `convert any image format free`, `change image format online`, `universal image format converter`
- Intent: transactional/navigational - catch-all for people who don't know the exact format name yet.

### image-to-base64 / base64-to-image - Base64
- Primary: `image to base64` / `base64 to image`
- Long-tail: `convert image to base64 string`, `base64 encode image for css`, `decode base64 image online`, `base64 string to png`
- Intent: transactional, developer audience.

### image-editor - Image Editor
- Primary: `image editor`
- Long-tail: `crop image online free`, `resize photo without installing`, `rotate and crop image online`, `simple online photo editor no sign up`
- Intent: transactional.

### image-to-ico - Image to ICO
- Primary: `image to ico`
- Long-tail: `make a favicon from an image`, `png to ico converter free`, `create ico file online`
- Intent: transactional, developer audience.

### image-compressor - Image Compressor
- Primary: `image compressor`
- Long-tail: `compress jpg without losing quality`, `reduce image file size for upload`, `shrink photo for email free`, `compress image online no watermark`
- Intent: transactional, very high-volume category.

---

## Document and data converters

### csv-to-excel / excel-to-csv
- Primary: `csv to excel` / `excel to csv`
- Long-tail: `convert csv to xlsx online free`, `open csv as real excel workbook`, `excel to csv without losing data`
- Intent: transactional.

### csv-to-json / json-to-csv
- Primary: `csv to json` / `json to csv`
- Long-tail: `convert csv to json array`, `json to csv flat file`, `csv to json online free no upload`
- Intent: transactional, developer audience.

### excel-to-json
- Primary: `excel to json`
- Long-tail: `convert xlsx to json online`, `excel spreadsheet to json array`, `excel to json free no sign up`
- Intent: transactional, developer audience.

### markdown-to-html / html-to-txt / txt-to-html
- Primary: `markdown to html` / `html to text` / `txt to html`
- Long-tail: `convert markdown to html online`, `strip html tags to plain text`, `convert text file to html page`
- Intent: transactional, developer/writer audience.

### text-to-word - Text to Word
- Primary: `text to word`
- Long-tail: `convert txt to docx online free`, `plain text to word document`, `text file to .docx no software`
- Intent: transactional.

### xml-to-json / json-to-xml
- Primary: `xml to json` / `json to xml`
- Long-tail: `convert xml to json online free`, `json to xml converter for api`, `xml to json no upload`
- Intent: transactional, developer audience.

### yaml-to-json / json-to-yaml
- Primary: `yaml to json` / `json to yaml`
- Long-tail: `convert yaml to json online`, `json to yaml for kubernetes`, `yaml to json free no sign up`
- Intent: transactional, developer audience.

---

## Utilities

### base64-encoder-decoder
- Primary: `base64 encode decode`
- Long-tail: `base64 encoder online free`, `decode base64 string`, `base64 to text converter`
- Intent: transactional, developer audience.

### url-encoder-decoder
- Primary: `url encode decode`
- Long-tail: `url encoder online free`, `decode url encoded string`, `percent encoding converter`
- Intent: transactional, developer audience.

### color-converter
- Primary: `color converter`
- Long-tail: `hex to rgb converter`, `rgb to hsl online`, `convert color code free`
- Intent: transactional, design/developer audience.

### unit-converter
- Primary: `unit converter`
- Long-tail: `convert length weight temperature online`, `metric to imperial converter free`, `simple unit converter no ads`
- Intent: transactional.

### timestamp-converter
- Primary: `timestamp converter`
- Long-tail: `unix timestamp to date`, `epoch converter online free`, `convert unix time to readable date`
- Intent: transactional, developer audience.

### world-clock
- Primary: `world clock`
- Long-tail: `time difference calculator`, `pakistan time vs other countries`, `compare time zones online free`
- Intent: informational/transactional - this is the one tool worth a Pakistan-specific angle (see h1/intro), since "time vs Pakistan" is a real, distinct search pattern for a Pakistan-based audience; keep the title itself global/neutral.

### case-converter
- Primary: `case converter`
- Long-tail: `uppercase to lowercase converter`, `text to camelcase online`, `convert text case free no sign up`
- Intent: transactional, developer/writer audience.

### qr-code-generator
- Primary: `qr code generator`
- Long-tail: `free qr code generator no sign up`, `make a qr code for a link`, `qr code generator no expiry`
- Intent: transactional - "no expiry" matters because several well-known generators quietly expire free QR codes; ours don't, since there's no server to expire anything on.

### qr-code-reader
- Primary: `qr code reader`
- Long-tail: `decode qr code from image online`, `read qr code from screenshot`, `qr code scanner from photo free`
- Intent: transactional.

### font-maker
- Primary: `font preview tool`
- Long-tail: `preview a font before using it`, `test google font online`, `preview font file free`
- Intent: informational/transactional, design/developer audience.

---

## Batch 1 content changes (PDF tools) - approved 2026-12-15

Old vs. new meta description for every PDF tool (H1 unchanged for all
13 - no tool had a clearly better primary keyword than its current
one, so no H1 or title changed this batch).

| Tool | Old meta description | New meta description |
|---|---|---|
| JPG to PDF | Combine up to 3 JPG photos into one PDF, free, right in your browser, in the order you choose. No sign-up, no watermark, nothing uploaded. | Combine up to 3 JPG photos into one PDF, free, without losing quality. Set your own page order - no sign-up, no watermark, no upload. |
| PNG to PDF | Combine up to 3 PNG images into one PDF, free, right in your browser, in the order you choose. No sign-up, no watermark, nothing uploaded. | Combine up to 3 PNG images into one PDF free, right in your browser. Transparency is kept, not flattened - no sign-up, no watermark. |
| Image to PDF | Combine up to 3 images (JPG, PNG, WEBP, GIF, BMP and more) into one PDF, free, right in your browser. No sign-up, no watermark, no upload. | Combine up to 3 photos or images - any common format, even mixed - into one PDF free, right in your browser. No sign-up, no watermark. |
| Text to PDF | Write and format a document like Word, then turn it into a PDF, free, right in your browser. Live A4 preview, real formatting, nothing uploaded. | Write and format a document, then convert to PDF with selectable text, free in your browser. Live A4 preview - no Word, nothing uploaded. |
| Markdown to PDF | Turn Markdown into a formatted, editable PDF, free, right in your browser. Load it into a Word-like editor, adjust it, then convert to PDF. | Convert a .md file to PDF with real formatting, free in your browser. Headings, bold and lists carry over - adjust it before converting. |
| HTML to PDF | Paste HTML, load it into a Word-like editor to check or adjust the formatting, then get a PDF file - free and right in your browser. | Convert HTML to PDF with its formatting kept, free in your browser. Load it into an editor, adjust it, then download - no upload needed. |
| PDF to JPG | Convert a PDF into JPG images, one per page, free and right in your browser. Download each page alone, or all of them as one ZIP file. | Convert a multi-page PDF to JPG, one image per page, free in your browser. Download a single page or all of them as one ZIP file. |
| PDF to PNG | Convert a PDF into PNG images, one per page, free and right in your browser. Download each page alone, or all of them as one ZIP file. | Convert a PDF to sharp, 2x-resolution PNG images, one per page, free in your browser. Sharper than JPG for text and diagrams - no upload. |
| PDF to Text | Pull the plain text out of a PDF, free and right in your browser. Copy it straight to the clipboard or download it as a .txt file, no upload. | Extract text from a PDF free, right in your browser. Copy it or download a .txt file - works on real text PDFs, not scanned images. |
| PDF to HTML | Convert a PDF's text into a simple HTML document, free and right in your browser. Download the .html file, or copy the markup directly. | Convert a PDF to simple, clean HTML, free in your browser. One section per page, no CSS clutter - copy the markup or download the file. |
| PDF to Markdown | Convert a PDF file into Markdown, free and right in your browser. Headings and paragraphs come through cleanly - download the .md file or copy the text. | Convert a PDF to a .md file, free in your browser. Clean page headings, ready for a README, notes app or static site - copy or download. |
| Merge PDF | Combine multiple PDF files into one PDF, free, right in your browser. Drag to set the page order - no sign up, no watermark, no upload. | Merge PDF files into one, free in your browser, without losing quality. Set the file order yourself - no sign-up, no watermark, no upload. |
| Split PDF | Split a PDF into separate single-page PDF files, free, right in your browser. Works on PDFs up to 200 pages. No sign up, no watermark, no upload. | Split a PDF into separate pages, free in your browser, no software to install. Works on PDFs up to 200 pages - no sign-up, no watermark. |

**Fact-check pass before merge:** PNG to PDF and Image to PDF's
"transparent areas fill white" was corrected site-wide (meta
description, limits, guide section, FAQ) to say transparency is kept
as a real alpha channel, not flattened - confirmed against pdf-lib's
`PngEmbedder` source, which embeds an `SMask` for any PNG with an alpha
channel. It still *looks* white in most viewers, but only because an
empty PDF page has nothing else painted behind it - both the mechanism
and the visible result are now stated accurately. PDF to PNG's
"high-resolution" was tightened to the precise "2x-resolution", matching
`engines/pdf/pdf-to-image.ts`'s `scale = 2` default. Split PDF's "up to
200 pages", "without losing quality" on JPG to PDF/Merge PDF, and PDF to
HTML's "one section per page, no CSS clutter" were all verified true
against the engine code and left unchanged.

---

## Batch 2 content changes (image tools) - 2026-12-15

Most of the 27 published image tools already had solid content (6-7
guide sections, 5-6 FAQs) from an earlier pass, with claims that
checked out against the engine code. This batch's real content work
was: fixing the few inaccurate claims found, and expanding the 3
thinnest pages (heic-to-png, image-to-text, image-compressor - each
only 1 guide section and 3 FAQs) to 2+ sections and 5 FAQs.

Old vs. new meta description and H1 (H1 unchanged for all 27 - no tool
had a clearly better primary keyword than its current one):

| Tool | Old meta description | New meta description |
|---|---|---|
| JPG to PNG | (unchanged - already accurate; only one feature-list sentence was corrected, see below) | (unchanged) |
| HEIC to PNG | Convert iPhone HEIC photos to PNG for free, up to 3 at once. Nothing uploads to a server - the file is read and converted right in your browser. | Convert iPhone HEIC photos to a lossless PNG, free, up to 3 at once. Nothing uploads to a server - converted right in your browser. |
| Image to Text (OCR) | Extract text from a photo or scanned image for free, right in your browser, using on-device OCR. Nothing uploads to a server, and no text is stored. | Extract text from a photo or scanned image free, using on-device OCR in your browser. English text only - nothing uploads to a server. |
| Image Compressor | Make a JPG or WEBP image smaller for web, email or forms - free, in your browser. Pick the quality and see the new size before downloading. | Compress a JPG or WEBP without losing much quality - free, in your browser. Pick the quality yourself and see the new size before downloading. |
| PDF to PNG *(carried over from batch 1 fact-check)* | - | - |
| PNG to BMP | (unchanged) | (unchanged - only the transparency-handling claim was corrected, see below) |

**Fact-check pass (found and fixed):**
- **JPG to PNG** claimed its feature list "keeps transparency" - but a
  JPG has no alpha channel to begin with, so there's nothing to keep.
  Reworded to say it keeps every pixel of detail (true, PNG is
  lossless) without the false transparency claim.
- **Image Compressor** claimed both its JPG and WEBP outputs "flatten
  transparency onto a white background." Checked
  `engines/image/compress.ts`: only the `format === "jpg"` branch
  fills white before drawing; the WEBP branch never does, and
  `canvas.toBlob(..., "image/webp", quality)` keeps the alpha channel.
  Reworded everywhere (meta description, limits, guide section, FAQ)
  to say WEBP output keeps transparency and only JPG flattens it.
- **PNG to BMP** claimed transparent areas are "flattened onto a solid
  background," implying a deliberate white fill like the JPG/PDF
  paths. Checked `engines/image/convert.ts`'s `encodeBmp`: it reads
  `ctx.getImageData()` and copies the R/G/B bytes straight into the
  BMP, ignoring the alpha channel entirely, with no white-fill step
  for the BMP target (that step only runs for `toFormat === "jpg"`).
  Since the canvas starts fully transparent black and nothing paints
  over a fully-transparent source pixel, the real result was a
  **black** area, not white. Reworded the limits, guide section and
  FAQ to state the actual (black) outcome and suggest checking the
  file first - flagged as a real product bug worth an engine fix in
  the final report below (fill white before drawing, matching the
  JPG/compressor pattern), not just a content-wording issue.
  **Update (2026-12-15): fixed.** `convertImage` in
  `engines/image/convert.ts` now fills white before drawing for a BMP
  target too, not just JPG, so PNG to BMP (and Image Converter's BMP
  output) produces a white background for transparent source pixels.
  The PNG to BMP limits, guide section and FAQ were reworded again to
  state the corrected (white) behavior.
- All other transparency/quality claims across the batch (JPG-target
  conversions filling white; PNG/WEBP/AVIF/GIF-target conversions
  keeping transparency; HEIC's "only the primary photo of a Live Photo
  or burst converts"; Image to ICO's three real sizes 16/32/48px;
  Image Editor's PDF export filename `quicksort-image.pdf`; Convert
  Image to 300 DPI only writing metadata, never resampling pixels)
  were checked against the relevant engine file and found accurate -
  left unchanged.

Typecheck, lint, 32/32 tests and a full production build passed; this
batch merged into `origin/main`.

---

## Batch 3 fact-check (document and utility tools) - 2026-12-15

All 23 published document and utility tools (CSV/Excel/JSON/XML/YAML
converters, Markdown/HTML/TXT/Word converters, and the 10 utilities)
already had solid content from an earlier pass: 2-7 guide sections,
4-6 FAQs, and meta descriptions that were already unique, under 155
characters, and keyword-first.

Checked every real-feature claim against its engine file - all
checked out true, nothing needed fixing:

- **Excel to CSV / Excel to JSON** (`engines/data/spreadsheet.ts`):
  claim that only the first sheet of a multi-sheet workbook is read -
  confirmed (`workbook.Sheets[workbook.SheetNames[0]]`).
- **CSV to Excel**: claim of one plain worksheet named "Sheet1," no
  formulas/formatting added - confirmed (`aoa_to_sheet` +
  `book_append_sheet(..., "Sheet1")`, no formula or style API used).
- **CSV to JSON / JSON to CSV** (`engines/text/csv-json.ts`): claim
  that the first CSV row is always treated as headers, and that JSON
  input must be an array of objects - confirmed (Papa.parse with
  `header: true`; explicit `Array.isArray` check before `Papa.unparse`).
- **Text to Word** (`engines/pdf/text-to-word.ts`): claim of plain
  paragraphs only, split on blank lines, no bold/headings/formatting -
  confirmed (`Document`/`Paragraph` from `docx` with plain text only,
  split on `/\n{2,}/`).
- **QR Code Reader** (`engines/image/qr-reader.ts`): doesn't claim
  multi-code detection, matching `jsQR`'s single-result decode.
- **World Clock**'s "accounts for daylight saving time, recalculated
  live" and **Case Converter**'s "Sentence case splits on `.`, `!`,
  `?`" were both consistent with their implementations.

No meta description, H1, or title changed in this batch - nothing
inaccurate was found, and each description was already unique,
keyword-first and under the 155-character limit.

Typecheck, lint, 32/32 tests and a full production build passed (no
content files changed, so this was a verification-only pass); nothing
new to merge for this batch beyond the earlier batches already on
`origin/main`.
