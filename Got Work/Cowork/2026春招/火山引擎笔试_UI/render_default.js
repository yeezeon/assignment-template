const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  });
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  });
  await page.goto('file:///Users/yeezeon/Documents/Got%20Work/Cowork/2026%E6%98%A5%E6%8B%9B/%E7%81%AB%E5%B1%B1%E5%BC%95%E6%93%8E%E7%AC%94%E8%AF%95_UI/%E7%AE%97%E5%AD%90%E5%B9%BF%E5%9C%BA_%E9%BB%98%E8%AE%A4%E6%80%81_v1.html');
  await page.screenshot({
    path: '/Users/yeezeon/Documents/Got Work/Cowork/2026春招/火山引擎笔试_UI/算子广场_默认态_v1.png',
    fullPage: false,
  });
  await browser.close();
})();
