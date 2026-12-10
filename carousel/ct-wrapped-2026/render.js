const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const dir = process.argv[2];
  const file = 'file://' + path.join(dir, 'slides.html');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  for (let i = 0; i < 14; i++) {
    await page.goto(file + '?i=' + i, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(dir, 'png', String(i + 1).padStart(2, '0') + '.png') });
  }
  await browser.close();
})();
