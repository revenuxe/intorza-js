import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdirSync } from "node:fs";
import { setTimeout as delay } from "node:timers/promises";
import { chromium } from "playwright";

const origin = "http://127.0.0.1:3204";
const server = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", "3204"],
  { stdio: ["ignore", "pipe", "pipe"] },
);
let logs = "";
let browser;
server.stdout.on("data", (chunk) => {
  logs += chunk;
});
server.stderr.on("data", (chunk) => {
  logs += chunk;
});

try {
  for (let attempt = 0; attempt < 100 && !logs.includes("Ready in"); attempt++) {
    if (server.exitCode !== null) break;
    await delay(100);
  }
  assert.ok(logs.includes("Ready in"), logs);
  browser = await chromium.launch({
    headless: true,
    ...(process.env.PLAYWRIGHT_CHANNEL
      ? { channel: process.env.PLAYWRIGHT_CHANNEL }
      : process.platform === "win32"
        ? { channel: "msedge" }
        : {}),
  });
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  mkdirSync("reports", { recursive: true });
  for (const width of [320, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    const response = await page.goto(origin + "/interior-quotation", { waitUntil: "networkidle" });
    assert.equal(response.status(), 200);
    await page.evaluate(() => document.fonts.ready);
    await page
      .getByRole("link", { name: "Compare Intorza with alternatives", exact: true })
      .click();
    assert.equal(new URL(page.url()).hash, "#compare-quotation-tools");
    const section = page.locator("#compare-quotation-tools");
    const panel = section.locator("#quotation-comparison-panel");
    for (const name of [
      "Houscade",
      "Pakka",
      "DzynFlow",
      "Decorics",
      "DecorFlow",
      "Inbecto",
      "Interioflow",
    ]) {
      await section.getByRole("button", { name, exact: true }).click();
      await panel.getByRole("heading", { name: `Intorza vs ${name}`, exact: true }).waitFor();
      assert.equal(await section.locator('button[aria-pressed="true"]').count(), 1);
      assert.equal(await panel.locator("tbody tr").count(), 6);
      assert.ok((await panel.getByRole("link").count()) >= 2, `${name}: sources available`);
      assert.ok(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
        `${name}: fits ${width}px`,
      );
      for (const button of await section.getByRole("button").all()) {
        const bounds = await button.boundingBox();
        assert.ok(bounds.height >= 44, "Usable touch target");
      }
    }
    const firstChoice = section.getByRole("button", { name: "Houscade", exact: true });
    await firstChoice.focus();
    await page.keyboard.press("Enter");
    await panel.getByRole("heading", { name: "Intorza vs Houscade", exact: true }).waitFor();
    const sources = section.locator("details");
    await sources.locator("summary").focus();
    await page.keyboard.press("Enter");
    assert.equal(await sources.getAttribute("open"), "");
    assert.equal(await sources.locator("article").count(), 7);
    await sources.locator("summary").click();
    assert.equal(await sources.getAttribute("open"), null);
    if (width === 390 || width === 1280)
      await section.screenshot({ path: `reports/quotation-comparison-${width}.png` });
  }
  assert.deepEqual(errors, [], "No browser runtime errors");
  console.log(
    "Passed: all 7 competitor selections at 4 viewport widths, sources, touch targets, keyboard operation, section navigation and browser runtime checks.",
  );
} finally {
  await browser?.close();
  const stopped = once(server, "exit");
  server.kill();
  await stopped;
}
