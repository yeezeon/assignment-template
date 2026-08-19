// 用 deck.html 的既有 <style> 拼出 P7 试排页（不改 deck.html，不建新视觉系统）
// 输出：p07_v2.html · review_p07/p07_v2.png · review_p07/p07_线框.png · P7_v2_试排.pdf
// 并输出断言 + 关键文字在 PDF 实际尺寸下的磅值
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUTDIR = path.join(HERE, 'review_p07');
fs.mkdirSync(OUTDIR, { recursive: true });
const W = 1600, H = 900;

// deck.html 的 <style> = 唯一视觉真值源
const deck = fs.readFileSync(path.join(HERE, 'deck.html'), 'utf8');
const style = deck.match(/<style>[\s\S]*?<\/style>/)[0];
const section = fs.readFileSync(path.join(HERE, 'p07_section.html'), 'utf8');
fs.writeFileSync(path.join(HERE, 'p07_v2.html'),
  `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">
<title>P7 · 界面二（试排）</title>
${style}
</head><body>
${section}
</body></html>`);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
const errors = [];
page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', e => errors.push(String(e)));

// ── 线框 ────────────────────────────────────────────────
await page.goto('file://' + path.join(HERE, 'p07_wireframe.html'), { waitUntil: 'networkidle' });
await page.waitForTimeout(200);
await page.locator('.page').screenshot({ path: path.join(OUTDIR, 'p07_线框.png') });

// ── 试排页 ──────────────────────────────────────────────
await page.goto('file://' + path.join(HERE, 'p07_v2.html'), { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(300);

// 页级 scrollHeight 抓不到 grid 子项的溢出（上一版就是这样漏掉的）→ 逐元素量几何
const overflow = await page.evaluate(() => {
  const p = document.querySelector('.page');
  const cs = getComputedStyle(p);
  const bottomLimit = p.getBoundingClientRect().bottom - parseFloat(cs.paddingBottom);
  const rightLimit = p.getBoundingClientRect().right - parseFloat(cs.paddingRight);
  const bad = [];
  p.querySelectorAll('.p7lane > *, .p7shot, .p7cap, .p7t').forEach(e => {
    const r = e.getBoundingClientRect();
    const ob = Math.round(r.bottom - bottomLimit), or = Math.round(r.right - rightLimit);
    if (ob > 1 || or > 1) bad.push({ el: e.className, 超出底 : ob, 超出右 : or });
  });
  return { 页级: { oh: p.scrollHeight - p.clientHeight, ow: p.scrollWidth - p.clientWidth },
    内容底线: Math.round(bottomLimit), 越界元素: bad,
    各栏底边: [...document.querySelectorAll('.p7lane')].map(l => {
      const last = [...l.children].pop();
      return Math.round(last.getBoundingClientRect().bottom); }) };
});
const broken = await page.evaluate(() =>
  [...document.images].filter(i => !i.complete || !i.naturalWidth).map(i => i.getAttribute('src')));

// 每张裁切图的实际显示宽度 → 原型 CSS px 到 PDF 磅的换算
// PDF: 1600 deck px = 1200 pt  →  1 deck px = 0.75 pt
// 截图为 2x：css_px = src_px / 2  →  f = 显示宽 / (src宽/2)
const shots = await page.evaluate(() => [...document.querySelectorAll('.p7shot img')].map(im => ({
  src: im.getAttribute('src').split('/').pop(),
  disp: Math.round(im.getBoundingClientRect().width),
  nat: im.naturalWidth,
})));
const PT = 0.75;
const 原型字号 = { 任务拆解句: 13, 条件chip: 12, 提示行: 11, 证据文案: 12, 证据状态标: 11,
  候选名: 14, CTA按钮: 14, 确认说明: 11, 卡片标题: 15, 卡片描述: 12, 卡片字段: 12, 计数大字: 22 };
const 每图关键字号 = {
  'c1_S4_任务拆解与可编辑条件.png': ['任务拆解句', '条件chip', '提示行'],
  'c2_S4_推荐依据_候选一.png': ['候选名', '证据文案', '证据状态标'],
  'c3u_S4_未声明行.png': ['证据文案', '证据状态标'],
  'c3n_S4b_不满足行.png': ['证据文案', '证据状态标'],
  'c4_S4_确认CTA.png': ['CTA按钮', '确认说明'],
  'c5_S5_计数与筛选与条件行.png': ['计数大字', '条件chip'],
  'c6_S5_未声明chip与清空条件.png': ['条件chip'],
  'c7_S5_确定性筛选结果.png': ['卡片标题', '卡片描述', '卡片字段'],
};
const 可读性 = shots.map(s => {
  const f = s.disp / (s.nat / 2);
  const keys = 每图关键字号[s.src] || [];
  return { 图: s.src, 显示宽: s.disp, 源宽: s.nat, 缩放_css到deck: +f.toFixed(3),
    磅值: Object.fromEntries(keys.map(k => [k, +(原型字号[k] * f * PT).toFixed(1)])) };
});

await page.locator('.page').screenshot({ path: path.join(OUTDIR, 'p07_v3.1.png') });
await page.pdf({ path: path.join(OUTDIR, 'P7_v3.1_试排.pdf'), width: `${W}px`, height: `${H}px`,
  printBackground: true, pageRanges: '1' });
await browser.close();

console.log(JSON.stringify({ overflow, broken, consoleErrors: errors, 可读性 }, null, 1));
