/* Re-capture renders/ after editing screens.
 *
 *   cd VaseSign_figma_import_package
 *   npm i puppeteer-core
 *   # Chromium: set CHROME=/path/to/chrome (or install puppeteer)
 *   npx serve .            # in another shell — the script expects :3000 by default
 *   node scripts/capture.mjs
 *
 * Writes renders/png@2x (deviceScaleFactor 2, full page) and renders/png (1x),
 * plus renders/manifest.json. Mirrors the capture used to build this package.
 */
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(import.meta.dirname, '..');
const BASE = process.env.BASE_URL || 'http://127.0.0.1:3000';
const CHROME = process.env.CHROME || '/usr/bin/chromium';
const OUT = path.join(ROOT, 'renders');
const TMP = path.join(OUT, '.tmp');

// Screens whose canvas differs from their declared $preview.
const OVERRIDE = {
  Homepage: { w: 1440, h: 1000 },
  'DS · Index': { w: 1440, h: 1000 },
  'DS · Foundations': { w: 1440, h: 1000 },
  'DS · Components': { w: 1440, h: 1000 },
  'DS · Back office': { w: 1440, h: 1000 },
  'DS · API contract': { w: 1440, h: 1000 },
  'Bulk Signing v2': { w: 1280, h: 900 },
  'Compliance Certificate Template': { w: 900, h: 1200 },
  'Evidence Document Templates': { w: 900, h: 1200 },
  'Invoice Template': { w: 900, h: 1200 },
  'Statement of Accounts': { w: 900, h: 1200 },
  'VaseSign Consumer Feature Catalogue': { w: 900, h: 1100 },
  'Signature Setup v2': { w: 1280, h: 900 },
  'Signing Ceremony': { w: 1280, h: 900 },
  Timesheets: { w: 1280, h: 900 },
  'Mobile App Screens': { w: 1280, h: 900 },
  'Feature Catalogue': { w: 1280, h: 900 },
  'Documents v2': { w: 1280, h: 900 },
  'Signing Progress': { w: 1280, h: 900 },
  'Billing 360': { w: 1280, h: 900 },
  'Billing Admin': { w: 1280, h: 900 },
  'Document Detail v2': { w: 1440, h: 900 },
};

const slug = (s) => s.replace(/\.(dc\.html|html)$/, '').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase();

function canvas(file) {
  const name = file.replace(/\.dc\.html$/, '');
  if (OVERRIDE[name]) return OVERRIDE[name];
  const s = fs.readFileSync(path.join(ROOT, 'screens', file), 'utf8');
  const m = s.match(/data-props="([^"]*)"/);
  let w = 1280, h = 900;
  if (m) {
    try {
      const j = JSON.parse(m[1].replace(/&quot;/g, '"'));
      if (j.$preview) { w = j.$preview.width || w; h = j.$preview.height || h; }
    } catch { /* keep defaults */ }
  }
  return { w, h };
}

fs.rmSync(TMP, { recursive: true, force: true });
for (const d of ['png/screens', 'png/emails', 'png@2x/screens', 'png@2x/emails']) fs.mkdirSync(path.join(OUT, d), { recursive: true });

const browser = await puppeteer.launch({
  executablePath: CHROME,
  args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--force-color-profile=srgb'],
});
const manifest = [];

for (const f of fs.readdirSync(path.join(ROOT, 'screens')).filter((x) => x.endsWith('.dc.html')).sort()) {
  const { w, h } = canvas(f);
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 2 });
  await page.goto(`${BASE}/screens/${encodeURIComponent(f)}`, { waitUntil: 'networkidle2', timeout: 45000 });
  await new Promise((r) => setTimeout(r, 3200));
  await page.evaluate(() => document.fonts && document.fonts.ready).catch(() => {});
  const tall = await page.evaluate(() => document.documentElement.scrollHeight);
  const file = `screens/${slug(f)}.png`;
  await page.screenshot({ path: path.join(TMP, file), fullPage: true, captureBeyondViewport: true });
  manifest.push({ name: f.replace(/\.dc\.html$/, ''), kind: 'screen', file, importWidth: w, importHeight: h, renderedCssHeight: tall });
  await page.close();
}

for (const f of fs.readdirSync(path.join(ROOT, 'emails')).filter((x) => x.endsWith('.html')).sort()) {
  const page = await browser.newPage();
  await page.setViewport({ width: 600, height: 900, deviceScaleFactor: 2 });
  await page.goto(`${BASE}/emails/${encodeURIComponent(f)}`, { waitUntil: 'networkidle2', timeout: 30000 });
  const tall = await page.evaluate(() => document.documentElement.scrollHeight);
  const file = `emails/${slug(f)}.png`;
  await page.screenshot({ path: path.join(TMP, file), fullPage: true, captureBeyondViewport: true });
  manifest.push({ name: f.replace(/\.html$/, ''), kind: 'email', file, importWidth: 600, importHeight: null, renderedCssHeight: tall });
  await page.close();
}
await browser.close();

for (const m of manifest) {
  const src = path.join(TMP, m.file);
  await sharp(src).png({ compressionLevel: 9 }).toFile(path.join(OUT, 'png@2x', m.file));
  await sharp(src).resize({ width: m.importWidth }).png({ compressionLevel: 9, palette: true, quality: 92, effort: 7 }).toFile(path.join(OUT, 'png', m.file));
}
fs.rmSync(TMP, { recursive: true, force: true });
fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 1));
console.log(`captured ${manifest.length} items into renders/`);
