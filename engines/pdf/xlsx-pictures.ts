import { toPng } from "./picture";

export type SheetPicture = { bytes: Uint8Array; mime: "image/png" | "image/jpeg" };
export type SheetPictures = { pictures: SheetPicture[]; skipped: number };

const TYPES: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  bmp: "image/bmp",
  webp: "image/webp",
};

/** Resolves a relationship target such as "../media/image1.png" against its owner. */
function resolve(owner: string, target: string): string {
  if (target.startsWith("/")) return target.slice(1);
  const parts = owner.split("/").slice(0, -1);
  for (const piece of target.split("/")) {
    if (piece === "..") parts.pop();
    else if (piece !== ".") parts.push(piece);
  }
  return parts.join("/");
}

const tags = (root: Document | Element, name: string) => Array.from(root.getElementsByTagNameNS("*", name));

/**
 * The spreadsheet library reads cell values only, so pictures are pulled straight
 * from the .xlsx package: workbook -> sheet -> drawing -> media file.
 */
export async function readXlsxPictures(buffer: ArrayBuffer): Promise<Map<string, SheetPictures>> {
  const { default: JSZip } = await import("jszip");
  const zip = await JSZip.loadAsync(buffer);
  const xml = async (path: string) => {
    const text = await zip.file(path)?.async("string");
    return text ? new DOMParser().parseFromString(text, "application/xml") : null;
  };
  const relations = async (owner: string) => {
    const slash = owner.lastIndexOf("/");
    const doc = await xml(`${owner.slice(0, slash)}/_rels/${owner.slice(slash + 1)}.rels`);
    return new Map(
      (doc ? tags(doc, "Relationship") : []).map((node) => [
        node.getAttribute("Id") ?? "",
        resolve(owner, node.getAttribute("Target") ?? ""),
      ]),
    );
  };
  const relationId = (node: Element, name: string) =>
    Array.from(node.attributes).find((attribute) => attribute.localName === name && attribute.prefix)?.value ?? "";

  const result = new Map<string, SheetPictures>();
  const workbook = await xml("xl/workbook.xml");
  if (!workbook) return result;
  const sheetPaths = await relations("xl/workbook.xml");

  for (const sheet of tags(workbook, "sheet")) {
    const sheetPath = sheetPaths.get(relationId(sheet, "id"));
    if (!sheetPath) continue;
    const drawings = [...(await relations(sheetPath)).values()].filter((path) => /drawings\/[^/]+\.xml$/.test(path));
    const found: { row: number; column: number; path: string }[] = [];
    for (const drawingPath of drawings) {
      const drawing = await xml(drawingPath);
      if (!drawing) continue;
      const media = await relations(drawingPath);
      for (const anchor of Array.from(drawing.documentElement.children)) {
        const from = tags(anchor, "from")[0];
        const position = (name: string) => Number((from && tags(from, name)[0]?.textContent) ?? 0);
        for (const blip of tags(anchor, "blip")) {
          const path = media.get(relationId(blip, "embed"));
          if (path) found.push({ row: position("row"), column: position("col"), path });
        }
      }
    }
    if (found.length === 0) continue;

    const entry: SheetPictures = { pictures: [], skipped: 0 };
    for (const picture of found.sort((a, b) => a.row - b.row || a.column - b.column)) {
      const mime = TYPES[picture.path.split(".").pop()?.toLowerCase() ?? ""];
      const bytes = await zip.file(picture.path)?.async("uint8array");
      if (bytes && (mime === "image/png" || mime === "image/jpeg")) entry.pictures.push({ bytes, mime });
      else {
        const png = bytes && mime ? await toPng(bytes, mime) : null;
        if (png) entry.pictures.push({ bytes: png, mime: "image/png" });
        else entry.skipped += 1;
      }
    }
    result.set(sheet.getAttribute("name") ?? "", entry);
  }
  return result;
}
