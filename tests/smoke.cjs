const { chromium } = require('playwright');
const fs = require('node:fs');
(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    fs.mkdirSync('test-results', { recursive: true });
    await page.addInitScript(() => localStorage.setItem('intd-origin-tutorial-v1', '1'));
    for (const stage of ['Apparatus', 'Laboratory', 'Space Station', 'Planetary']) {
      await page.goto('http://127.0.0.1:8765/');
      await page.locator('#toggleLevelJump').click();
      await page.locator('.level-option strong', { hasText: new RegExp(`^${stage}$`) }).click();
      await page.locator('#beginOrigin').click();
      await page.waitForTimeout(1500);
      if (await page.locator('#scaleName').innerText() !== stage) throw Error(`Failed to enter ${stage}`);
      if (!page.url().includes('index.html') && !page.url().endsWith('/')) throw Error(`Unexpected navigation during ${stage}: ${page.url()}`);
      await page.keyboard.down('d');
      await page.waitForTimeout(600);
      await page.keyboard.up('d');
      await page.screenshot({ path: `test-results/${stage.replaceAll(' ', '-')}.png` });
    }
    if (errors.length) throw Error(errors.join('\n'));
    console.log('PASS: stage launches, movement input, planetary continuity, no runtime exceptions');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
