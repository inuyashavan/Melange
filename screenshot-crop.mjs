// Crop screenshot — captures hero and footer at readable resolution
import puppeteer from "puppeteer";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, "temporary screenshots");
if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

const browser = await puppeteer.launch();
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto("http://localhost:3000", { waitUntil: "networkidle0" });
await new Promise(r => setTimeout(r, 600));

// Hero: top portion
await page.screenshot({ path: path.join(OUT_DIR, "crop-hero.png"), clip: { x: 200, y: 40, width: 1040, height: 560 } });

// Scroll the whole page to trigger reveal animations
await page.evaluate(async () => {
  const step = 300;
  const delay = 120;
  await new Promise(resolve => {
    let total = 0;
    const timer = setInterval(() => {
      window.scrollBy(0, step);
      total += step;
      if (total >= document.body.scrollHeight) { clearInterval(timer); resolve(); }
    }, delay);
  });
});
await new Promise(r => setTimeout(r, 600));

// Footer: screenshot the footer element directly
const footerEl = await page.$('footer');
await footerEl.screenshot({ path: path.join(OUT_DIR, "crop-footer.png") });

await browser.close();
console.log("done");
