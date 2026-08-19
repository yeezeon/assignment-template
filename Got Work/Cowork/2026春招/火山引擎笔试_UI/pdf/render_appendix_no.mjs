// 备查材料专用：捕获「不满足」状态的原型规则触发检查（不触碰 P7 主线素材）
// 用法：NODE_PATH="/Users/yeezeon/.npm/_npx/e41f203b7505f1fb/node_modules" node pdf/render_appendix_no.mjs
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DIR = path.dirname(HERE);
const URL = 'file://' + encodeURI(path.join(DIR, '算子广场_交互原型.html')).replace(/#/g, '%23');
const OUT = path.join(HERE, 'appendix');
fs.mkdirSync(OUT, { recursive: true });

// 主例：输入/输出均被正确解析，且仍触发「不满足」
const TASK = '用这段视频生成配音音频';

const browser = await chromium.launch({ headless: true,
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
const page = await ctx.newPage();
const errors = [];
page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });

await page.goto(URL);
await page.waitForTimeout(400);
await page.evaluate(() => window.__proto.dismissCoach());
await page.click('#aiEntry');
await page.waitForTimeout(300);
await page.fill('#drInput', TASK);
await page.click('#drSend');
await page.waitForTimeout(1800);
await page.evaluate(() => {
  const c = [...document.querySelectorAll('.cand')].find(x => x.querySelector('.ev.no'));
  if (c) c.scrollIntoView({ block: 'center' });
});
await page.waitForTimeout(300);
await page.screenshot({ path: path.join(OUT, '答辩备查_不满足_全幅.png') });

const info = await page.evaluate(() => {
  const r = e => { const b = e.getBoundingClientRect();
    return { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height) }; };
  const cand = [...document.querySelectorAll('.cand')].find(c => c.querySelector('.ev.no'));
  return {
    解析条件: [...document.querySelectorAll('.parsed .cond')].map(e => e.innerText.replace(/\s+/g, ' ').trim()),
    候选: [...document.querySelectorAll('.cand-name')].map(e => e.textContent),
    不满足候选: cand.querySelector('.cand-name').textContent,
    候选块: r(cand),
    行: [...cand.querySelectorAll('.ev')].map(e => ({ st: e.className.replace('ev ', ''),
      txt: e.innerText.replace(/\s+/g, ' '), ...r(e) })),
    状态计数: { 满足: document.querySelectorAll('.ev.met').length, 额外动作: document.querySelectorAll('.ev.action').length,
      未声明: document.querySelectorAll('.ev.undecl').length, 不满足: document.querySelectorAll('.ev.no').length,
      中性信息行: document.querySelectorAll('.ev.info').length },
  };
});
await browser.close();
console.log(JSON.stringify({ 任务: TASK, ...info, console: errors.length ? errors : 'clean' }, null, 1));
