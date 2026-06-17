// Screenshot a localhost URL with Puppeteer.
// Usage: node screenshot.mjs <url> [label]
// Saves to ./temporary screenshots/screenshot-N.png (or screenshot-N-label.png)
import puppeteer from "puppeteer";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, "temporary screenshots");

const url = process.argv[2];
const label = process.argv[3];

if (!url) {
  console.error("Usage: node screenshot.mjs <url> [label]");
  process.exit(1);
}

if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

function nextScreenshotNumber() {
  const existing = fs.readdirSync(OUT_DIR).filter((f) => /^screenshot-\d+/.test(f));
  const nums = existing.map((f) => Number(f.match(/^screenshot-(\d+)/)[1]));
  return (nums.length ? Math.max(...nums) : 0) + 1;
}

const n = nextScreenshotNumber();
const fileName = label ? `screenshot-${n}-${label}.png` : `screenshot-${n}.png`;
const outPath = path.join(OUT_DIR, fileName);

const browser = await puppeteer.launch();
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(url, { waitUntil: "networkidle0" });

  // Walk the full page before capturing so scroll-triggered reveals
  // (IntersectionObserver-based fade-ins, etc.) have already fired.
  // The delay between steps matters: too fast and Chrome never gets a frame
  // to evaluate intersection while an element is in view.
  await page.evaluate(async () => {
    const step = 300;
    const delay = 150;
    await new Promise((resolve) => {
      let total = 0;
      const timer = setInterval(() => {
        window.scrollBy(0, step);
        total += step;
        if (total >= document.body.scrollHeight) {
          clearInterval(timer);
          resolve();
        }
      }, delay);
    });
  });
  await new Promise((r) => setTimeout(r, 500));
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, 500));

  await page.screenshot({ path: outPath, fullPage: true });
  console.log(`Saved screenshot to ${outPath}`);
} finally {
  await browser.close();
}