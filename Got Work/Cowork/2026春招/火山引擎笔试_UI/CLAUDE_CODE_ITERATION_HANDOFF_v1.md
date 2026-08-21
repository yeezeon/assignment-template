# CLAUDE CODE 迭代交接 · 算子广场交互原型 v1

> ⏱️ **本文是 2026-08-16 单 session 的过程快照，不是当前状态。**
> **Git 状态**：文中「未提交 / 全部 untracked」在 2026-08-16 当时属实；**当前 UI 目录已跟踪 118 个文件并已产生后续提交**（`4ca2afe` 笔试交付定稿 · `41c23e8` 面试准备）。当前状态以 `SESSION_CHECKPOINT_火山引擎笔试.md` / `HANDOFF_STATUS.md` 为准。
> **产品口径**：文中 `需转换`（L158）与 `始终可直达`（L384）是**当时实现**，已被 **v2.3 状态模型**取代（→ `额外动作` / `不因验证增加前置门槛`）。**本文不得作为施工依据**，当前语义真值见 `火山引擎笔试_当前口径覆盖层_v2.3.md`。
**记录范围**：2026-08-16 单 session 内，从 `算子广场_默认态_v1.html`（静态一屏）到 `算子广场_交互原型.html`（S0–S8 可点击）的**逐轮**过程。
**性质**：过程复盘 + 证据台账。**不覆盖** `HANDOFF_STATUS.md`（交付状态）/ `INTERACTION_STATE_MAP.md`（状态表）/ `SESSION_CHECKPOINT.md`。
**未提交 Git。**〔⏱️ 2026-08-16 当时状态；现已提交，见文件头〕

> 📌 **本文所有结论绑定到具体文件、行号锚点、截图或实测输出。**凡属推断一律标注。

---

## §0 文件与产物清单（实测）

| 文件 | 行数 | 性质 |
|---|---|---|
| `算子广场_交互原型.html` | 295 | 新建 · 结构 + SVG symbol 图标族 |
| `styles/volcano-console.css` | 441 | 新建 · 约 150 个类选择器 |
| `scripts/operator-plaza.js` | 789 | 新建 · 32 个函数 + 6 个数据常量 |
| `render_states.js` | 115 | 新建 · Playwright 状态截图 + 断言（`render_default.js` **未改动**） |
| `artifacts/*.png` | 13 张 | S0–S8 + A/B + 宽屏验证 |

**只读基线（全程未改）**：`算子广场_默认态_v1.html` · `算子广场_默认态_v1.png` · `render_default.js` · `references/01–06`

---

## §1 逐轮还原

### R0 · 接手与基线诊断

**任务**：`CLAUDE_CODE_HANDOFF_算子广场_UI迭代.md` —— 以 v1 为基线提升还原精度、补交互，不重做研究。

**检查**：`火山引擎笔试_IA_v1.2_S185.md`（产品逻辑）· `算子广场_默认态_v1.html`（61 行静态页）· `算子广场_默认态_v1.png`（基线渲染）· `references/01–06`（6 张现网截图）

**发现（v1 与 references/01 的五处偏差）**：

| # | v1 | 现网 |
|---|---|---|
| 1 | 灰底 + 独立描边圆角卡片墙 | **一整块白色面板** |
| 2 | 卡片各自带 border + shadow | 网格单元，分隔极淡 |
| 3 | 信息密度高、留白少 | 留白大 |
| 4 | 顶部是「算子广场」页面标题 + tabs | 顶部是**环境条**（计数/在线离线/版本/模态） |
| 5 | 图标混用字符 `☰ ▦ ◉ ⌗ ✦ ⌕` | 统一线性图标族 |

🔴 **最严重的不是视觉**：`算子广场_默认态_v1.png` 里 **`AI 帮我选算子` 按钮完全不可见**——被 coach mark 覆盖。核心设计升级不可见、不可点。

**判断性质**：五处偏差 = **事实**（并排比对得出）；「AI 入口被遮挡」= **事实**（基线截图直证）。

---

### R1 · P0 入口可见性 + P1 还原 + P2 状态机

**为什么**：handoff §6 明确 P0 未完成前不做装饰性优化。

**改动**：

| 文件 | 改动 |
|---|---|
| `算子广场_交互原型.html` | 新建。`<svg><defs>` 内 25 个 `<symbol>` 图标（1.5 线宽，**零 emoji**）；`.topbar / .sidenav / .panel` 三段外壳；`.envbar` 沿用现网工具栏结构 |
| `styles/volcano-console.css` | 新建。`:root` token（`--brand / --ai / --t1..t4 / --r6/8/12`）；`.panel` 改为**单块白面板**；`.grid` 用 `gap:1px + background:var(--border)` 造发丝线单元 |
| `scripts/operator-plaza.js` | 新建。`OPS[]` 22 条算子数据；`match() / cardHTML() / render()` 渲染管线；`initCoach()` 按 AI 按钮几何定位气泡 |
| `render_states.js` | 新建。`elementFromPoint` 命中断言 + METRICS 测量 |

