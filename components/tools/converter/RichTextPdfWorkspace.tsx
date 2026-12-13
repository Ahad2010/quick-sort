"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Bold,
  Eraser,
  Eye,
  Highlighter,
  Italic,
  List,
  ListOrdered,
  Pencil,
  Redo2,
  Strikethrough,
  Underline,
  Undo2,
  Upload,
} from "lucide-react";
import ProgressOverlay, { ensureMinDuration, useFakeProgress } from "@/components/tools/converter/ProgressOverlay";
import HoldDownloadButton from "@/components/tools/converter/HoldDownloadButton";
import { isEditorEmpty, parseRichEditor } from "@/engines/text/rich-text-parse";
import { CUSTOM_FONT_FAMILIES, CUSTOM_FONT_LABELS, customFontCssValue } from "@/engines/pdf/embedded-fonts";
import { MAX_FILE_SIZE_BYTES } from "@/config/limits";

const STANDARD_FONT_FAMILIES = [
  { value: "Helvetica, Arial, sans-serif", label: "Helvetica" },
  { value: "'Times New Roman', Times, serif", label: "Times New Roman" },
  { value: "'Courier New', Courier, monospace", label: "Courier New" },
];
const CUSTOM_FONT_OPTIONS = CUSTOM_FONT_FAMILIES.map((family) => ({
  value: customFontCssValue(family),
  label: CUSTOM_FONT_LABELS[family],
}));

const FONT_SIZES = [10, 11, 12, 14, 16, 18, 20, 24, 28, 32];
const LINE_HEIGHTS = [
  { value: "1", label: "Single" },
  { value: "1.15", label: "1.15" },
  { value: "1.4", label: "1.4 (default)" },
  { value: "1.75", label: "1.75" },
  { value: "2", label: "Double" },
];

// Page margins, in PDF points - matches the actual margin passed to
// richTextToPdf so the live preview's whitespace is the same as the
// downloaded PDF's.
const MARGINS = [
  { value: "36", label: "Narrow" },
  { value: "54", label: "Normal" },
  { value: "72", label: "Wide" },
];
const DEFAULT_MARGIN_PT = 54;

// A4 content box, in CSS px at 96dpi, matching the PDF's own margins on a
// 595.28x841.89pt page - close to, though not pixel-identical to, the PDF's
// own text layout (browser and pdf-lib measure fonts slightly differently),
// which is the honest limit of a from-scratch PDF exporter.
const PAGE_WIDTH_PX = 794;
const ptToPx = (pt: number) => pt * (96 / 72);

function run(command: string, value?: string) {
  document.execCommand(command, false, value);
}

function applyFontSize(px: number) {
  // With styleWithCSS on (set once at mount), Chrome/Firefox implement the
  // legacy "fontSize" command by writing a CSS keyword like "xxx-large"
  // straight onto a span instead of the old <font size="7"> element our
  // post-processing below expects - so styleWithCSS is switched off just for
  // this one command to force the reliable <font> tag, then switched back on.
  try {
    document.execCommand("styleWithCSS", false, "false");
  } catch {
    // ignore - some browsers don't support toggling it
  }
  document.execCommand("fontSize", false, "7");
  try {
    document.execCommand("styleWithCSS", false, "true");
  } catch {
    // ignore
  }
  document.querySelectorAll('font[size="7"]').forEach((el) => {
    const span = document.createElement("span");
    span.style.fontSize = `${px}px`;
    span.innerHTML = el.innerHTML;
    el.replaceWith(span);
  });
}

function closestBlock(node: Node | null, root: HTMLElement): HTMLElement | null {
  let current: Node | null = node;
  while (current && current !== root) {
    if (current instanceof HTMLElement && ["P", "DIV", "H1", "H2", "H3", "LI"].includes(current.tagName)) {
      return current;
    }
    current = current.parentNode;
  }
  return null;
}

