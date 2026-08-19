/* 状态截图脚本（不改动 render_default.js 基线） */
const { chromium } = require('playwright');
const path = require('path');

const DIR = '/Users/yeezeon/Documents/Got Work/Cowork/2026春招/火山引擎笔试_UI';
const URL = 'file://' + encodeURI(path.join(DIR, '算子广场_交互原型.html')).replace(/#/g, '%23');
const OUT = p => path.join(DIR, 'artifacts', p);

(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();

  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));

  const shot = async (name) => { await page.screenshot({ path: OUT(name), fullPage: false }); console.log('✓', name); };

  // S0 默认态（含首次引导气泡）
  await page.goto(URL);
  await page.waitForTimeout(400);
  await shot('S0_默认态.png');

  // 遮挡检测：AI 入口中心点必须命中 AI 入口本身
  const hit = await page.evaluate(() => {
    const b = document.querySelector('#aiEntry').getBoundingClientRect();
    const el = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
    return { ok: !!el && !!el.closest('#aiEntry'), tag: el ? el.className || el.tagName : null,
             rect: { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height) } };
  });
  console.log('AI 入口可点检测:', JSON.stringify(hit));

  const coachOverlap = await page.evaluate(() => {
    const coach = document.querySelector('#coach').getBoundingClientRect();
    return [...document.querySelectorAll('button,input,a,select,textarea')]
      .filter(el => !el.closest('#coach') && !el.closest('[aria-hidden="true"]'))
      .filter(el => { const r = el.getBoundingClientRect(); return r.width && r.height && r.left < coach.right && r.right > coach.left && r.top < coach.bottom && r.bottom > coach.top; })
      .map(el => el.id || el.className || el.tagName);
  });
  console.log('Coach 与其他点击目标重叠:', JSON.stringify(coachOverlap));

  // 关键控件尺寸测量（验收用）
  const metrics = await page.evaluate(() => {
    const r = s => { const e = document.querySelector(s); if (!e) return null;
      const b = e.getBoundingClientRect(); return { x:Math.round(b.x), y:Math.round(b.y), w:Math.round(b.width), h:Math.round(b.height) }; };
    return { topbar:r('.topbar'), sidenav:r('.sidenav'), panel:r('.panel'), envbar:r('.envbar'),
             search:r('.plaza-search'), ai:r('#aiEntry'), coach:r('#coach'), filter:r('.filterbar'), card:r('.card') };
  });
  console.log('METRICS', JSON.stringify(metrics, null, 1));

  // S1 卡片 hover
  await page.hover('.card');
  await page.waitForTimeout(250);
  await shot('S1_卡片hover.png');

  // S2 确定性组合筛选态
  await page.evaluate(() => window.__proto.dismissCoach());
  await page.click('[data-facet="inMode"]');
  await page.click('#facetPop [data-facet-value="视频"]');
  await page.click('[data-facet="outMode"]');
  await page.click('#facetPop [data-facet-value="文本"]');
  await page.waitForTimeout(250);
  await shot('S2_搜索筛选态.png');
  console.log('组合筛选结果数:', await page.textContent('#envCount'));
  await page.evaluate(() => window.__proto.resetAll());

  // S6 任务能力索引展开
  await page.evaluate(() => window.__proto.expandIndex());
  await page.waitForTimeout(250);
  await shot('S6_任务能力索引展开.png');
  await page.evaluate(() => window.__proto.expandIndex());

  // S3 助手打开态
  await page.click('#aiEntry');
  await page.waitForTimeout(350);
  await shot('S3_助手打开.png');

  // S4 AI 候选结果态
  await page.fill('#drInput', '把访谈视频转成带时间戳的中文文本，需要区分说话人');
  await page.click('#drSend');
  await page.waitForTimeout(1800);
  await shot('S4_AI候选结果.png');

  // S5 回填后的广场结果态
  await page.click('#applyCTA');
  await page.waitForTimeout(500);
  await shot('S5_条件回填结果.png');
  console.log('URL after apply:', page.url());

  // S7 详情验证态（第三张高保真候选）
  await page.evaluate(() => window.__proto.openDetail('语音转文字（Doubao-Seed-2.0-lite）'));
  await page.waitForTimeout(350);
  await shot('S7_详情验证态.png');
  await page.click('#precheckBtn');
  await page.waitForTimeout(750);
  const precheck = await page.textContent('#checkResult');
  console.log('预检状态:', precheck.trim());

  // S8 对比抽屉（交互补全验证）
  await page.click('#detailBack');
  await page.evaluate(() => {
    window.__proto.S.compare.add('语音转文字（Doubao-Seed-2.0-lite）');
    window.__proto.S.compare.add('语音转文字（Doubao-录音文件识别）');
    window.__proto.openCompare();
  });
  await page.waitForTimeout(300);
  await shot('S8_对比抽屉.png');

  console.log(errors.length ? ('CONSOLE ERRORS:\n' + errors.join('\n')) : 'console: clean');
  await browser.close();
})();