**Coach mark 解法**（`initCoach()`，`scripts/operator-plaza.js:667`）：不再固定 `right/top`，改为 JS 计算 —— 右缘对齐 AI 按钮右缘、**顶边 = 按钮底边 + 6px、箭头朝上**。`localStorage.coachDismissed` 持久化。

**验证**：
```
AI 入口可点检测: {"ok":true,"tag":"ai-entry","rect":{"x":1254,"y":171,"w":149,"h":44}}
console: clean
```
**产出**：`S0_默认态.png` … `S6_任务能力索引展开.png`

---

### R2 · 跨地域实况 → 推翻一条核心主张

**收到**：4 张跨地域现网截图（华北2 在线/离线、华东2 在线）。

**发现（全部事实，截图直证）**：

1. 🔴 **卡片右上角有 `在线体验` 徽标**；北京/上海顶栏有 **`算子体验` 一级导航**（广州没有）。
   → **「现网从发现到接入之间没有任何验证步骤」这一主张作废。**
2. **算子数随范围剧变**：广州在线 **22** / 北京在线 **39** / **北京离线 132** / 上海在线 **35**。原「离线 Tab 未测」解除。
3. **模态至少六类**：文档 · 视频 · 音频 · 图片 · 多模态 · 向量检索（原记四类）。
4. 离线算子标签体系与在线**完全不同**（`doc/docx/pdf/office/格式转化` vs `视频/内容创作/在线`）。

**为什么改**：主张错了就不能继续用它论证。**修正后的表述更强**——不否定平台投入，只指出链路断点：*验证能力已存在，但位置与覆盖是断的（平行一级入口 · 仅部分算子 · 地域不一致）*。

**改动**：
- `scripts/operator-plaza.js`：`OPS[]` 加 `try:true` 字段（3 个算子，对应现网实见徽标）；`cardHTML()` 加 `.try-badge`；契约行加 `· 暂不可体验`；`EVID` 措辞改「用在线体验验证」
- `styles/volcano-console.css`：新增 `.try-badge / .try-badge.off`
- `SHAPES[]` 补「文档→文本」列

**性质**：① ②③④ = **事实**；「P3 样例运行成本下调」= **设计判断**（因为不再是新建能力）。

---

### R3 · 卡片 hover 双动作 + AI 体验中心

**收到**：hover 截图（`代码调用` + `在线体验` 并排）+ `AI 体验中心 / AI 数据湖服务` 页截图。

**发现**：
1. 现网 hover = **双按钮**（白底描边 + 蓝紫实底），不是我做的单个「查看详情」。
2. **平台已有一条真正的总览带**（四张场景卡 + 多模态算子网格 + 「算子广场 →」）。→ 平台其实有两层（能力橱窗 / 工作界面），**两层之间没有连续性**：体验中心给的是任务级场景，进广场后任务消失。

**为什么改**：① 是可直接照搬的现网行为；② 给「任务能力索引」换了一个**更强的定位**——不是「回应考点①的展示模块」，而是**把任务级视角带回工作界面的装置**。

**改动 / 冲突处理**：
- user 并行实现了 `.hover-actions`（贴卡片底部全宽）；我也加了一套 `.card-actions`（footer 内联）→ **卡片出现两套双按钮**，宽的那套盖住状态行。
- **删我的、留 user 的**（更贴现网）。焦点回归选择器从 `[data-detail]` 改挂 `[data-code]`（`openDetail()` 内），否则详情返回后焦点丢失。
- 无体验能力的算子补 `.hover-actions button.muted`（`暂不可体验` disabled），不留空白。
- 🔴 **删除 `.card-pop`（hover 全文浮层）**——它盖住了输入/输出契约字段，而本方案的论点就是「不该靠 hover 才能判断」。留着即自相矛盾。

---

### R4 · 七问（尺寸 / 对比条 / 状态对齐 / 披露理由 / 免责行 / 锚点 / 地域截图）

**发现（实测）**：`.app{width:1440px;height:900px}` 写死 → Chrome 全屏留白、页面整体滚动 → 对比条与助手免责行被推出视口。**三个问题同一根因。**

**改动**：

| 位置 | 改动 |
|---|---|
| `.app` | `width:100%; min-width:1280px; height:100vh; position:relative` |
| `body` | `+overflow:hidden` |
| `.cmpbar` | `position:absolute` → `fixed` |
| `.drawer` | `height:900px` → `100vh` |
| `.env-count` | 16px + `<b>` 20px；「当前可见」拆成 `.env-scope` 12px 灰底 chip |
| `#anchorBtn` | **实装** `openAnchor()`（`scripts/operator-plaza.js:229`）：浮层列处理目标 + 计数，点击 `scrollIntoView`，顶部固定写「仅滚动定位，**不改变当前结果集**」 |

