// 笔试 PDF 导出 + 逐页 render + 溢出断言
// 用法：NODE_PATH="/Users/yeezeon/.npm/_npx/e41f203b7505f1fb/node_modules" node pdf/export_deck.mjs
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
// Playwright 未全局安装，靠 NODE_PATH 指向 npx 缓存（ESM import 不认 NODE_PATH，故走 require）
const { chromium } = createRequire(import.meta.url)('playwright');

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(HERE, 'deck.html');
const OUT_PDF = path.join(HERE, '火山引擎笔试_任务驱动的算子发现与验证体验_李宜臻.pdf');
const REVIEW = path.join(HERE, 'review');
fs.mkdirSync(REVIEW, { recursive: true });

const W = 1600, H = 900;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });

const errors = [];
page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', e => errors.push(String(e)));

await page.goto('file://' + SRC, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(400);

// ── 断言 1：页数 ─────────────────────────────────────────
const n = await page.locator('.page').count();

// ── 断言 2：逐页内容溢出（scrollHeight / scrollWidth 超出页框）──
const overflow = await page.evaluate(() => {
  return [...document.querySelectorAll('.page')].map((p, i) => ({
    page: i + 1,
    oh: p.scrollHeight - p.clientHeight,
    ow: p.scrollWidth - p.clientWidth,
  })).filter(r => r.oh > 1 || r.ow > 1);
});

// ── 断言 2b：逐元素几何越界（scrollHeight 抓不到 grid 子项溢出）──
const geometryOverflow = await page.evaluate(() => {
  const out = [];
  document.querySelectorAll('.page').forEach((pg, i) => {
    const pb = pg.getBoundingClientRect();
    pg.querySelectorAll('*').forEach(el => {
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') return;
      if (el.closest('.cvR')) return; // P1 右侧截图为经批准的容器内有意出血
      const r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) return;
      const over = Math.max(pb.top-r.top, r.bottom-pb.bottom, pb.left-r.left, r.right-pb.right);
      if (over > .5) out.push({page:i+1, el:(el.getAttribute('class')||el.tagName).slice(0,42), over:+over.toFixed(1)});
    });
  });
  return out;
});

// ── 断言 2c：可见叶子文本块互相重叠（页内但压字也必须报错）──
const textOverlaps = await page.evaluate(() => {
  const out = [];
  document.querySelectorAll('.page').forEach((pg, pi) => {
    const els = [...pg.querySelectorAll('*')].filter(el => {
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden' || cs.position === 'absolute') return false;
      const own = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
      const r = el.getBoundingClientRect();
      return own && r.width > 8 && r.height > 6;
    }).map(el => ({el, r:el.getBoundingClientRect()}));
    for (let i=0;i<els.length;i++) for (let j=i+1;j<els.length;j++) {
      const a=els[i], b=els[j];
      if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
      const ox=Math.min(a.r.right,b.r.right)-Math.max(a.r.left,b.r.left);
      const oy=Math.min(a.r.bottom,b.r.bottom)-Math.max(a.r.top,b.r.top);
      if (ox>2 && oy>2) out.push({page:pi+1,
        a:(a.el.getAttribute('class')||a.el.tagName)+' :: '+a.el.textContent.trim().slice(0,24),
        b:(b.el.getAttribute('class')||b.el.tagName)+' :: '+b.el.textContent.trim().slice(0,24),
        area:Math.round(ox*oy)});
    }
  });
  return out;
});

// ── 断言 3：图片全部加载 ──────────────────────────────────
const brokenImgs = await page.evaluate(() =>
  [...document.images].filter(im => !im.complete || im.naturalWidth === 0).map(im => im.getAttribute('src'))
);

// ── 断言 4：字体真的用上了（非 fallback）──────────────────
const fontsOk = await page.evaluate(() => ({
  serif: document.fonts.check('600 34px "Noto Serif SC"'),
  sans: document.fonts.check('400 14px "Noto Sans SC"'),
  mono: document.fonts.check('600 12px "Paper Mono"'),
}));

// ── 逐页 render（冷判用）────────────────────────────────
for (let i = 0; i < n; i++) {
  const el = page.locator('.page').nth(i);
  await el.screenshot({ path: path.join(REVIEW, `p${String(i + 1).padStart(2, '0')}.png`) });
}

// ── PDF ────────────────────────────────────────────────
await page.pdf({ path: OUT_PDF, width: `${W}px`, height: `${H}px`, printBackground: true, pageRanges: `1-${n}` });

await browser.close();

const sizeMB = (fs.statSync(OUT_PDF).size / 1048576).toFixed(2);
console.log(JSON.stringify({
  pages: n,
  overflow,
  geometryOverflow,
  textOverlaps,
  brokenImgs,
  fontsOk,
  consoleErrors: errors,
  pdf: `${sizeMB} MB`,
  out: OUT_PDF,
}, null, 2));
