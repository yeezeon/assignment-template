# 交互状态表 · 算子广场交互原型（S0–S8）

**文件**：`算子广场_交互原型.html` + `styles/volcano-console.css` + `scripts/operator-plaza.js`
**验收视口**：1440 × 900 ｜ **截图**：`artifacts/`（deviceScaleFactor = 2）
**产品逻辑基线**：`/Users/yeezeon/dev/2026春招/火山引擎笔试_IA_v1.2_S185.md`

---

## 状态一览

| 状态 | 名称 | 触发 | 退出 | 跨状态数据 | 截图 |
|---|---|---|---|---|---|
| **S0** | 默认态 | 打开页面 | — | `S.goal='全部'`；URL 无参数 | `S0_默认态.png` |
| **S1** | 卡片悬浮态 | hover / focus 卡片 | 移开 / blur | 支持体验的算子显示“代码调用 / 在线体验”；其余只显示代码调用 | `S1_卡片hover.png` |
| **S2** | 确定性搜索 / 筛选态 | 输入搜索词、点处理目标 chip、切在线/离线、点矩阵单元格 | 清空搜索 / 点「全部」 / `清空条件` | `S.q, S.goal, S.inMode, S.outMode, S.run` → URL | `S2_搜索筛选态.png` |
| **S3** | 助手打开态 | 点 `AI 帮我选算子`、空态里的「让火山助手分析」、情境示例（复杂任务） | `×` / 点遮罩 / `Esc` | 侧栏范围默认 `当前算子广场`；上下文标签取自当前范围 | `S3_助手打开.png` |
| **S4** | AI 候选结果态 | 在助手内发送任务描述 | 取消（进度中）/ 关闭侧栏 | 解析条件（**可逐项删除并即时重算**）+ 至多 3 个候选 + 逐条证据；无候选时给「切换全平台 / 放宽条件」 | `S4_AI候选结果.png` |
| **S5** | 条件回填态 | 点 `在算子广场查看候选` | 逐个 `×` 移除 / `清空条件` | `S.ai=true, S.aiConds[]` → 筛选 + chips + URL query | `S5_条件回填结果.png` |
| **S6** | 任务能力索引展开态 | 点「任务能力索引 · 展开」 | 再点「收起」 | 单元格点击 → 写入 `S.goal/inMode/outMode`（降级为 S2） | `S6_任务能力索引展开.png` |
| **S7** | 算子详情验证态 | 卡片“查看详情 / 代码调用 / 在线体验” | 返回 / `Esc` | 平台样例 → 契约预检 → 样例试跑；API 接入不因验证增加前置门槛 | `S7_详情验证态.png` |
| **S8** | 对比抽屉 | 勾选至少两个算子 → `对比所选` | `×` / 遮罩 / `Esc` | 只比较任务适配、输入输出、限制、可得性与证据；不跨计价单位排序 | `S8_对比抽屉.png` |

---

## 关键规则（与 IA v1.2 对应）

### 1. 三条路径速度分离
- **广场搜索**：`input` 事件即时过滤，**不调模型、不显示任何 AI loading**。
- **AI 路径**：独立进度条 + **可取消**；每轮用递增 id（`aiWork1/2/…`），支持连续多轮输入。
- **澄清态**：解析不出处理目标时，按已识别的输入模态给**任务语言选项**（「让图片更清晰 / 改变尺寸 / 提取文字」），**不列平台分类词**。
- **全局搜索**：顶栏，仅占位，不参与算子选型。

### 2. AI 不直接操作页面
助手输出 → 用户点 `在算子广场查看候选` → 写 URL query → 页面应用确定性筛选。
**保留这一次用户确认**（P1 深链接方案，见 IA v1.2 §4）。CTA 下方明写「助手不直接改动页面，这一步由你确认」。

### 3. Coach mark 不遮挡入口
- 定位由 JS 计算：右缘对齐 AI 按钮右缘，**顶边 = 按钮底边 + 6px**，箭头朝上；单行高度不进入下方筛选点击区。
- `localStorage.coachDismissed` 持久化，关闭后不再出现。
- **自动化断言**：`render_states.js` 用 `elementFromPoint` 命中 AI 按钮中心 → 当前 `ok:true`。