**验证**：
```
1440×900  app 1440×900  panel 1230×840  pageScroll:false
1920×1080 app 1920×1080 panel 1710×1020 pageScroll:false
2560×1440 app 2560×1440 panel 2350×1380 pageScroll:false
对比条: {"bottom":1060,"vh":1080,"visible":true}
助手免责行: {"bottom":1057,"vh":1080,"visible":true}
锚点项: ['识别与提取5','转换9','生成6','分析1','检索1']
定位后结果集是否不变: true ( 22 )
```
**产出**：`S0_宽屏1920_锚点+对比条.png`

**「当前可见」的披露理由（设计判断）**：现网原文「算子 22 个」隐含「平台有 22 个」；实测 22 只在 *广州·0.7.2·在线·当前账号* 四元组下成立。加「当前可见」= 把隐含的范围限定显性化，服务三件事：判断是范围问题还是平台没有 / 切范围时数字跳变有解释 / 落实 IA §11 诚实边界第 2 条。

**「要不要截全地域算子」的答复（判断）**：不需要全量。四个数据点已足够支撑设计决策；全量会诱使把示意数据当真实统计，反增被追问风险。

---

### R5 · 五问（助手是否接 API / 层级 / 圆角 / 线框 / 对比框）

**🔴 最重的发现：助手是纯写死的。** 原 `runAI()` 是 `setTimeout` + 硬编码 HTML —— **任何输入都返回同一套条件**。对话卡片「查看详情」是无绑定空按钮。**评委随手改一句任务描述即穿帮。**

**改动（`scripts/operator-plaza.js`）—— 改成确定性关键词解析，不接模型**：

| 新增 | 位置 | 作用 |
|---|---|---|
| `LEX{goal,inMode,outMode}` | :428 | 词表映射处理目标 / 输入模态 / 输出模态 |
| `parseTask(text)` | :445 | 解析出 goal/inMode/outMode/lang/needTs/needSpk |
| `condChips(p)` | :461 | 条件 → chips 数据 |
| `evidenceFor(op,p)` | :473 | **证据从算子真实字段推导**（不写死）：输入不匹配→需转换〔⏱️ 当时实现，v2.3 已改称「额外动作」〕；`fmt==='未声明'`→未声明；`op.try`→已支持在线体验；`op.st`→四态 |
| `rankCandidates(p,text)` | :508 | 名称命中任务原词 +5 / goal 匹配 +4 / 输入输出各 +3 |

**同轮视觉改动**：
- 层级：`.env-count b` 20px；`.env-scope` 12px chip
- 去线框：`.grid` 去外框 · `.chipbtn` 默认 `border:transparent` · `.taskindex` 去框 · `.ex-chip` 去框
- 圆角缺口：`.main{background:var(--sidebar)}` ← ⚠️ **此法未奏效**（R6 复现）

**验证**：
```
『我想翻译视频』→ 视频翻译 / 视频修复 / 视频智能剪辑
『访谈视频转带时间戳中文文本』→ 语音转文字×2 / 短剧剧本解析
『把图片缩到 200x200』→ 图片重采样 / …
『随便做点什么』→ 进澄清态
```

---

### R6 · 四问（清晰化任务 / envbar 对齐 / 圆角仍在 / A-B）

**「我想批量清晰化图片」暴露的问题**：解析出「转换 / 图片」后命中了 **`图片重采样`** —— 但该算子文档明写「**仅支持降采样**」，它让图片变小不是变清晰。**证据推导只比对模态、不比对语义能力。**

**改动**：新增 `STRONG[]`（`scripts/operator-plaza.js:499`）—— 任务含明确能力动词时，候选必须在**名称或描述**命中同义族；增强/修复类（`sameModality=true`）另要求**输出模态 = 输入模态**。
配套：无结果态改为可操作块（`切换到火山引擎全平台` / `放宽条件后重试`），并写明「该结果只说明**当前范围**没有，不代表平台不具备该能力」。

**验证**：
```
『我想批量清晰化图片』→ ★ 无结果 + 扩范围   ← 正确（广州在线确实无图片超分）
『我想翻译视频』→ 视频翻译 / 视频字幕翻译     ← 精度提升
『把图片缩到200x200』→ 图片重采样             ← 正确（它就是降采样）
```

**envbar 对齐 → 定两套规则**：计数短语（算子/22/个）内部走基线；其余一律居中于 56px 条。为此把「当前可见」**移出** `.env-count`（原为其子元素，被两套系统同时拉扯）。
实测：`{bar:88, count:88, scope:87, run:88, ver:88}`

**圆架缺口 → 放弃填色，直接 `border-radius:0`**（`.panel`）。理由：零瑕疵优先于 1px 还原度，现网该圆角本身几乎不可见。

**A/B 产出**：`AB_A_发丝线分隔.png` · `AB_B_留白分组.png` · `AB_并排_卡片区.png`

