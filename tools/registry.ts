import type { ToolRegistryEntry } from "./types";

/**
 * Single source of truth for every tool: routing, menus, search and the
 * sitemap are all meant to read from here (see CLAUDE.md, Tool registry).
 * No heavy processing libraries are imported in this file.
 *
 * Release 1 is the owner's full Phase 1 list (docs/PROGRESS.md, "Release 1
 * - full tool list"): the 40 converters from docs/PRD.md, plus extra
 * converters found while cataloguing github.com/Ahad2010/Momentix-Tool and
 * the owner's fuller tool list (see docs/DECISIONS.md). 58 tools total,
 * grouped into 4 phases (image, PDF, document/data, utilities) - built in
 * that order, in groups of 5, per CLAUDE.md's Release 1 build order.
 * Release 2 and 3 tools are intentionally left out of this file for now
 * (CLAUDE.md only requires them as placeholders "where useful for
 * routing/menu-hiding tests", and we have no header, menu or sitemap yet to
 * test against).
 */
export const TOOLS: ToolRegistryEntry[] = [
  // --- PDF (release 1) ---
  { id: "jpg-to-pdf", slug: "jpg-to-pdf", name: "JPG to PDF", aliases: ["jpeg to pdf"], category: "pdf", release: 1, icon: "FileOutput", status: "published", template: "converter", engine: { kind: "images-to-pdf" }, next: ["image-to-pdf"], related: ["png-to-pdf", "image-to-pdf", "text-to-pdf", "merge-pdf", "pdf-to-jpg"] },
  { id: "png-to-pdf", slug: "png-to-pdf", name: "PNG to PDF", aliases: [], category: "pdf", release: 1, icon: "FileOutput", status: "published", template: "converter", engine: { kind: "images-to-pdf" }, next: ["image-to-pdf"], related: ["jpg-to-pdf", "image-to-pdf", "text-to-pdf", "merge-pdf", "pdf-to-png"] },
  { id: "image-to-pdf", slug: "image-to-pdf", name: "Image to PDF", aliases: ["photos to pdf", "pictures to pdf"], category: "pdf", release: 1, icon: "FileOutput", status: "published", template: "converter", engine: { kind: "images-to-pdf" }, next: ["text-to-pdf"], related: ["jpg-to-pdf", "png-to-pdf", "text-to-pdf", "markdown-to-pdf", "merge-pdf"] },
  { id: "text-to-pdf", slug: "text-to-pdf", name: "Text to PDF", aliases: ["txt to pdf"], category: "pdf", release: 1, icon: "FileText", status: "published", template: "converter", engine: { kind: "text-to-pdf" }, next: ["markdown-to-pdf"], related: ["markdown-to-pdf", "image-to-pdf", "html-to-pdf", "jpg-to-pdf"] },
  { id: "markdown-to-pdf", slug: "markdown-to-pdf", name: "Markdown to PDF", aliases: ["md to pdf"], category: "pdf", release: 1, icon: "FileText", status: "published", template: "converter", engine: { kind: "markdown-to-pdf" }, next: ["text-to-pdf"], related: ["text-to-pdf", "image-to-pdf", "pdf-to-markdown", "html-to-pdf"] },
  { id: "html-to-pdf", slug: "html-to-pdf", name: "HTML to PDF", aliases: [], category: "pdf", release: 1, icon: "FileCode", status: "published", template: "converter", engine: { kind: "html-to-pdf" }, next: ["pdf-to-html"], related: ["pdf-to-html", "text-to-pdf", "markdown-to-pdf", "image-to-pdf", "html-to-image"] },
  { id: "pdf-to-jpg", slug: "pdf-to-jpg", name: "PDF to JPG", aliases: ["pdf to jpeg"], category: "pdf", release: 1, icon: "FileImage", status: "published", template: "converter", engine: { kind: "pdf-to-jpg" }, next: ["pdf-to-png"], related: ["pdf-to-png", "pdf-to-text", "split-pdf", "merge-pdf", "image-to-pdf"] },
  { id: "pdf-to-png", slug: "pdf-to-png", name: "PDF to PNG", aliases: [], category: "pdf", release: 1, icon: "FileImage", status: "published", template: "converter", engine: { kind: "pdf-to-png" }, next: ["pdf-to-jpg"], related: ["pdf-to-jpg", "pdf-to-text", "split-pdf", "merge-pdf", "jpg-to-pdf", "png-to-pdf"] },
  { id: "pdf-to-text", slug: "pdf-to-text", name: "PDF to Text", aliases: ["pdf to txt"], category: "pdf", release: 1, icon: "FileText", status: "published", template: "converter", engine: { kind: "pdf-to-text" }, next: ["pdf-to-markdown"], related: ["text-diff-checker", "pdf-to-markdown", "pdf-to-html", "pdf-to-jpg", "image-to-text"] },
  { id: "pdf-to-html", slug: "pdf-to-html", name: "PDF to HTML", aliases: [], category: "pdf", release: 1, icon: "FileCode", status: "published", template: "converter", engine: { kind: "pdf-to-html" }, next: ["html-to-pdf"], related: ["html-to-pdf", "pdf-to-text", "pdf-to-markdown", "txt-to-html"] },
  { id: "pdf-to-markdown", slug: "pdf-to-markdown", name: "PDF to Markdown", aliases: ["pdf to md"], category: "pdf", release: 1, icon: "FileText", status: "published", template: "converter", engine: { kind: "pdf-to-markdown" }, next: ["markdown-to-pdf"], related: ["markdown-to-pdf", "pdf-to-text", "pdf-to-html", "markdown-to-html"] },

  // --- Image (release 1) ---
  { id: "jpg-to-png", slug: "jpg-to-png", name: "JPG to PNG", aliases: ["jpeg to png"], category: "image", release: 1, icon: "Image", status: "published", template: "converter", engine: { kind: "image-convert", from: "jpg", to: "png" }, next: ["png-to-jpg", "jpg-to-webp"], related: ["png-to-jpg", "jpg-to-webp", "bmp-to-jpg", "image-converter", "image-compressor"] },
  { id: "png-to-jpg", slug: "png-to-jpg", name: "PNG to JPG", aliases: ["png to jpeg"], category: "image", release: 1, icon: "Image", status: "published", template: "converter", engine: { kind: "image-convert", from: "png", to: "jpg" }, next: ["jpg-to-png", "jpg-to-webp"], related: ["jpg-to-png", "jpg-to-webp", "png-to-webp", "image-converter", "image-compressor", "svg-to-jpg"] },
  { id: "jpg-to-webp", slug: "jpg-to-webp", name: "JPG to WEBP", aliases: ["jpeg to webp"], category: "image", release: 1, icon: "Image", status: "published", template: "converter", engine: { kind: "image-convert", from: "jpg", to: "webp" }, next: ["jpg-to-png", "png-to-jpg"], related: ["jpg-to-png", "png-to-jpg", "webp-to-jpg", "image-compressor", "image-converter", "avif-to-webp"] },
  { id: "webp-to-jpg", slug: "webp-to-jpg", name: "WEBP to JPG", aliases: ["webp to jpeg"], category: "image", release: 1, icon: "Image", status: "published", template: "converter", engine: { kind: "image-convert", from: "webp", to: "jpg" }, next: ["webp-to-png", "png-to-jpg"], related: ["webp-to-png", "png-to-webp", "jpg-to-webp", "jpg-to-png"] },
  { id: "png-to-webp", slug: "png-to-webp", name: "PNG to WEBP", aliases: [], category: "image", release: 1, icon: "Image", status: "published", template: "converter", engine: { kind: "image-convert", from: "png", to: "webp" }, next: ["webp-to-png", "jpg-to-webp"], related: ["webp-to-png", "jpg-to-webp", "png-to-jpg", "image-compressor"] },
  { id: "webp-to-png", slug: "webp-to-png", name: "WEBP to PNG", aliases: [], category: "image", release: 1, icon: "Image", status: "published", template: "converter", engine: { kind: "image-convert", from: "webp", to: "png" }, next: ["png-to-jpg", "webp-to-jpg"], related: ["webp-to-jpg", "png-to-webp", "jpg-to-png", "png-to-jpg", "gif-to-png"] },
  { id: "svg-to-png", slug: "svg-to-png", name: "SVG to PNG", aliases: [], category: "image", release: 1, icon: "Image", status: "published", template: "converter", engine: { kind: "image-convert", from: "svg", to: "png" }, next: ["svg-to-jpg", "png-to-jpg"], related: ["svg-to-jpg", "png-to-jpg", "jpg-to-png", "image-to-ico"] },
  { id: "svg-to-jpg", slug: "svg-to-jpg", name: "SVG to JPG", aliases: ["svg to jpeg"], category: "image", release: 1, icon: "Image", status: "published", template: "converter", engine: { kind: "image-convert", from: "svg", to: "jpg" }, next: ["svg-to-png", "jpg-to-png"], related: ["svg-to-png", "jpg-to-png", "png-to-jpg", "image-to-ico"] },
  { id: "heic-to-jpg", slug: "heic-to-jpg", name: "HEIC to JPG", aliases: ["heic to jpeg", "iphone photos to jpg"], category: "image", release: 1, icon: "Image", status: "published", template: "converter", engine: { kind: "heic-convert", to: "jpg" }, next: ["heic-to-png"], related: ["heic-to-png", "jpg-to-png", "png-to-jpg", "image-compressor"] },
  { id: "heic-to-png", slug: "heic-to-png", name: "HEIC to PNG", aliases: [], category: "image", release: 1, icon: "Image", status: "published", template: "converter", engine: { kind: "heic-convert", to: "png" }, next: ["heic-to-jpg"], related: ["heic-to-jpg", "png-to-jpg", "jpg-to-png", "image-compressor"] },
  { id: "bmp-to-jpg", slug: "bmp-to-jpg", name: "BMP to JPG", aliases: ["bmp to jpeg"], category: "image", release: 1, icon: "Image", status: "published", template: "converter", engine: { kind: "image-convert", from: "bmp", to: "jpg" }, next: ["jpg-to-png", "png-to-jpg"], related: ["jpg-to-png", "png-to-jpg", "webp-to-jpg", "jpg-to-bmp", "gif-to-jpg", "png-to-bmp"] },
  { id: "avif-to-jpg", slug: "avif-to-jpg", name: "AVIF to JPG", aliases: ["avif to jpeg"], category: "image", release: 1, icon: "Image", status: "published", template: "converter", engine: { kind: "image-convert", from: "avif", to: "jpg" }, next: ["jpg-to-png", "jpg-to-webp"], related: ["jpg-to-png", "jpg-to-webp", "png-to-jpg", "avif-to-png"] },
  { id: "convert-image-to-300-dpi", slug: "convert-image-to-300-dpi", name: "Convert Image to 300 DPI", aliases: ["image dpi converter"], category: "image", release: 1, icon: "Ruler", status: "published", template: "converter", engine: { kind: "image-to-300-dpi" }, next: ["image-to-ico", "jpg-to-png"], related: ["image-to-ico", "jpg-to-png", "png-to-jpg", "image-editor"] },
  { id: "html-to-image", slug: "html-to-image", name: "HTML to Image", aliases: [], category: "image", release: 1, icon: "FileCode", status: "published", template: "converter", engine: { kind: "html-to-image" }, next: ["html-to-pdf"], related: ["html-to-pdf", "html-to-txt", "txt-to-html", "convert-image-to-300-dpi"] },
  { id: "image-to-text", slug: "image-to-text", name: "Image to Text (OCR)", aliases: ["ocr", "picture to text"], category: "image", release: 1, icon: "ScanText", status: "published", template: "advanced-workspace", engine: { kind: "image-to-text" }, next: ["pdf-to-text"], related: ["pdf-to-text", "image-to-ico", "convert-image-to-300-dpi", "image-editor"] },

  // --- Added from the owner's fuller tool list (2026-12-12): auto-detect
  // image converter, GIF/BMP pairs, and Base64 <-> image. See
  // docs/DECISIONS.md, "Owner's fuller tool list". ---
  { id: "image-converter", slug: "image-converter", name: "Image Converter", aliases: ["universal image converter", "convert any image"], category: "image", release: 1, icon: "Image", status: "published", template: "converter", engine: { kind: "any-image-convert" }, next: [], related: ["jpg-to-png", "png-to-jpg", "jpg-to-webp", "heic-to-jpg", "image-compressor"], isNew: true },
  { id: "gif-to-png", slug: "gif-to-png", name: "GIF to PNG", aliases: [], category: "image", release: 1, icon: "Image", status: "published", template: "converter", engine: { kind: "image-convert", from: "gif", to: "png" }, next: ["png-to-jpg", "webp-to-png"], related: ["png-to-jpg", "webp-to-png", "jpg-to-png", "gif-to-jpg"] },
  { id: "gif-to-jpg", slug: "gif-to-jpg", name: "GIF to JPG", aliases: ["gif to jpeg"], category: "image", release: 1, icon: "Image", status: "published", template: "converter", engine: { kind: "image-convert", from: "gif", to: "jpg" }, next: ["gif-to-png", "png-to-jpg"], related: ["gif-to-png", "png-to-jpg", "jpg-to-png", "bmp-to-jpg"] },
  { id: "jpg-to-bmp", slug: "jpg-to-bmp", name: "JPG to BMP", aliases: ["jpeg to bmp"], category: "image", release: 1, icon: "Image", status: "published", template: "converter", engine: { kind: "image-convert", from: "jpg", to: "bmp" }, next: ["png-to-bmp"], related: ["png-to-bmp", "bmp-to-jpg", "jpg-to-png", "png-to-jpg"], isNew: true },
  { id: "png-to-bmp", slug: "png-to-bmp", name: "PNG to BMP", aliases: [], category: "image", release: 1, icon: "Image", status: "published", template: "converter", engine: { kind: "image-convert", from: "png", to: "bmp" }, next: ["jpg-to-bmp"], related: ["jpg-to-bmp", "bmp-to-jpg", "png-to-jpg", "jpg-to-png"], isNew: true },
  { id: "image-to-base64", slug: "image-to-base64", name: "Image to Base64", aliases: [], category: "image", release: 1, icon: "Binary", status: "published", template: "converter", engine: { kind: "image-to-base64" }, next: ["base64-to-image", "jpg-to-png"], related: ["base64-to-image", "jpg-to-png", "png-to-jpg", "base64-encoder-decoder"] },
  { id: "base64-to-image", slug: "base64-to-image", name: "Base64 to Image", aliases: [], category: "image", release: 1, icon: "Binary", status: "published", template: "converter", engine: { kind: "base64-to-image" }, next: ["image-to-base64", "png-to-jpg"], related: ["image-to-base64", "png-to-jpg", "jpg-to-png", "base64-encoder-decoder"] },

  // --- Document and data (release 1) ---
  { id: "csv-to-excel", slug: "csv-to-excel", name: "CSV to Excel", aliases: ["csv to xlsx"], category: "document", release: 1, icon: "Sheet", status: "published", template: "converter", engine: { kind: "spreadsheet-file-convert", transform: "csv-to-excel" }, next: ["excel-to-csv"], related: ["excel-to-pdf", "excel-to-csv", "csv-to-json", "json-to-csv", "excel-to-json"] },
  { id: "excel-to-csv", slug: "excel-to-csv", name: "Excel to CSV", aliases: ["xlsx to csv"], category: "document", release: 1, icon: "Sheet", status: "published", template: "converter", engine: { kind: "spreadsheet-file-convert", transform: "excel-to-csv" }, next: ["csv-to-excel"], related: ["excel-to-pdf", "csv-to-excel", "excel-to-json", "csv-to-json", "json-to-csv"] },
  { id: "json-to-csv", slug: "json-to-csv", name: "JSON to CSV", aliases: [], category: "document", release: 1, icon: "Braces", status: "published", template: "converter", engine: { kind: "text-convert", transform: "json-to-csv" }, next: ["csv-to-json"], related: ["csv-to-json", "csv-to-excel", "excel-to-json", "json-to-xml"] },
  { id: "csv-to-json", slug: "csv-to-json", name: "CSV to JSON", aliases: [], category: "document", release: 1, icon: "Braces", status: "published", template: "converter", engine: { kind: "text-convert", transform: "csv-to-json" }, next: ["json-to-csv"], related: ["json-to-csv", "excel-to-json", "csv-to-excel", "xml-to-json"] },
  { id: "excel-to-json", slug: "excel-to-json", name: "Excel to JSON", aliases: ["xlsx to json"], category: "document", release: 1, icon: "Braces", status: "published", template: "converter", engine: { kind: "spreadsheet-file-convert", transform: "excel-to-json" }, next: ["excel-to-csv"], related: ["excel-to-csv", "csv-to-json", "csv-to-excel", "json-to-csv"] },
  { id: "markdown-to-html", slug: "markdown-to-html", name: "Markdown to HTML", aliases: ["md to html"], category: "document", release: 1, icon: "FileCode", status: "published", template: "text-workspace", engine: { kind: "text-convert", transform: "markdown-to-html" }, next: ["txt-to-html"], related: ["txt-to-html", "html-to-txt", "markdown-to-pdf", "pdf-to-markdown", "text-to-word"] },
  { id: "txt-to-html", slug: "txt-to-html", name: "TXT to HTML", aliases: ["text to html"], category: "document", release: 1, icon: "FileCode", status: "published", template: "text-workspace", engine: { kind: "text-convert", transform: "txt-to-html" }, next: ["html-to-txt"], related: ["html-to-txt", "markdown-to-html", "text-to-word", "html-to-image"] },
  { id: "html-to-txt", slug: "html-to-txt", name: "HTML to TXT", aliases: ["html to text"], category: "document", release: 1, icon: "FileText", status: "published", template: "text-workspace", engine: { kind: "text-convert", transform: "html-to-txt" }, next: ["txt-to-html"], related: ["txt-to-html", "markdown-to-html", "pdf-to-html", "html-to-image"] },
  { id: "text-to-word", slug: "text-to-word", name: "Text to Word", aliases: ["txt to docx", "text to docx"], category: "document", release: 1, icon: "FileText", status: "published", template: "converter", engine: { kind: "text-to-word" }, next: [], related: ["word-to-pdf", "txt-to-html", "html-to-txt", "markdown-to-html", "text-to-pdf"] },

  // --- Added from the owner's fuller tool list (2026-12-12): XML/YAML
  // data converters. See docs/DECISIONS.md, "Owner's fuller tool list". ---
  { id: "xml-to-json", slug: "xml-to-json", name: "XML to JSON", aliases: [], category: "document", release: 1, icon: "Braces", status: "published", template: "text-workspace", engine: { kind: "text-convert", transform: "xml-to-json" }, next: ["json-to-xml"], related: ["json-to-xml", "yaml-to-json", "json-to-yaml", "csv-to-json"] },
  { id: "json-to-xml", slug: "json-to-xml", name: "JSON to XML", aliases: [], category: "document", release: 1, icon: "Braces", status: "published", template: "text-workspace", engine: { kind: "text-convert", transform: "json-to-xml" }, next: ["xml-to-json"], related: ["xml-to-json", "json-to-yaml", "yaml-to-json", "json-to-csv"] },
  { id: "yaml-to-json", slug: "yaml-to-json", name: "YAML to JSON", aliases: [], category: "document", release: 1, icon: "Braces", status: "published", template: "text-workspace", engine: { kind: "text-convert", transform: "yaml-to-json" }, next: ["json-to-yaml"], related: ["json-to-yaml", "xml-to-json", "json-to-xml", "csv-to-json"] },
  { id: "json-to-yaml", slug: "json-to-yaml", name: "JSON to YAML", aliases: [], category: "document", release: 1, icon: "Braces", status: "published", template: "text-workspace", engine: { kind: "text-convert", transform: "json-to-yaml" }, next: ["yaml-to-json"], related: ["yaml-to-json", "json-to-xml", "xml-to-json", "json-to-csv"] },

  // --- Utilities (release 1) ---
  { id: "base64-encoder-decoder", slug: "base64-encoder-decoder", name: "Base64 Encoder/Decoder", aliases: ["base64 converter"], category: "utilities", release: 1, icon: "Binary", status: "published", template: "text-workspace", engine: { kind: "base64-text" }, next: ["url-encoder-decoder"], related: ["url-encoder-decoder", "color-converter", "case-converter", "image-to-base64", "base64-to-image"] },
  { id: "url-encoder-decoder", slug: "url-encoder-decoder", name: "URL Encoder/Decoder", aliases: ["url encode", "percent encoding"], category: "utilities", release: 1, icon: "Link", status: "published", template: "text-workspace", engine: { kind: "url-encode-decode" }, next: ["base64-encoder-decoder"], related: ["base64-encoder-decoder", "color-converter", "case-converter", "unit-converter", "qr-code-generator", "world-clock"] },
  { id: "color-converter", slug: "color-converter", name: "Color Converter", aliases: ["hex to rgb", "rgb to hex"], category: "utilities", release: 1, icon: "Palette", status: "published", template: "text-workspace", engine: { kind: "color-convert" }, next: ["unit-converter"], related: ["unit-converter", "timestamp-converter", "base64-encoder-decoder", "case-converter", "font-maker"] },
  { id: "unit-converter", slug: "unit-converter", name: "Unit Converter", aliases: [], category: "utilities", release: 1, icon: "Ruler", status: "published", template: "text-workspace", engine: { kind: "unit-convert" }, next: ["color-converter"], related: ["color-converter", "timestamp-converter", "world-clock", "url-encoder-decoder", "font-maker"] },
  { id: "timestamp-converter", slug: "timestamp-converter", name: "Timestamp Converter", aliases: ["unix timestamp converter"], category: "utilities", release: 1, icon: "Clock", status: "published", template: "text-workspace", engine: { kind: "timestamp-convert" }, next: ["unit-converter"], related: ["unit-converter", "color-converter", "world-clock", "base64-encoder-decoder"] },

  // --- Added from the owner's fuller tool list (2026-12-13): world clock /
  // time zone comparison, requested by name. ---
  { id: "world-clock", slug: "world-clock", name: "World Clock - Time Zone Converter", aliases: ["timezone converter", "time zone comparison", "pakistan time converter"], category: "utilities", release: 1, icon: "Globe", status: "published", template: "text-workspace", engine: { kind: "timezone-compare" }, next: ["timestamp-converter"], related: ["timestamp-converter", "unit-converter", "color-converter", "case-converter"], isNew: true },
  // --- Added from the owner's fuller tool list (2026-12-13): image editor (zoom/crop/basic edit), requested by name, owner approved overriding the Release 3 scope lock for this one tool. ---
  { id: "image-editor", slug: "image-editor", name: "Image Editor - Crop, Zoom & Adjust", aliases: ["crop image", "resize image", "image cropper", "photo editor"], category: "image", release: 1, icon: "Crop", status: "published", template: "image-editor", engine: { kind: "image-editor" }, next: ["image-compressor"], related: ["image-compressor", "image-to-pdf", "convert-image-to-300-dpi", "jpg-to-png", "image-to-text", "qr-code-reader"], isNew: true },

  // --- Extra converters found in Momentix-Tool, not in the original 40
  // (see docs/DECISIONS.md, "Momentix converter catalogue") ---
  { id: "jpg-to-avif", slug: "jpg-to-avif", name: "JPG to AVIF", aliases: ["jpeg to avif"], category: "image", release: 1, icon: "Image", status: "planned", template: "converter", engine: { kind: "image-convert", from: "jpg", to: "avif" }, next: [], related: [] },
  { id: "png-to-avif", slug: "png-to-avif", name: "PNG to AVIF", aliases: [], category: "image", release: 1, icon: "Image", status: "planned", template: "converter", engine: { kind: "image-convert", from: "png", to: "avif" }, next: [], related: [] },
  { id: "avif-to-png", slug: "avif-to-png", name: "AVIF to PNG", aliases: [], category: "image", release: 1, icon: "Image", status: "published", template: "converter", engine: { kind: "image-convert", from: "avif", to: "png" }, next: ["avif-to-jpg", "avif-to-webp"], related: ["avif-to-jpg", "avif-to-webp", "png-to-jpg", "jpg-to-png"], isNew: true },
  { id: "webp-to-avif", slug: "webp-to-avif", name: "WEBP to AVIF", aliases: [], category: "image", release: 1, icon: "Image", status: "planned", template: "converter", engine: { kind: "image-convert", from: "webp", to: "avif" }, next: [], related: [] },
  { id: "avif-to-webp", slug: "avif-to-webp", name: "AVIF to WEBP", aliases: [], category: "image", release: 1, icon: "Image", status: "published", template: "converter", engine: { kind: "image-convert", from: "avif", to: "webp" }, next: ["avif-to-jpg", "avif-to-png"], related: ["avif-to-jpg", "avif-to-png", "png-to-webp", "jpg-to-webp"], isNew: true },
  { id: "image-to-ico", slug: "image-to-ico", name: "Image to ICO", aliases: ["ico generator", "png to ico"], category: "image", release: 1, icon: "Sparkles", status: "published", template: "converter", engine: { kind: "image-to-ico" }, next: ["convert-image-to-300-dpi", "jpg-to-png"], related: ["favicon-maker", "convert-image-to-300-dpi", "jpg-to-png", "png-to-jpg", "svg-to-png"], isNew: true },
  { id: "case-converter", slug: "case-converter", name: "Case Converter", aliases: ["text case converter", "camelcase converter"], category: "utilities", release: 1, icon: "CaseSensitive", status: "published", template: "text-workspace", engine: { kind: "case-convert" }, next: [], related: ["base64-encoder-decoder", "url-encoder-decoder", "text-to-word", "txt-to-html", "font-maker"], isNew: true },

  // --- Release 3 tools, built ahead of their normal phase by explicit
  // owner Scope Lock override (see docs/DECISIONS.md, 2026-12-12). ---
  { id: "qr-code-generator", slug: "qr-code-generator", name: "QR Code Generator", aliases: ["qr generator", "make a qr code"], category: "utilities", release: 3, icon: "QrCode", status: "published", template: "generator", engine: { kind: "qr-generate" }, next: ["qr-code-reader"], related: ["qr-code-reader", "url-encoder-decoder", "base64-encoder-decoder", "case-converter"], isNew: true },
  { id: "qr-code-reader", slug: "qr-code-reader", name: "QR Code Reader", aliases: ["qr scanner", "decode qr code", "read qr code"], category: "utilities", release: 3, icon: "ScanLine", status: "published", template: "converter", engine: { kind: "qr-read" }, next: ["qr-code-generator"], related: ["qr-code-generator", "url-encoder-decoder", "image-to-text", "base64-encoder-decoder"], isNew: true },
  { id: "font-maker", slug: "font-maker", name: "Font Maker", aliases: ["font preview tool", "font previewer", "test a font"], category: "utilities", release: 3, icon: "Type", status: "published", template: "advanced-workspace", engine: { kind: "font-preview" }, next: [], related: ["case-converter", "color-converter", "unit-converter", "url-encoder-decoder"], isNew: true },

  // --- Release 2 tools, built ahead of their normal phase by explicit
  // owner Scope Lock override (see docs/DECISIONS.md, 2026-12-13). ---
  { id: "merge-pdf", slug: "merge-pdf", name: "Merge PDF", aliases: ["combine pdf", "join pdf files"], category: "pdf", release: 2, icon: "Layers", status: "published", template: "file-processing", engine: { kind: "merge-pdf" }, next: ["split-pdf"], related: ["split-pdf", "pdf-to-jpg", "jpg-to-pdf", "image-to-pdf"], isNew: true },
  { id: "split-pdf", slug: "split-pdf", name: "Split PDF", aliases: ["separate pdf pages", "pdf to pages"], category: "pdf", release: 2, icon: "Scissors", status: "published", template: "file-processing", engine: { kind: "split-pdf" }, next: ["merge-pdf"], related: ["merge-pdf", "pdf-to-jpg", "pdf-to-png", "pdf-to-text"], isNew: true },
  { id: "image-compressor", slug: "image-compressor", name: "Image Compressor", aliases: ["compress image", "reduce image size", "shrink photo"], category: "image", release: 2, icon: "Minimize2", status: "published", template: "converter", engine: { kind: "image-compress" }, next: ["image-converter"], related: ["image-converter", "jpg-to-webp", "jpg-to-png", "image-editor", "heic-to-png"], isNew: true },

  // --- Added by owner request, 2026-12-26 (docs/DECISIONS.md). ---
  { id: "excel-to-pdf", slug: "excel-to-pdf", name: "Excel to PDF", aliases: ["xlsx to pdf", "spreadsheet to pdf"], category: "pdf", release: 2, icon: "FileSpreadsheet", status: "published", template: "converter", engine: { kind: "excel-to-pdf" }, next: ["merge-pdf"], related: ["word-to-pdf", "excel-to-csv", "csv-to-excel", "merge-pdf"], isNew: true },
  { id: "word-to-pdf", slug: "word-to-pdf", name: "Word to PDF", aliases: ["docx to pdf", "document to pdf"], category: "pdf", release: 2, icon: "FileText", status: "published", template: "converter", engine: { kind: "word-to-pdf" }, next: ["merge-pdf"], related: ["excel-to-pdf", "text-to-pdf", "text-to-word", "merge-pdf"], isNew: true },
  { id: "text-diff-checker", slug: "text-diff-checker", name: "Text Diff Checker", aliases: ["text compare", "diff check", "compare two texts"], category: "utilities", release: 2, icon: "GitCompare", status: "published", template: "text-workspace", engine: { kind: "text-diff" }, next: ["case-converter"], related: ["case-converter", "base64-encoder-decoder", "url-encoder-decoder", "pdf-to-text"], isNew: true },
  { id: "favicon-maker", slug: "favicon-maker", name: "Favicon Maker", aliases: ["favicon generator from image", "website icon maker", "png to favicon"], category: "image", release: 2, icon: "AppWindow", status: "published", template: "converter", engine: { kind: "favicon" }, next: ["image-to-ico"], related: ["image-to-ico", "svg-to-png", "png-to-jpg", "image-compressor"], isNew: true },
];

