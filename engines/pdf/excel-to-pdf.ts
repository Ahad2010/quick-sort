import * as XLSX from "xlsx";
import { renderDocumentPdf, DocumentPdfError, type DocCell, type DocSection } from "./document-to-pdf";
import { readXlsxPictures, type SheetPicture, type SheetPictures } from "./xlsx-pictures";

export type ExcelSheet = { name: string; rows: DocCell[][]; pictures: SheetPicture[]; skippedPictures: number };
export type PageOrientation = "auto" | "portrait" | "landscape";

const MAX_CELLS = 120_000;

/** .xlsx starts like a ZIP ("PK"); the older .xls starts with the OLE signature. */
function looksLikeWorkbook(bytes: Uint8Array): boolean {
  const zip = bytes[0] === 0x50 && bytes[1] === 0x4b;
  const ole = bytes[0] === 0xd0 && bytes[1] === 0xcf && bytes[2] === 0x11 && bytes[3] === 0xe0;
  return zip || ole;
}

/** Reads every visible, non-empty sheet as the text Excel would show in each cell. */
export async function readExcelSheets(file: File): Promise<ExcelSheet[]> {
  const buffer = await file.arrayBuffer();
  if (!looksLikeWorkbook(new Uint8Array(buffer.slice(0, 8)))) {
    throw new DocumentPdfError("This isn't an Excel workbook. Choose a .xlsx or .xls file.");
  }
  let workbook: XLSX.WorkBook;
  try {
    workbook = XLSX.read(buffer, { type: "array" });
  } catch (error) {
    const locked = error instanceof Error && /password|encrypt/i.test(error.message);
    throw new DocumentPdfError(
      locked
        ? "This workbook is password protected. Remove the password in Excel, then try again."
        : "This file could not be read as an Excel workbook. It may be damaged.",
    );
  }

  // Only the .xlsx package can be opened for pictures. A problem there must not lose the cell data.
  const isZip = new Uint8Array(buffer.slice(0, 2))[0] === 0x50;
  const pictures = isZip
    ? await readXlsxPictures(buffer).catch(() => new Map<string, SheetPictures>())
    : new Map<string, SheetPictures>();

  let cells = 0;
  const sheets: ExcelSheet[] = [];
  workbook.SheetNames.forEach((name, index) => {
    if (workbook.Workbook?.Sheets?.[index]?.Hidden) return;
    const sheet = workbook.Sheets[name];
    const found = pictures.get(name);
    const extras = { pictures: found?.pictures ?? [], skippedPictures: found?.skipped ?? 0 };
    if (!sheet?.["!ref"]) {
      if (extras.pictures.length) sheets.push({ name, rows: [], ...extras });
      return;
    }
    const options = { header: 1, defval: "", blankrows: true } as const;
    const shown = XLSX.utils.sheet_to_json<unknown[]>(sheet, { ...options, raw: false });
    const raw = XLSX.utils.sheet_to_json<unknown[]>(sheet, { ...options, raw: true });

    // Drop the empty rows and columns that formatting often leaves behind.
    let lastRow = -1;
    let lastColumn = -1;
    shown.forEach((row, r) =>
      row.forEach((value, c) => {
        if (String(value).trim() !== "") {
          lastRow = Math.max(lastRow, r);
          lastColumn = Math.max(lastColumn, c);
        }
      }),
    );
    if (lastRow < 0) {
      if (extras.pictures.length) sheets.push({ name, rows: [], ...extras });
      return;
    }
    cells += (lastRow + 1) * (lastColumn + 1);
    if (cells > MAX_CELLS) {
      throw new DocumentPdfError("This workbook is too large to print in the browser. Split it into smaller files.");
    }

    const rows = shown.slice(0, lastRow + 1).map((row, r) =>
      Array.from({ length: lastColumn + 1 }, (_, c) => ({
        runs: [{ text: String(row[c] ?? "") }],
        alignRight: typeof raw[r]?.[c] === "number",
      })),
    );
    sheets.push({ name, rows, ...extras });
  });

  if (sheets.length === 0) throw new DocumentPdfError("This workbook has no visible data to convert.");
  return sheets;
}

export async function excelSheetsToPdf(
  sheets: ExcelSheet[],
  options: { orientation: PageOrientation; sheetNames: boolean; headerRow: boolean; fitPages?: number },
) {
  const build = (forced?: boolean): DocSection[] => sheets.map((sheet) => {
    // "Auto" turns the page sideways once a sheet is clearly wider than a portrait page.
    const widths = (sheet.rows[0] ?? []).map((_, column) =>
      Math.max(...sheet.rows.slice(0, 200).map((row) => row[column].runs[0].text.length)),
    );
    const characters = widths.reduce((sum, width) => sum + Math.min(width, 40) + 2, 0);
    const landscape =
      forced ?? (options.orientation === "landscape" || (options.orientation === "auto" && characters > 90));
    return {
      landscape,
      blocks: [
        ...(options.sheetNames ? [{ type: "heading" as const, level: 3, runs: [{ text: sheet.name }] }] : []),
        ...(sheet.rows.length ? [{ type: "table" as const, rows: sheet.rows, headerRow: options.headerRow }] : []),
        ...sheet.pictures.map((picture) => ({ type: "image" as const, ...picture })),
      ],
    };
  });
  const { fitPages } = options;
  if (!fitPages) return renderDocumentPdf(build());
  if (options.orientation !== "auto") return renderDocumentPdf(build(), { fitPages });
  // Sheets share pages when fitting, so try both directions and keep the more readable one.
  const tall = await renderDocumentPdf(build(false), { fitPages });
  const wide = await renderDocumentPdf(build(true), { fitPages });
  if (tall.fitted !== wide.fitted) return tall.fitted ? tall : wide;
  if (!tall.fitted && tall.pages !== wide.pages) return tall.pages < wide.pages ? tall : wide;
  return wide.scale > tall.scale ? wide : tall;
}
