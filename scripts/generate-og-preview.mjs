import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import puppeteer from 'puppeteer';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const TEMPLATE_PATH = path.join(__dirname, 'og-template.html');
const SOURCE_DIR =
  process.env.STACEY_RICH_LINK_DIR ||
  '/Users/boyka777/Documents/AI AGENCY/FREE CLIENTS/Stacey M Aesthetics/Stacey Website/Stacey Rich link';
const OUTPUT_DIR = path.join(ROOT, 'public', 'assets');
const OUTPUT_FILE = path.join(OUTPUT_DIR, 'og-preview.png');

function resolveExecutablePath() {
  if (
    process.env.PUPPETEER_EXECUTABLE_PATH &&
    fs.existsSync(process.env.PUPPETEER_EXECUTABLE_PATH)
  ) {
    return process.env.PUPPETEER_EXECUTABLE_PATH;
  }

  const cacheDir = path.join(os.homedir(), '.cache', 'puppeteer', 'chrome');
  if (fs.existsSync(cacheDir)) {
    const versions = fs.readdirSync(cacheDir).sort().reverse();
    for (const ver of versions) {
      const macArmBin = path.join(
        cacheDir,
        ver,
        'chrome-mac-arm64',
        'Google Chrome for Testing.app',
        'Contents',
        'MacOS',
        'Google Chrome for Testing'
      );
      if (fs.existsSync(macArmBin)) return macArmBin;
    }
  }

  const systemChrome =
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  if (fs.existsSync(systemChrome)) return systemChrome;
  return undefined;
}

async function main() {
  const imageUrls = {};
  for (const n of [1, 2, 3, 4, 5]) {
    const filePath = path.join(SOURCE_DIR, `${n}.png`);
    if (!fs.existsSync(filePath)) {
      throw new Error(`Missing source image: ${filePath}`);
    }
    imageUrls[`img-${n}`] = pathToFileURL(filePath).href;
  }

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const browser = await puppeteer.launch({
    headless: true,
    executablePath: resolveExecutablePath(),
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--allow-file-access-from-files',
    ],
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({
      width: 1200,
      height: 630,
      deviceScaleFactor: 2,
    });

    await page.goto(pathToFileURL(TEMPLATE_PATH).href, {
      waitUntil: 'networkidle0',
    });

    await page.evaluate(async (urls) => {
      for (const [id, href] of Object.entries(urls)) {
        const el = document.getElementById(id);
        if (el && el.src !== href) el.src = href;
      }
      const imgs = Array.from(document.querySelectorAll('img'));
      await Promise.all(
        imgs.map((img) =>
          img.complete && img.naturalWidth > 0
            ? img.decode().catch(() => {})
            : new Promise((resolve, reject) => {
                img.onload = () => img.decode().then(resolve, resolve);
                img.onerror = () =>
                  reject(new Error(`Failed to load ${img.src}`));
              })
        )
      );
    }, imageUrls);

    await page.screenshot({
      path: OUTPUT_FILE,
      type: 'png',
      clip: { x: 0, y: 0, width: 1200, height: 630 },
      captureBeyondViewport: false,
    });

    const stats = fs.statSync(OUTPUT_FILE);
    console.log(
      `Saved ${OUTPUT_FILE} (${(stats.size / 1024).toFixed(1)} KB)`
    );
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