export const toolBySlug = (slug: string) => TOOLS.find((tool) => tool.slug === slug);

export const publishedTools = () => TOOLS.filter((tool) => tool.status === "published");

export const toolsInCategory = (category: ToolRegistryEntry["category"]) =>
  publishedTools().filter((tool) => tool.category === category);

/** Stable sort: tools flagged isNew first, everything else keeps its order. */
export const newFirst = (tools: ToolRegistryEntry[]) =>
  [...tools].sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));

function assertRegistryIsValid(tools: ToolRegistryEntry[]) {
  const RESERVED_SLUGS = new Set([
    "tools",
    "guides",
    "about",
    "contact",
    "privacy-policy",
    "terms",
    "disclaimer",
    "cookie-policy",
    "faq",
    "help",
  ]);
  const seenSlugs = new Set<string>();
  for (const tool of tools) {
    if (seenSlugs.has(tool.slug)) {
      throw new Error(`tools/registry.ts: duplicate slug "${tool.slug}"`);
    }
    seenSlugs.add(tool.slug);
    if (RESERVED_SLUGS.has(tool.slug)) {
      throw new Error(`tools/registry.ts: "${tool.slug}" is a reserved slug`);
    }
  }
  for (const tool of tools) {
    for (const relatedSlug of [...tool.next, ...tool.related]) {
      const target = tools.find((candidate) => candidate.slug === relatedSlug);
      if (!target) {
        throw new Error(
          `tools/registry.ts: "${tool.slug}" links to unknown slug "${relatedSlug}"`,
        );
      }
      if (target.status !== "published") {
        throw new Error(
          `tools/registry.ts: "${tool.slug}" links to unpublished tool "${relatedSlug}"`,
        );
      }
    }
  }
}

assertRegistryIsValid(TOOLS);
