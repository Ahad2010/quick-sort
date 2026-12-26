import JSZip from "jszip";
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

describe("Fit to pages", () => {
  const options = { orientation: "auto", headerRow: true, sheetNames: true } as const;
  const rows = (count: number) => Array.from({ length: count }, (_, i) => [`row ${i}`, i]);

  it("shrinks content onto the asked number of pages", async () => {
    const sheets = await readExcelSheets(workbook({ A: rows(45), B: rows(3) }));
    const normal = await excelSheetsToPdf(sheets, options);
    const fitted = await excelSheetsToPdf(sheets, { ...options, fitPages: 1 });
    expect(normal.pages).toBeGreaterThan(1);
    expect(fitted).toMatchObject({ pages: 1, fitted: true });
    expect(fitted.scale).toBeLessThan(1);
  });

  it("says so when it cannot fit at a readable size", async () => {
    const result = await excelSheetsToPdf(await readExcelSheets(workbook({ A: rows(130) })), { ...options, fitPages: 1 });
    expect(result.fitted).toBe(false);
    expect(result.pages).toBeGreaterThan(1);
    // Not shrunk to the minimum when that would not save a page.
    expect(result.scale).toBeGreaterThan(0.6);
  }, 60_000);

  it("leaves short content at full size", async () => {
    const result = await excelSheetsToPdf(await readExcelSheets(workbook({ A: rows(3) })), { ...options, fitPages: 3 });
    expect(result).toMatchObject({ pages: 1, scale: 1, fitted: true });
  });
});

describe("Word to PDF", () => {
  it("keeps centred and right-aligned paragraphs", async () => {
    const doc = new Document({
      sections: [
        {
          children: [
            new Paragraph({ text: "Middle", heading: HeadingLevel.HEADING_1, alignment: "center" }),
            new Paragraph({ text: "Edge", alignment: "right" }),
            new Paragraph({ text: "Plain" }),
          ],
        },
      ],
    });
    const document = await readWordDocument(file(new Uint8Array(await Packer.toBuffer(doc)), "a.docx"));
    expect(document.blocks).toMatchObject([
      { type: "heading", align: "center", runs: [{ text: "Middle" }] },
      { type: "paragraph", align: "right", runs: [{ text: "Edge" }] },
      { type: "paragraph", runs: [{ text: "Plain" }] },
    ]);
    expect(document.blocks[2]).not.toHaveProperty("align");
  });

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

describe("Pictures in Excel", () => {
  it("reads a picture anchored on a sheet", async () => {
    const png = Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhWjF9QAAAABJRU5ErkJggg==",
      "base64",
    );
    const zip = await JSZip.loadAsync(workbook({ Shop: [["Item"], ["Shirt"]] }));
    const rel = (target: string) =>
      `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId9" Type="x" Target="${target}"/></Relationships>`;
    zip.file("xl/media/image1.png", png);
    zip.file("xl/worksheets/_rels/sheet1.xml.rels", rel("../drawings/drawing1.xml"));
    zip.file("xl/drawings/_rels/drawing1.xml.rels", rel("../media/image1.png"));
    zip.file(
      "xl/drawings/drawing1.xml",
      `<xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><xdr:twoCellAnchor><xdr:from><xdr:col>2</xdr:col><xdr:row>1</xdr:row></xdr:from><xdr:pic><xdr:blipFill><a:blip r:embed="rId9"/></xdr:blipFill></xdr:pic></xdr:twoCellAnchor></xdr:wsDr>`,
    );
    const sheets = await readExcelSheets(file(await zip.generateAsync({ type: "uint8array" }), "a.xlsx"));
    expect(sheets[0].pictures).toHaveLength(1);
    expect(sheets[0].pictures[0].mime).toBe("image/png");
  });
});