function applyLineHeight(root: HTMLElement, value: string) {
  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0) return;
  const range = selection.getRangeAt(0);
  const startBlock = closestBlock(range.startContainer, root);
  const endBlock = closestBlock(range.endContainer, root) ?? startBlock;
  if (!startBlock) return;
  let el: HTMLElement | null = startBlock;
  while (el) {
    el.style.lineHeight = value;
    if (el === endBlock) break;
    el = el.nextElementSibling as HTMLElement | null;
  }
}

type MobileView = "edit" | "preview";
type ImportKind = "markdown" | "html";

/** Strips script/style tags and inline event-handler attributes before HTML
    a user pasted in is handed to contenteditable - not a trust boundary
    (nothing here leaves the browser), just cheap defense in depth. */
function sanitizeHtmlForEditor(html: string): string {
  return html
    .replace(/<\s*(script|style|iframe)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, "")
    .replace(/\son\w+\s*=\s*(".*?"|'.*?'|[^\s>]+)/gi, "");
}

function ToolbarButton({
  onClick,
  label,
  icon,
}: {
  onClick: () => void;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] text-ink transition-colors hover:bg-surface-raised sm:h-9 sm:w-9"
    >
      {icon}
    </button>
  );
}

/**
 * A Word-like rich text editor for Text to PDF: a single contenteditable A4
 * page serves as both the typing surface and the live preview (so what's on
 * screen is always exactly what will export), with real pdf-lib pagination
 * on download using only the built-in Standard-14 fonts (always selectable
 * text, no font files to load). Only this page loads it.
 *
 * Markdown to PDF and HTML to PDF reuse this exact component: pass
 * `importKind` and they show one extra step first - paste or upload the
 * Markdown/HTML, load it into the editor, then format and convert with the
 * same toolbar and pipeline as Text to PDF.
 */
