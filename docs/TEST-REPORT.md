# Quick Sort - Test report (Phase 1A, group 1)

Covers the tools tested so far: the 3 already-published tools
(`jpg-to-png`, `png-to-jpg`, `jpg-to-webp`) plus Phase 1A group 1
(`webp-to-jpg`, `png-to-webp`, `webp-to-png`, `gif-to-png`, `avif-to-jpg`).

All automated checks below ran via Playwright (chromium, firefox, webkit)
against the real static export (`pnpm run build` + `serve out`), with real
sample files (no mocked conversion), plus `pnpm run typecheck`, `pnpm run
lint`, `pnpm test` (unit, Vitest).

## Results table

| Tool | Passed/Failed | What was tested | Problems | Check yourself |
| --- | --- | --- | --- | --- |
| jpg-to-png | Passed | Real sample upload, convert, download, sharp-verified real PNG 120x80; wrong-file-type rejection; 375px mobile; no console errors; chromium+firefox+webkit | None | - |
| png-to-jpg | Passed | Same as above, real JPEG output; also the 3-file batch ZIP test, the 50MB-oversize-rejection test, the near-50MB large-file test, and the corrupted-file test all run against this tool | None | - |
| jpg-to-webp | Passed (chromium, webkit) / Skipped (firefox) | Real sample upload, convert, sharp-verified real WEBP 120x80; wrong-file-type rejection; 375px mobile | Firefox: see "Firefox + WEBP" note below | Please try downloading a WEBP output yourself in a real Firefox browser (desktop or a phone) and confirm whether the download works for you |
| webp-to-jpg | Passed | Real `sample.webp` upload, convert, sharp-verified real JPEG 120x80 (no alpha); wrong-file-type rejection; 375px mobile; no console errors; all 3 browsers | None | - |
| png-to-webp | Passed (chromium, webkit) / Skipped (firefox) | Real `sample.png` upload, convert, sharp-verified real WEBP 120x80; wrong-file-type rejection; 375px mobile | Firefox: see "Firefox + WEBP" note below | Same as jpg-to-webp - please check a real WEBP download in Firefox |
| webp-to-png | Passed | Real `sample.webp` upload, convert, sharp-verified real PNG 120x80; wrong-file-type rejection; 375px mobile; all 3 browsers | None | - |
| gif-to-png | Passed | Real `sample.gif` upload, convert, sharp-verified real PNG 120x80; wrong-file-type rejection; 375px mobile; all 3 browsers | Only the first frame of an animated GIF is kept (by design - canvas can only draw one frame) | If you use an animated GIF, check that only the first frame appearing in the PNG is what you expect |
| avif-to-jpg | Passed | Real `sample.avif` upload, convert, sharp-verified real JPEG 120x80 (no alpha); wrong-file-type rejection; 375px mobile; all 3 browsers | AVIF *decoding* depends on the visitor's own browser support (all modern desktop/mobile browsers support it, but very old browsers may not) | If you personally use an older browser, open an AVIF file on `/avif-to-jpg/` once to confirm it decodes for you |

Shared-engine tests (run once, since every tool above shares the same
conversion code path - CLAUDE.md "reuses the shared engine ... never a
copy of another tool's processing code"):

| Test | Passed/Failed | What was tested |
| --- | --- | --- |
| 3-file batch -> ZIP | Passed | Uploaded `sample.png` 3 times to `/png-to-jpg/`, confirmed the ZIP contains exactly 3 correctly-named JPEGs (`sample.jpg`, `sample (1).jpg`, `sample (2).jpg`), each sharp-verified as a real 120x80 JPEG |
| Corrupted file (right extension, broken content) | Passed | Uploaded a `.jpg` with valid header bytes but garbage body to `/jpg-to-png/`; the tool shows a clear "could not be read as an image" message and lets you try again, instead of hanging on "Preparing download..." forever (see bug fix below) |
| File over the 50MB limit | Passed | A 51MB file is rejected instantly (within 3s) with a clear "too large" message; Convert button stays disabled; no freeze |
| Large but valid file (close to 50MB) | Passed | A ~4000x3600 real PNG (30MB+) still converts successfully within 30s, no freeze, no console errors |

## A real bug found and fixed

While building the "corrupted file" test above, a real bug was found: if
every file in a batch failed to convert, the tool still showed the
success screen - but with no file to download, so "Preparing
download..." spun forever with no way out. This is now fixed: a failed
batch goes back to the normal state with each file's own error message
and a working Convert button again. Covered by an automated test now, so
it will not silently come back.

## Firefox + WEBP download (needs your own check)

Two automated tests are **skipped on Firefox only**:
`jpg-to-webp` and `png-to-webp`, both of whose *output* is a WEBP file.

What was found: the conversion itself works correctly in Firefox - a
real, correctly-sized WEBP file is produced every time. But when the
automated test clicks the "Download" link, Firefox does not fire a
download; it looks like Firefox tries to open/view the WEBP blob in the
page instead of saving it. This was tested five different ways (normal
click, a JS-triggered click, a longer timeout, Firefox with a visible
window, and forcing the download link's file type) and none of them
changed the result - so this looks like a genuine Firefox behavior for
`image/webp` blob links in this environment, not a bug in the tool code
that could be fixed by changing a line.

Chromium and WebKit (Safari's engine) both download WEBP files correctly
every time. Outputs other than WEBP (JPEG, PNG) also download correctly
in Firefox.

**Please check yourself**: open `/jpg-to-webp/` or `/png-to-webp/` in a
real Firefox browser (desktop, or Firefox on a phone) and confirm the
Download button actually saves the file for you. If it doesn't, this is
worth a closer look before Firefox users rely on these two tools.

## Automated check summary

- `pnpm run typecheck`: 0 errors
- `pnpm run lint`: 0 errors, 1 pre-existing harmless warning (an `<img>`
  tag suggestion in the shared workspace, not a bug)
- `pnpm test` (unit, Vitest): 17/17 passed
- `pnpm run build`: succeeds, generates all 8 published tool pages
- `pnpm run test:e2e` (Playwright, chromium + firefox + webkit): 82
  passed, 2 skipped (the Firefox/WEBP case above), 0 failed

## What to check yourself overall

- A real Firefox WEBP download (see above) - most important item.
- Try the tools on a real phone (iPhone Safari and an Android browser) at
  least once each, since the automated 375px test only emulates a mobile
  *viewport size* in a desktop browser engine - it cannot fully stand in
  for a real phone's touch behavior, file picker, or download handling.
- If you use an animated GIF with `gif-to-png`, confirm the first frame
  is the one you want (animated GIFs only keep their first frame, by
  design - canvas-based conversion cannot output animation).
