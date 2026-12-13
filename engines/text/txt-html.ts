import { extractTextFromHtml } from "./html-text-extract";
import { TextConversionError } from "./xml-json";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function txtToHtml(text: string): string {
  if (!text.trim()) throw new TextConversionError("Paste some text first.");
  const paragraphs = text
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => `<p>${escapeHtml(p).replace(/\n/g, "<br>")}</p>`)
    .join("\n");
  return `<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<title>Converted text</title>\n</head>\n<body>\n${paragraphs}\n</body>\n</html>\n`;
}

export function htmlToTxt(html: string): string {
  if (!html.trim()) throw new TextConversionError("Paste some HTML first.");
  const text = extractTextFromHtml(html);
  if (!text.trim()) throw new TextConversionError("No readable text was found in this HTML.");
  return text;
}