### 4. 「未声明」是独立状态，不伪装成「不满足」
- 卡片：`字段未声明`（warn 色）
- 回填 chip：虚线边框 + `未声明 ·` 前缀
- 助手证据：`满足 / 额外动作 / 未声明 / 不满足` 四态，配色互不相同
- 另有**中性信息行**（`.ev.info`，虚线描边灰字）：任务未提出的字段（格式）与非必经的可选路径（在线体验），**不计入四态**

### 5b. 配色规则（2026-08-16 定）
全站统一**紫带**（`--brand:#5b5bf5`，现网主按钮实测值）。**平台控件与 AI 同色相**，靠填充方式区分：AI = spark 图标 + 更强描边；平台控件 = 淡底/描边。**不使用正蓝。**

### 5c. 对齐规则（2026-08-16 定）
发现区**主对齐线 231px**，五处必须一致：范围行 · 搜索框 · 首个示例 chip 文字 · 筛选条标签 · 卡片区。
环境条**只允许两套对齐**：计数短语（算子/22/个）内部走基线；其余一律居中于 56px 条。

### 5. 状态文案（可得性 ≠ 权限）
`当前可用` · `在线 · 权限待确认` · `需要配置 API Key` · `字段未声明`
另有 **`在线体验` 徽标**（现网已有能力，非本方案新增）与 `方式：在线 · 暂不可体验`。

---

## 可访问性

| 项 | 实现 |
|---|---|
| 语义化 | 所有可点击元素为 `<button>`；卡片 `tabindex="0"` |
| focus-visible | 全局 2px 蓝色描边（`:focus-visible`） |
| Esc | 关助手 → 关对比抽屉 → 关详情 → 关筛选弹层 → 关引导气泡（分级处理） |
| Enter | 助手输入框 `Enter` 发送、`Shift+Enter` 换行 |
| aria | `aria-pressed`（视图切换）· `aria-selected`（在线/离线）· `aria-expanded`（索引）· `aria-hidden`（侧栏）· `aria-current`（侧导航） |
| 动效偏好 | `@media (prefers-reduced-motion: reduce)` 关闭全部 transition / animation |
| console | S0–S8 自动化渲染 **clean，0 error** |

---

## 层级（z-index）

| 层 | 值 | 说明 |
|---|---|---|
| 卡片 hover 浮层 | 20 | 限制在卡片内 |
| Coach mark | 30 | 不覆盖 AI 入口（几何保证 + 断言） |
| 对比条 | 35 | 底部居中 |
| TopBar | 40 | |
| 遮罩 | 45 | |
| 助手侧栏 | 50 | |
| 示意数据标注 | 60 | 常驻左下 |

---

## Figma Make 组件映射（HTML 通过后使用）

| 组件 | 对应选择器 | 需要的变体 |
|---|---|---|
| `TopBar` | `.topbar` | default |
| `SideNav` | `.sidenav` | default / item-active |
| `ScopedSearch` | `.discovery` | default / focus / has-value / empty-result |
| `AIEntry` | `.ai-entry` | default / hover / active / focus |
| `CoachMark` | `.coach` | visible / dismissed |
| `FilterBar` | `.filterbar` + `.applied` | default / filtered / ai-applied |
| `OperatorCard` | `.card` | default / hover / compare-checked / permission-unknown / undeclared / try-enabled |
| `TaskIndex` | `.taskindex` | collapsed / expanded（单元格四态） |
| `AssistantPanel` | `.drawer` | closed / empty / loading / result |
| `CompareDrawer` | `.compare-drawer` | closed / open / 2+ candidates |
| `OperatorDetail` | `.detail-view` | overview / precheck-loading / precheck-success / run-loading / run-success |

Figma 页面帧沿用 **S0–S8** 命名；最终三张主界面优先使用 S0、S5、S7。
