export class HtmlToImageError extends Error {}

/**
 * Renders HTML into a PNG by drawing it into an off-screen container and
 * capturing it with html2canvas - no server-side rendering involved.
 */
export async function htmlToImage(html: string, width = 1024): Promise<Blob> {
  if (!html.trim()) throw new HtmlToImageError("Paste some HTML first.");

  const html2canvas = (await import("html2canvas")).default;

  const container = document.createElement("div");
  container.style.position = "fixed";
  container.style.left = "-99999px";
  container.style.top = "0";
  container.style.width = `${width}px`;
  container.style.background = "#ffffff";
  container.style.padding = "24px";
  container.innerHTML = html;
  document.body.appendChild(container);

  try {
    const canvas = await html2canvas(container, { backgroundColor: "#ffffff", width });
    const blob: Blob | null = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    if (!blob) throw new HtmlToImageError("This HTML could not be rendered as an image.");
    return blob;
  } finally {
    document.body.removeChild(container);
  }
}