---

### R7 · 四问（试试对齐 / 澄清态体验 / 紫带 / 字体）

**澄清态三处问题（user 批评全部成立）**：

| 问题 | 根因 | 修法 |
|---|---|---|
| 第二次输入卡住 | `id="aiWork"` 固定复用，第二轮 `$('#aiWork')` 抓到上一轮残留节点 | id 递增 `aiWork1/2/…`（`wid` 变量） |
| 「可编辑」不能编辑 | chips 无任何交互，**文案撒谎** | 加 `[data-drop]` 删除按钮 → `rerender(w,p)` 用剩余条件即时重算 |
| 逼用户套分类 | 澄清态列**平台分类词**（识别与提取/转换/…） | 改为按输入模态给**任务语言选项**（「让图片更清晰 / 改变尺寸 / 提取文字」） |

**为此重构**：把 `runAI()` 内联模板抽成 `renderResult(p,cands,undeclCount)`（:589）+ `bindResult(w,p)`（:621），使 `rerender()` 可复用而不重跑进度条。
⚠️ 过程中引入一个 TDZ 报错（`w0` 声明在使用之后），已改为 `const wEl`。

**配色（user 观察 → 我核证据）**：北京 hover 主按钮实测 **紫蓝实底 ≈#5B5CF6**，全站在紫带上变化。我原本引入 `#1664ff` 正蓝 = 塞了外来色相。
→ `--brand:#1664ff` → **`#5b5bf5`**；`--brand-weak → #f1f0fe`；关联色 `#0e55e0/#0f56df/#adc6ff/#dbe7ff` 一并替换。
→ **规则改写**：~~蓝=平台控件 / 紫=AI~~ → **同色相，靠填充方式区分**（AI = spark 图标 + 更强描边）。
**验证**：`grep '1664ff|adc6ff|eef3ff|dbe7ff' = 0`

**「试试」对齐 → 实测发现区有三档文字缩进**：
```
231  范围行图标 / 搜索框 / 试试 / 筛选条 / 卡片区
263  首个示例 chip 文字
272  搜索框占位文字
```
用户扫的是文字不是边框 → 三档缩进读起来无规则。
**解法**：去掉「试试」二字 + 首个 chip `margin-left:-12px` 回收内距 → **五处全落 231**。
实测：`{范围行文字:231, 搜索框:231, 首个示例文字:231, 筛选条:231, 卡片区:231}`

**抖音美好体（判断，非事实）**：**产品界面不换**。现网控制台用系统字体栈（苹方），抖音美好体是品牌/营销字体，换上去离现网更远。**笔试 PDF 标题层可用**——符合双层视觉。
⚠️ **诚实边界**：该判断来自截图字形观察，**未抓现网 computed `font-family`**。

---

### R8 · 定 B 版 + 卡片最小高度

**决策**：user 选 B（去发丝线留白分组）。

**改动**：
- 删除 `.app.airy` 整段 A/B 覆盖块，**折叠进基线**
- `.grid` → `border:0; background:transparent; gap:16px; padding:4px 0 0`
- `.card` → `padding:18px 20px 16px; min-height:196px; border-radius:8px; box-shadow:0 0 0 1px rgba(29,33,41,.045)`（用极淡 ring 代替 border）
- `.card--filler` → `background:transparent; box-shadow:none`（空位不再露灰）
- `.group{margin-top:26px}` · `.group-head{margin-bottom:14px}` · `.envbar/.filterbar` 去横向分隔线

**⚠️ 施工教训（值得记）**：首次改动**静默失败**——`.grid` / `.card` 两条规则被并发编辑改回旧值，我按旧串做的 Python `str.replace` 匹配不到就什么都不做、**不报错**，导致第一次渲染仍是老样子。
→ **改用行首标识定位重写**（`l.startswith('.grid{')`）才生效。**并发编辑场景下锚点要用行首标识，不要用整串匹配。**

**验证**：
```
卡片高度集合: [209] | 张数 22 | ✓ 全部齐平
grid: gap 16px, background rgba(0,0,0,0), borderTop 0px
```

---

## §2 Before / After 证据矩阵

