export class OcrError extends Error {}

/** Extracts text from an image using Tesseract.js, entirely client-side. */
export async function imageToText(
  file: File,
  onProgress?: (percent: number) => void,
): Promise<string> {
  const { createWorker } = await import("tesseract.js");
  const worker = await createWorker("eng", 1, {
    logger: (m) => {
      if (m.status === "recognizing text" && onProgress) {
        onProgress(Math.round(m.progress * 100));
      }
    },
  });
  try {
    const { data } = await worker.recognize(file);
    const text = data.text.trim();
    if (!text) {
      throw new OcrError("No text could be found in this image.");
    }
    return text;
  } catch (err) {
    if (err instanceof OcrError) throw err;
    throw new OcrError("This image could not be processed. Try a clearer image.");
  } finally {
    await worker.terminate();
  }
}
