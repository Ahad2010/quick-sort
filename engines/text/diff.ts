import { createTwoFilesPatch, diffArrays, diffWordsWithSpace } from "diff";

export const MAX_DIFF_LINES = 10_000;

export type DiffPart = { text: string; changed: boolean };
export type DiffSide = { line: number; parts: DiffPart[] };
export type DiffRow = { kind: "same" | "added" | "removed" | "changed"; left?: DiffSide; right?: DiffSide };
export type DiffOptions = { ignoreCase: boolean; ignoreWhitespace: boolean };
export type DiffResult = { rows: DiffRow[]; added: number; removed: number; changed: number };

export class TextDiffError extends Error {}

const splitLines = (text: string) => (text === "" ? [] : text.replace(/\r\n?/g, "\n").replace(/\n$/, "").split("\n"));

/** Compares two texts line by line, then marks the words that differ inside changed lines. */
export function compareTexts(original: string, changed: string, options: DiffOptions): DiffResult {
  const a = splitLines(original);
  const b = splitLines(changed);
  if (a.length > MAX_DIFF_LINES || b.length > MAX_DIFF_LINES) {
    throw new TextDiffError(`Each side can have up to ${MAX_DIFF_LINES.toLocaleString("en-US")} lines.`);
  }

  const key = (line: string) => {
    let value = line;
    if (options.ignoreWhitespace) value = value.replace(/\s+/g, " ").trim();
    return options.ignoreCase ? value.toLowerCase() : value;
  };

  const parts = diffArrays(a, b, { comparator: (x, y) => key(x) === key(y) });
  const rows: DiffRow[] = [];
  const result = { added: 0, removed: 0, changed: 0 };
  let left = 0;
  let right = 0;
  let removed: number[] = [];
  let added: number[] = [];
  const whole = (text: string) => [{ text, changed: false }];

  // A removed block followed by an added block is shown as edited lines, pair by pair.
  const flush = () => {
    for (let i = 0; i < Math.max(removed.length, added.length); i++) {
      const l = removed[i];
      const r = added[i];
      if (l !== undefined && r !== undefined) {
        const words = diffWordsWithSpace(a[l], b[r], { ignoreCase: options.ignoreCase });
        rows.push({
          kind: "changed",
          left: { line: l + 1, parts: words.filter((w) => !w.added).map((w) => ({ text: w.value, changed: !!w.removed })) },
          right: { line: r + 1, parts: words.filter((w) => !w.removed).map((w) => ({ text: w.value, changed: !!w.added })) },
        });
        result.changed += 1;
      } else if (l !== undefined) {
        rows.push({ kind: "removed", left: { line: l + 1, parts: whole(a[l]) } });
        result.removed += 1;
      } else {
        rows.push({ kind: "added", right: { line: r + 1, parts: whole(b[r]) } });
        result.added += 1;
      }
    }
    removed = [];
    added = [];
  };

  for (const part of parts) {
    const count = part.value.length;
    if (part.removed) for (let i = 0; i < count; i++) removed.push(left++);
    else if (part.added) for (let i = 0; i < count; i++) added.push(right++);
    else {
      flush();
      for (let i = 0; i < count; i++) {
        rows.push({
          kind: "same",
          left: { line: left + 1, parts: whole(a[left]) },
          right: { line: right + 1, parts: whole(b[right]) },
        });
        left += 1;
        right += 1;
      }
    }
  }
  flush();
  return { rows, ...result };
}

/** A standard unified patch of the exact texts, for code review tools. */
export function unifiedPatch(original: string, changed: string): string {
  return createTwoFilesPatch("original.txt", "changed.txt", original, changed);
}
