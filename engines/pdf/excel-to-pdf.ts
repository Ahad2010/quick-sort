import * as XLSX from "xlsx";
import { renderDocumentPdf, DocumentPdfError, type DocCell, type DocSection } from "./document-to-pdf";

export type ExcelSheet = { name: string; rows: DocCell[][] };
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

  let cells = 0;
  const sheets: ExcelSheet[] = [];
  workbook.SheetNames.forEach((name, index) => {
    if (workbook.Workbook?.Sheets?.[index]?.Hidden) return;
    const sheet = workbook.Sheets[name];
    if (!sheet?.["!ref"]) return;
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
    if (lastRow < 0) return;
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
    sheets.push({ name, rows });
  });

  if (sheets.length === 0) throw new DocumentPdfError("This workbook has no visible data to convert.");
  return sheets;
}

export async function excelSheetsToPdf(
  sheets: ExcelSheet[],
  options: { orientation: PageOrientation; sheetNames: boolean; headerRow: boolean },
) {
  const sections: DocSection[] = sheets.map((sheet) => {
    // "Auto" turns the page sideways once a sheet is clearly wider than a portrait page.
    const widths = sheet.rows[0].map((_, column) =>
      Math.max(...sheet.rows.slice(0, 200).map((row) => row[column].runs[0].text.length)),
    );
    const characters = widths.reduce((sum, width) => sum + Math.min(width, 40) + 2, 0);
    const landscape =
      options.orientation === "landscape" || (options.orientation === "auto" && characters > 90);
    return {
      landscape,
      blocks: [
        ...(options.sheetNames ? [{ type: "heading" as const, level: 3, runs: [{ text: sheet.name }] }] : []),
        { type: "table" as const, rows: sheet.rows, headerRow: options.headerRow },
      ],
    };
  });
  return renderDocumentPdf(sections);
}
