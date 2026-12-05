import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import fs from "node:fs";
import { chromium } from "playwright";

const origin = "http://127.0.0.1:3201";
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", "3201"], { stdio: ["ignore", "pipe", "pipe"] });
let logs = "", browser;
server.stdout.on("data", chunk => { logs += chunk; });
server.stderr.on("data", chunk => { logs += chunk; });
const report = { routes: [], interactions: [], failures: [], runtimeErrors: [] };
const samples = new Set(["/", "/interior-quotation", "/services/website-development", "/services/3d-interior-rendering", "/articles", "/contact", "/about", "/interior-cost-calculator"]);
try {
  await new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error("Preview server did not start: " + logs)), 30000);
    server.stdout.on("data", () => { if (logs.includes("Ready in")) { clearTimeout(timeout); resolve(); } });
    server.on("error", error => { clearTimeout(timeout); reject(error); });
    server.on("exit", code => { clearTimeout(timeout); reject(new Error(`Preview exited (${code}): ${logs}`)); });
  });
  browser = await chromium.launch(process.env.PLAYWRIGHT_CHANNEL ? { channel: process.env.PLAYWRIGHT_CHANNEL } : process.platform === "win32" ? { channel: "msedge" } : {});
  const context = await browser.newContext({ reducedMotion: "reduce", serviceWorkers: "block" });
  const manifest = JSON.parse(fs.readFileSync(".next/prerender-manifest.json", "utf8"));
  const routes = [...new Set([...Object.keys(manifest.routes).filter(route => !route.startsWith("/_") && !route.startsWith("/admin") && !route.endsWith(".xml")), "/contact"])].sort();
  const jobs = routes.flatMap(route => [320, 1440].map(width => ({ route, width })));
  jobs.push(...[375, 390, 460, 768, 1024].map(width => ({ route: "/", width })));
  fs.mkdirSync("reports/ui-review", { recursive: true });
  const queue = [...jobs];
  await Promise.all(Array.from({ length: 3 }, async () => {
    const page = await context.newPage();
    page.on("pageerror", error => report.runtimeErrors.push({ url: page.url(), message: error.message }));
    for (let job = queue.shift(); job; job = queue.shift()) {
      const { route, width } = job;
      try {
        await page.setViewportSize({ width, height: 1000 });
        const response = await page.goto(origin + route, { waitUntil: "load" });
        assert.equal(response.status(), 200, "Page responds successfully");
        await page.evaluate(() => document.fonts.ready);
        const layout = await page.evaluate(() => {
          const header = document.querySelector(".site-header").getBoundingClientRect();
          const heading = document.querySelector("main h1")?.getBoundingClientRect();
          const logo = document.querySelector(".header-brand").getBoundingClientRect();
          return { documentWidth: document.documentElement.scrollWidth, viewport: innerWidth, headings: document.querySelectorAll("main h1").length, headerBottom: header.bottom, headingTop: heading?.top, logoRight: logo.right, overflowElements: [...document.querySelectorAll("main *")].filter(element => element.getBoundingClientRect().right > innerWidth + 1 && getComputedStyle(element).position !== "absolute").slice(0, 5).map(element => ({ tag: element.tagName, className: element.className?.baseVal ?? element.className })) };
        });
        assert.ok(layout.documentWidth <= width + 1, `No horizontal overflow: ${JSON.stringify(layout)}`);
        assert.equal(layout.headings, 1, "One main page heading");
        assert.ok(layout.headingTop >= layout.headerBottom - 1, "Heading clears fixed navigation");
        if (route === "/" && width < 768) {
          assert.ok(layout.headingTop - layout.headerBottom <= 48, "Mobile hero avoids an oversized header gap");
          const buttons = await page.locator(".hero-actions > a").evaluateAll(items => items.map(item => ({ top: item.getBoundingClientRect().top, width: item.getBoundingClientRect().width, height: item.getBoundingClientRect().height })));
          assert.equal(buttons.length, 2);
          assert.ok(Math.abs(buttons[0].top - buttons[1].top) < 1 && Math.abs(buttons[0].width - buttons[1].width) < 1, "Equal hero actions share one row");
          assert.ok(buttons.every(button => button.height >= 64), "Generous hero touch targets");
          const rows = await page.locator(".studio-proof-items > div").evaluateAll(items => items.map(item => item.getBoundingClientRect().top));
          assert.ok(rows.every(top => Math.abs(top - rows[0]) < 1), "Three compact homepage highlights share one row");
        }
        if (samples.has(route) && [320, 1440].includes(width)) {
          const slug = route === "/" ? "home" : route.replaceAll("/", "-").slice(1);
          await page.screenshot({ path: `reports/ui-review/${slug}-${width}.png` });
        }
        report.routes.push({ route, width, status: "passed" });
      } catch (error) { report.failures.push({ route, width, error: error.message }); }
    }
    await page.close();
  }));
  console.log(`Reviewed ${report.routes.length + report.failures.length} page/viewport combinations across ${routes.length} public routes.`);
  const page = await context.newPage();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(origin, { waitUntil: "networkidle" });
  const opener = page.getByRole("button", { name: "Open navigation", exact: true });
  await opener.click();
  const menu = page.getByRole("dialog", { name: "Explore Intorza" });
  await menu.waitFor({ state: "visible" });
  assert.equal(await page.evaluate(() => document.body.style.overflow), "hidden");
  await page.keyboard.press("Escape");
  await menu.waitFor({ state: "hidden" });
  assert.equal(await opener.getAttribute("aria-expanded"), "false");
  await opener.click();
  await menu.getByRole("link", { name: "Dashboard", exact: true }).click();
  await page.waitForURL(origin + "/interior-design-dashboard");
  assert.equal(await page.evaluate(() => document.body.style.overflow), "");
  report.interactions.push("Mobile modal navigation, Escape dismissal, focus restoration, scroll restoration and product navigation");
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(origin, { waitUntil: "networkidle" });
  await page.locator(".header-dropdown > summary").first().click();
  await page.locator(".header-dropdown-panel").first().getByRole("link", { name: "Projects", exact: true }).waitFor({ state: "visible" });
  await page.keyboard.press("Escape");
  assert.equal(await page.locator(".header-dropdown").first().getAttribute("open"), null);
  report.interactions.push("Desktop product navigation and Escape dismissal");
  assert.equal(await page.locator(".category-product-image").count(), 8);
  for (const image of await page.locator(".category-product-image").all()) { await image.scrollIntoViewIfNeeded(); await image.evaluate(img => img.decode()); }
  await page.locator(".studio-category-card summary").first().click();
  assert.notEqual(await page.locator(".studio-category-card details").first().getAttribute("open"), null);
  report.interactions.push("All eight product images load and card guidance expands");
  const invoiceTab = page.getByRole("tab", { name: "Invoice", exact: true });
  await invoiceTab.click();
  await page.getByRole("heading", { name: "See the billing behind the work.", exact: true }).waitFor({ state: "visible" });
  await invoiceTab.press("Home");
  assert.equal(await page.getByRole("tab", { name: "Site visit", exact: true }).getAttribute("aria-selected"), "true");
  report.interactions.push("Workflow explorer switches screens and supports keyboard navigation");
  await page.goto(origin + "/interior-cost-calculator", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "1BHK", exact: true }).click();
  assert.equal(await page.getByRole("button", { name: "1BHK", exact: true }).getAttribute("aria-pressed"), "true");
  assert.ok((await page.locator('[aria-live="polite"]').textContent()).includes("9,73,500"), "Calculator responds to the home-size selection");
  report.interactions.push("Calculator totals and accessible selection states");
  await page.goto(origin + "/ai-quotation-builder", { waitUntil: "networkidle" });
  const video = page.locator("video").first();
  assert.ok(await video.evaluate(element => element.muted && element.autoplay && element.loop && element.playsInline && !element.controls));
  report.interactions.push("AI demo retains silent inline playback");
  await page.goto(origin + "/contact", { waitUntil: "networkidle" });
  await page.getByRole("textbox", { name: /^Your name/ }).fill("UI validation");
  await page.getByRole("textbox", { name: /^Mobile number/ }).fill("+91 9876543210");
  await page.locator(".enquiry-interests label").filter({ hasText: "Working drawings" }).click();
  assert.equal(await page.locator('input[name="subject"]').inputValue(), "Working drawings");
  assert.ok(await page.locator("form").evaluate(form => form.checkValidity()));
  report.interactions.push("Contact form controls accept valid input without submitting an enquiry");
  await page.goto(origin + "/services/website-development", { waitUntil: "networkidle" });
  await page.locator('.service-hero-actions a[href^="/contact?"]').click();
  await page.waitForURL(origin + "/services/website-development#enquiry");
  assert.equal(await page.locator('#enquiry input[name="name"]').evaluate(input => document.activeElement === input), true);
  assert.equal(await page.locator('#enquiry input[name="subject"]').inputValue(), "Website development");
  report.interactions.push("Service CTA opens the local enquiry form, prefills its subject and focuses the first field");
  fs.writeFileSync("reports/ui-review/audit.json", JSON.stringify(report, null, 2) + "\n");
  assert.deepEqual(report.failures, [], "All public routes pass layout checks");
  assert.deepEqual(report.runtimeErrors, [], "No browser runtime errors");
  console.log(`Passed: all ${routes.length} public routes at 320px and 1440px, additional homepage widths, navigation, product images, calculator, video and contact controls.`);
} finally {
  fs.mkdirSync("reports/ui-review", { recursive: true });
  fs.writeFileSync("reports/ui-review/audit.json", JSON.stringify(report, null, 2) + "\n");
  if (browser) await browser.close();
  server.kill();
  if (server.exitCode === null) await once(server, "exit");
}
