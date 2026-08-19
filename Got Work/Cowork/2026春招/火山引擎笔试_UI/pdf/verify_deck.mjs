import path from 'node:path'; import fs from 'node:fs';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const SRC='/Users/yeezeon/Documents/Got Work/Cowork/2026春招/火山引擎笔试_UI/pdf/deck.html';
const b=await chromium.launch({channel:'chromium'});
const p=await b.newPage({viewport:{width:1600,height:900},deviceScaleFactor:1});
const errs=[]; p.on('console',m=>{if(m.type()==='error')errs.push(m.text())}); p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+SRC,{waitUntil:'networkidle'}); await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(600);
const n=await p.locator('.page').count();
const viol=await p.evaluate(()=>{const o=[];document.querySelectorAll('.page').forEach((pg,i)=>{const pb=pg.getBoundingClientRect();
 pg.querySelectorAll('*').forEach(el=>{const cs=getComputedStyle(el); if(cs.display==='none'||cs.visibility==='hidden')return;
  const r=el.getBoundingClientRect(); if(r.width===0&&r.height===0)return;
  let clipped=false; for(let a=el.parentElement;a;a=a.parentElement){const c=getComputedStyle(a); if(c.overflow!=='visible'){clipped=true;break;}}
  const ov=Math.max(pb.top-r.top, r.bottom-pb.bottom, pb.left-r.left, r.right-pb.right);
  if(ov>0.5&&!clipped) o.push({page:i+1,cls:(el.getAttribute('class')||el.tagName).slice(0,30),over:+ov.toFixed(1)});});});return o;});
const overlaps=await p.evaluate(()=>{const out=[];
 document.querySelectorAll('.page').forEach((pg,pi)=>{
  const els=[...pg.querySelectorAll('*')].filter(el=>{const cs=getComputedStyle(el);
    if(cs.display==='none'||cs.visibility==='hidden'||cs.position==='absolute')return false;
    if(![...el.childNodes].some(nd=>nd.nodeType===3&&nd.textContent.trim()))return false;
    const r=el.getBoundingClientRect(); return r.width>8&&r.height>6;}).map(el=>({el,r:el.getBoundingClientRect()}));
  for(let i=0;i<els.length;i++)for(let j=i+1;j<els.length;j++){const a=els[i],b=els[j];
    if(a.el.contains(b.el)||b.el.contains(a.el))continue;
    const ox=Math.min(a.r.right,b.r.right)-Math.max(a.r.left,b.r.left);
    const oy=Math.min(a.r.bottom,b.r.bottom)-Math.max(a.r.top,b.r.top);
    if(ox>2&&oy>2) out.push({page:pi+1,area:Math.round(ox*oy),
      a:a.el.textContent.trim().slice(0,26), b:b.el.textContent.trim().slice(0,26)});}});
 return out;});
const broken=await p.evaluate(()=>[...document.images].filter(i=>!i.complete||i.naturalWidth===0).map(i=>i.getAttribute('src')));
const fonts=await p.evaluate(()=>({sans:document.fonts.check('400 14px "Noto Sans SC"'),mono:document.fonts.check('600 12px "Paper Mono"')}));
const OUT='/Users/yeezeon/Documents/Got Work/Cowork/2026春招/火山引擎笔试_UI/pdf/review';
fs.mkdirSync(OUT,{recursive:true});
for(let i=0;i<n;i++){await p.locator('.page').nth(i).screenshot({path:path.join(OUT,`p${String(i+1).padStart(2,'0')}.png`)});}
await b.close();
console.log(JSON.stringify({pages:n,textOverlaps:overlaps,frameOverflow:viol,brokenImgs:broken,fonts,consoleErrors:errs},null,1));
