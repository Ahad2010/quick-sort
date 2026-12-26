import { describe, expect, it } from "vitest";
import * as XLSX from "xlsx";
import { Document, Packer, Paragraph, Table, TableCell, TableRow, TextRun, HeadingLevel } from "docx";
import { PDFDocument } from "pdf-lib";
import { excelSheetsToPdf, readExcelSheets } from "@/engines/pdf/excel-to-pdf";
import { readWordDocument, wordDocumentToPdf } from "@/engines/pdf/word-to-pdf";
import { compareTexts, MAX_DIFF_LINES, unifiedPatch } from "@/engines/text/diff";
import { packIco } from "@/engines/image/to-ico";
import { webManifest } from "@/engines/image/favicon";

const file = (bytes: BlobPart | Uint8Array, name: string) => new File([bytes as BlobPart], name);
const pdfOf = async (blob: Blob) => PDFDocument.load(await blob.arrayBuffer());

function workbook(sheets: Record<string, unknown[][]>, hidden: string[] = []) {
  const book = XLSX.utils.book_new();
  for (const [name, rows] of Object.entries(sheets)) {
    XLSX.utils.book_append_sheet(book, XLSX.utils.aoa_to_sheet(rows), name);
  }
  book.Workbook = { Sheets: Object.keys(sheets).map((name) => ({ Hidden: hidden.includes(name) ? 1 : 0 })) };
  return file(XLSX.write(book, { type: "array", bookType: "xlsx" }), "book.xlsx");
}

describe("Excel to PDF", () => {
  const options = { orientation: "auto", headerRow: true, sheetNames: true } as const;

  it("reads visible sheets as shown text and right-aligns numbers", async () => {
    const sheets = await readExcelSheets(
      workbook({ Orders: [["ID", "Qty"], ["00420", 3], ["", ""]], Secret: [["x"]], Blank: [] }, ["Secret"]),
    );
    expect(sheets.map((sheet) => sheet.name)).toEqual(["Orders"]);
    expect(sheets[0].rows).toHaveLength(2);
    expect(sheets[0].rows[1][0]).toMatchObject({ runs: [{ text: "00420" }], alignRight: false });
    expect(sheets[0].rows[1][1].alignRight).toBe(true);
  });

  it("starts each sheet on a new page and flows long sheets", async () => {
    const long = Array.from({ length: 150 }, (_, i) => [`row ${i}`, i]);
    const result = await excelSheetsToPdf(await readExcelSheets(workbook({ A: long, B: [["b"]] })), options);
    expect(result.pages).toBeGreaterThan(3);
    expect((await pdfOf(result.blob)).getPageCount()).toBe(result.pages);
    expect(result.unsupportedCharacters).toBe(0);
  });

  it("counts characters the PDF fonts cannot show", async () => {
    const result = await excelSheetsToPdf(await readExcelSheets(workbook({ A: [["اردو", "“ok” €"]] })), options);
    expect(result.unsupportedCharacters).toBe(4);
  });

  it("rejects a renamed CSV, an empty workbook and a too-long one", async () => {
    await expect(readExcelSheets(file("a,b\n1,2", "fake.xlsx"))).rejects.toThrow("isn't an Excel workbook");
    await expect(readExcelSheets(workbook({ A: [] }))).rejects.toThrow("no visible data");
    const huge = Array.from({ length: 12_000 }, (_, i) => [i]);
    await expect(excelSheetsToPdf(await readExcelSheets(workbook({ A: huge })), options)).rejects.toThrow("200 pages");
  }, 60_000);
});

describe("Word to PDF", () => {
  async function docx() {
    const doc = new Document({
      sections: [
        {
          children: [
            new Paragraph({ text: "Title", heading: HeadingLevel.HEADING_1 }),
            new Paragraph({ children: [new TextRun({ text: "Bold words", bold: true })] }),
            new Paragraph({ text: "An item", bullet: { level: 0 } }),
            new Table({ rows: [new TableRow({ children: [new TableCell({ children: [new Paragraph("Cell")] })] })] }),
          ],
        },
      ],
    });
    return file(new Uint8Array(await Packer.toBuffer(doc)), "a.docx");
  }

  it("keeps headings, bold text, lists and tables", async () => {
    const document = await readWordDocument(await docx());
    expect(document.blocks.map((block) => block.type)).toEqual(["heading", "paragraph", "list-item", "table"]);
    expect(document.blocks[1]).toMatchObject({ runs: [{ text: "Bold words", bold: true }] });
    const result = await wordDocumentToPdf(document);
    expect((await pdfOf(result.blob)).getPageCount()).toBe(1);
  });

  it("rejects wrong, old and damaged files", async () => {
    await expect(readWordDocument(file("hello", "a.docx"))).rejects.toThrow("isn't a Word document");
    await expect(readWordDocument(file(new Uint8Array([0xd0, 0xcf, 0x11, 0xe0]), "a.doc"))).rejects.toThrow(".docx");
    await expect(readWordDocument(file("PK broken", "a.docx"))).rejects.toThrow("could not be read");
  });
});

describe("Text diff", () => {
  const options = { ignoreCase: false, ignoreWhitespace: false };

  it("finds edited, added and removed lines with the changed words", () => {
    const result = compareTexts("a\nbudget 4000\nold\nz", "a\nbudget 4500\nz\nnew", options);
    expect(result).toMatchObject({ changed: 1, removed: 1, added: 1 });
    const edited = result.rows.find((row) => row.kind === "changed")!;
    expect(edited.right!.parts.filter((part) => part.changed).map((part) => part.text)).toEqual(["4500"]);
    expect(edited.right!.line).toBe(2);
  });

  it("can ignore capitals and extra spaces", () => {
    expect(compareTexts("Hello   World", "hello world", options).changed).toBe(1);
    const relaxed = compareTexts("Hello   World", "hello world", { ignoreCase: true, ignoreWhitespace: true });
    expect(relaxed).toMatchObject({ changed: 0, added: 0, removed: 0 });
  });

  it("handles empty sides, Windows line endings and the line limit", () => {
    expect(compareTexts("", "a\nb", options).added).toBe(2);
    expect(compareTexts("a\r\nb\r\n", "a\nb", options).rows.every((row) => row.kind === "same")).toBe(true);
    expect(() => compareTexts("x\n".repeat(MAX_DIFF_LINES + 1), "", options)).toThrow("lines");
    expect(unifiedPatch("a\n", "b\n")).toContain("-a\n+b");
  });
});

describe("Favicon files", () => {
  it("packs PNGs into an ICO directory", async () => {
    const bytes = new DataView(await packIco([new Uint8Array(10), new Uint8Array(20)], [16, 32]).arrayBuffer());
    expect(bytes.getUint16(2, true)).toBe(1);
    expect(bytes.getUint16(4, true)).toBe(2);
    expect(bytes.getUint8(6 + 16)).toBe(32);
    expect(bytes.getUint32(6 + 16 + 12, true)).toBe(6 + 32 + 10);
  });

  it("writes a manifest that names the site and both Android icons", () => {
    const manifest = JSON.parse(webManifest("My shop"));
    expect(manifest.name).toBe("My shop");
    expect(manifest.icons.map((icon: { sizes: string }) => icon.sizes)).toEqual(["192x192", "512x512"]);
  });
});
