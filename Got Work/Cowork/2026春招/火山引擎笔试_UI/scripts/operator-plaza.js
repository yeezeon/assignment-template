/* ============================================================
   算子广场改版 · 交互原型
   状态机 S0–S6，详见 INTERACTION_STATE_MAP.md
   ⚠️ 算子名称取自现网可见列表；处理目标 / 输入输出 / 状态为方案示意标注，
      非现网元数据（现网未在卡片层暴露这些字段——这正是本方案要解决的问题）。
   ============================================================ */
(() => {
'use strict';

/* ---------- 数据 ---------- */
const GOALS = ['识别与提取', '转换', '生成', '分析', '检索'];
const MODE_ICON = { 视频: 'i-video', 音频: 'i-audio', 图片: 'i-image', 文本: 'i-text', 向量: 'i-vector' };

// state: ok=当前可用 | key=需要配置 API Key | perm=在线·权限待确认 | undecl=字段未声明
const OPS = [
  { n:'语音转文字（Doubao-Seed-2.0-lite）', g:'识别与提取', in:['音频','视频'], out:['文本'], fmt:'MP3 / M4A / WAV / MP4', run:'在线', st:'ok', try:true,
    d:'语音识别模块，基于豆包录音文件识别与 Doubao-Seed-2.0-lite 多模态精修的高质量转写解决方案。', ts:true, spk:'undecl' },
  { n:'语音转文字（Doubao-录音文件识别）', g:'识别与提取', in:['音频','视频'], out:['文本'], fmt:'MP3 / M4A / WAV', run:'在线', st:'perm', try:true,
    d:'基于 Doubao 录音文件识别模型的异步语音转文字算子，支持音频/视频文件输入、多种文件格式、音频降噪、大文件处理。', ts:true, spk:'met' },
  { n:'短剧剧本解析', g:'识别与提取', in:['文本'], out:['文本'], fmt:'TXT / TOS 目录', run:'在线', st:'perm',
    d:'短剧剧本解析算子面向中文短剧剧本和英文剧本文件，能够从一个或多个剧本文本中自动提取人物、道具、场景三张结构化表。' },
  { n:'视频分镜', g:'识别与提取', in:['视频'], out:['视频','图片'], fmt:'MP4 / MOV', run:'在线', st:'perm',
    d:'视频分镜在线服务，基于多模态大模型对视频进行场景切分、全局角色提取、场景视频切片和人物图片生成。' },
  { n:'视频帧采样', g:'识别与提取', in:['视频'], out:['图片'], fmt:'MP4 → JPG', run:'在线', st:'perm',
    d:'视频抽帧（视频帧采样）算子，支持对输入视频按指定帧率进行抽帧，输出图片帧至 TOS 存储路径，适用于视频检索等场景。' },

  { n:'图片重采样', g:'转换', in:['图片'], out:['图片'], fmt:'JPEG / PNG / TIFF', run:'在线 · 离线', st:'ok',
    d:'图片重采样算子，用于对输入图像进行降采样处理（支持多种插值算法），并将结果输出到指定的 TOS 目录。' },
  { n:'视频字幕翻译', g:'转换', in:['视频'], out:['文本'], fmt:'MP4 → SRT / ASS', run:'在线', st:'perm',
    d:'视频字幕翻译算子，支持从视频中提取字幕并进行多语言翻译，输出多种格式的字幕文件。算子提供四种提取模式。' },
  { n:'视频翻译', g:'转换', in:['视频'], out:['视频'], fmt:'MP4 / MOV', run:'在线', st:'perm',
    d:'视频翻译在线服务，可高效、精准地将视频内容从源语言转换为一种或多种目标语言，服务范围不仅包含字幕翻译。' },
  { n:'人脸模糊', g:'转换', in:['视频'], out:['视频'], fmt:'MP4 / MOV', run:'在线', st:'perm',
    d:'人脸模糊算子，面向视频内容的自动化人脸模糊处理工具。算子能够自动识别视频中的人脸，并根据用户指定的模糊强度处理。' },
  { n:'视频修复', g:'转换', in:['视频'], out:['视频'], fmt:'MP4 / MOV', run:'在线', st:'perm',
    d:'视频智能修复算子，基于多模态大模型实现视频水印和字幕智能擦除能力。支持自动检测和擦除视频中的水印、字幕。' },
  { n:'视频智能剪辑', g:'转换', in:['视频'], out:['视频'], fmt:'MP4 / MOV', run:'在线', st:'key',
    d:'视频智能剪辑在线服务，基于多模态大模型实现视频智能剪辑能力，帮助用户从长视频中快速提取有价值的内容片段。' },
  { n:'视频分辨率调整', g:'转换', in:['视频'], out:['视频'], fmt:'MP4 / MOV', run:'在线', st:'perm',
    d:'视频分辨率调整，调整视频分辨率。' },
  { n:'音视频合并', g:'转换', in:['音频','视频'], out:['视频'], fmt:'MP4 / MP3 / WAV', run:'在线', st:'perm',
    d:'基于 FFmpeg 的异步音视频合并服务。按数组顺序拼接多段视频和音频，支持为每个片段设置目标时长，并按配置对齐。' },
  { n:'视频编辑增强版', g:'转换', in:['视频','图片'], out:['视频'], fmt:'未声明', run:'在线', st:'undecl',
    d:'视频编辑增强版在线服务，基于输入视频和参考图片完成视频内容替换，支持场景替换和物体替换，尽量保留原视频结构。' },

  { n:'复刻语音合成', g:'生成', in:['文本','音频'], out:['音频'], fmt:'WAV / MP3 / OGG / PCM', run:'在线', st:'ok',
    d:'复刻语音合成算子面向声音设计、音色复刻与语音合成场景，支持通过文字描述设计音色、基于参考音频复刻音色。' },
  { n:'短剧剧本裂变', g:'生成', in:['文本'], out:['文本'], fmt:'TXT / MD / TOS 目录', run:'在线', st:'perm',
    d:'短剧剧本裂变算子可基于已有分集剧本进行题材与地域定向改写，在保留原始剧情骨架、人物关系和核心爽点的前提下，批量生成适配目标市场的新剧本版本。' },
  { n:'短剧剧本生成', g:'生成', in:['文本'], out:['文本'], fmt:'TXT / MD', run:'在线', st:'perm',
    d:'短剧/电影剧本生成算子是面向短剧以及长视频/电影等连载或超长视频内容的自动化剧本逆向提取工具。' },
  { n:'视频脚本规划', g:'生成', in:['文本'], out:['文本'], fmt:'TXT / JSON', run:'在线', st:'perm',
    d:'输入视频主题和创作要求，自动生成包含内容结构、镜头安排、素材建议和时长节奏的生产规划，适用于教育及营销场景。' },
  { n:'视频爆款文案生成', g:'生成', in:['视频','图片'], out:['文本'], fmt:'MP4 / JPG', run:'在线', st:'perm',
    d:'理解一个或多个电商参考视频及目标商品图片，提取可复用的钩子、叙事、口播风格、卖点证明和镜头方式，生成适配文案。' },
  { n:'短剧素材解说', g:'生成', in:['视频'], out:['文本','音频'], fmt:'未声明', run:'在线', st:'undecl',
    d:'短剧素材解说算子面向短剧、影视片段和剧情类素材，能够基于单个输入视频自动完成原片 ASR、视频理解、爆款解说文案生成。' },

  { n:'视频精细理解', g:'分析', in:['视频'], out:['文本'], fmt:'MP4 / MOV', run:'在线', st:'perm', try:true,
    d:'视频精细理解算子面向通用视频内容，支持直接对视频进行理解与分析。无论是短视频、影视片段、课程录屏还是监控视频。', ts:'undecl' },

  { n:'Lance 通用检索', g:'检索', in:['文本'], out:['文本'], fmt:'Lance / LanceDB', run:'在线', st:'key',
    d:'Lance 通用检索算子为存储在火山引擎对象存储（TOS）上的 Lance 及 LanceDB 格式数据提供统一、高效的检索能力。' },
];

const STATE_TEXT = {
  ok:   { cls:'ok',   t:'当前可用' },
  perm: { cls:'mute', t:'在线 · 权限待确认' },
  key:  { cls:'warn', t:'需要配置 API Key' },
  undecl:{cls:'warn', t:'字段未声明' },
};

/* ---------- 应用状态 ---------- */
const S = {
  q:'', goal:'全部', run:'online',
  inMode:null, outMode:null, fmt:null, status:null,
  ai:false,                 // 是否由 AI 回填
  aiConds:[],               // [{k,v,undeclared}]
  compare:new Set(),
  view:'grid',
};

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const icon = (id, cls='icon') => `<svg class="${cls}" aria-hidden="true"><use href="#${id}"/></svg>`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- 筛选 ---------- */
function match(op){
  if (S.run === 'offline' && !op.run.includes('离线')) return false;
  if (S.goal !== '全部' && op.g !== S.goal) return false;
  if (S.inMode && !op.in.includes(S.inMode)) return false;
  if (S.outMode && !op.out.includes(S.outMode)) return false;
  if (S.fmt && !op.fmt.toLowerCase().includes(S.fmt.toLowerCase())) return false;
  if (S.status === 'try' && !op.try) return false;
  if (S.status === 'perm' && op.st !== 'perm') return false;
  if (S.q){
    const hay = (op.n + op.g + op.in.join('') + op.out.join('') + op.fmt + op.d).toLowerCase();
    const terms = S.q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.every(t => hay.includes(t))) return false;
  }
  return true;
}

/* ---------- 渲染：卡片 ---------- */
function cardHTML(op, i){
  const st = STATE_TEXT[op.st];
  const checked = S.compare.has(op.n) ? 'checked' : '';
  return `
  <article class="card${checked ? ' is-compared' : ''}" tabindex="0" data-op="${esc(op.n)}">
    <div class="card-top">
      <span class="op-icon">${icon(MODE_ICON[op.in[0]] || 'i-cube')}</span>
      <h3 class="op-name" title="${esc(op.n)}">${esc(op.n)}</h3>
      ${op.try ? `<span class="try-badge" title="该算子已支持在线体验（现网已有能力）">在线体验</span>` : ''}
    </div>
    <p class="op-desc">${esc(op.d)}</p>
    <div class="contract">
      <span class="kv"><span class="k">输入</span><span class="v">${op.in.join(' + ')}</span></span>
      <span class="kv"><span class="k">输出</span><span class="v">${op.out.join(' · ')}</span></span>
      <span class="kv"><span class="k">格式</span><span class="v">${esc(op.fmt)}</span></span>
      <span class="kv"><span class="k">方式</span><span class="v">${esc(op.run)}${op.try ? '' : ' · 暂不可体验'}</span></span>
    </div>
    <div class="card-foot">
      <span class="state ${st.cls}"><i></i>${st.t}</span>
      ${checked ? `<span class="cmp-flag">已加入对比</span>` : ''}
    </div>
    <div class="hover-actions" aria-hidden="true">
      <button data-code="${esc(op.n)}">${icon('i-code','icon icon-sm')}代码调用</button>
      ${op.try
        ? `<button class="primary" data-try="${esc(op.n)}">${icon('i-play','icon icon-sm')}在线体验</button>`
        : `<button class="muted" disabled title="该算子暂未提供在线体验">${icon('i-play','icon icon-sm')}暂不可体验</button>`}
      <label class="cmp" title="加入对比">
        <input type="checkbox" data-cmp="${esc(op.n)}" ${checked} aria-label="将 ${esc(op.n)} 加入对比"/>对比
      </label>
    </div>
  </article>`;
}

function render(){
  const list = OPS.filter(match);
  $('#envCount').textContent = list.length;
  $('#envScopeNote').textContent = (list.length === OPS.length) ? '当前可见' : `／共 ${OPS.length} 个可见`;

  const box = $('#results');
  if (!list.length){
    box.innerHTML = `
      <div class="empty">
        <h4>当前条件下没有匹配的算子</h4>
        <p>已应用的条件过窄。可以放宽输入模态或处理目标，或让火山助手分析这个任务。</p>
        <div class="acts">
          <button class="btn-ghost" id="emptyRelax">放宽条件</button>
          <button class="btn-ai" id="emptyAI">${icon('i-spark','icon icon-sm')}让火山助手分析</button>
          <button class="btn-ghost" id="emptyGlobal">搜索全平台 API 与文档</button>
        </div>
      </div>`;
    $('#emptyRelax').onclick = resetAll;
    $('#emptyAI').onclick = () => openDrawer(S.q || '');
    $('#emptyGlobal').onclick = () => alert('跳转全局搜索（跨资源索引）——负责找入口，不负责算子选型。');
    return;
  }

  const groups = GOALS.map(g => [g, list.filter(o => o.g === g)]).filter(([, a]) => a.length);
  box.innerHTML = groups.map(([g, arr]) => `
    <section class="group" id="g-${encodeURIComponent(g)}">
      <div class="group-head">
        <span class="group-bar"></span>
        <h2 class="group-title">${g}</h2>
        <span class="group-count">${arr.length}</span>
        <button class="group-all">查看全部${icon('i-chev-r','icon icon-sm')}</button>
      </div>
      <div class="grid">${arr.map(cardHTML).join('')}${'<div class="card card--filler"></div>'.repeat((3 - arr.length % 3) % 3)}</div>
    </section>`).join('');

  box.querySelectorAll('[data-cmp]').forEach(el => {
    el.addEventListener('change', e => {
      const n = e.target.dataset.cmp;
      e.target.checked ? S.compare.add(n) : S.compare.delete(n);
      syncCompare();
    });
  });
  box.querySelectorAll('[data-detail]').forEach(el => el.addEventListener('click', () => openDetail(el.dataset.detail)));
  box.querySelectorAll('[data-code]').forEach(el => el.addEventListener('click', () => openDetail(el.dataset.code)));
  box.querySelectorAll('[data-try]').forEach(el => el.addEventListener('click', () => {
    openDetail(el.dataset.try); setTimeout(() => $('#detailContract').scrollIntoView({block:'start'}), 260);
  }));
  renderMatrix();
}

/* ---------- 任务能力索引 ---------- */
const SHAPES = [
  { k:'视频→文本', i:'视频', o:'文本' },
  { k:'音频→文本', i:'音频', o:'文本' },
  { k:'文本→文本', i:'文本', o:'文本' },
  { k:'视频→视频', i:'视频', o:'视频' },
  { k:'图片→图片', i:'图片', o:'图片' },
  { k:'文本+音频→音频', i:'音频', o:'音频' },
  { k:'文档→文本', i:'文档', o:'文本' },     // 华北2 实证存在「文档」分类
];
function renderMatrix(){
  const pool = OPS.filter(o => S.run === 'offline' ? o.run.includes('离线') : true);
  const rows = GOALS.map(g => {
    const tds = SHAPES.map(sh => {
      const hits = pool.filter(o => o.g === g && o.in.includes(sh.i) && o.out.includes(sh.o));
      const anyUndecl = hits.some(o => o.st === 'undecl');
      if (g === '检索' && sh.k === '图片→图片')
        return `<td><span class="cell noperm" title="当前账号不可见">—</span></td>`;
      if (!hits.length)
        return `<td><span class="cell none" title="当前筛选无结果">0</span></td>`;
      if (anyUndecl && hits.length === 1)
        return `<td><span class="cell undecl" title="字段未声明">${hits.length}</span></td>`;
      return `<td><button class="cell has" data-cell="${g}|${sh.i}|${sh.o}" title="点击转为筛选条件">${hits.length}</button></td>`;
    }).join('');
    return `<tr><th>${g}</th>${tds}</tr>`;
  }).join('');
  $('#matrixMount').innerHTML = `<table class="matrix"><thead><tr><th style="text-align:left">处理目标 ＼ 输入输出形态</th>${SHAPES.map(s=>`<th>${s.k}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table>`;
  $$('#matrixMount [data-cell]').forEach(b => b.addEventListener('click', () => {
    const [g, i, o] = b.dataset.cell.split('|');
    S.goal = g; S.inMode = i; S.outMode = o;
    syncGoalChips(); render(); pushURL();
    $('#results').scrollTop = 0;
  }));
}


/* ---------- 跳至处理目标（锚点定位 · 不改结果集） ----------
   现网此处是「模态」下拉，实测为滚动定位而非筛选。改版后主分组轴 = 处理目标，
   故锚点内容随之改为处理目标；与筛选的分界线用动词「跳至」+ 说明文案显性化。 */
function closeAnchor(){ $('#anchorPop').hidden = true; $('#anchorBtn').setAttribute('aria-expanded','false'); }
function openAnchor(){
  const pop = $('#anchorPop'), btn = $('#anchorBtn');
  if (!pop.hidden) return closeAnchor();
  closeFacet();
  const shown = GOALS.map(g => [g, OPS.filter(o => match(o) && o.g === g).length]).filter(([,n]) => n);
  pop.innerHTML = `<p class="ap-note">仅滚动定位到该分组，<b>不改变当前结果集</b>。</p>` +
    (shown.length
      ? shown.map(([g,n]) => `<button role="menuitem" data-anchor="${g}">${g}<span class="n">${n}</span></button>`).join('')
      : `<button disabled style="color:var(--t4)">当前结果集为空</button>`);
  const r = btn.getBoundingClientRect();
  pop.style.top = (r.bottom + 6) + 'px';
  pop.style.left = (r.right - 236) + 'px';
  pop.hidden = false;
  btn.setAttribute('aria-expanded','true');
  pop.querySelectorAll('[data-anchor]').forEach(b => b.onclick = () => {
    const el = document.getElementById('g-' + encodeURIComponent(b.dataset.anchor));
    if (el) el.scrollIntoView({ block:'start', behavior:'smooth' });
    closeAnchor(); btn.focus();
  });
}

/* ---------- 处理目标 chips ---------- */
function syncGoalChips(){
  $('#goalFilters').innerHTML = ['全部', ...GOALS].map(g =>
    `<button class="chipbtn ${S.goal===g?'on':''}" data-goal="${g}">${g}</button>`).join('');
  $$('#goalFilters [data-goal]').forEach(b => b.addEventListener('click', () => {
    S.goal = b.dataset.goal; syncGoalChips(); render(); pushURL();
  }));
  $$('.filterbar [data-facet]').forEach(b => {
    const f = b.dataset.facet;
    const on = (f === 'inMode' && S.inMode) || (f === 'outMode' && S.outMode) || (f === 'fmt' && S.fmt) || (f === 'more' && S.status);
    b.classList.toggle('on', !!on);
    b.firstChild.textContent = f === 'inMode' ? (S.inMode ? `输入模态：${S.inMode}` : '输入模态')
                        : f === 'outMode' ? (S.outMode ? `输出模态：${S.outMode}` : '输出模态')
                        : f === 'fmt' ? (S.fmt ? `格式：${S.fmt}` : '输入/输出格式')
                        : f === 'more' ? (S.status === 'try' ? '支持在线体验' : S.status === 'perm' ? '权限待确认' : '更多')
                        : b.firstChild.textContent;
  });
}

/* ---------- 对比 ---------- */
function syncCompare(){
  $('#cmpCount').textContent = S.compare.size;
  $('#cmpBar').classList.toggle('show', S.compare.size >= 2);
}

function openCompare(){
  const selected = OPS.filter(o => S.compare.has(o.n));
  if (selected.length < 2) return;
  const row = (label, fn) => `<tr><th>${label}</th>${selected.map(o => `<td>${fn(o)}</td>`).join('')}</tr>`;
  $('#compareBody').innerHTML = `<table class="compare-table"><thead><tr><th>比较项</th>${selected.map(o => `<th>${esc(o.n)}</th>`).join('')}</tr></thead><tbody>
    ${row('任务目标', o => esc(o.g))}
    ${row('输入 → 输出', o => `${esc(o.in.join(' + '))} → ${esc(o.out.join(' · '))}`)}
    ${row('关键格式', o => esc(o.fmt))}
    ${row('当前可得性', o => STATE_TEXT[o.st].t)}
    ${row('验证证据', o => `<div class="evidence-list"><span><i class="dot"></i>卡片字段可判定</span><span><i class="dot ${o.try ? '' : 'warn'}"></i>${o.try ? '支持在线体验' : '需进入详情确认样例与限制'}</span></div>`)}
    ${row('计费', () => '查看各自计费口径（不跨单位排序）')}
  </tbody></table>`;
  $('#cmpDrawer').classList.add('open'); $('#cmpDrawer').setAttribute('aria-hidden','false'); $('#cmpScrim').classList.add('show');
  setTimeout(() => $('#cmpClose').focus(), 220);
}
function closeCompare(){
  $('#cmpDrawer').classList.remove('open'); $('#cmpDrawer').setAttribute('aria-hidden','true'); $('#cmpScrim').classList.remove('show');
  $('#cmpGo').focus();
}

/* ---------- 交叉筛选弹层 ---------- */
const FACETS = {
  inMode:{ title:'输入模态', values:['视频','音频','图片','文本'] },
  outMode:{ title:'输出模态', values:['视频','音频','图片','文本'] },
  fmt:{ title:'输入 / 输出格式', values:['MP4','MP3','WAV','JSON','TXT'] },
  more:{ title:'更多条件', values:[{v:'try',t:'支持在线体验'},{v:'perm',t:'权限待确认'}] },
};
function closeFacet(){
  $('#facetPop').hidden = true;
  $$('.filterbar [data-facet]').forEach(b => b.setAttribute('aria-expanded','false'));
}
function openFacet(btn){
  const key = btn.dataset.facet; const cfg = FACETS[key]; const pop = $('#facetPop');
  const current = key === 'more' ? S.status : S[key];
  pop.innerHTML = `<div class="facet-title"><span>${cfg.title}</span><button id="facetReset">清除此项</button></div><div class="facet-options">${cfg.values.map(x => {
    const v = typeof x === 'string' ? x : x.v, t = typeof x === 'string' ? x : x.t;
    return `<button class="facet-option ${current===v?'on':''}" data-facet-value="${v}">${t}</button>`;
  }).join('')}</div><p class="facet-hint">选择后立即更新当前结果，不调用 AI。</p>`;
  pop.hidden = false;
  const r = btn.getBoundingClientRect(); pop.style.left = `${Math.min(r.left, 1440-300)}px`; pop.style.top = `${r.bottom+6}px`;
  $$('.filterbar [data-facet]').forEach(b => b.setAttribute('aria-expanded', String(b===btn)));
  $$('#facetPop [data-facet-value]').forEach(o => o.onclick = () => {
    const v = o.dataset.facetValue;
    if (key === 'more') S.status = S.status === v ? null : v; else S[key] = S[key] === v ? null : v;
    closeFacet(); syncGoalChips(); render(); pushURL();
  });
  $('#facetReset').onclick = () => { if (key === 'more') S.status = null; else S[key] = null; closeFacet(); syncGoalChips(); render(); pushURL(); };
}

/* ---------- URL ---------- */
function pushURL(){
  const p = new URLSearchParams();
  if (S.goal !== '全部') p.set('goal', S.goal);
  if (S.inMode) p.set('input', S.inMode);
  if (S.outMode) p.set('output', S.outMode);
  if (S.fmt) p.set('format', S.fmt);
  if (S.status) p.set('status', S.status);
  if (S.q) p.set('q', S.q);
  if (S.run !== 'online') p.set('run', S.run);
  if (S.ai) p.set('from', 'assistant');
  history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : ''));
}

/* ---------- S5：AI 条件回填 ---------- */
function renderApplied(){
  const bar = $('#appliedBar');
  bar.classList.toggle('show', S.ai && S.aiConds.length > 0);
  $('#appliedConds').innerHTML = S.aiConds.map((c, i) => `
    <span class="cond ${c.undeclared ? 'undeclared' : ''}" title="${c.undeclared ? '该条件在算子元数据中未声明，需进入验证确认' : ''}">
      ${c.undeclared ? '未声明 · ' : ''}${esc(c.k)}：${esc(c.v)}
      <button class="x" data-cond="${i}" aria-label="移除条件 ${esc(c.k)}">${icon('i-close','icon icon-sm')}</button>
    </span>`).join('');
  $$('#appliedConds [data-cond]').forEach(b => b.addEventListener('click', () => {
    const c = S.aiConds[+b.dataset.cond];
    if (c.field === 'goal') S.goal = '全部';
    if (c.field === 'in') S.inMode = null;
    if (c.field === 'out') S.outMode = null;
    S.aiConds.splice(+b.dataset.cond, 1);
    if (!S.aiConds.length) S.ai = false;
    syncGoalChips(); renderApplied(); render(); pushURL();
  }));
}
function resetAll(){
  S.q = ''; $('#q').value = ''; $('#searchWrap').classList.remove('has-value');
  S.goal = '全部'; S.inMode = S.outMode = S.fmt = S.status = null; S.ai = false; S.aiConds = [];
  S.compare.clear(); syncCompare();
  syncGoalChips(); renderApplied(); render(); pushURL();
}

/* ---------- S7：算子详情验证态 ---------- */
let detailOp = null;
function openDetail(name){
  detailOp = OPS.find(o => o.n === name) || OPS[0];
  $('#detailName').textContent = detailOp.n;
  $('#detailCrumbName').textContent = detailOp.n;
  $('#detailDesc').textContent = detailOp.d;
  $('#detailView').classList.add('open'); $('#detailView').setAttribute('aria-hidden','false');
  $('#checkResult').hidden = true; $('#runResult').hidden = true;
  $('#runStatus').textContent = '等待预检'; $('#runStatus').className = 'status-pill neutral';
  $('#sampleRunBtn').disabled = true;
  $('#detailContent')?.scrollTo(0,0);
  setTimeout(() => $('#detailBack').focus(), 220);
}
function closeDetail(){
  $('#detailView').classList.remove('open'); $('#detailView').setAttribute('aria-hidden','true');
  const trigger = detailOp && document.querySelector(`[data-code="${CSS.escape(detailOp.n)}"]`); if (trigger) trigger.focus();
}
function runPrecheck(){
  const btn = $('#precheckBtn'); btn.disabled = true; btn.textContent = '正在检查文件、参数与权限…';
  setTimeout(() => {
    btn.disabled = false; btn.textContent = '重新运行预检';
    const result = $('#checkResult'); result.hidden = false; result.className = 'check-result';
    result.innerHTML = '<b>预检通过</b>　文件格式 MP4、时长 00:42、必填参数与当前 API Key 权限均通过。此结果仅验证契约，不代表转写质量。';
    $('#runStatus').textContent = '可运行'; $('#runStatus').className = 'status-pill ok'; $('#sampleRunBtn').disabled = false;
  }, 650);
}
function runSample(){
  const btn = $('#sampleRunBtn'); const result = $('#runResult'); btn.disabled = true; btn.innerHTML = '<span class="spin"></span>正在运行平台小样例…';
  result.hidden = false; result.className = 'run-result'; result.textContent = '任务已提交 · 正在排队（示意状态）';
  setTimeout(() => {
    btn.disabled = false; btn.innerHTML = `${icon('i-play','icon icon-sm')}重新运行`;
    result.innerHTML = '<b>运行完成 · 1.8s</b><br>00:00–00:06　今天我们讨论如何把访谈资料转成可检索文本。<br><span style="color:var(--t3)">说话人区分字段仍未声明，需用真实业务样本进一步验证。</span>';
  }, 850);
}

/* ---------- 助手侧栏 ---------- */
let drawerTimer = null;
function openDrawer(prefill){
  $('#drawer').classList.add('open');
  $('#drawer').setAttribute('aria-hidden', 'false');
  $('#scrim').classList.add('show');
  if (prefill) $('#drInput').value = prefill;
  if (!$('#drBody').dataset.seeded){
    $('#drBody').innerHTML = `
      <div class="msg bot"><div class="bubble">
        我可以在<b>当前算子广场</b>范围内帮你选算子。描述你的处理任务即可，例如输入格式、期望输出结构、是否需要时间戳。<br><br>
        找不到合适的候选时，我会提示是否扩大到火山引擎全平台。
      </div></div>`;
    $('#drBody').dataset.seeded = '1';
  }
  setTimeout(() => $('#drInput').focus(), 240);
}
function closeDrawer(){
  $('#drawer').classList.remove('open');
  $('#drawer').setAttribute('aria-hidden', 'true');
  $('#scrim').classList.remove('show');
  if (drawerTimer) { clearTimeout(drawerTimer); drawerTimer = null; }
  $('#aiEntry').focus();
}

/* ---------- 任务解析（确定性关键词映射 · 非模型输出） ----------
   改写任务描述后，解析规则与候选证据均由算子的方案示意字段推导（见文件头声明，
   非现网元数据）；识别不出处理目标时进入「澄清追问」态，不硬吐一套条件。 */
const LEX = {
  goal: [
    [/翻译|译制|多语言|字幕翻译/, '转换'],
    [/清晰化|超分|增强|画质|去噪|降噪|修复|擦除|擦掉|去水印|去掉水印|锐化/, '转换'],   // ⚠️ 语义上属「增强与修复」，当前五类无对应，暂归转换（见 IA 待裁）
    [/重采样|缩放|缩小|缩到|压缩|尺寸|分辨率|降采样|转码|格式转换|合并|拼接|模糊|剪辑/, '转换'],
    [/转文字|转写|听写|字幕|时间戳|识别|提取|抽帧|分镜|解析|asr/i, '识别与提取'],
    [/生成|创作|文案|剧本|脚本|配音|合成|裂变/, '生成'],
    [/理解|分析|洞察|摘要/, '分析'],
    [/检索|向量|搜索|embedding/i, '检索'],
  ],
  inMode: [[/视频|mp4|mov|影片|片段/i,'视频'],[/音频|录音|语音|人声|mp3|wav/i,'音频'],[/图片|图像|照片|jpg|png/i,'图片'],[/文本|文字|剧本|文稿|txt/i,'文本']],
  outMode:[[/成文本|转文字|文稿|文本|json|字幕/i,'文本'],[/成视频|输出视频|视频文件/i,'视频'],[/成音频|配音|语音输出/i,'音频'],[/成图片|输出图片|帧/i,'图片']],
};
let PARSED = null;
let aiSeq = 0;
let LAST_TEXT = '';

function parseTask(text){
  const pick = rules => { for (const [re, v] of rules) if (re.test(text)) return v; return null; };
  const goal = pick(LEX.goal);
  const p = {
    goal,
    inMode: pick(LEX.inMode),
    outMode: pick(LEX.outMode),
    lang: /中文|普通话|汉语/.test(text) ? '中文' : (/英文|english/i.test(text) ? '英文' : null),
    needTs: /时间戳|时间轴|逐句|分句/.test(text),
    needSpk: /说话人|区分谁|谁说|speaker|分离/i.test(text),
  };
  // 翻译类任务：输出未明说时按输入模态推定
  if (goal === '转换' && /翻译/.test(text) && !p.outMode) p.outMode = p.inMode;
  return p;
}

function condChips(p){
  const out = [];
  if (p.goal)    out.push({ k:'处理目标', v:p.goal,   field:'goal' });
  if (p.inMode)  out.push({ k:'输入',     v:p.inMode, field:'in' });
  if (p.outMode) out.push({ k:'输出',     v:p.outMode,field:'out' });
  if (p.lang)    out.push({ k:'语言',     v:p.lang });
  if (p.needTs)  out.push({ k:'时间戳',   v:'需要' });
  if (p.needSpk) out.push({ k:'说话人区分', v:'需验证', undeclared:true });
  return out;
}

/* 证据由算子的方案示意字段推导，不写死文案（字段来源见文件头声明） */
function evidenceFor(op, p){
  const ev = [];
  if (p.inMode)  ev.push(op.in.includes(p.inMode)
      ? ['met','满足',`输入支持${p.inMode}：${op.in.join(' + ')}`]
      : ['action','额外动作',`输入为 ${op.in.join(' + ')}，需先把${p.inMode}转成该形态`]);
  if (p.outMode) ev.push(op.out.includes(p.outMode)
      ? ['met','满足',`输出${p.outMode}：${op.out.join(' · ')}`]
      : ['no','不满足',`输出为 ${op.out.join(' · ')}，与期望的${p.outMode}不一致`]);
  /* 格式：当前解析器不产生格式条件 → 字段有值只能说明「已声明」，不能说明「满足任务」。
     故渲染为中性信息行（info），不计入满足/额外动作/未声明/不满足四态统计。
     ⚠️ 若日后解析器引入格式条件（p.fmt），此处需改回按四态判定。 */
  ev.push(op.fmt === '未声明'
    ? ['info', '未提供', '格式：文档未提供']
    : ['info', '已声明', `格式：${op.fmt}`]);
  if (p.needTs) ev.push(op.ts === true ? ['met','满足','文档声明含句级时间戳']
      : op.ts === 'undecl' ? ['undecl','未声明','时间戳字段的粒度与单位未声明']
      : ['undecl','未声明','未说明是否输出时间戳']);
  if (p.needSpk) ev.push(op.spk === 'met' ? ['met','满足','speaker 字段原生返回']
      : ['undecl','未声明','说话人区分效果未在文档中声明']);
  /* 在线体验：可选验证支路。没有它不影响算子是否适配任务 → 中性信息行，不计入四态。 */
  ev.push(op.try ? ['info','可在线体验','可先用平台样例验证']
                 : ['info','暂不可在线体验','可读契约后直接接入']);
  /* 可得性：回答「当前能不能用」，是所有选型任务的通用前置约束 → 保留在四态。 */
  const stMap = { ok:['met','满足','当前账号可用'], perm:['action','额外动作','权限待确认，首次调用前需确认服务已开通'],
                  key:['action','额外动作','需配置 API Key'], undecl:['undecl','未声明','可得性字段未声明'] };
  ev.push(stMap[op.st]);
  return ev;
}

/* 强动词约束：任务里出现明确能力动词时，候选必须在名称/描述中命中同义族，
   且主输入模态一致。否则宁可返回空——「当前范围没有」比塞一个近似算子诚实。 */
// [任务动词, 算子名称/描述同义族, 是否要求「输出模态 = 输入模态」（增强/修复类同模态变换）]
const STRONG = [
  [/清晰化|超分|画质|增强|锐化/, /超分|清晰|画质|增强|修复/, true],
  [/擦除|擦掉|去水印|去掉水印|去字幕/, /擦除|修复/,          true],
  [/翻译/,                      /翻译/,                     false],
  [/抽帧|关键帧/,               /抽帧|采样|关键帧/,          false],
  [/分镜/,                      /分镜/,                     false],
  [/向量|embedding/i,           /向量|检索|embedding/i,      false],
  [/说话人|分离/,               /说话人|分离|识别/,          false],
];
function rankCandidates(p, text=''){
  const strong = STRONG.find(([q]) => q.test(text));
  const kws = (text.match(/[\u4e00-\u9fa5]{2,4}/g) || []).filter(w => w.length >= 2);
  const score = op => {
    let n = 0;
    // 名称/描述命中任务原词：确保「翻译」这类具体动词优先于同类目其它算子
    if (kws.some(w => op.n.includes(w))) n += 5;
    else if (kws.some(w => op.d.includes(w))) n += 1;
    if (p.goal && op.g === p.goal) n += 4;
    if (p.inMode && op.in.includes(p.inMode)) n += 3;
    if (p.outMode && op.out.includes(p.outMode)) n += 3;
    if (op.try) n += 1;
    if (op.st === 'ok') n += 1;
    return n;
  };
  let pool = OPS;
  if (strong){
    pool = pool.filter(o => strong[1].test(o.n + o.d));
    if (p.inMode)  pool = pool.filter(o => o.in.includes(p.inMode));
    if (p.outMode) pool = pool.filter(o => o.out.includes(p.outMode));
    // 同模态变换类（清晰化/擦除）：输出必须与输入同模态，否则是另一件事
    else if (strong[2] && p.inMode) pool = pool.filter(o => o.out.includes(p.inMode));
  }
  return pool.filter(o => !p.goal || o.g === p.goal || score(o) >= 4)
            .map(o => [o, score(o)]).filter(([,n]) => n > 0)
            .sort((a,b) => b[1]-a[1]).slice(0,3).map(([o]) => o);
}

function runAI(text){
  const body = $('#drBody');
  LAST_TEXT = text;
  const wid = 'aiWork' + (++aiSeq);
  body.insertAdjacentHTML('beforeend', `<div class="msg user"><div class="bubble">${esc(text)}</div></div>`);
  body.insertAdjacentHTML('beforeend', `
    <div class="msg bot" id="${wid}">
      <div class="progress"><span class="spin"></span><span>正在理解任务并检索当前范围内的算子…</span><button class="cancel">取消</button></div>
    </div>`);
  body.scrollTop = body.scrollHeight;
  const wEl = document.getElementById(wid);
  wEl.querySelector('.cancel').onclick = () => { clearTimeout(drawerTimer); wEl.remove(); };

  drawerTimer = setTimeout(() => {
    const w = document.getElementById(wid); if (!w) return;
    const p = parseTask(text);

    /* 澄清追问态：处理目标识别不出来时不硬猜 */
    if (!p.goal){
      // 🔴 不让用户在平台分类词里选（「清晰化」到底算转换还是生成？那是平台的分类学）。
      //    改为按已识别的输入模态，给出用任务语言表述的意图选项。
      const m = p.inMode || '数据';
      const OPTS = {
        图片: [['让图片更清晰 / 提升画质','清晰化'],['改变图片尺寸或格式','重采样'],['从图片里提取文字','识别提取'],['用图片生成新内容','生成']],
        视频: [['把画面里的东西去掉','擦除'],['转成文字或字幕','转文字'],['换语言 / 做翻译','翻译'],['剪辑、合并或改分辨率','剪辑'],['理解视频讲了什么','理解分析']],
        音频: [['转成文字','转文字'],['合成或复刻声音','语音合成'],['切分 / 转格式','格式转换']],
        文本: [['提取结构化信息','提取'],['生成新文本','生成'],['做检索 / 向量化','向量检索']],
        数据: [['提取信息','提取'],['做格式或内容转换','转换'],['生成新内容','生成'],['分析理解','理解分析'],['检索','检索']],
      }[m] || [];
      w.innerHTML = `
        <div class="bubble">
          我看懂了输入是<b>${m}</b>，但还不确定你想对它做什么。<b>按你的说法选一个</b>就行，不用管平台怎么分类：
        </div>
        <div class="parsed">
          <div class="conds" style="flex-direction:column;align-items:stretch;gap:6px">
            ${OPTS.map(([label, kw]) => `<button class="cond intent" data-clarify="${kw}">${label}</button>`).join('')}
          </div>
          <p class="tip" style="margin:10px 0 0">都不是？直接把任务再说具体一点，我重新解析。</p>
        </div>`;
      w.querySelectorAll('[data-clarify]').forEach(b => b.onclick = () => runAI(text + ' ' + b.dataset.clarify));
      body.scrollTop = body.scrollHeight; return;
    }

    const cands = rankCandidates(p, text);
    PARSED = p;
    const undeclCount = cands.reduce((n,o) => n + evidenceFor(o,p).filter(e => e[0]==='undecl').length, 0);

    w.innerHTML = renderResult(p, cands, undeclCount);
    bindResult(w, p);
    body.scrollTop = body.scrollHeight;
  }, 1400);
}

function renderResult(p, cands, undeclCount){
  return `
    <div class="bubble">
      我把任务拆成了检索条件，并在<b>当前算子广场</b>范围内找到 <b>${cands.length}</b> 个候选${undeclCount ? `。其中 <b>${undeclCount}</b> 项条件在算子元数据中<b>未声明</b>，需要进入验证确认` : ''}。
    </div>
    <div class="parsed">
      <h5>解析出的条件（可编辑）</h5>
      <p class="tip">这些条件会转成算子广场的确定性筛选，你可以先在这里删改。</p>
      <div class="conds">${condChips(p).map((c,i) =>
        `<span class="cond${c.undeclared?' undeclared':''}">${c.undeclared?'未声明 · ':''}${esc(c.k)}：${esc(c.v)}<button class="x" data-drop="${i}" aria-label="移除条件 ${esc(c.k)}">${icon('i-close','icon icon-sm')}</button></span>`).join('')}</div>
    </div>
    ${cands.length ? cands.map(op => `
      <div class="cand">
        <div class="cand-head"><span class="cand-name">${esc(op.n)}</span><span class="cand-tag">${op.g}</span></div>
        ${evidenceFor(op,p).map(([c,st,t]) => `<div class="ev ${c}"><span class="st">${st}</span><span class="txt">${esc(t)}</span></div>`).join('')}
        <div class="cand-foot">
          <button class="link-act" data-cand-detail="${esc(op.n)}">查看详情${icon('i-chev-r','icon icon-sm')}</button>
          ${op.try ? `<button class="link-act" data-cand-try="${esc(op.n)}">用在线体验验证${icon('i-chev-r','icon icon-sm')}</button>` : ''}
        </div>
      </div>`).join('')
    : `<div class="parsed" style="border-color:var(--border);background:#fcfcfd">
         <h5 style="color:var(--t1)">当前范围内没有满足条件的候选</h5>
         <p class="tip">已按上述条件在 <b>华南 1（广州）· 版本 0.7.2 · 在线</b> 范围内检索。<br>该结果只说明<b>当前范围</b>没有，不代表平台不具备该能力。</p>
         <div class="conds" style="gap:8px">
           <button class="cond" id="noResWiden">切换到火山引擎全平台</button>
           <button class="cond" id="noResRelax">放宽条件后重试</button>
         </div>
       </div>`}
    ${cands.length ? `<button class="apply-cta" id="applyCTA">在算子广场查看候选${icon('i-arrow-r')}</button>
    <p class="apply-note">条件将作为查询参数回填到算子广场，可在页面上继续修改或撤销。<br>助手不直接改动页面，这一步由你确认。</p>` : ''}`
}

function bindResult(w, p){
    w.querySelectorAll('[data-cand-detail]').forEach(b => b.onclick = () => { closeDrawer(); openDetail(b.dataset.candDetail); });
  w.querySelectorAll('[data-cand-try]').forEach(b => b.onclick = () => { closeDrawer(); openDetail(b.dataset.candTry);
    setTimeout(() => $('#detailContract') && $('#detailContract').scrollIntoView({block:'start'}), 260); });
  // 条件可删：移除后立即用剩余条件重算候选（真「可编辑」，不是文案）
  w.querySelectorAll('[data-drop]').forEach(btn => btn.onclick = () => {
    const chips = condChips(PARSED); const c = chips[+btn.dataset.drop]; if (!c) return;
    if (c.field === 'goal') PARSED.goal = null;
    else if (c.field === 'in') PARSED.inMode = null;
    else if (c.field === 'out') PARSED.outMode = null;
    else if (c.k === '语言') PARSED.lang = null;
    else if (c.k === '时间戳') PARSED.needTs = false;
    else if (c.k === '说话人区分') PARSED.needSpk = false;
    rerender(w, PARSED);
  });
  const widen = $('#noResWiden');
  if (widen) widen.onclick = () => {
    $$('#scopeSeg button').forEach(x => x.classList.toggle('on', x.dataset.scope === 'all'));
    w.insertAdjacentHTML('beforeend', `<div class="bubble" style="margin-top:10px">已切换到<b>火山引擎全平台</b>范围。<br>该范围内可见相关能力：<b>视频超分</b>（华北 2 · 在线）、<b>图像 Embedding</b> 与 <b>图像 OCR</b>（AI 体验中心）。<br><span style="color:var(--t3);font-size:12px">跨范围能力需在对应地域/产品下开通后使用，此处仅作可达性提示。</span></div>`);
    $('#drBody').scrollTop = $('#drBody').scrollHeight;
  };
  const relax = $('#noResRelax'); if (relax) relax.onclick = () => { $('#drInput').focus(); };
  const cta = $('#applyCTA'); if (cta) cta.onclick = applyFromAI;
}

function rerender(w, p){
  const body = $('#drBody');
  const cands = rankCandidates(p, LAST_TEXT);
  const undeclCount = cands.reduce((n,o) => n + evidenceFor(o,p).filter(e => e[0]==='undecl').length, 0);
  w.innerHTML = renderResult(p, cands, undeclCount);
  bindResult(w, p);
  body.scrollTop = body.scrollHeight;
}

function applyFromAI(){
  const p = PARSED; if (!p) return;
  S.ai = true;
  S.goal = p.goal || '全部'; S.inMode = p.inMode; S.outMode = p.outMode; S.q = '';
  $('#q').value = ''; $('#searchWrap').classList.remove('has-value');
  S.aiConds = condChips(p);
  syncGoalChips(); renderApplied(); render(); pushURL();
  closeDrawer();
  $('#results').scrollTop = 0;
}

/* ---------- 引导气泡 ---------- */
function initCoach(){
  const coach = $('#coach');
  // 定位：贴发现区右下，箭头朝上指向 AI 按钮 —— 不覆盖按钮/输入框/示例 chip
  const place = () => {
    const disc = $('.discovery').getBoundingClientRect();
    const btn  = $('#aiEntry').getBoundingClientRect();
    coach.style.right = (disc.right - btn.right) + 'px';
    coach.style.top   = (btn.bottom - disc.top + 6) + 'px';
  };
  if (localStorage.getItem('coachDismissed') === '1'){ coach.hidden = true; return; }
  coach.hidden = false; place();
  $('#coachClose').onclick = () => {
    coach.hidden = true;
    localStorage.setItem('coachDismissed', '1');
    $('#aiEntry').focus();
  };
}

/* ---------- 绑定 ---------- */
function init(){
  syncGoalChips();
  render();
  renderApplied();
  initCoach();

  const qi = $('#q');
  qi.addEventListener('input', () => {          // 即时返回，不调大模型、不显示 AI loading
    S.q = qi.value.trim();
    $('#searchWrap').classList.toggle('has-value', !!qi.value);
    render(); pushURL();
  });
  $('#qClear').onclick = () => { qi.value=''; S.q=''; $('#searchWrap').classList.remove('has-value'); qi.focus(); render(); pushURL(); };

  $$('.ex-chip').forEach(b => b.addEventListener('click', () => {
    // 情境任务示例：短查询走确定性检索；复杂任务交助手
    const t = b.dataset.ex;
    if (t.includes('访谈视频')) { openDrawer(t); }
    else { qi.value = t.replace(/到指定尺寸|从 | 中做/g,' ').trim(); S.q = qi.value; $('#searchWrap').classList.add('has-value'); render(); pushURL(); }
  }));

  $$('#runSeg button').forEach(b => b.addEventListener('click', () => {
    $$('#runSeg button').forEach(x => { x.classList.remove('on'); x.setAttribute('aria-selected','false'); });
    b.classList.add('on'); b.setAttribute('aria-selected','true');
    S.run = b.dataset.run; render(); pushURL();
  }));

  $$('.filterbar [data-facet]').forEach(b => {
    b.setAttribute('aria-expanded','false');
    b.addEventListener('click', e => { e.stopPropagation(); openFacet(b); });
  });
  document.addEventListener('click', e => { if (!e.target.closest('#facetPop')) closeFacet(); if (!e.target.closest('#anchorPop') && !e.target.closest('#anchorBtn')) closeAnchor(); });

  $('#tiToggle').onclick = () => {
    const ti = $('#taskIndex'); const open = ti.classList.toggle('open');
    $('#tiToggle').setAttribute('aria-expanded', String(open));
    $('#tiToggle').querySelector('.r').firstChild.textContent = open ? '收起' : '展开';
  };

  $('#anchorBtn').onclick = e => { e.stopPropagation(); openAnchor(); };
  $('#aiEntry').onclick = () => openDrawer('');
  $('#drClose').onclick = closeDrawer;
  $('#scrim').onclick = closeDrawer;
  $('#drSend').onclick = () => {
    const v = $('#drInput').value.trim(); if (!v) return;
    $('#drInput').value = ''; runAI(v);
  };
  $('#drInput').addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey){ e.preventDefault(); $('#drSend').click(); }
  });
  $$('#scopeSeg button').forEach(b => b.addEventListener('click', () => {
    $$('#scopeSeg button').forEach(x => x.classList.remove('on'));
    b.classList.add('on');
  }));

  $('#resetAll').onclick = resetAll;
  $('#cmpClear').onclick = () => { S.compare.clear(); render(); syncCompare(); };
  $('#cmpGo').onclick = openCompare;
  $('#cmpClose').onclick = closeCompare; $('#cmpScrim').onclick = closeCompare;

  $('#detailBack').onclick = closeDetail;
  $('#detailQuick').onclick = () => $('#detailContract').scrollIntoView({behavior:'smooth',block:'start'});
  $('#detailAPI').onclick = () => $('#detailAccess').scrollIntoView({behavior:'smooth',block:'center'});
  $('#precheckBtn').onclick = runPrecheck; $('#sampleRunBtn').onclick = runSample;
  $('#accessCTA').onclick = () => alert('进入现有 API 接入三步向导（示意）：选择 API Key → 复制请求代码 → 发起首次调用。');

  $('#viewGrid').onclick = () => setView('grid');
  $('#viewList').onclick = () => setView('list');

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if ($('#drawer').classList.contains('open')) return closeDrawer();
    if ($('#cmpDrawer').classList.contains('open')) return closeCompare();
    if ($('#detailView').classList.contains('open')) return closeDetail();
    if (!$('#anchorPop').hidden) return closeAnchor();
    if (!$('#facetPop').hidden) return closeFacet();
    if (!$('#coach').hidden) { $('#coachClose').click(); }
  });

  // 支持从深链接进入（AI 回填的 URL 可直接分享）
  const p = new URLSearchParams(location.search);
  if (p.get('goal')) S.goal = p.get('goal');
  if (p.get('input')) S.inMode = p.get('input');
  if (p.get('output')) S.outMode = p.get('output');
  if (p.get('format')) S.fmt = p.get('format');
  if (p.get('status')) S.status = p.get('status');
  if (p.get('q')) { S.q = p.get('q'); qi.value = S.q; $('#searchWrap').classList.add('has-value'); }
  if (p.get('from') === 'assistant') { S.ai = true; }
  if ([...p.keys()].length){ syncGoalChips(); renderApplied(); render(); }
}
function setView(v){
  S.view = v;
  $('#viewGrid').classList.toggle('on', v==='grid'); $('#viewGrid').setAttribute('aria-pressed', String(v==='grid'));
  $('#viewList').classList.toggle('on', v==='list'); $('#viewList').setAttribute('aria-pressed', String(v==='list'));
  document.querySelectorAll('.grid').forEach(g => g.style.gridTemplateColumns = v==='grid' ? 'repeat(3,1fr)' : '1fr');
}

/* 暴露给渲染脚本驱动状态截图 */
window.__proto = { openDrawer, runAI, applyFromAI, resetAll, openDetail, openCompare, runPrecheck, runSample, S,
  dismissCoach: () => { $('#coach').hidden = true; localStorage.setItem('coachDismissed','1'); },
  expandIndex: () => $('#tiToggle').click() };

document.addEventListener('DOMContentLoaded', init);
})();