| # | 项 | Before（证据） | After（证据） | 验证方式 |
|---|---|---|---|---|
| 1 | AI 入口 | `算子广场_默认态_v1.png` 中**不可见**（被气泡覆盖） | `S0_默认态.png` 首屏可见 | `elementFromPoint` → `ok:true`，`rect{x:1271,y:154,149×44}` |
| 2 | 气泡遮挡 | 覆盖搜索行右侧 | 箭头朝上、位于按钮下方 | `Coach 与其他点击目标重叠: []` |
| 3 | 视口自适应 | `.app` 写死 1440×900，Chrome 全屏留白 | 三档视口铺满 | `pageScroll:false` × 3 档 |
| 4 | 对比条 | 需滚动才可见 | 常驻视口底 | `{bottom:1060, vh:1080, visible:true}` |
| 5 | 助手免责行 | 需滚动 | 可见 | `{bottom:1057, vh:1080, visible:true}` |
| 6 | 卡片形态 | 发丝线网格 + 灰底空位 | 留白浮起卡片，空位透明 | 高度集合 `[209]` × 22 张 |
| 7 | 发现区对齐 | 三档缩进 231/263/272 | 五处全 231 | 逐元素 `getBoundingClientRect().left` |
| 8 | envbar 对齐 | 无规则（chip 被两套系统拉扯） | 两套规则 | 中线 `{88,88,87,88,88}` |
| 9 | 配色 | `#1664ff` 正蓝 + 紫，双色相 | 统一紫带 `#5b5bf5` | 正蓝 grep = **0** |
| 10 | 助手 | 写死，任何输入同一输出 | 确定性解析 | 5 组任务输入实测（见 R5/R6） |
| 11 | 第二次输入 | 卡在「正在理解…」 | 正常 | 连续两轮实测 |
| 12 | 条件「可编辑」 | 文案有、交互无 | 可删并重算 | `6 → 5 ✓` |
| 13 | 澄清态 | 列平台分类词 | 列任务语言选项 | 「提取结构化信息 / 生成新文本 / 做检索」 |
| 14 | 清晰化任务 | 误命中「图片重采样」（降采样） | 无结果 + 扩范围 | 强动词约束实测 |
| 15 | 卡片 hover | 单个「查看详情」 | 代码调用 + 在线体验（+ 对比） | `S1_卡片hover.png` |
| 16 | 圆角缺口 | 面板左上楔形 | `border-radius:0` | 视觉复核（user 两次指出后改） |
| 17 | 图标 | 字符 `☰▦◉⌗✦⌕` | 25 个 SVG symbol，1.5 线宽 | 源码 grep 无 emoji |

---

## §3 决策变更记录（含已废弃结论）

| # | 原结论 | 状态 | 取代它的 | 依据 |
|---|---|---|---|---|
| D1 | 现网从发现到接入**无任何验证步骤** | ⛔ **废弃** | 验证能力已存在，但**位置与覆盖是断的** | 在线体验徽标 + 算子体验一级导航（R2 截图） |
| D2 | 蓝色=平台控件 / 紫色=AI | ⛔ **废弃** | 统一紫带，**靠填充方式区分** | 现网主按钮实测 ≈#5B5CF6（R7） |
| D3 | 卡片用发丝线网格分隔 | ⛔ **废弃** | B 版留白分组 + min-height 齐平 | user A/B 冷判（R8） |
| D4 | hover 全文浮层 `.card-pop` | ⛔ **废弃** | 删除 | 它盖住契约字段，与「不该靠 hover 判断」自相矛盾（R3） |
| D5 | 对比 checkbox 放卡片右上角 | ⛔ 废弃 | → footer → **最终进 hover 行** | 右上角撞「在线体验」徽标；footer 被 hover-actions 覆盖（Playwright `intercepts pointer events`） |
| D6 | 面板保留 12px 圆角 + 底色填楔形 | ⛔ 废弃 | `border-radius:0` | 两次修改后缺口仍在（R6） |
| D7 | 澄清态列平台分类词 | ⛔ 废弃 | 任务语言选项 | user：「逼我思考很久，硬套进你预设的分类」（R7） |
| D8 | 「模态下拉与分组职责重复」 | ⛔ 废弃 | 它是**定位器**，应保留 | 选中音频时计数仍 22（未过滤） |
| D9 | 「22 个」是平台库存 | ⛔ 废弃 | 「**当前可见** N 个」 | 22/39/132/35 四点实测 |
| D10 | 「增强与修复」归入「转换」 | ⚠️ **权宜** | 应独立成类（待裁） | 「转换」已装 9 个算子，语义跨度过大 |

---

## §3b 判断性质速查（事实 / 设计判断 / 假设 / 已废弃）

