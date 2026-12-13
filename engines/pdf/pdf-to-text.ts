import { loadPdf, pageCountToProcess } from "./pdf-read";

type TextItemLike = { str?: string };

/** Extracts the plain text of every page of a PDF, entirely in the browser (pdf.js). */
export async function pdfToText(file: File): Promise<string> {
  const pdf = await loadPdf(file);
  const pageCount = pageCountToProcess(pdf);
  const pages: string[] = [];

  for (let i = 1; i <= pageCount; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const text = content.items.map((item) => (item as TextItemLike).str ?? "").join(" ");
    pages.push(text.replace(/\s+/g, " ").trim());
  }

  const joined = pages.join("\n\n");
  if (!joined.trim()) {
    throw new Error("No extractable text was found - this PDF may be a scan of images rather than real text.");
  }
  return joined;
}