export default function RichTextPdfWorkspace({ importKind }: { importKind?: ImportKind } = {}) {
  const editorRef = useRef<HTMLDivElement>(null);
  const savedRangeRef = useRef<Range | null>(null);
  const pendingHtmlRef = useRef<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [phase, setPhase] = useState<"idle" | "processing" | "success">("idle");
  const [step, setStep] = useState<"import" | "editor">(importKind ? "import" : "editor");
  const [importText, setImportText] = useState("");
  const [importLoading, setImportLoading] = useState(false);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [pdfSize, setPdfSize] = useState<number | null>(null);
  const [hasContent, setHasContent] = useState(false);
  const [mobileView, setMobileView] = useState<MobileView>("edit");
  const [pageBreaks, setPageBreaks] = useState<number[]>([]);
  const [marginPt, setMarginPt] = useState(DEFAULT_MARGIN_PT);
  const { percent, setPercent } = useFakeProgress(phase === "processing");

  useEffect(() => {
    try {
      document.execCommand("styleWithCSS", false, "true");
    } catch {
      // Older/unusual browsers may not support styleWithCSS - formatting
      // still works, just falls back to legacy <font>/<b> tags.
    }
  }, []);

  useEffect(() => {
    // Keeps the saved range current after every selection change inside the
    // editor (typing, clicking a toolbar button, selecting text) so that a
    // native color input - which always steals focus to open its picker -
    // can restore the exact selection the user had, even after an earlier
    // command (bold, underline...) already changed the surrounding DOM.
    const onSelectionChange = () => {
      const selection = window.getSelection();
      const editor = editorRef.current;
      if (!selection || !editor || selection.rangeCount === 0) return;
      if (editor.contains(selection.anchorNode)) {
        savedRangeRef.current = selection.getRangeAt(0).cloneRange();
      }
    };
    document.addEventListener("selectionchange", onSelectionChange);
    return () => document.removeEventListener("selectionchange", onSelectionChange);
  }, []);

  const recomputePageBreaks = useCallback(() => {
    const editor = editorRef.current;
    if (!editor) return;
    const marginPx = ptToPx(marginPt);
    const contentHeightPx = ptToPx(841.89 - marginPt * 2);
    const pageHeightPx = ptToPx(841.89);
    const totalHeight = editor.scrollHeight - marginPx * 2;
    const breaks: number[] = [];
    let remaining = totalHeight;
    let offset = marginPx + contentHeightPx;
    while (remaining > contentHeightPx) {
      breaks.push(offset);
      remaining -= contentHeightPx;
      offset += pageHeightPx;
    }
    setPageBreaks(breaks);
  }, [marginPt]);

  const handleInput = useCallback(() => {
    const editor = editorRef.current;
    if (editor) setHasContent(!isEditorEmpty(editor));
    recomputePageBreaks();
  }, [recomputePageBreaks]);

  useEffect(() => {
    recomputePageBreaks();
  }, [marginPt, recomputePageBreaks]);

  useEffect(() => {
    // Runs once the editor's contenteditable div has actually mounted (right
    // after switching from the import step to the editor), applying the
    // Markdown/HTML that was converted while the editor wasn't in the DOM
    // yet.
    if (step !== "editor" || !pendingHtmlRef.current) return;
    const editor = editorRef.current;
    if (!editor) return;
    editor.innerHTML = pendingHtmlRef.current;
    pendingHtmlRef.current = null;
    handleInput();
  }, [step, handleInput]);

  const loadImportedFile = async (file: File) => {
    setError(null);
    if (file.size > MAX_FILE_SIZE_BYTES) {
      setError(`This file is too large (max ${MAX_FILE_SIZE_BYTES / (1024 * 1024)} MB).`);
      return;
    }
    setImportText(await file.text());
  };

  const loadIntoEditor = async () => {
    if (!importText.trim() || !importKind) return;
    setImportLoading(true);
    setError(null);
    try {
      const html =
        importKind === "markdown"
          ? await (await import("@/engines/text/markdown-html")).markdownToHtml(importText)
          : importText;
      pendingHtmlRef.current = sanitizeHtmlForEditor(html);
      setStep("editor");
    } catch (err) {
      setError(err instanceof Error ? err.message : "That couldn't be loaded into the editor.");
    } finally {
      setImportLoading(false);
    }
  };

  // Restores the selection the user had inside the editor before focus moved
  // to a toolbar control (a native <input type="color"> always steals focus
  // to open its picker), so a color/highlight pick still applies to the text
  // that was actually selected instead of a collapsed caret.
  const restoreSelection = () => {
    const editor = editorRef.current;
    if (!editor) return;
    editor.focus();
    const range = savedRangeRef.current;
    if (!range) return;
    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
  };

  const exec = (command: string, value?: string) => {
    restoreSelection();
    run(command, value);
    handleInput();
  };

  const convert = async () => {
    const editor = editorRef.current;
    if (!editor || isEditorEmpty(editor)) return;
    setPhase("processing");
    setError(null);
    const startedAt = performance.now();
    try {
      const blocks = parseRichEditor(editor);
      const blob = await (await import("@/engines/pdf/rich-text-to-pdf")).richTextToPdf(blocks, { marginPt });
      if (pdfUrl) URL.revokeObjectURL(pdfUrl);
      setPdfUrl(URL.createObjectURL(blob));
      setPdfSize(blob.size);
      setPercent(100);
      await ensureMinDuration(startedAt, 1500);
      setPhase("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "That couldn't be converted to a PDF.");
      setPhase("idle");
    }
  };

  const startOver = () => {
    if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    if (editorRef.current) editorRef.current.innerHTML = "<p><br></p>";
    setPdfUrl(null);
    setPdfSize(null);
    setError(null);
    setHasContent(false);
    setPageBreaks([]);
    setPhase("idle");
    if (importKind) {
      setImportText("");
      setStep("import");
    }
  };

  if (importKind && step === "import") {
    return (
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 rounded-3xl border border-border-decorative bg-surface p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-ink">
            {importKind === "markdown" ? "Markdown" : "HTML"}
          </label>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            Upload a file instead
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept={importKind === "markdown" ? ".md,.markdown,text/markdown,text/plain" : ".html,.htm,text/html"}
            className="sr-only"
            onChange={(e) => {
              if (e.target.files?.[0]) loadImportedFile(e.target.files[0]);
              e.target.value = "";
            }}
          />
        </div>
        <textarea
          value={importText}
          onChange={(e) => setImportText(e.target.value)}
          rows={14}
          placeholder={
            importKind === "markdown" ? "# Type or paste your Markdown here..." : "<p>Paste your HTML here...</p>"
          }
          className="w-full rounded-[10px] border border-border-control bg-surface-raised p-3 font-mono text-sm text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
        />
        {error && <p className="text-sm text-error">{error}</p>}
        <button
          type="button"
          disabled={!importText.trim() || importLoading}
          onClick={loadIntoEditor}
          className="h-12 self-start rounded-[12px] bg-primary px-8 font-heading font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          {importLoading ? "Loading..." : "Load into editor"}
        </button>
        <p className="text-xs text-text-muted">
          Loads into the same formatting editor as Text to PDF, so you can adjust fonts, colors, alignment and more
          before converting.
        </p>
      </div>
    );
  }

  if (phase === "success" && pdfUrl) {
    return (
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-4 rounded-3xl border border-border-decorative bg-surface p-6 text-center sm:p-8">
        <p className="font-heading text-lg font-semibold text-ink">Your PDF is ready</p>
        <p className="text-sm text-text-muted">{((pdfSize ?? 0) / 1024).toFixed(0)} KB</p>
        <HoldDownloadButton href={pdfUrl} download="quicksort-document.pdf" label="Hold to download PDF" />
        <button
          type="button"
          onClick={startOver}
          className="inline-flex h-11 items-center gap-2 rounded-[12px] border border-border-control px-6 font-heading font-semibold text-ink transition-colors hover:bg-surface-raised"
        >
          Start over
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-3 rounded-3xl border border-border-decorative bg-surface p-4 sm:p-6">
      <div className="flex items-center gap-2 sm:hidden">
        <button
          type="button"
          onClick={() => setMobileView("edit")}
          className={`inline-flex h-10 items-center gap-1.5 rounded-[12px] border px-4 text-sm font-semibold transition-colors ${
            mobileView === "edit"
              ? "border-primary bg-primary text-white"
              : "border-border-control text-ink hover:bg-surface-raised"
          }`}
        >
          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          Edit
        </button>
        <button
          type="button"
          onClick={() => setMobileView("preview")}
          className={`inline-flex h-10 items-center gap-1.5 rounded-[12px] border px-4 text-sm font-semibold transition-colors ${
            mobileView === "preview"
              ? "border-primary bg-primary text-white"
              : "border-border-control text-ink hover:bg-surface-raised"
          }`}
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          Preview
        </button>
      </div>

      <div
        className={`flex flex-nowrap items-center gap-1 overflow-x-auto rounded-[12px] border border-border-decorative bg-surface-raised p-1 sm:flex-wrap sm:overflow-visible sm:p-1.5 ${
          mobileView === "preview" ? "hidden sm:flex" : "flex"
        }`}
        style={{ scrollbarWidth: "thin" }}
      >
        <select
          aria-label="Font family"
          onChange={(e) => exec("fontName", e.target.value)}
          className="h-8 shrink-0 rounded-[8px] border border-border-control bg-surface px-2 text-sm text-ink sm:h-9"
          defaultValue=""
        >
          <option value="" disabled>
            Font
          </option>
          <optgroup label="Standard">
            {STANDARD_FONT_FAMILIES.map((f) => (
              <option key={f.value} value={f.value}>
                {f.label}
              </option>
            ))}
          </optgroup>
          <optgroup label="More fonts">
            {CUSTOM_FONT_OPTIONS.map((f) => (
              <option key={f.value} value={f.value}>
                {f.label}
              </option>
            ))}
          </optgroup>
        </select>

        <select
          aria-label="Font size"
          onChange={(e) => {
            restoreSelection();
            applyFontSize(Number(e.target.value));
            handleInput();
          }}
          className="h-8 w-16 shrink-0 rounded-[8px] border border-border-control bg-surface px-2 text-sm text-ink sm:h-9"
          defaultValue=""
        >
          <option value="" disabled>
            Size
          </option>
          {FONT_SIZES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <select
          aria-label="Heading"
          onChange={(e) => exec("formatBlock", e.target.value)}
          className="h-8 shrink-0 rounded-[8px] border border-border-control bg-surface px-2 text-sm text-ink sm:h-9"
          defaultValue=""
        >
          <option value="" disabled>
            Style
          </option>
          <option value="P">Paragraph</option>
          <option value="H1">Heading 1</option>
          <option value="H2">Heading 2</option>
        </select>

        <div className="mx-1 h-6 w-px shrink-0 bg-border-decorative" />

        <ToolbarButton onClick={() => exec("bold")} label="Bold" icon={<Bold className="h-4 w-4" aria-hidden="true" />} />
        <ToolbarButton onClick={() => exec("italic")} label="Italic" icon={<Italic className="h-4 w-4" aria-hidden="true" />} />
        <ToolbarButton
          onClick={() => exec("underline")}
          label="Underline"
          icon={<Underline className="h-4 w-4" aria-hidden="true" />}
        />
        <ToolbarButton
          onClick={() => exec("strikeThrough")}
          label="Strikethrough"
          icon={<Strikethrough className="h-4 w-4" aria-hidden="true" />}
        />

        <div className="mx-1 h-6 w-px shrink-0 bg-border-decorative" />

        <label className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-[8px] px-1.5 text-xs text-ink hover:bg-surface sm:h-9">
          <span aria-hidden="true" className="font-heading text-sm font-bold">
            A
          </span>
          <input
            type="color"
            aria-label="Text color"
            defaultValue="#1f2427"
            onMouseDown={() => restoreSelection()}
            onInput={(e) => {
              restoreSelection();
              run("foreColor", (e.target as HTMLInputElement).value);
              handleInput();
            }}
            className="h-5 w-6 cursor-pointer rounded border border-border-control bg-transparent p-0"
          />
        </label>
        <label className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-[8px] px-1.5 text-ink hover:bg-surface sm:h-9">
          <Highlighter className="h-4 w-4" aria-hidden="true" />
          <input
            type="color"
            aria-label="Highlight color"
            defaultValue="#fef08a"
            onMouseDown={() => restoreSelection()}
            onInput={(e) => {
              restoreSelection();
              const color = (e.target as HTMLInputElement).value;
              try {
                run("hiliteColor", color);
              } catch {
                run("backColor", color);
              }
              handleInput();
            }}
            className="h-5 w-6 cursor-pointer rounded border border-border-control bg-transparent p-0"
          />
        </label>

        <div className="mx-1 h-6 w-px shrink-0 bg-border-decorative" />

        <ToolbarButton
          onClick={() => exec("justifyLeft")}
          label="Align left"
          icon={<AlignLeft className="h-4 w-4" aria-hidden="true" />}
        />
        <ToolbarButton
          onClick={() => exec("justifyCenter")}
          label="Align center"
          icon={<AlignCenter className="h-4 w-4" aria-hidden="true" />}
        />
        <ToolbarButton
          onClick={() => exec("justifyRight")}
          label="Align right"
          icon={<AlignRight className="h-4 w-4" aria-hidden="true" />}
        />
        <ToolbarButton
          onClick={() => exec("justifyFull")}
          label="Justify"
          icon={<AlignJustify className="h-4 w-4" aria-hidden="true" />}
        />

        <div className="mx-1 h-6 w-px shrink-0 bg-border-decorative" />

        <ToolbarButton
          onClick={() => exec("insertUnorderedList")}
          label="Bullet list"
          icon={<List className="h-4 w-4" aria-hidden="true" />}
        />
        <ToolbarButton
          onClick={() => exec("insertOrderedList")}
          label="Numbered list"
          icon={<ListOrdered className="h-4 w-4" aria-hidden="true" />}
        />

        <select
          aria-label="Line spacing"
          onChange={(e) => {
            restoreSelection();
            if (editorRef.current) applyLineHeight(editorRef.current, e.target.value);
            handleInput();
          }}
          className="h-8 shrink-0 rounded-[8px] border border-border-control bg-surface px-2 text-sm text-ink sm:h-9"
          defaultValue=""
        >
          <option value="" disabled>
            Line spacing
          </option>
          {LINE_HEIGHTS.map((l) => (
            <option key={l.value} value={l.value}>
              {l.label}
            </option>
          ))}
        </select>

        <select
          aria-label="Page margins"
          value={String(marginPt)}
          onChange={(e) => setMarginPt(Number(e.target.value))}
          className="h-8 shrink-0 rounded-[8px] border border-border-control bg-surface px-2 text-sm text-ink sm:h-9"
        >
          {MARGINS.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label} margins
            </option>
          ))}
        </select>

        <div className="mx-1 h-6 w-px shrink-0 bg-border-decorative" />

        <ToolbarButton onClick={() => exec("undo")} label="Undo" icon={<Undo2 className="h-4 w-4" aria-hidden="true" />} />
        <ToolbarButton onClick={() => exec("redo")} label="Redo" icon={<Redo2 className="h-4 w-4" aria-hidden="true" />} />
        <ToolbarButton
          onClick={() => exec("removeFormat")}
          label="Clear formatting"
          icon={<Eraser className="h-4 w-4" aria-hidden="true" />}
        />
      </div>

      <div className="flex justify-center overflow-x-auto rounded-[12px] bg-surface-raised py-4">
        <div className="relative" style={{ width: PAGE_WIDTH_PX }}>
          {pageBreaks.map((top) => (
            <div
              key={top}
              className="pointer-events-none absolute left-0 right-0 flex items-center gap-2"
              style={{ top }}
            >
              <div className="h-0 flex-1 border-t border-dashed border-border-control" />
              <span className="shrink-0 text-[10px] font-medium uppercase tracking-wide text-text-muted">
                Page break
              </span>
              <div className="h-0 flex-1 border-t border-dashed border-border-control" />
            </div>
          ))}
          <div
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            onInput={handleInput}
            onBlur={handleInput}
            data-placeholder="Type or paste your document here..."
            className="min-h-[600px] bg-white text-ink shadow-sm outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus empty:before:text-text-muted empty:before:content-[attr(data-placeholder)] [&_h1]:font-heading [&_h1]:text-2xl [&_h1]:font-bold [&_h2]:font-heading [&_h2]:text-xl [&_h2]:font-bold [&_li]:ml-1 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:min-h-[1.4em] [&_ul]:list-disc [&_ul]:pl-6"
            style={{ padding: ptToPx(marginPt), fontFamily: "Helvetica, Arial, sans-serif", fontSize: 16, lineHeight: 1.4 }}
          />
        </div>
      </div>

      {error && <p className="text-sm text-error">{error}</p>}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={!hasContent || phase === "processing"}
          onClick={convert}
          className="h-12 rounded-[12px] bg-primary px-8 font-heading font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          {phase === "processing" ? "Converting..." : "Convert to PDF"}
        </button>
        {hasContent && (
          <button
            type="button"
            onClick={startOver}
            className="inline-flex h-12 items-center gap-2 rounded-[12px] border border-border-control px-6 font-heading font-semibold text-ink transition-colors hover:bg-surface-raised"
          >
            Start over
          </button>
        )}
      </div>

      <ProgressOverlay
        open={phase === "processing"}
        percent={percent}
        title="Converting your document"
        statusLine={percent >= 100 ? "Done!" : "Working..."}
      />
    </div>
  );
}
