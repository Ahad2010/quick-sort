import Papa from "papaparse";
import { TextConversionError } from "./xml-json";

export function csvToJson(csv: string): string {
  if (!csv.trim()) throw new TextConversionError("Paste some CSV first.");
  const parsed = Papa.parse<Record<string, string>>(csv.trim(), { header: true, skipEmptyLines: true });
  if (parsed.errors.length > 0) {
    throw new TextConversionError("This doesn't look like valid CSV.");
  }
  return JSON.stringify(parsed.data, null, 2);
}

export function jsonToCsv(json: string): string {
  if (!json.trim()) throw new TextConversionError("Paste some JSON first.");
  let data: unknown;
  try {
    data = JSON.parse(json);
  } catch {
    throw new TextConversionError("This doesn't look like valid JSON.");
  }
  if (!Array.isArray(data)) {
    throw new TextConversionError("This JSON needs to be an array of objects, like [{\"name\": \"Alice\"}].");
  }
  try {
    return Papa.unparse(data as Record<string, unknown>[]);
  } catch {
    throw new TextConversionError("This JSON could not be converted to CSV.");
  }
}
