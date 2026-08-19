import path from 'node:path'; import fs from 'node:fs';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const SRC='/Users/yeezeon/Documents/Got Work/Cowork/2026春招/火山引擎笔试_UI/pdf/trial_v1/trial.html';
const OUT='/Users/yeezeon/Documents/Got Work/Cowork/2026春招/火山引擎笔试_UI/pdf/trial_v1/review';
fs.mkdirSync(OUT,{recursive:true});
const b=await chromium.launch({ channel: 'chromium' });
const p=await b.newPage({viewport:{width:1600,height:900},deviceScaleFactor:1});
const errs=[]; p.on('console',m=>{if(m.type()==='error')errs.push(m.text())}); p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+SRC,{waitUntil:'networkidle'}); await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(500);
const n=await p.locator('.page').count();
const names=['P7-A_M01','P7-B_M03','P1','P10'];
// 逐元素几何越界
const viol=await p.evaluate(()=>{const o=[];document.querySelectorAll('.page').forEach((pg,i)=>{const pb=pg.getBoundingClientRect();
 pg.querySelectorAll('*').forEach(el=>{const cs=getComputedStyle(el); if(cs.display==='none'||cs.visibility==='hidden')return;
  const r=el.getBoundingClientRect(); if(r.width===0&&r.height===0)return;
  const ov=Math.max(pb.top-r.top, r.bottom-pb.bottom, pb.left-r.left, r.right-pb.right);
  if(ov>0.5) o.push({page:i+1,cls:(el.getAttribute('class')||el.tagName).slice(0,32),over:+ov.toFixed(1)});});});return o;});
// ── 断言：可见文本块之间的矩形重叠（上一版漏掉的那一类）──
const overlaps=await p.evaluate(()=>{
  const out=[];
  document.querySelectorAll('.page').forEach((pg,pi)=>{
    const els=[...pg.querySelectorAll('*')].filter(el=>{
      const cs=getComputedStyle(el);
      if(cs.display==='none'||cs.visibility==='hidden')return false;
      if(cs.position==='absolute')return false;
      // 只取"有自己可见文本"的叶子块
      const own=[...el.childNodes].filter(n=>n.nodeType===3&&n.textContent.trim()).length;
      if(!own)return false;
      const r=el.getBoundingClientRect();
      return r.width>8&&r.height>6;
    }).map(el=>({el,r:el.getBoundingClientRect()}));
    for(let i=0;i<els.length;i++)for(let j=i+1;j<els.length;j++){
      const a=els[i],b=els[j];
      if(a.el.contains(b.el)||b.el.contains(a.el))continue;
      const ox=Math.min(a.r.right,b.r.right)-Math.max(a.r.left,b.r.left);
      const oy=Math.min(a.r.bottom,b.r.bottom)-Math.max(a.r.top,b.r.top);
      if(ox>2&&oy>2) out.push({page:pi+1,
        a:(a.el.getAttribute('class')||a.el.tagName)+' :: '+a.el.textContent.trim().slice(0,22),
        b:(b.el.getAttribute('class')||b.el.tagName)+' :: '+b.el.textContent.trim().slice(0,22),
        area:Math.round(ox*oy)});
    }
  });
  return out;
});
const broken=await p.evaluate(()=>[...document.images].filter(i=>!i.complete||i.naturalWidth===0).map(i=>i.getAttribute('src')));
const fonts=await p.evaluate(()=>({sans:document.fonts.check('400 14px "Noto Sans SC"'),mono:document.fonts.check('600 12px "Paper Mono"')}));
for(let i=0;i<n;i++){await p.locator('.page').nth(i).screenshot({path:path.join(OUT,`${String(i+1).padStart(2,'0')}_${names[i]}.png`)});}
await p.pdf({path:path.join(OUT,'..','Phase2_试排_4页_tokenA.pdf'),width:'1600px',height:'900px',printBackground:true,pageRanges:`1-${n}`});
await b.close();
console.log(JSON.stringify({pages:n,textOverlaps:overlaps,overflowViolations:viol,brokenImgs:broken,fonts,consoleErrors:errs},null,1));
