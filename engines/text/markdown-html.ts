import { marked } from "marked";
import { TextConversionError } from "./xml-json";

export async function markdownToHtml(markdown: string): Promise<string> {
  if (!markdown.trim()) throw new TextConversionError("Paste some Markdown first.");
  return marked.parse(markdown, { async: false }) as string;
}
