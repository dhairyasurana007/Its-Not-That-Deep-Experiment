const { chromium } = require('playwright');
const fs = require('node:fs');
(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    fs.mkdirSync('test-results', { recursive: true });
    for (const stage of ['Apparatus', 'Laboratory', 'Space Station']) {
      await page.goto('http://127.0.0.1:8765/');
      await page.locator('.level-option').filter({ hasText: stage }).click();
      await page.locator('#beginOrigin').click();
      await page.waitForTimeout(1500);
      if (await page.locator('#scaleName').innerText() !== stage) throw Error(`Failed to enter ${stage}`);
      await page.keyboard.down('d');
      await page.waitForTimeout(600);
      await page.keyboard.up('d');
      await page.screenshot({ path: `test-results/${stage.replaceAll(' ', '-')}.png` });
    }
    await page.goto('http://127.0.0.1:8765/core.html?launch=origin-planetary');
    await page.waitForTimeout(2000);
    await page.screenshot({ path: 'test-results/planetary.png' });
    if (errors.length) throw Error(errors.join('\n'));
    console.log('PASS: stage launches, movement input, planetary entry, no runtime exceptions');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