| 轮次 | 结论 | 性质 | 凭据 |
|---|---|---|---|
| R0 | v1 与现网五处偏差 | 🟢 **事实** | 基线 PNG × `references/01` 并排 |
| R0 | AI 入口被气泡覆盖 | 🟢 **事实** | `算子广场_默认态_v1.png` 直证 |
| R1 | 气泡不再遮挡 | 🟢 **事实** | `elementFromPoint` → `ok:true` |
| R2 | 在线体验 / 算子体验存在 | 🟢 **事实** | 跨地域截图 |
| R2 | 22/39/132/35 | 🟢 **事实** | 四张截图计数 |
| R2 | 「P3 样例运行成本下调」 | 🔵 **设计判断** | 由「非新建能力」推得 |
| R3 | hover = 双动作 | 🟢 **事实** | 上海页 hover 截图 |
| R3 | 体验中心与广场**无连续性** | 🔵 **设计判断** | 两页结构对比，非平台声明 |
| R4 | 三档视口铺满 / 对比条可见 | 🟢 **事实** | 逐项 `getBoundingClientRect` |
| R4 | 「当前可见」的披露理由 | 🔵 **设计判断** | 由四点计数实测支撑 |
| R4 | 不需要截全地域算子 | 🔵 **设计判断** | 成本与被追问风险权衡 |
| R5 | 助手原为写死 | 🟢 **事实** | 源码 `setTimeout` + 硬编码 |
| R6 | 图片重采样仅支持降采样 | 🟢 **事实** | 详情页文档原文 |
| R6 | 广州在线无图片超分 | 🟢 **事实** | 22 条枚举 |
| R6 | 圆角改 0 优于填色 | 🔵 **设计判断** | 两次填色未奏效后的取舍 |
| R7 | 现网主按钮 ≈#5B5CF6 | 🟢 **事实** | 北京 hover 截图取色 |
| R7 | 发现区三档缩进 | 🟢 **事实** | 逐元素 left 实测 |
| R7 | 抖音美好体不进产品界面 | 🟠 **假设** | ⚠️ 截图字形观察，**未抓 computed font-family** |
| R8 | 22 张卡片 209px 齐平 | 🟢 **事实** | `[...new Set(heights)] = [209]` |
| R8 | 并发编辑致 replace 静默失败 | 🟢 **事实** | 首次渲染未变 + grep 复核 |
| 全程 | D1–D9 | ⛔ **已废弃** | 见 §3 |
| 全程 | D10「增强与修复」归转换 | ⚠️ **权宜** | 待裁，非定论 |

---

## §4 HTML / CSS / JS 实现映射

### 4.1 结构 → 样式 → 逻辑

| 模块 | HTML 锚点 | CSS 主选择器 | JS 函数 |
|---|---|---|---|
| TopBar | `<header class="topbar">` | `.topbar .brand .topnav .selector .gsearch` | — |
| SideNav | `<aside class="sidenav">` | `.sidenav .nav-head .nav-item` | — |
| 环境条 | `<div class="envbar">` | `.envbar .env-count .env-scope .segment .env-ctl` | `render()` 写 `#envCount` |
| 发现区 | `<section class="discovery">` | `.discovery .scope-line .plaza-search .ai-entry .ex-chip` | `init()` 绑 `#q` `input` |
| 引导气泡 | `<div class="coach" id="coach">` | `.coach` | `initCoach()` :667 |
| 筛选条 | `<div class="filterbar">` | `.filterbar .chipbtn .f-sep .viewtoggle` | `syncGoalChips()` :251 · `openFacet()` :306 |
| 锚点浮层 | `<div class="anchor-pop" id="anchorPop">` | `.anchor-pop` | `openAnchor()` :229 / `closeAnchor()` :228 |
| 回填条 | `<div class="applied" id="appliedBar">` | `.applied .cond .cond.undeclared` | `renderApplied()` :339 |
| 任务能力索引 | `<div class="taskindex">` | `.taskindex .matrix .cell` | `renderMatrix()` :199（`SHAPES` :190） |
| 结果区 | `<div class="results" id="results">` | `.results .group .grid .card` | `render()` :139 · `cardHTML()` :106 · `match()` :89 |
| 卡片 hover | `<div class="hover-actions">` | `.hover-actions button.primary/.muted .cmp` | 绑定在 `render()` 内 |
| 对比条/抽屉 | `.cmpbar` / `.compare-drawer` | 同名 | `syncCompare()` :270 · `openCompare()` :275 |
| 助手侧栏 | `<aside class="drawer" id="drawer">` | `.drawer .dr-* .parsed .cand .ev` | `openDrawer()` :402 · `runAI()` :536 |
| 详情验证态 | `.detail-view` | `.detail-* .access-card` | `openDetail()` :366 · `runPrecheck()` :382 · `runSample()` :391 |

### 4.2 助手解析链（R5–R7 新增）

```
用户输入 text
  → parseTask(text)            :445   词表映射 → p{goal,inMode,outMode,lang,needTs,needSpk}
  → p.goal 为空？ ─是→ 澄清态（按 inMode 给任务语言选项）
       │否
  → rankCandidates(p, text)    :508   STRONG 强动词约束 + 打分排序 → 至多 3 个
  → evidenceFor(op, p)         :473   逐条证据从算子真实字段推导
  → renderResult(p,cands,n)    :589   纯模板
  → bindResult(w, p)           :621   绑定 详情/体验/删条件/扩范围/CTA
  → [删条件] → rerender(w,p)   :646   用剩余条件重算，不重跑进度条
  → [CTA] → applyFromAI()      :655   写 S.aiConds + URL query → 回填广场
```

### 4.3 数据常量

