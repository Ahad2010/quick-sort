/** Arbitrary UTF-8 text <-> base64, not files - see engines/image/convert.ts for image-to-base64. */

export function encodeBase64Text(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = "";
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary);
}

export function decodeBase64Text(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return "";
  let binary: string;
  try {
    binary = atob(trimmed);
  } catch {
    throw new Error("That doesn't look like valid base64 - check for missing characters or extra text.");
  }
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    throw new Error("That decodes to bytes that aren't valid UTF-8 text.");
  }
}
