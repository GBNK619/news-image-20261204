import { chromium } from "playwright-core";
import { fileURLToPath } from "node:url";
import path from "node:path";

const dir = path.dirname(fileURLToPath(import.meta.url));
const exe =
  process.env.CHROME_HEADLESS_SHELL ||
  "/home/hatch/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell";

const browser = await chromium.launch({ executablePath: exe, args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 1024, height: 1024 }, deviceScaleFactor: 1 });
await page.goto("file://" + path.join(dir, "page.html"));
await page.waitForTimeout(400);
await page.screenshot({ path: path.join(dir, "entry.png") });
await browser.close();
console.log("entry.png written");