| 常量 | 行 | 内容 |
|---|---|---|
| `GOALS` | :11 | 5 类处理目标 |
| `OPS` | :15 | 22 条算子（名称/描述取自现网；分类与契约为示意） |
| `STATE_TEXT` | :66 | 可得性四态 |
| `SHAPES` | :190 | 矩阵列轴 7 种输入输出形态 |
| `LEX` | :428 | 解析词表 |
| `STRONG` | :499 | 7 组强动词 → 同义族 → 是否同模态 |

---

## §5 S0–S8 状态触发与退出表

| 状态 | 触发 | 退出 | 跨状态数据 | 截图 |
|---|---|---|---|---|
| **S0** 默认态 | 打开页面 | — | `S.goal='全部'`，URL 无参 | `S0_默认态.png` |
| **S1** 卡片悬浮 | hover / focus `.card` | 移开 / blur | 无（呈现层）；`.hover-actions` 出双按钮 + 对比 | `S1_卡片hover.png` |
| **S2** 确定性筛选 | 输入搜索词 / 点处理目标 chip / 切在线离线 / 点矩阵单元格 / 选 facet | 清空搜索 / 点「全部」/ `清空条件` | `S.q S.goal S.inMode S.outMode S.fmt S.status S.run` → URL | `S2_搜索筛选态.png` |
| **S3** 助手打开 | 点 `AI 帮我选算子` / 空态「让火山助手分析」/ 情境示例（复杂任务） | `×` / 遮罩 / `Esc` | 范围默认「当前算子广场」；上下文标签取自当前范围 | `S3_助手打开.png` |
| **S4** AI 候选结果 | 助手内发送任务描述 | 取消（进度中）/ 关闭侧栏 | `PARSED`；条件可删→`rerender`；无候选→扩范围块 | `S4_AI候选结果.png` |
| **S5** 条件回填 | 点 `在算子广场查看候选` | 逐项 `×` / `清空条件` | `S.ai=true, S.aiConds[]` → 筛选 + chips + URL query | `S5_条件回填结果.png` |
| **S6** 任务能力索引展开 | 点「展开」 | 点「收起」 | 单元格点击写 `S.goal/inMode/outMode` → 降级 S2 | `S6_任务能力索引展开.png` |
| **S7** 详情验证态 | 卡片「代码调用 / 在线体验」/ 助手候选「查看详情」 | 返回 / `Esc` | 平台样例 → 契约预检 → 样例试跑；**API 接入始终可直达**〔⏱️ 当时措辞，v2.3 已改为「不因验证增加前置门槛」〕 | `S7_详情验证态.png` |
| **S8** 对比抽屉 | 勾选 ≥2 → `对比所选` | `×` / 遮罩 / `Esc` | 只比任务适配/输入输出/限制/可得性；**不跨计价单位排序** | `S8_对比抽屉.png` |

**Esc 分级**（`init()` 内 `keydown`）：助手 → 对比抽屉 → 详情 → 锚点浮层 → 筛选浮层 → 引导气泡。

---

## §6 真实现网数据 vs 方案示意数据

| 数据 | 性质 | 依据 |
|---|---|---|
| 22 条算子的**名称与描述** | 🟢 **现网真实** | 广州·0.7.2·在线·个人账号 |
| 「22 / 39 / 132 / 35」四个计数 | 🟢 **现网真实** | 四张跨地域截图 |
| `在线体验` 徽标、`算子体验` 一级导航、`服务列表` | 🟢 **现网真实** | R2/R3 截图 |
| 卡片 hover = 代码调用 + 在线体验 | 🟢 **现网真实** | R3 截图 |
| 4 个算子的输入输出/限制/计价 | 🟢 **现网真实** | 详情页实测（短剧剧本裂变 / 复刻语音合成 / 图片重采样 / Lance 通用检索） |
| **处理目标五分类** | 🟡 **方案标注** | 现网按模态分组，无此轴 |
| 其余 18 个算子的输入/输出/格式 | 🟡 **合理推定** | 由名称与描述推得 |
| **可得性四态**（当前可用/权限待确认/需配置 API Key/字段未声明） | 🟡 **方案标注** | 现网卡片层无此字段 |
| 任务能力索引的单元格计数 | 🟡 **本地计算** | 由 `OPS` 算出，非现网统计 |
| 助手对话、候选证据、预检/试跑结果 | 🟡 **脚本化演示** | 确定性解析，非模型输出 |
| 「视频超分在华北2」「pyannote 在体验中心」 | 🟢 现网真实 | R2/R3 截图 |

界面左下角常驻 `.mockflag`「方案示意数据 / 非现网统计」。

---

## §7 未完成项 · 风险 · 下一步

### 未完成
| 项 | 说明 |
|---|---|
| 紧凑列表视图 | `setView('list')` 仅改栅格列数，无行式布局 |
| 地域切换 | 顶栏选择器为静态；22/39/132/35 差异只在文档里 |
| 「多模态」矩阵列 | 六类模态已知，矩阵只补了「文档→文本」 |
| 离线数据演示 | 离线标签体系与在线完全不同，未建数据 |

