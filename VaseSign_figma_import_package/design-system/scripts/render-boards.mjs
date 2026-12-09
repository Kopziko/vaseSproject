/**
 * VaseSign Design System — 2x board renderer
 *
 * Renders every design-system page to full-page PNGs at 1x and 2x, in both
 * themes, and writes a manifest. 2x captures are what you drop into Figma:
 * Figma reads the pixel density and places the frame at the right CSS size.
 *
 * Requires a static server on the package root (npx serve .) and a Chromium.
 *
 *   CHROME=/path/to/chrome node design-system/scripts/render-boards.mjs [baseUrl]
 */
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';

const BASE = process.argv[2] || 'http://127.0.0.1:8150';
// Root of the import package (design-system/scripts/../../)
const ROOT = path.resolve(new URL('../..', import.meta.url).pathname);
const OUT = path.join(ROOT, 'renders');
const CHROME = process.env.CHROME || '/tmp/chromium';

const PAGES = [
  { slug: 'foundations', name: 'Foundations', file: 'Foundations.dc.html', viewport: [1440, 1000] },
  { slug: 'components', name: 'Components', file: 'Components.dc.html', viewport: [1440, 1000] },
  { slug: 'back-office', name: 'Back office — Billing & seats', file: 'BackOffice.dc.html', viewport: [1440, 1000] },
  { slug: 'api-contract', name: 'API & data contract', file: 'ApiContract.dc.html', viewport: [1440, 1000] },
];

const browser = await puppeteer.launch({
  executablePath: CHROME,
  args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--force-color-profile=srgb'],
  env: {
    ...process.env,
    LD_LIBRARY_PATH: process.env.LD_LIBRARY_PATH || '/tmp/al2023/lib',
    FONTCONFIG_PATH: process.env.FONTCONFIG_PATH || '/tmp/fonts',
    FONTCONFIG_FILE: process.env.FONTCONFIG_FILE || '/tmp/fonts/fonts.conf',
  },
});

const manifest = [];

for (const page of PAGES) {
  const p = await browser.newPage();
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message.slice(0, 120)));

  await p.setViewport({ width: page.viewport[0], height: page.viewport[1], deviceScaleFactor: 1 });
  await p.goto(`${BASE}/design-system/pages/${page.file}`, { waitUntil: 'networkidle2', timeout: 60000 });
  await new Promise((r) => setTimeout(r, 3000));
  await p.evaluate(() => document.fonts && document.fonts.ready);

  const height = await p.evaluate(() => document.documentElement.scrollHeight);

  for (const mode of ['ink', 'ivory']) {
    if (mode === 'ivory') {
      await p.evaluate(() => {
        const btn = document.querySelector('.ds-theme-toggle');
        if (btn) btn.click();
      });
      await new Promise((r) => setTimeout(r, 700));
    }

    const dir2x = path.join(OUT, 'png@2x/design-system');
    const dir1x = path.join(OUT, 'png/design-system');
    fs.mkdirSync(dir2x, { recursive: true });
    fs.mkdirSync(dir1x, { recursive: true });

    const tmp = `/tmp/ds-${page.slug}-${mode}.png`;
    await p.setViewport({ width: page.viewport[0], height: page.viewport[1], deviceScaleFactor: 2 });
    await new Promise((r) => setTimeout(r, 400));
    await p.screenshot({ path: tmp, fullPage: true, captureBeyondViewport: true });

    const meta = await sharp(tmp).metadata();
    const slug = `${page.slug}-${mode}`;
    await sharp(tmp).png({ compressionLevel: 9 }).toFile(path.join(dir2x, `${slug}.png`));
    await sharp(tmp)
      .resize({ width: page.viewport[0] })
      .png({ compressionLevel: 9, palette: true, quality: 92, effort: 7 })
      .toFile(path.join(dir1x, `${slug}.png`));

    manifest.push({
      name: `${page.name} · ${mode === 'ink' ? 'Ink' : 'Ivory'}`,
      kind: 'design-system-board',
      slug,
      theme: mode,
      file1x: `png/design-system/${slug}.png`,
      file2x: `png@2x/design-system/${slug}.png`,
      importWidth: page.viewport[0],
      importHeight: Math.round(meta.height / 2),
      pixels2x: `${meta.width}×${meta.height}`,
    });

    // back to 1x for the next mode's height read
    await p.setViewport({ width: page.viewport[0], height: page.viewport[1], deviceScaleFactor: 1 });
  }

  console.log(`${page.name.padEnd(34)} ${height}px  ${errors.length ? 'ERRORS: ' + errors.slice(0, 2).join(' | ') : 'clean'}`);
  await p.close();
}

await browser.close();

// merge into the package manifest so one file lists every capturable asset
const mfPath = path.join(OUT, 'manifest.json');
if (fs.existsSync(mfPath)) {
  const existing = JSON.parse(fs.readFileSync(mfPath, 'utf8'));
  const kept = existing.filter((e) => e.kind !== 'design-system-board');
  fs.writeFileSync(mfPath, JSON.stringify([...kept, ...manifest], null, 1));
  console.log(`manifest.json: ${kept.length} existing + ${manifest.length} design-system boards`);
} else {
  fs.writeFileSync(mfPath, JSON.stringify(manifest, null, 1));
}
