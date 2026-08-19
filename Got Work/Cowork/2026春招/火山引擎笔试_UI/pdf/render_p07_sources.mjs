// P7 证据链专用取材：只捕获原型的真实状态，不改原型、不覆盖既有 artifacts
// 用法：NODE_PATH="/Users/yeezeon/.npm/_npx/e41f203b7505f1fb/node_modules" node pdf/render_p07_sources.mjs
import path from 'node:path';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');

const DIR = '/Users/yeezeon/Documents/Got Work/Cowork/2026春招/火山引擎笔试_UI';
const URL = 'file://' + encodeURI(path.join(DIR, '算子广场_交互原型.html')).replace(/#/g, '%23');
const OUT = p => path.join(DIR, 'artifacts', p);

// 任务 A = S4/S5 基线同一条任务（P7 主线必须同源，否则证据链断裂）
const TASK_A = '把访谈视频转成带时间戳的中文文本，需要区分说话人';
// 任务 B = 另一条任务，仅用于取「不满足」的真实渲染（基线任务下不产生该状态）
const TASK_B = '把短剧剧本转成视频';

const rect = (page, sel, i = 0) => page.evaluate(([s, n]) => {
  const e = document.querySelectorAll(s)[n]; if (!e) return null;
  const b = e.getBoundingClientRect();
  return { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height) };
}, [sel, i]);

const browser = await chromium.launch({ headless: true,
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
const page = await ctx.newPage();
const errors = [];
page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', e => errors.push('pageerror: ' + e.message));

const openAI = async (task) => {
  await page.fill('#drInput', task);
  await page.click('#drSend');
  await page.waitForTimeout(1800);
};

await page.goto(URL);
await page.waitForTimeout(400);
await page.evaluate(() => window.__proto.dismissCoach());
await page.click('#aiEntry');
await page.waitForTimeout(350);
await openAI(TASK_A);

// ① 结果顶部：任务拆解句 + 可编辑条件 + 候选一的推荐依据（含「未声明」）
await page.evaluate(() => { document.querySelector('#drBody').scrollTop = 0; });
await page.waitForTimeout(250);
await page.screenshot({ path: OUT('P7src_S4_结果顶部.png') });
const A = {
  任务拆解句: await rect(page, '#aiWork1 .bubble'),
  可编辑条件块: await rect(page, '.parsed'),
  候选1: await rect(page, '.cand', 0),
  未声明证据行: await rect(page, '.ev.undecl'),
  条件chip数: await page.evaluate(() => document.querySelectorAll('.parsed .cond').length),
  状态计数: await page.evaluate(() => ({
    满足: document.querySelectorAll('.ev.met').length, 额外动作: document.querySelectorAll('.ev.action').length,
    未声明: document.querySelectorAll('.ev.undecl').length, 不满足: document.querySelectorAll('.ev.no').length,
      中性信息行: document.querySelectorAll('.ev.info').length })),
};

// ② 结果底部：用户主动确认的 CTA + 「助手不直接改动页面」
await page.evaluate(() => { const b = document.querySelector('#drBody'); b.scrollTop = b.scrollHeight; });
await page.waitForTimeout(250);
await page.screenshot({ path: OUT('P7src_S4_结果底部.png') });
const B = { CTA: await rect(page, '#applyCTA'), 确认说明: await rect(page, '.apply-note') };

// ③ 另一条任务：「不满足」的真实渲染（同一组件、不同任务）
await openAI(TASK_B);
await page.evaluate(() => {
  const e = [...document.querySelectorAll('.cand')].find(c => c.querySelector('.ev.no'));
  if (e) e.scrollIntoView({ block: 'center' });
});
await page.waitForTimeout(300);
await page.screenshot({ path: OUT('P7src_S4b_不满足.png') });
const C = await page.evaluate(() => {
  const cand = [...document.querySelectorAll('.cand')].find(c => c.querySelector('.ev.no'));
  if (!cand) return null;
  const r = e => { const b = e.getBoundingClientRect();
    return { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height) }; };
  return {
    候选块: r(cand), 候选名: cand.querySelector('.cand-name').textContent,
    行: [...cand.querySelectorAll('.ev')].map(e => ({ st: e.className.replace('ev ', ''),
      txt: e.innerText.replace(/\s+/g, ' '), ...r(e) })),
  };
});

console.log(JSON.stringify({ 任务A: TASK_A, ...A, ...B, 任务B: TASK_B, 不满足候选: C,
  console: errors.length ? errors : 'clean' }, null, 1));
await browser.close();