### 风险
1. 🔴 **助手真实延迟**：原型 1.4s，现网实测 **26s–1m40s**。真实延迟下的等待体验（能否离开、回来如何找回结果）**未设计**——这是评委很可能追问的点，且答案不是「加个 loading」。
2. 🟡 **词表覆盖度**：`LEX`/`STRONG` 是有限词表，冷门表述会落到澄清态。澄清态本身是设计好的兜底，但**评委连续试若干句都进澄清，观感会差**。
3. 🟡 **「增强与修复」缺类**（D10）：当前权宜归入「转换」。
4. 🟡 **字体判断未实测**：抖音美好体的结论来自截图字形，未抓 computed `font-family`。
5. 🟡 **固定 1440 设计、1280 下限**：低于 `min-width:1280px` 会出现横向滚动，未做响应式重排。

### 下一步（建议序）
1. 三张主界面（**S0 / S5 / S7**）冻结 → 进 Figma Make（组件清单见 `INTERACTION_STATE_MAP.md` 末节，帧名沿用 S0–S8）
2. 设计真实延迟下的等待体验（分段进度 / 可离开 / 结果找回）
3. 笔试 PDF 叙事（Before/After 用 §2 矩阵；决策变更用 §3）

---

## §8 可复现运行命令

**全量状态截图 + 断言**（S0–S8）：
```bash
cd "/Users/yeezeon/Documents/Got Work/Cowork/2026春招/火山引擎笔试_UI" && NODE_PATH="/Users/yeezeon/.npm/_npx/e41f203b7505f1fb/node_modules" node render_states.js
```

**JS 语法自检**：
```bash
cd "/Users/yeezeon/Documents/Got Work/Cowork/2026春招/火山引擎笔试_UI" && node --check scripts/operator-plaza.js
```

**正蓝残留检查（应为 0）**：
```bash
cd "/Users/yeezeon/Documents/Got Work/Cowork/2026春招/火山引擎笔试_UI" && grep -c "1664ff\|adc6ff\|eef3ff\|dbe7ff" styles/volcano-console.css
```

> ⚠️ Playwright 未全局安装，靠 `NODE_PATH` 指向 npx 缓存 `/Users/yeezeon/.npm/_npx/e41f203b7505f1fb/node_modules`。该路径是 npx 缓存哈希，**可能因清缓存而失效**；失效时改为在本目录 `npm i -D playwright`。

**`render_states.js` 内置断言**：`elementFromPoint` 命中 AI 入口 · coach 与点击目标重叠数组 · 关键控件 METRICS · 组合筛选结果数 · 预检文案 · console error 汇总。

---

## §9 Git 状态（实测输出）

**所属仓库**：`/Users/yeezeon/Documents`（UI 目录在其下）

```
$ git diff --stat -- "Got Work/Cowork/2026春招/火山引擎笔试_UI/"
（无输出）

$ git diff --check -- "Got Work/Cowork/2026春招/火山引擎笔试_UI/"
（无输出 → 无空白错误）

$ git status --porcelain -- "Got Work/Cowork/2026春招/火山引擎笔试_UI/"
?? "Got Work/Cowork/2026春招/火山引擎笔试_UI/"
```

🔴 **`git diff` 两条命令无输出的原因**：**整个 UI 目录尚未纳入版本控制**（`??` = untracked）。目录内**没有任何已跟踪文件**，因此 diff 无从比较——**这不代表"无改动"**。

**未提交文件清单（本 session 新建，全部 untracked）**：

```
火山引擎笔试_UI/
├── 算子广场_交互原型.html              295 行
├── CLAUDE_CODE_ITERATION_HANDOFF_v1.md  本文
├── HANDOFF_STATUS.md
├── INTERACTION_STATE_MAP.md
├── render_states.js                    115 行
├── styles/volcano-console.css          441 行
├── scripts/operator-plaza.js           789 行
└── artifacts/                          13 张 PNG
    ├── S0_默认态.png · S1_卡片hover.png · S2_搜索筛选态.png
    ├── S3_助手打开.png · S4_AI候选结果.png · S5_条件回填结果.png
    ├── S6_任务能力索引展开.png · S7_详情验证态.png · S8_对比抽屉.png
    ├── S0_宽屏1920_锚点+对比条.png · S0_B版_紫带统一.png
    └── AB_A_发丝线分隔.png · AB_B_留白分组.png · AB_并排_卡片区.png
```

**另有 5 个 .md 在 `/Users/yeezeon/dev/2026春招/`（不同仓库，同样 untracked）**：JD 证据映射 · 竞品机制扫描 · IA v1 / v1.1 / v1.2。已在 `SESSION_CHECKPOINT.md` 完成 Gate 3 登记。

**未执行任何 `git add` / `git commit`。**
