import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const output = "public-landing-evidence";
await mkdir(output, { recursive: true });
const browser = await chromium.launch();
try {
  for (const [name, viewport] of Object.entries({
    desktop: { width: 1440, height: 900 },
    mobile: { width: 390, height: 844 },
  })) {
    const page = await browser.newPage({ viewport, reducedMotion: "reduce" });
    const response = await page.goto("https://mbway.pro/", {
      waitUntil: "domcontentloaded",
    });
    assert.ok(response?.ok(), `Homepage pública: HTTP ${response?.status()}`);
    const hero = page.locator('[data-landing="design-003"]');
    await hero
      .getByRole("heading", { name: /Prepara o teu negócio/ })
      .waitFor();
    await hero.locator(".product-preview-shell").waitFor();
    await page.evaluate(() => document.fonts.ready);
    const background = await hero.evaluate(
      (element) => getComputedStyle(element).backgroundImage,
    );
    assert.match(
      background,
      /rgb\(8, 31, 42\)/,
      "A composição navy não foi aplicada",
    );
    const width = await page.evaluate(
      () => document.documentElement.scrollWidth,
    );
    assert.ok(width <= viewport.width, `Overflow em ${name}`);
    await page.screenshot({ path: `${output}/${name}.png`, fullPage: true });
    console.log(
      `::notice::Homepage DESIGN-003 renderizada em ${name}, ${new URL(page.url()).hostname}`,
    );
    await page.close();
  }
} finally {
  await browser.close();
}
