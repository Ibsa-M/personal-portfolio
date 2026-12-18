// Automated responsive & typing check script (not required for Vercel deploy).
// Usage: npm i -D playwright && node tools/check-responsive.mjs
import { createRequire } from "node:module";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const require = createRequire(import.meta.url);
let chromium;
try {
  ({ chromium } = require("playwright"));
} catch {
  try {
    ({ chromium } = require("playwright-core"));
  } catch {
    console.error("Playwright is not installed. Run: npm install --no-save playwright");
    process.exit(2);
  }
}

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "tools", "out");
fs.mkdirSync(OUT_DIR, { recursive: true });

const WIDTHS = [320, 360, 390, 414, 600, 768, 820, 900, 1024, 1180, 1280, 1440, 1920];
const SCREENSHOT_WIDTHS = new Set([360, 768, 1280, 1920]);
const PAGES = [
  "index.html",
  "projects/weha-health.html",
  "projects/flyrank-billing.html",
  "projects/ccts.html"
];

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".pdf": "application/pdf"
};

const server = http.createServer((req, res) => {
  const urlPath = (req.url || "/").split("?")[0];
  const rel = urlPath === "/" ? "index.html" : urlPath.replace(/^\/+/, "");
  const filePath = path.join(ROOT, rel);
  if (!filePath.startsWith(ROOT) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404);
    res.end("Not found");
    return;
  }
  const ext = path.extname(filePath);
  res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((resolve) => server.listen(4179, "127.0.0.1", resolve));

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined
});
let failures = 0;

try {
  for (const pageRel of PAGES) {
    const page = await browser.newPage();
    await page.goto(`http://127.0.0.1:4179/${pageRel}`, { waitUntil: "networkidle" });

    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 844 });
      await page.waitForTimeout(120);
      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth
      }));
      const ok = overflow.scrollWidth <= overflow.innerWidth;
      if (!ok) {
        failures += 1;
        console.error(`FAIL ${pageRel} @ ${width}px: scrollWidth=${overflow.scrollWidth} > innerWidth=${overflow.innerWidth}`);
      } else {
        console.log(`PASS ${pageRel} @ ${width}px (${overflow.scrollWidth}/${overflow.innerWidth})`);
      }

      if (pageRel === "index.html" && SCREENSHOT_WIDTHS.has(width)) {
        await page.screenshot({ path: path.join(OUT_DIR, `home-${width}.png`), fullPage: false });
      }
    }

    if (pageRel === "index.html") {
      // Test typing animation + motion toggle + reduced motion
      await page.setViewportSize({ width: 1280, height: 844 });
      const t1 = await page.textContent("#typing-text");
      await page.waitForTimeout(2100);
      const t2 = await page.textContent("#typing-text");
      console.log(`Typing check (motion=on): "${t1}" -> "${t2}"`);

      await page.click("#motion-toggle");
      const pausedText = await page.textContent("#typing-text");
      const motionAttr = await page.getAttribute("html", "data-motion");
      console.log(`Motion paused: data-motion=${motionAttr}, text="${pausedText}"`);
      if (motionAttr !== "off" || pausedText !== "Backend Developer (Node.js & FastAPI)") {
        failures += 1;
        console.error("FAIL motion-toggle pause did not restore static first phrase");
      }

      // Re-enable animations and verify typing resumes
      await page.click("#motion-toggle");
      await page.waitForTimeout(2100);
      const resumedText = await page.textContent("#typing-text");
      console.log(`Motion resumed: text="${resumedText}"`);
      if (resumedText === "Backend Developer (Node.js & FastAPI)") {
        failures += 1;
        console.error("FAIL typing did not resume after clicking Play animations");
      }

      // Hamburger: open at 360px, close with Escape, open and resize to 1280px
      await page.setViewportSize({ width: 360, height: 844 });
      await page.click("#menu-toggle");
      let isOpen = await page.evaluate(() => document.getElementById("nav-links").classList.contains("open"));
      if (!isOpen) { failures += 1; console.error("FAIL hamburger did not open at 360px"); }
      await page.keyboard.press("Escape");
      isOpen = await page.evaluate(() => document.getElementById("nav-links").classList.contains("open"));
      if (isOpen) { failures += 1; console.error("FAIL hamburger did not close on Escape"); }
      await page.click("#menu-toggle");
      await page.setViewportSize({ width: 1280, height: 844 });
      await page.waitForTimeout(100);
      isOpen = await page.evaluate(() => document.getElementById("nav-links").classList.contains("open"));
      if (isOpen) { failures += 1; console.error("FAIL hamburger did not close on resize to 1280px"); }
      console.log("PASS hamburger open/Escape/resize-close");

      // Emulate prefers-reduced-motion: reduce (default static, override with Play animations)
      const rmPage = await browser.newPage({ reducedMotion: "reduce" });
      await rmPage.goto("http://127.0.0.1:4179/index.html", { waitUntil: "networkidle" });
      const rmDefaultMotion = await rmPage.getAttribute("html", "data-motion");
      const rmText1 = await rmPage.textContent("#typing-text");
      await rmPage.waitForTimeout(2100);
      const rmText2 = await rmPage.textContent("#typing-text");
      console.log(`Reduced-motion default: data-motion=${rmDefaultMotion}, text="${rmText1}" -> "${rmText2}"`);
      if (rmDefaultMotion !== "off" || rmText1 !== rmText2) {
        failures += 1;
        console.error("FAIL reduced-motion default did not stay static");
      }
      await rmPage.click("#motion-toggle");
      await rmPage.waitForTimeout(2100);
      const rmOverrideText = await rmPage.textContent("#typing-text");
      console.log(`Reduced-motion override (Play animations): text="${rmOverrideText}"`);
      if (rmOverrideText === "Backend Developer (Node.js & FastAPI)") {
        failures += 1;
        console.error("FAIL Play animations did not override OS reduced-motion");
      }
      await rmPage.close();
    }
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}

if (failures > 0) {
  process.exit(1);
}
