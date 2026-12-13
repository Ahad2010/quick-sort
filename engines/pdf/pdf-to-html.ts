import { loadPdf, pageCountToProcess } from "./pdf-read";

type TextItemLike = { str?: string };

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Extracts text per page and wraps each page in a simple HTML document - readable content, not a visual copy. */
export async function pdfToHtml(file: File): Promise<string> {
  const pdf = await loadPdf(file);
  const pageCount = pageCountToProcess(pdf);
  const sections: string[] = [];

  for (let i = 1; i <= pageCount; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const text = content.items.map((item) => (item as TextItemLike).str ?? "").join(" ").replace(/\s+/g, " ").trim();
    sections.push(`  <section>\n    <h2>Page ${i}</h2>\n    <p>${escapeHtml(text) || "(no extractable text on this page)"}</p>\n  </section>`);
  }

  return `<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <title>Converted PDF</title>\n</head>\n<body>\n${sections.join("\n")}\n</body>\n</html>\n`;
}
