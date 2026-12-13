import { Document, Packer, Paragraph } from "docx";

export async function textToWord(text: string): Promise<Blob> {
  const trimmed = text.trim();
  if (!trimmed) throw new Error("Paste or upload some text first.");

  const paragraphs = trimmed
    .split(/\n{2,}/)
    .map((block) => new Paragraph({ text: block.replace(/\s*\n\s*/g, " ").trim() }));

  const doc = new Document({
    sections: [{ children: paragraphs }],
  });

  return Packer.toBlob(doc);
}
