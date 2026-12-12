import path from "node:path";
import fs from "node:fs";
import os from "node:os";
import { test, expect } from "@playwright/test";
import sharp from "sharp";

const FIXTURES = path.join(__dirname, "fixtures");

const CASES = [
  { slug: "jpg-to-png", input: "sample.jpg", outputFormat: "png" },
  { slug: "png-to-jpg", input: "sample.png", outputFormat: "jpeg" },
  { slug: "jpg-to-webp", input: "sample.jpg", outputFormat: "webp" },
] as const;

for (const { slug, input, outputFormat } of CASES) {
  test(`${slug}: converts a real sample file and the download is a real ${outputFormat}`, async ({
    page,
  }) => {
    await page.goto(`/${slug}/`);

    const fileInput = page.locator('input[type="file"]');
    await fileInput.setInputFiles(path.join(FIXTURES, input));

    const convertButton = page.getByRole("button", { name: /^Convert \d+ file/ });
    await expect(convertButton).toBeEnabled();
    await convertButton.click();

    const downloadLink = page.getByRole("link", { name: /^Download/ });
    await expect(downloadLink).toBeVisible({ timeout: 15000 });

    const [download] = await Promise.all([
      page.waitForEvent("download"),
      downloadLink.click(),
    ]);

    const savePath = path.join(os.tmpdir(), `quicksort-e2e-${slug}-${Date.now()}`);
    await download.saveAs(savePath);

    const metadata = await sharp(savePath).metadata();
    expect(metadata.format).toBe(outputFormat);
    expect(metadata.width).toBe(120);
    expect(metadata.height).toBe(80);
    if (outputFormat === "jpeg") {
      expect(metadata.hasAlpha).toBe(false);
    }

    try {
      fs.unlinkSync(savePath);
    } catch {
      // Windows can briefly hold a lock on the file sharp just read; it's a
      // temp file, so a failed cleanup here isn't worth failing the test over.
    }
  });

  test(`${slug}: rejects a file that isn't the expected format`, async ({ page }) => {
    await page.goto(`/${slug}/`);

    const fileInput = page.locator('input[type="file"]');
    await fileInput.setInputFiles(path.join(FIXTURES, "not-an-image.txt"));

    await expect(page.getByText(/isn't a .* file/i)).toBeVisible();
    await expect(page.getByRole("button", { name: /^Convert/ })).toBeDisabled();
  });
}
