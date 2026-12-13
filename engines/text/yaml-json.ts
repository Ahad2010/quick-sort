import { load, dump } from "js-yaml";
import { TextConversionError } from "./xml-json";

export function yamlToJson(yaml: string): string {
  if (!yaml.trim()) throw new TextConversionError("Paste some YAML first.");
  let data: unknown;
  try {
    data = load(yaml);
  } catch {
    throw new TextConversionError("This doesn't look like valid YAML.");
  }
  return JSON.stringify(data, null, 2);
}

export function jsonToYaml(json: string): string {
  if (!json.trim()) throw new TextConversionError("Paste some JSON first.");
  let data: unknown;
  try {
    data = JSON.parse(json);
  } catch {
    throw new TextConversionError("This doesn't look like valid JSON.");
  }
  try {
    return dump(data);
  } catch {
    throw new TextConversionError("This JSON could not be converted to YAML.");
  }
}
