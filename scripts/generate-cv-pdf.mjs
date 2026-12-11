import { chromium } from "playwright";
import assert from "node:assert/strict";

const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
  const response = await page.goto("http://127.0.0.1:4173/cv.html", { waitUntil: "networkidle" });
  assert.equal(response?.status(), 200, "CV page must load before PDF generation");
  await page.emulateMedia({ media: "print" });
  await page.pdf({
    path: "cv.pdf",
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true,
    displayHeaderFooter: false,
    margin: { top: "10mm", right: "10mm", bottom: "10mm", left: "10mm" }
  });
  console.log("Generated cv.pdf from the current print stylesheet.");
} finally {
  await browser.close();
}
