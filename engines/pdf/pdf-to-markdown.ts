import { loadPdf, pageCountToProcess } from "./pdf-read";

type TextItemLike = { str?: string };

/** Extracts text per page and wraps each page under its own Markdown heading. */
export async function pdfToMarkdown(file: File): Promise<string> {
  const pdf = await loadPdf(file);
  const pageCount = pageCountToProcess(pdf);
  const sections: string[] = [];

  for (let i = 1; i <= pageCount; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const text = content.items.map((item) => (item as TextItemLike).str ?? "").join(" ").replace(/\s+/g, " ").trim();
    sections.push(`## Page ${i}\n\n${text || "*(no extractable text on this page)*"}`);
  }

  return sections.join("\n\n");
}
