import * as XLSX from "xlsx";
import Papa from "papaparse";

export class SpreadsheetError extends Error {}

export async function csvFileToExcel(file: File): Promise<Blob> {
  const text = await file.text();
  if (!text.trim()) throw new SpreadsheetError("This file is empty.");
  const parsed = Papa.parse<string[]>(text.trim(), { skipEmptyLines: true });
  if (parsed.errors.length > 0) {
    throw new SpreadsheetError("This file could not be read as CSV.");
  }
  const sheet = XLSX.utils.aoa_to_sheet(parsed.data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, sheet, "Sheet1");
  const buffer = XLSX.write(workbook, { type: "array", bookType: "xlsx" });
  return new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
}

function readWorkbook(buffer: ArrayBuffer): XLSX.WorkBook {
  try {
    return XLSX.read(buffer, { type: "array" });
  } catch {
    throw new SpreadsheetError("This file could not be read as an Excel workbook.");
  }
}

export async function excelFileToCsv(file: File): Promise<string> {
  const buffer = await file.arrayBuffer();
  const workbook = readWorkbook(buffer);
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  return XLSX.utils.sheet_to_csv(sheet);
}

export async function excelFileToJson(file: File): Promise<string> {
  const buffer = await file.arrayBuffer();
  const workbook = readWorkbook(buffer);
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const data = XLSX.utils.sheet_to_json(sheet);
  return JSON.stringify(data, null, 2);
}
