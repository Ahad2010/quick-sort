import { XMLParser, XMLBuilder } from "fast-xml-parser";

export class TextConversionError extends Error {}

export function xmlToJson(xml: string): string {
  if (!xml.trim()) throw new TextConversionError("Paste some XML first.");
  try {
    const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@_" });
    const result = parser.parse(xml);
    return JSON.stringify(result, null, 2);
  } catch {
    throw new TextConversionError("This doesn't look like valid XML.");
  }
}

export function jsonToXml(json: string): string {
  if (!json.trim()) throw new TextConversionError("Paste some JSON first.");
  let data: unknown;
  try {
    data = JSON.parse(json);
  } catch {
    throw new TextConversionError("This doesn't look like valid JSON.");
  }
  try {
    const builder = new XMLBuilder({ ignoreAttributes: false, attributeNamePrefix: "@_", format: true });
    return builder.build(data);
  } catch {
    throw new TextConversionError("This JSON could not be converted to XML.");
  }
}
