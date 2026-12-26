import { renderDocumentPdf, DocumentPdfError, type DocBlock, type DocCell, type DocRun } from "./document-to-pdf";
import { toPng } from "./picture";

export type WordDocument = { blocks: DocBlock[]; skippedImages: number };

function dataUriBytes(uri: string): { mime: string; bytes: Uint8Array } | null {
  const match = /^data:([^;]+);base64,(.*)$/.exec(uri);
  if (!match) return null;
  const binary = atob(match[2]);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return { mime: match[1], bytes };
}

function collectRuns(node: Node, style: { bold?: boolean; italic?: boolean }, runs: DocRun[], images: string[]) {
  node.childNodes.forEach((child) => {
    if (child.nodeType === 3) {
      if (child.textContent) runs.push({ text: child.textContent, ...style });
      return;
    }
    if (!(child instanceof Element)) return;
    const tag = child.tagName.toLowerCase();
    if (tag === "br") runs.push({ text: "\n" });
    else if (tag === "img") images.push(child.getAttribute("src") ?? "");
    else if (tag !== "ul" && tag !== "ol") {
      collectRuns(
        child,
        { bold: style.bold || tag === "strong" || tag === "b", italic: style.italic || tag === "em" || tag === "i" },
        runs,
        images,
      );
    }
  });
}

// Mammoth's HTML drops alignment, so it travels through as an invisible marker.
const ALIGN_MARKS = { center: "\uE001", right: "\uE002" } as const;

type MammothElement = { type?: string; alignment?: string; children?: MammothElement[] };

export function markAlignment(element: MammothElement): MammothElement {
  const children = element.children?.map(markAlignment);
  const next = children ? { ...element, children } : element;
  const mark = element.type === "paragraph" ? ALIGN_MARKS[element.alignment as keyof typeof ALIGN_MARKS] : undefined;
  if (!mark) return next;
  return { ...next, children: [{ type: "run", children: [{ type: "text", value: mark } as MammothElement] }, ...(children ?? [])] };
}

const hasText = (runs: DocRun[]) => runs.some((run) => run.text.trim() !== "");

/** Turns mammoth's plain HTML into layout blocks. */
export async function htmlToBlocks(html: string): Promise<WordDocument> {
  const root = new DOMParser().parseFromString(html, "text/html").body;
  const blocks: DocBlock[] = [];
  let skippedImages = 0;

  const addImages = async (sources: string[]) => {
    for (const source of sources) {
      const data = dataUriBytes(source);
      if (data && (data.mime === "image/png" || data.mime === "image/jpeg")) {
        blocks.push({ type: "image", bytes: data.bytes, mime: data.mime });
        continue;
      }
      const png = data ? await toPng(data.bytes, data.mime) : null;
      if (png) blocks.push({ type: "image", bytes: png, mime: "image/png" });
      else skippedImages += 1;
    }
  };

  const text = async (element: Element, make: (runs: DocRun[]) => DocBlock) => {
    const runs: DocRun[] = [];
    const images: string[] = [];
    collectRuns(element, {}, runs, images);
    const all = runs.map((run) => run.text).join("");
    const align = all.includes(ALIGN_MARKS.center) ? "center" : all.includes(ALIGN_MARKS.right) ? "right" : undefined;
    const cleaned = runs.map((run) => ({ ...run, text: run.text.replace(/[\uE001\uE002]/g, "") }));
    if (hasText(cleaned)) {
      const block = make(cleaned);
      blocks.push(align && (block.type === "heading" || block.type === "paragraph") ? { ...block, align } : block);
    }
    await addImages(images);
  };

  const list = async (element: Element, depth: number) => {
    const ordered = element.tagName === "OL";
    let number = 0;
    for (const item of Array.from(element.children)) {
      number += 1;
      await text(item, (runs) => ({ type: "list-item", marker: ordered ? `${number}.` : "•", depth, runs }));
      for (const child of Array.from(item.children)) {
        if (child.tagName === "UL" || child.tagName === "OL") await list(child, depth + 1);
      }
    }
  };

  const table = async (element: Element) => {
    const rows: DocCell[][] = [];
    const images: string[] = [];
    let headerRow = false;
    element.querySelectorAll("tr").forEach((tr, index) => {
      const row: DocCell[] = [];
      Array.from(tr.children).forEach((cell) => {
        if (index === 0 && cell.tagName === "TH") headerRow = true;
        const runs: DocRun[] = [];
        // Paragraphs inside one cell become separate lines.
        const parts = cell.children.length ? Array.from(cell.children) : [cell];
        parts.forEach((part, partIndex) => {
          if (partIndex > 0) runs.push({ text: "\n" });
          collectRuns(part, {}, runs, images);
          runs.forEach((run) => (run.text = run.text.replace(/[\uE001\uE002]/g, "")));
        });
        row.push({ runs });
        for (let extra = 1; extra < Number(cell.getAttribute("colspan") ?? 1); extra++) row.push({ runs: [] });
      });
      rows.push(row);
    });
    blocks.push({ type: "table", rows, headerRow });
    await addImages(images);
  };

  for (const element of Array.from(root.children)) {
    const tag = element.tagName.toLowerCase();
    const heading = /^h([1-6])$/.exec(tag);
    if (heading) await text(element, (runs) => ({ type: "heading", level: Number(heading[1]), runs }));
    else if (tag === "ul" || tag === "ol") await list(element, 0);
    else if (tag === "table") await table(element);
    else if (tag === "hr") blocks.push({ type: "page-break" });
    else await text(element, (runs) => ({ type: "paragraph", runs }));
  }
  return { blocks, skippedImages };
}

export async function readWordDocument(file: File): Promise<WordDocument> {
  const arrayBuffer = await file.arrayBuffer();
  const head = new Uint8Array(arrayBuffer.slice(0, 4));
  if (head[0] === 0xd0 && head[1] === 0xcf) {
    throw new DocumentPdfError(
      "This is an older .doc file, or a password protected document. Save it in Word as .docx without a password.",
    );
  }
  if (!(head[0] === 0x50 && head[1] === 0x4b)) {
    throw new DocumentPdfError("This isn't a Word document. Choose a .docx file.");
  }

  const mammoth = await import("mammoth");
  let html: string;
  try {
    // The browser build reads arrayBuffer; the Node build used by tests reads buffer.
    const input =
      typeof window !== "undefined" && typeof process !== "undefined" && process.env.VITEST
        ? { buffer: Buffer.from(arrayBuffer) }
        : { arrayBuffer };
    const result = await (mammoth.default ?? mammoth).convertToHtml(input, {
      styleMap: ["br[type='page'] => hr"],
      transformDocument: markAlignment,
    } as Parameters<typeof mammoth.convertToHtml>[1]);
    html = result.value;
  } catch {
    throw new DocumentPdfError("This file could not be read as a Word document. It may be damaged.");
  }

  const document = await htmlToBlocks(html);
  if (document.blocks.length === 0) throw new DocumentPdfError("This document has no text or pictures to convert.");
  return document;
}

export async function wordDocumentToPdf(document: WordDocument, fitPages?: number) {
  return renderDocumentPdf([{ blocks: document.blocks }], { fitPages });
}
