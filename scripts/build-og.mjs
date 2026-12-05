// Renders the share image public/images/og.jpg (1200 x 630) from scripts/og.html,
// using the logo in src/assets/brand/, the portrait and the self-hosted fonts.
// Run it after the logo, palette or wording changes:
//   npm install --no-save puppeteer-core sharp
//   CHROME="C:/Program Files/Google/Chrome/Application/chrome.exe" node scripts/build-og.mjs
// Neither package is a project dependency; nothing here runs during `astro build`.
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME,
  headless: true,
  args: ['--allow-file-access-from-files'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
await page.goto(new URL('og.html', import.meta.url).href, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
const png = await page.screenshot({ type: 'png' });
await browser.close();
const out = fileURLToPath(new URL('../public/images/og.jpg', import.meta.url));
await writeFile(out, await sharp(png).jpeg({ quality: 86, mozjpeg: true }).toBuffer());
console.log('written', out);
