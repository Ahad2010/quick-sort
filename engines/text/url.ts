/** Percent-encoding for arbitrary text (encodeURIComponent/decodeURIComponent). */

export function encodeUrlText(input: string): string {
  return encodeURIComponent(input);
}

export function decodeUrlText(input: string): string {
  try {
    return decodeURIComponent(input);
  } catch {
    throw new Error("That doesn't look like valid percent-encoded text - check for a stray % sign.");
  }
}
