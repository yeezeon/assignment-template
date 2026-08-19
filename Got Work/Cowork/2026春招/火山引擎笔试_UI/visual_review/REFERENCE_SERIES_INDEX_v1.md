# REFERENCE_SERIES_INDEX_v1 · 参考系列 manifest（Phase 0 · 只清点，不分析）

> 生成时间：2026-08-17 ｜ 图库根目录：`/Users/yeezeon/dev/2026春招/作品集/_refs/_大厂案例库`（单层扁平，949 个文件）

> **本文件只回答「有哪些图、能不能读、序号全不全、有没有重复」，不回答「这张图好不好、能不能迁移」。**
> 页面责任与标签一律留空 —— 依 prompt §四「不要根据文件名预先判断参考价值」，必须逐张原始尺寸阅读后才能填，属 Phase 1。

---

## 〇 · 总账

| 项 | 值 |
|---|---|
| 已锁定家族 | **36** 个（含 §六 补回的 1 个） |
| 已锁定文件 | **390** 张（占图库 949 的 41%） |
| 待裁定 seed | **0** 条 —— 两条重名 seed 已由 user 看图指认，见 §三 |
| 缺号家族 | 4 个，**已裁定为人工筛版面所致，全部解除暂停**，见 §五 |
| 读取失败 | **0** |

**归一与切分规则（实际执行的）**：Unicode NFKC → 连续空白归一 → **只剥最后一个真扩展名**（`.png/.jpg/.jpeg/.webp/.gif/.mp4/...`；标题中段的 `.pdf` 保留，如 `…设计作品.pdf (2).jpeg`）→ 依次匹配尾部 `(N)`、**中段 `_N_`**、尾部 `-N`、尾部 `_N` → 无编号者视为该系列第 1 张 → 自然数排序。
家族名用 **token 集合重合度**（覆盖率 cov + Jaccard）匹配 seed，**不使用字符串前缀合并**。

**三个必须记下的命名陷阱**（否则会切错家族）：

1. **同一家族并存两套编号**：`商家开店…-1…-9` 与 `商家开店…(4)(5)(6)(7)(13)(15)`、`阿里云…-1…-8` 与 `阿里云…(2)`。两套是**不同抓取批次**，不可拼成一条自然数序列。
2. **编号在标题中段**：`腾讯广告官网改版_12_晓文-品牌设计_来自小红书网页版.jpg` —— 以编号前后的稳定文本联合匹配。
3. **`闪购` 命中两个不同家族**：seed 的「淘宝闪购B端AI交互框架改版设计作品」（6）与非 seed 的「淘宝闪购营销会场体验优化」（3）。**未合并**。

---

## 一 · 第一优先 · 机制近邻（2 家族 / 21 张）

### 商家开店的背后:由AI驱动的任务体验设计新范式

- **seed 原文**：`商家开店的背后：由AI驱动的任务体验设计新范式`
- **文件数**：15　**扩展名**：.webp　**主编号方案**：`dash`
- **状态**：⚠️ **第二套编号 ['paren']**

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | dash | `商家开店的背后：由AI驱动的任务体验设计新范式-1.webp` | .webp | 1080x555 | 40,126 | `1bfe6a0acac959c3` | ✅ | 待 Phase 1 |
| 2 | dash | `商家开店的背后：由AI驱动的任务体验设计新范式-2.webp` | .webp | 1080x888 | 60,126 | `7afa565911a811f6` | ✅ | 待 Phase 1 |
| 3 | dash | `商家开店的背后：由AI驱动的任务体验设计新范式-3.webp` | .webp | 1080x1398 | 100,710 | `f8d5c5b7aca77051` | ✅ | 待 Phase 1 |
| 4 | dash | `商家开店的背后：由AI驱动的任务体验设计新范式-4.webp` | .webp | 1080x714 | 54,708 | `1f68e5fc09fd0959` | ✅ | 待 Phase 1 |
| 5 | dash | `商家开店的背后：由AI驱动的任务体验设计新范式-5.webp` | .webp | 1080x1694 | 95,456 | `ec4db5608cb9d7fa` | ✅ | 待 Phase 1 |
| 6 | dash | `商家开店的背后：由AI驱动的任务体验设计新范式-6.webp` | .webp | 1080x841 | 59,652 | `e4f47481a2b9081a` | ✅ | 待 Phase 1 |
| 7 | dash | `商家开店的背后：由AI驱动的任务体验设计新范式-7.webp` | .webp | 1080x1435 | 55,392 | `b36b04e6bcfdfcb8` | ✅ | 待 Phase 1 |
| 8 | dash | `商家开店的背后：由AI驱动的任务体验设计新范式-8.webp` | .webp | 1080x1092 | 65,358 | `0abc5fad7b0ff8dd` | ✅ | 待 Phase 1 |
| 9 | dash | `商家开店的背后：由AI驱动的任务体验设计新范式-9.webp` | .webp | 1080x1007 | 33,068 | `8dba032aaba6de39` | ✅ | 待 Phase 1 |
| 4′ | **paren**(第二批) | `商家开店的背后：由AI驱动的任务体验设计新范式 (4).webp` | .webp | 1080x793 | 35,684 | `cc4bedadda0a8dd8` | ✅ | 待 Phase 1 |
| 5′ | **paren**(第二批) | `商家开店的背后：由AI驱动的任务体验设计新范式 (5).webp` | .webp | 1080x1010 | 58,228 | `49be15008bbff5ac` | ✅ | 待 Phase 1 |
| 6′ | **paren**(第二批) | `商家开店的背后：由AI驱动的任务体验设计新范式 (6).webp` | .webp | 1080x1433 | 62,704 | `3731f022ded0f9cb` | ✅ | 待 Phase 1 |
| 7′ | **paren**(第二批) | `商家开店的背后：由AI驱动的任务体验设计新范式 (7).webp` | .webp | 1080x680 | 49,414 | `649da94d71d61922` | ✅ | 待 Phase 1 |
| 13′ | **paren**(第二批) | `商家开店的背后：由AI驱动的任务体验设计新范式 (13).webp` | .webp | 1080x2381 | 129,002 | `8be6bc7584d35769` | ✅ | 待 Phase 1 |
| 15′ | **paren**(第二批) | `商家开店的背后：由AI驱动的任务体验设计新范式 (15).webp` | .webp | 1080x662 | 44,406 | `f9b458fd9911c1c5` | ✅ | 待 Phase 1 |


### 淘宝闪购B端AI交互框架改版设计作品.pdf

- **seed 原文**：`淘宝闪购B端AI交互框架改版设计作品`
- **文件数**：6　**扩展名**：.jpeg / .webp　**主编号方案**：`paren`
- **状态**：✅ 序号连续、无重复、无动态素材

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | none | `淘宝闪购B端AI交互框架改版设计作品.pdf.webp` | .webp | 1080x960 | 50,716 | `4135f5521118b1e6` | ✅ | 待 Phase 1 |
| 2 | paren | `淘宝闪购B端AI交互框架改版设计作品.pdf (2).jpeg` | .jpeg | 1080x932 | 125,655 | `a2f4abf6a27e4099` | ✅ | 待 Phase 1 |
| 3 | paren | `淘宝闪购B端AI交互框架改版设计作品.pdf (3).webp` | .webp | 1080x1150 | 59,096 | `0a7e9adc28826dab` | ✅ | 待 Phase 1 |
| 4 | paren | `淘宝闪购B端AI交互框架改版设计作品.pdf (4).webp` | .webp | 1080x751 | 26,030 | `4b743aac8db5daf2` | ✅ | 待 Phase 1 |
| 5 | paren | `淘宝闪购B端AI交互框架改版设计作品.pdf (5).webp` | .webp | 1080x973 | 59,278 | `32521240bb0b6225` | ✅ | 待 Phase 1 |
| 6 | paren | `淘宝闪购B端AI交互框架改版设计作品.pdf (6).webp` | .webp | 1080x973 | 44,512 | `6c8213921fa4518f` | ✅ | 待 Phase 1 |


## 二 · 第二优先 · 视觉近邻（2 家族 / 34 张）

### 知研教育项目后台、APP前端作品集源文件 figma源文件 附网盘地址 交互设计汁源小站

- **seed 原文**：`知研教育项目后台、APP前端作品集源文件`
- **文件数**：18　**扩展名**：.webp　**主编号方案**：`paren`
- 🔄 **角色改判（2026-08-17 Codex 裁定）**：原「P2 视觉近邻」→ **「P2 对照样本 · D＋E 混合标签」**。依据：该案例 `(17)` 设计规范页明示主色为蓝 `#496EFC` ＋ 辅助橙 `#FFA03F`／`#FE7E53`，**非紫蓝系**；且满屏 `www.ilovemockup.club` / `交互设计汁源小站` 水印，**属模板素材站在售的作品集源文件，非大厂真实项目**。**D 类价值**：后台截图组织、局部放大配合整屏、固定页面骨架、中文长文本与界面组合。**E 类价值**：模板来源、3D 玻璃插画、纸飞机与虚线弧线、装饰进度条、中英标题包装、水印、低对比度辅助文字。🔴 **不参与**「大厂共同采用」「紫蓝产品报告共同机制」「字节视觉近邻」三类计票；局部有效机制仍可作单案例观察。**来源事实与文件清单未改动。**
- **状态**：✅ 序号连续、无重复、无动态素材

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | none | `知研教育项目后台、APP前端作品集源文件 figma源文件 附网盘地址  交互设计汁源小站.webp` | .webp | 3840x2160 | 208,530 | `eb3288b5c43341ec` | ✅ | 待 Phase 1 |
| 2 | paren | `知研教育项目后台、APP前端作品集源文件 figma源文件 附网盘地址  交互设计汁源小站 (2).webp` | .webp | 3840x2502 | 279,178 | `42f2f0c01b3edd84` | ✅ | 待 Phase 1 |
| 3 | paren | `知研教育项目后台、APP前端作品集源文件 figma源文件 附网盘地址  交互设计汁源小站 (3).webp` | .webp | 3840x2570 | 193,550 | `6d0ce56e23ce755d` | ✅ | 待 Phase 1 |
| 4 | paren | `知研教育项目后台、APP前端作品集源文件 figma源文件 附网盘地址  交互设计汁源小站 (4).webp` | .webp | 3840x6060 | 335,588 | `d5c6941eba260369` | ✅ | 待 Phase 1 |
| 5 | paren | `知研教育项目后台、APP前端作品集源文件 figma源文件 附网盘地址  交互设计汁源小站 (5).webp` | .webp | 3840x2760 | 288,182 | `4bf1ec1952c28f97` | ✅ | 待 Phase 1 |
| 6 | paren | `知研教育项目后台、APP前端作品集源文件 figma源文件 附网盘地址  交互设计汁源小站 (6).webp` | .webp | 3840x2460 | 221,816 | `38766dc3fedbaed2` | ✅ | 待 Phase 1 |
| 7 | paren | `知研教育项目后台、APP前端作品集源文件 figma源文件 附网盘地址  交互设计汁源小站 (7).webp` | .webp | 3840x3964 | 371,516 | `0f25cf8c6b1c33ae` | ✅ | 待 Phase 1 |
| 8 | paren | `知研教育项目后台、APP前端作品集源文件 figma源文件 附网盘地址  交互设计汁源小站 (8).webp` | .webp | 3840x2160 | 214,278 | `63c9a07d42e9d9c4` | ✅ | 待 Phase 1 |
| 9 | paren | `知研教育项目后台、APP前端作品集源文件 figma源文件 附网盘地址  交互设计汁源小站 (9).webp` | .webp | 3840x2160 | 182,588 | `395993abc6c2a79e` | ✅ | 待 Phase 1 |
| 10 | paren | `知研教育项目后台、APP前端作品集源文件 figma源文件 附网盘地址  交互设计汁源小站 (10).webp` | .webp | 3840x2160 | 159,970 | `d0dfc9c106e72768` | ✅ | 待 Phase 1 |
| 11 | paren | `知研教育项目后台、APP前端作品集源文件 figma源文件 附网盘地址  交互设计汁源小站 (11).webp` | .webp | 3840x2560 | 252,172 | `be3627704643287e` | ✅ | 待 Phase 1 |
| 12 | paren | `知研教育项目后台、APP前端作品集源文件 figma源文件 附网盘地址  交互设计汁源小站 (12).webp` | .webp | 3840x2160 | 139,108 | `8831a8800db10138` | ✅ | 待 Phase 1 |
| 13 | paren | `知研教育项目后台、APP前端作品集源文件 figma源文件 附网盘地址  交互设计汁源小站 (13).webp` | .webp | 3840x3460 | 299,568 | `13593d7471c9101b` | ✅ | 待 Phase 1 |
| 14 | paren | `知研教育项目后台、APP前端作品集源文件 figma源文件 附网盘地址  交互设计汁源小站 (14).webp` | .webp | 3840x2160 | 200,510 | `646a70c4c61a1135` | ✅ | 待 Phase 1 |
| 15 | paren | `知研教育项目后台、APP前端作品集源文件 figma源文件 附网盘地址  交互设计汁源小站 (15).webp` | .webp | 3840x2446 | 171,770 | `5d222a25324411bc` | ✅ | 待 Phase 1 |
| 16 | paren | `知研教育项目后台、APP前端作品集源文件 figma源文件 附网盘地址  交互设计汁源小站 (16).webp` | .webp | 3840x2160 | 164,560 | `fa2bb7a75b271305` | ✅ | 待 Phase 1 |
| 17 | paren | `知研教育项目后台、APP前端作品集源文件 figma源文件 附网盘地址  交互设计汁源小站 (17).webp` | .webp | 3840x5980 | 437,952 | `3e9894fdf407d233` | ✅ | 待 Phase 1 |
| 18 | paren | `知研教育项目后台、APP前端作品集源文件 figma源文件 附网盘地址  交互设计汁源小站 (18).webp` | .webp | 3840x3160 | 332,262 | `a0c759116d9496c3` | ✅ | 待 Phase 1 |


### 淘宝穿搭频道体验一致性设计:让「时尚感」站出来

- **seed 原文**：`淘宝穿搭频道体验一致性设计：让「时尚感」站出来`
- **文件数**：16　**扩展名**：.webp　**主编号方案**：`paren`
- **状态**：✅ 序号连续、无重复、无动态素材

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | none | `淘宝穿搭频道体验一致性设计：让「时尚感」站出来.webp` | .webp | 1080x1440 | 66,260 | `1ba97bf90543a235` | ✅ | 待 Phase 1 |
| 2 | paren | `淘宝穿搭频道体验一致性设计：让「时尚感」站出来 (2).webp` | .webp | 1080x607 | 36,074 | `34e027ebcfb3314c` | ✅ | 待 Phase 1 |
| 3 | paren | `淘宝穿搭频道体验一致性设计：让「时尚感」站出来 (3).webp` | .webp | 1080x817 | 29,630 | `1e07950a60d0c335` | ✅ | 待 Phase 1 |
| 4 | paren | `淘宝穿搭频道体验一致性设计：让「时尚感」站出来 (4).webp` | .webp | 1080x701 | 27,390 | `6da4d246a586e204` | ✅ | 待 Phase 1 |
| 5 | paren | `淘宝穿搭频道体验一致性设计：让「时尚感」站出来 (5).webp` | .webp | 1080x982 | 45,610 | `ee94038bd969b97a` | ✅ | 待 Phase 1 |
| 6 | paren | `淘宝穿搭频道体验一致性设计：让「时尚感」站出来 (6).webp` | .webp | 1080x1645 | 176,476 | `019ac6fe3cfae157` | ✅ | 待 Phase 1 |
| 7 | paren | `淘宝穿搭频道体验一致性设计：让「时尚感」站出来 (7).webp` | .webp | 1080x2288 | 68,584 | `a6c0d95cf298f739` | ✅ | 待 Phase 1 |
| 8 | paren | `淘宝穿搭频道体验一致性设计：让「时尚感」站出来 (8).webp` | .webp | 1080x1841 | 80,192 | `d1185d63f9baf25a` | ✅ | 待 Phase 1 |
| 9 | paren | `淘宝穿搭频道体验一致性设计：让「时尚感」站出来 (9).webp` | .webp | 1080x272 | 13,868 | `7aa6dbc029b6eb4a` | ✅ | 待 Phase 1 |
| 10 | paren | `淘宝穿搭频道体验一致性设计：让「时尚感」站出来 (10).webp` | .webp | 1080x2135 | 122,930 | `62945da1e05e8a76` | ✅ | 待 Phase 1 |
| 11 | paren | `淘宝穿搭频道体验一致性设计：让「时尚感」站出来 (11).webp` | .webp | 1080x1936 | 78,658 | `e60708eabd0073fe` | ✅ | 待 Phase 1 |
| 12 | paren | `淘宝穿搭频道体验一致性设计：让「时尚感」站出来 (12).webp` | .webp | 1080x2411 | 119,314 | `3668a102934d8242` | ✅ | 待 Phase 1 |
| 13 | paren | `淘宝穿搭频道体验一致性设计：让「时尚感」站出来 (13).webp` | .webp | 1080x2411 | 172,008 | `b870afe788817717` | ✅ | 待 Phase 1 |
| 14 | paren | `淘宝穿搭频道体验一致性设计：让「时尚感」站出来 (14).webp` | .webp | 1080x895 | 76,000 | `97bc597ba172c89e` | ✅ | 待 Phase 1 |
| 15 | paren | `淘宝穿搭频道体验一致性设计：让「时尚感」站出来 (15).webp` | .webp | 1080x2277 | 113,572 | `182c65d3b72ebb2a` | ✅ | 待 Phase 1 |
| 16 | paren | `淘宝穿搭频道体验一致性设计：让「时尚感」站出来 (16).webp` | .webp | 1080x2245 | 196,782 | `3457436452d5d38b` | ✅ | 待 Phase 1 |


## 三 · 第三优先 · 补充参考（32 家族 / 335 张）

### uiux Figma UX design Mobile app portfolio ux app design product design ui design challenge

- **seed 原文**：`uiux Figma UX design Mobile app portfolio ux app design product design ui design challenge`
- **文件数**：24　**扩展名**：.gif / .png　**主编号方案**：`paren`
- **状态**：动态素材 3 个

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | none | `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge.gif` | .gif | 2042x768 | 24,555,201 | `2b94cf3ced387359` | ✅ | 待 Phase 1 |
| 2 | paren | `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (2).png` | .png | 7680x3452 | 1,316,366 | `5bc15be959d273fc` | ✅ | 待 Phase 1 |
| 3 | paren | `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (3).gif` | .gif | 3510x2051 | 9,083,730 | `a8b6b7f7c8770ac7` | ✅ | 待 Phase 1 |
| 4 | paren | `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (4).gif` | .gif | 3028x1920 | 12,379,608 | `dd547d0ad19b8991` | ✅ | 待 Phase 1 |
| 5 | paren | `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (5).png` | .png | 7680x5060 | 4,581,904 | `92f8835d1c36077d` | ✅ | 待 Phase 1 |
| 6 | paren | `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (6).png` | .png | 7680x13000 | 11,834,864 | `3a68f868aa5a6306` | ✅ | 待 Phase 1 |
| 7 | paren | `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (7).png` | .png | 7680x9900 | 9,383,364 | `25114a972e828279` | ✅ | 待 Phase 1 |
| 8 | paren | `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (8).png` | .png | 7680x14004 | 9,699,180 | `3420b3f5c349aa13` | ✅ | 待 Phase 1 |
| 9 | paren | `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (9).png` | .png | 7680x7196 | 5,088,992 | `fd23a552a92cea41` | ✅ | 待 Phase 1 |
| 10 | paren | `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (10).png` | .png | 7680x9560 | 8,305,695 | `e3fc4fba7148bc60` | ✅ | 待 Phase 1 |
| 11 | paren | `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (11).png` | .png | 7680x5276 | 2,843,378 | `d5ac4d480c414628` | ✅ | 待 Phase 1 |
| 12 | paren | `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (12).png` | .png | 7680x9032 | 8,729,300 | `7da393580cc31fc8` | ✅ | 待 Phase 1 |
| 13 | paren | `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (13).png` | .png | 7680x12984 | 13,388,642 | `554855022df36629` | ✅ | 待 Phase 1 |
| 14 | paren | `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (14).png` | .png | 7680x10636 | 3,920,079 | `c2ef00257ec481c4` | ✅ | 待 Phase 1 |
| 15 | paren | `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (15).png` | .png | 7680x11532 | 5,712,765 | `332d32e6621543ff` | ✅ | 待 Phase 1 |
| 16 | paren | `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (16).png` | .png | 7680x13088 | 9,102,847 | `a3340c63cf47c195` | ✅ | 待 Phase 1 |
| 17 | paren | `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (17).png` | .png | 7680x7948 | 4,902,265 | `008e32ffb9a68737` | ✅ | 待 Phase 1 |
| 18 | paren | `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (18).png` | .png | 7680x9344 | 12,141,606 | `3eda81a77c75f9e9` | ✅ | 待 Phase 1 |
| 19 | paren | `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (19).png` | .png | 7680x9752 | 10,368,196 | `15b40db15c73e212` | ✅ | 待 Phase 1 |
| 20 | paren | `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (20).png` | .png | 7680x6772 | 9,025,589 | `13bc9b74adab476d` | ✅ | 待 Phase 1 |
| 21 | paren | `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (21).png` | .png | 7680x11872 | 10,905,214 | `f395366e78ed4410` | ✅ | 待 Phase 1 |
| 22 | paren | `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (22).png` | .png | 7680x11788 | 11,892,177 | `4a4bdc76b698ecbd` | ✅ | 待 Phase 1 |
| 23 | paren | `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (23).png` | .png | 7680x11420 | 6,173,618 | `89f1fc24eefc3cd5` | ✅ | 待 Phase 1 |
| 24 | paren | `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (24).png` | .png | 7680x10420 | 5,662,236 | `fdc6c9bfde5a9b49` | ✅ | 待 Phase 1 |

> **动态素材**（Phase 1 须抽代表帧并记录时间点，不得只取首帧）：`uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge.gif`, `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (3).gif`, `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (4).gif`
> **超长截图**（>8000px，整篇文章长图，Phase 1 须分段读取）：`uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (6).png` 7680x13000, `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (7).png` 7680x9900, `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (8).png` 7680x14004, `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (10).png` 7680x9560, `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (12).png` 7680x9032, `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (13).png` 7680x12984, `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (14).png` 7680x10636, `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (15).png` 7680x11532, `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (16).png` 7680x13088, `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (18).png` 7680x9344, `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (19).png` 7680x9752, `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (21).png` 7680x11872, `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (22).png` 7680x11788, `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (23).png` 7680x11420, `uiux Figma UX design Mobile app portfolio ux app design product design  ui design challenge (24).png` 7680x10420

### uxui uiux UIUX uxui Web Design app design design portfolio UXUI desig

- **seed 原文**：`uxui uiux UIUX uxui Web Design app design design portfolio`
- **文件数**：23　**扩展名**：.png　**主编号方案**：`dash`
- **状态**：✅ 序号连续、无重复、无动态素材

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | dash | `uxui uiux UIUX uxui Web Design  app design design portfolio UXUI desig-01.png` | .png | 2880x1620 | 2,581,725 | `09f8fbde77de1b34` | ✅ | 待 Phase 1 |
| 2 | dash | `uxui uiux UIUX uxui Web Design  app design design portfolio UXUI desig-02.png` | .png | 2880x1620 | 694,706 | `339c12bd3284fe5a` | ✅ | 待 Phase 1 |
| 3 | dash | `uxui uiux UIUX uxui Web Design  app design design portfolio UXUI desig-03.png` | .png | 2880x1620 | 1,580,679 | `25a6245be2a0fff8` | ✅ | 待 Phase 1 |
| 4 | dash | `uxui uiux UIUX uxui Web Design  app design design portfolio UXUI desig-04.png` | .png | 2880x1620 | 431,876 | `5849610d67f6de1b` | ✅ | 待 Phase 1 |
| 5 | dash | `uxui uiux UIUX uxui Web Design  app design design portfolio UXUI desig-05.png` | .png | 2880x1620 | 430,411 | `c539cd528ea3894a` | ✅ | 待 Phase 1 |
| 6 | dash | `uxui uiux UIUX uxui Web Design  app design design portfolio UXUI desig-06.png` | .png | 2880x1620 | 4,901,998 | `a17a9b35d5b13342` | ✅ | 待 Phase 1 |
| 7 | dash | `uxui uiux UIUX uxui Web Design  app design design portfolio UXUI desig-07.png` | .png | 2880x1620 | 445,323 | `a3d16fff1e119615` | ✅ | 待 Phase 1 |
| 8 | dash | `uxui uiux UIUX uxui Web Design  app design design portfolio UXUI desig-08.png` | .png | 2880x1620 | 567,324 | `42d71f0f236f0fda` | ✅ | 待 Phase 1 |
| 9 | dash | `uxui uiux UIUX uxui Web Design  app design design portfolio UXUI desig-09.png` | .png | 2880x1620 | 285,607 | `c12883c8f6a2c2f6` | ✅ | 待 Phase 1 |
| 10 | dash | `uxui uiux UIUX uxui Web Design  app design design portfolio UXUI desig-10.png` | .png | 2880x1620 | 694,403 | `2015487fa16a9200` | ✅ | 待 Phase 1 |
| 11 | dash | `uxui uiux UIUX uxui Web Design  app design design portfolio UXUI desig-11.png` | .png | 2880x1620 | 829,992 | `93972e544589ecb8` | ✅ | 待 Phase 1 |
| 12 | dash | `uxui uiux UIUX uxui Web Design  app design design portfolio UXUI desig-12.png` | .png | 2880x1620 | 1,530,615 | `f06114bd20e55902` | ✅ | 待 Phase 1 |
| 13 | dash | `uxui uiux UIUX uxui Web Design  app design design portfolio UXUI desig-13.png` | .png | 2880x1620 | 423,625 | `de7033904f81340a` | ✅ | 待 Phase 1 |
| 14 | dash | `uxui uiux UIUX uxui Web Design  app design design portfolio UXUI desig-14.png` | .png | 2880x1620 | 368,546 | `5218ce99d09ba4d8` | ✅ | 待 Phase 1 |
| 15 | dash | `uxui uiux UIUX uxui Web Design  app design design portfolio UXUI desig-15.png` | .png | 2880x1620 | 184,070 | `38952fcf07f56df6` | ✅ | 待 Phase 1 |
| 16 | dash | `uxui uiux UIUX uxui Web Design  app design design portfolio UXUI desig-16.png` | .png | 2880x1620 | 595,973 | `a9797b1b19b3c962` | ✅ | 待 Phase 1 |
| 17 | dash | `uxui uiux UIUX uxui Web Design  app design design portfolio UXUI desig-17.png` | .png | 2880x1620 | 1,200,633 | `865ef958ab14d369` | ✅ | 待 Phase 1 |
| 18 | dash | `uxui uiux UIUX uxui Web Design  app design design portfolio UXUI desig-18.png` | .png | 2880x1620 | 246,963 | `e9299d5e5bab25dd` | ✅ | 待 Phase 1 |
| 19 | dash | `uxui uiux UIUX uxui Web Design  app design design portfolio UXUI desig-19.png` | .png | 2880x1620 | 896,706 | `408177dba02625f7` | ✅ | 待 Phase 1 |
| 20 | dash | `uxui uiux UIUX uxui Web Design  app design design portfolio UXUI desig-20.png` | .png | 2880x1620 | 956,326 | `a9b510c23f3969d1` | ✅ | 待 Phase 1 |
| 21 | dash | `uxui uiux UIUX uxui Web Design  app design design portfolio UXUI desig-21.png` | .png | 2880x1620 | 169,710 | `5cea31ed033d5b14` | ✅ | 待 Phase 1 |
| 22 | dash | `uxui uiux UIUX uxui Web Design  app design design portfolio UXUI desig-22.png` | .png | 2880x1620 | 265,338 | `832b3510b75f82c6` | ✅ | 待 Phase 1 |
| 23 | dash | `uxui uiux UIUX uxui Web Design  app design design portfolio UXUI desig-23.png` | .png | 2880x1620 | 1,383,010 | `f3899cd70b7ce7d8` | ✅ | 待 Phase 1 |


### 设计如何平衡氛围感与高效性?-应用商店游戏页设计改版

- **seed 原文**：`设计如何平衡氛围感与高效性？-应用商店游戏页设计改版`
- **文件数**：22　**扩展名**：.gif / .png / .webp　**主编号方案**：`paren`
- **状态**：动态素材 1 个

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | none | `设计如何平衡氛围感与高效性？-应用商店游戏页设计改版.webp` | .webp | 1080x608 | 26,130 | `c5ed027418336f0b` | ✅ | 待 Phase 1 |
| 2 | paren | `设计如何平衡氛围感与高效性？-应用商店游戏页设计改版 (2).webp` | .webp | 1080x608 | 44,448 | `b6849ac4c7296032` | ✅ | 待 Phase 1 |
| 3 | paren | `设计如何平衡氛围感与高效性？-应用商店游戏页设计改版 (3).webp` | .webp | 1080x608 | 43,566 | `b9128d09df6a8de7` | ✅ | 待 Phase 1 |
| 4 | paren | `设计如何平衡氛围感与高效性？-应用商店游戏页设计改版 (4).webp` | .webp | 1080x608 | 42,216 | `0056272c78add590` | ✅ | 待 Phase 1 |
| 5 | paren | `设计如何平衡氛围感与高效性？-应用商店游戏页设计改版 (5).webp` | .webp | 1080x608 | 43,842 | `e3f5e1945c4e8afa` | ✅ | 待 Phase 1 |
| 6 | paren | `设计如何平衡氛围感与高效性？-应用商店游戏页设计改版 (6).webp` | .webp | 1080x608 | 27,716 | `c2060753466ea885` | ✅ | 待 Phase 1 |
| 7 | paren | `设计如何平衡氛围感与高效性？-应用商店游戏页设计改版 (7).webp` | .webp | 1080x608 | 25,976 | `a2a676978be97fb2` | ✅ | 待 Phase 1 |
| 8 | paren | `设计如何平衡氛围感与高效性？-应用商店游戏页设计改版 (8).webp` | .webp | 1080x608 | 21,678 | `c5e94256c4c1a419` | ✅ | 待 Phase 1 |
| 9 | paren | `设计如何平衡氛围感与高效性？-应用商店游戏页设计改版 (9).webp` | .webp | 1080x608 | 24,440 | `4df462048405ba0c` | ✅ | 待 Phase 1 |
| 10 | paren | `设计如何平衡氛围感与高效性？-应用商店游戏页设计改版 (10).webp` | .webp | 1080x608 | 27,864 | `77a5a602e3d7b58c` | ✅ | 待 Phase 1 |
| 11 | paren | `设计如何平衡氛围感与高效性？-应用商店游戏页设计改版 (11).webp` | .webp | 1080x608 | 16,496 | `acf80618018a5747` | ✅ | 待 Phase 1 |
| 12 | paren | `设计如何平衡氛围感与高效性？-应用商店游戏页设计改版 (12).webp` | .webp | 1080x608 | 15,650 | `dc28b291071405eb` | ✅ | 待 Phase 1 |
| 13 | paren | `设计如何平衡氛围感与高效性？-应用商店游戏页设计改版 (13).webp` | .webp | 1080x608 | 35,514 | `ae841c7fd28a03e8` | ✅ | 待 Phase 1 |
| 14 | paren | `设计如何平衡氛围感与高效性？-应用商店游戏页设计改版 (14).webp` | .webp | 1080x608 | 29,824 | `2ec1d140535945b8` | ✅ | 待 Phase 1 |
| 15 | paren | `设计如何平衡氛围感与高效性？-应用商店游戏页设计改版 (15).webp` | .webp | 1080x608 | 39,438 | `ef59ee1e8b38c793` | ✅ | 待 Phase 1 |
| 16 | paren | `设计如何平衡氛围感与高效性？-应用商店游戏页设计改版 (16).webp` | .webp | 1080x608 | 49,442 | `bec0cec2bafad18b` | ✅ | 待 Phase 1 |
| 17 | paren | `设计如何平衡氛围感与高效性？-应用商店游戏页设计改版 (17).webp` | .webp | 1080x608 | 30,186 | `cefdf571b51cc1a9` | ✅ | 待 Phase 1 |
| 18 | paren | `设计如何平衡氛围感与高效性？-应用商店游戏页设计改版 (18).webp` | .webp | 1080x608 | 31,914 | `bcbe2686db219b76` | ✅ | 待 Phase 1 |
| 19 | paren | `设计如何平衡氛围感与高效性？-应用商店游戏页设计改版 (19).webp` | .webp | 1080x608 | 45,920 | `2ed7e30e749c785a` | ✅ | 待 Phase 1 |
| 20 | paren | `设计如何平衡氛围感与高效性？-应用商店游戏页设计改版 (20).webp` | .webp | 1080x608 | 33,014 | `78454e1642d40ffb` | ✅ | 待 Phase 1 |
| 21 | paren | `设计如何平衡氛围感与高效性？-应用商店游戏页设计改版 (21).png` | .png | 932x524 | 195,947 | `0d90e15068a681a3` | ✅ | 待 Phase 1 |
| 22 | paren | `设计如何平衡氛围感与高效性？-应用商店游戏页设计改版 (22).gif` | .gif | 750x422 | 9,408,579 | `da3a860268614a10` | ✅ | 待 Phase 1 |

> **动态素材**（Phase 1 须抽代表帧并记录时间点，不得只取首帧）：`设计如何平衡氛围感与高效性？-应用商店游戏页设计改版 (22).gif`

### 打造沉浸式游戏化首页——游戏中心首页改版2.0大揭秘!

- **seed 原文**：`打造沉浸式游戏化首页——游戏中心首页改版2.0大揭秘！`
- **文件数**：21　**扩展名**：.gif / .png / .webp　**主编号方案**：`paren`
- **状态**：动态素材 1 个

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | none | `打造沉浸式游戏化首页——游戏中心首页改版2.0大揭秘！.png` | .png | 1080x530 | 475,583 | `eac22b83edd5231e` | ✅ | 待 Phase 1 |
| 2 | paren | `打造沉浸式游戏化首页——游戏中心首页改版2.0大揭秘！ (2).webp` | .webp | 1080x596 | 42,238 | `f7967495cee197e1` | ✅ | 待 Phase 1 |
| 3 | paren | `打造沉浸式游戏化首页——游戏中心首页改版2.0大揭秘！ (3).png` | .png | 1080x588 | 78,624 | `7bc9049633b899fd` | ✅ | 待 Phase 1 |
| 4 | paren | `打造沉浸式游戏化首页——游戏中心首页改版2.0大揭秘！ (4).png` | .png | 1080x597 | 493,009 | `f3e54c990dfa4e68` | ✅ | 待 Phase 1 |
| 5 | paren | `打造沉浸式游戏化首页——游戏中心首页改版2.0大揭秘！ (5).png` | .png | 1080x602 | 578,363 | `64bc61b9a492aa09` | ✅ | 待 Phase 1 |
| 6 | paren | `打造沉浸式游戏化首页——游戏中心首页改版2.0大揭秘！ (6).webp` | .webp | 1080x608 | 38,570 | `a118a52c84d09c5c` | ✅ | 待 Phase 1 |
| 7 | paren | `打造沉浸式游戏化首页——游戏中心首页改版2.0大揭秘！ (7).webp` | .webp | 1080x1078 | 60,040 | `9738f447748c7fba` | ✅ | 待 Phase 1 |
| 8 | paren | `打造沉浸式游戏化首页——游戏中心首页改版2.0大揭秘！ (8).webp` | .webp | 1080x608 | 40,326 | `31000741891ec1dd` | ✅ | 待 Phase 1 |
| 9 | paren | `打造沉浸式游戏化首页——游戏中心首页改版2.0大揭秘！ (9).webp` | .webp | 1080x608 | 42,150 | `c82fd09dd603b686` | ✅ | 待 Phase 1 |
| 10 | paren | `打造沉浸式游戏化首页——游戏中心首页改版2.0大揭秘！ (10).gif` | .gif | 1080x675 | 700,718 | `da5dfa4785cfbb7b` | ✅ | 待 Phase 1 |
| 11 | paren | `打造沉浸式游戏化首页——游戏中心首页改版2.0大揭秘！ (11).webp` | .webp | 1080x584 | 28,138 | `f9e31ddf8aa9b111` | ✅ | 待 Phase 1 |
| 12 | paren | `打造沉浸式游戏化首页——游戏中心首页改版2.0大揭秘！ (12).webp` | .webp | 1080x603 | 30,688 | `bb963f703ad12417` | ✅ | 待 Phase 1 |
| 13 | paren | `打造沉浸式游戏化首页——游戏中心首页改版2.0大揭秘！ (13).png` | .png | 1080x587 | 502,134 | `962631a7dac6ef30` | ✅ | 待 Phase 1 |
| 14 | paren | `打造沉浸式游戏化首页——游戏中心首页改版2.0大揭秘！ (14).webp` | .webp | 1080x592 | 16,922 | `1a9adfd5ac92d9ca` | ✅ | 待 Phase 1 |
| 15 | paren | `打造沉浸式游戏化首页——游戏中心首页改版2.0大揭秘！ (15).webp` | .webp | 1080x607 | 38,702 | `a0b4300f1d171849` | ✅ | 待 Phase 1 |
| 16 | paren | `打造沉浸式游戏化首页——游戏中心首页改版2.0大揭秘！ (16).webp` | .webp | 1080x608 | 31,110 | `5d848d0d2742cd67` | ✅ | 待 Phase 1 |
| 17 | paren | `打造沉浸式游戏化首页——游戏中心首页改版2.0大揭秘！ (17).webp` | .webp | 1080x608 | 36,904 | `b3dda0f5dcf7e86d` | ✅ | 待 Phase 1 |
| 18 | paren | `打造沉浸式游戏化首页——游戏中心首页改版2.0大揭秘！ (18).webp` | .webp | 1080x608 | 54,908 | `bb72bb8c5c0964ac` | ✅ | 待 Phase 1 |
| 19 | paren | `打造沉浸式游戏化首页——游戏中心首页改版2.0大揭秘！ (19).png` | .png | 1080x608 | 454,172 | `e4e9e2febf1a10dc` | ✅ | 待 Phase 1 |
| 20 | paren | `打造沉浸式游戏化首页——游戏中心首页改版2.0大揭秘！ (20).webp` | .webp | 1080x608 | 26,016 | `c859a9a9543cbfee` | ✅ | 待 Phase 1 |
| 21 | paren | `打造沉浸式游戏化首页——游戏中心首页改版2.0大揭秘！ (21).webp` | .webp | 1080x773 | 110,084 | `1b6a0a366081a661` | ✅ | 待 Phase 1 |

> **动态素材**（Phase 1 须抽代表帧并记录时间点，不得只取首帧）：`打造沉浸式游戏化首页——游戏中心首页改版2.0大揭秘！ (10).gif`

### Porfolio 포트폴리오 uiux Interface 앱디자인 웹디자인 app design Webdesign brand identity branding

- **seed 原文**：`Porfolio portfolio uiux Interface app design Webdesign brand identity branding`
- **文件数**：20　**扩展名**：.jpg　**主编号方案**：`paren`
- **状态**：⚠️ **缺号 [2]**

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | none | `Porfolio 포트폴리오 uiux Interface 앱디자인 웹디자인 app design Webdesign brand identity branding.jpg` | .jpg | 8054x4533 | 1,034,763 | `050db0ccc5b0c70a` | ✅ | 待 Phase 1 |
| 3 | paren | `Porfolio 포트폴리오 uiux Interface 앱디자인 웹디자인 app design Webdesign brand identity branding (3).jpg` | .jpg | 8000x4500 | 1,317,216 | `c2ae7a2d02cde3e9` | ✅ | 待 Phase 1 |
| 4 | paren | `Porfolio 포트폴리오 uiux Interface 앱디자인 웹디자인 app design Webdesign brand identity branding (4).jpg` | .jpg | 8000x4500 | 1,298,288 | `e5be490584d42e05` | ✅ | 待 Phase 1 |
| 5 | paren | `Porfolio 포트폴리오 uiux Interface 앱디자인 웹디자인 app design Webdesign brand identity branding (5).jpg` | .jpg | 8000x4500 | 1,031,026 | `194b1b5bf9e8d9cb` | ✅ | 待 Phase 1 |
| 6 | paren | `Porfolio 포트폴리오 uiux Interface 앱디자인 웹디자인 app design Webdesign brand identity branding (6).jpg` | .jpg | 8000x4500 | 1,313,975 | `2b02d6034860e2c9` | ✅ | 待 Phase 1 |
| 7 | paren | `Porfolio 포트폴리오 uiux Interface 앱디자인 웹디자인 app design Webdesign brand identity branding (7).jpg` | .jpg | 8000x4500 | 1,388,118 | `36f637b15342f3b6` | ✅ | 待 Phase 1 |
| 8 | paren | `Porfolio 포트폴리오 uiux Interface 앱디자인 웹디자인 app design Webdesign brand identity branding (8).jpg` | .jpg | 8000x4500 | 1,157,223 | `5977263756d1e421` | ✅ | 待 Phase 1 |
| 9 | paren | `Porfolio 포트폴리오 uiux Interface 앱디자인 웹디자인 app design Webdesign brand identity branding (9).jpg` | .jpg | 8000x4500 | 1,097,237 | `d6e2bd6b131e8a15` | ✅ | 待 Phase 1 |
| 10 | paren | `Porfolio 포트폴리오 uiux Interface 앱디자인 웹디자인 app design Webdesign brand identity branding (10).jpg` | .jpg | 8000x4500 | 1,054,676 | `bdac923fb861d368` | ✅ | 待 Phase 1 |
| 11 | paren | `Porfolio 포트폴리오 uiux Interface 앱디자인 웹디자인 app design Webdesign brand identity branding (11).jpg` | .jpg | 8000x4500 | 1,261,896 | `c4ac13a6937c1025` | ✅ | 待 Phase 1 |
| 12 | paren | `Porfolio 포트폴리오 uiux Interface 앱디자인 웹디자인 app design Webdesign brand identity branding (12).jpg` | .jpg | 8000x4500 | 1,465,389 | `c60011191ed9c2d3` | ✅ | 待 Phase 1 |
| 13 | paren | `Porfolio 포트폴리오 uiux Interface 앱디자인 웹디자인 app design Webdesign brand identity branding (13).jpg` | .jpg | 8000x4500 | 1,268,412 | `c6cb1406df550a20` | ✅ | 待 Phase 1 |
| 14 | paren | `Porfolio 포트폴리오 uiux Interface 앱디자인 웹디자인 app design Webdesign brand identity branding (14).jpg` | .jpg | 8000x4500 | 1,394,580 | `069624cfcb9db808` | ✅ | 待 Phase 1 |
| 15 | paren | `Porfolio 포트폴리오 uiux Interface 앱디자인 웹디자인 app design Webdesign brand identity branding (15).jpg` | .jpg | 8000x4500 | 1,205,779 | `92b778280cda52da` | ✅ | 待 Phase 1 |
| 16 | paren | `Porfolio 포트폴리오 uiux Interface 앱디자인 웹디자인 app design Webdesign brand identity branding (16).jpg` | .jpg | 8000x4500 | 1,216,075 | `917f8d7cde334628` | ✅ | 待 Phase 1 |
| 17 | paren | `Porfolio 포트폴리오 uiux Interface 앱디자인 웹디자인 app design Webdesign brand identity branding (17).jpg` | .jpg | 8000x4500 | 1,025,549 | `6f3f0a061d57ea17` | ✅ | 待 Phase 1 |
| 18 | paren | `Porfolio 포트폴리오 uiux Interface 앱디자인 웹디자인 app design Webdesign brand identity branding (18).jpg` | .jpg | 8000x4500 | 1,150,330 | `8d3acede72f91b33` | ✅ | 待 Phase 1 |
| 19 | paren | `Porfolio 포트폴리오 uiux Interface 앱디자인 웹디자인 app design Webdesign brand identity branding (19).jpg` | .jpg | 8000x4500 | 960,441 | `ec7c65dcba8eb099` | ✅ | 待 Phase 1 |
| 20 | paren | `Porfolio 포트폴리오 uiux Interface 앱디자인 웹디자인 app design Webdesign brand identity branding (20).jpg` | .jpg | 8000x4500 | 1,596,321 | `be5a60a0016e7096` | ✅ | 待 Phase 1 |
| 21 | paren | `Porfolio 포트폴리오 uiux Interface 앱디자인 웹디자인 app design Webdesign brand identity branding (21).jpg` | .jpg | 8000x4500 | 1,340,485 | `4726ab46d4c61b28` | ✅ | 待 Phase 1 |

> **超长截图**（>8000px，整篇文章长图，Phase 1 须分段读取）：`Porfolio 포트폴리오 uiux Interface 앱디자인 웹디자인 app design Webdesign brand identity branding.jpg` 8054x4533

### 웹디자인 웹디자인포트폴리오 uiux uiux포트폴리오 포트폴리오 portfolio Web

- **seed 原文**：`웹디자인 웹디자인포트폴리오 uiux portfolio Web`
- **文件数**：19　**扩展名**：.webp　**主编号方案**：`dash`
- **状态**：近重复 1 对

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | dash | `웹디자인 웹디자인포트폴리오 uiux uiux포트폴리오 포트폴리오 portfolio Web-01.webp` | .webp | 1920x1692 | 167,384 | `f311280fdad26b99` | ✅ | 待 Phase 1 |
| 2 | dash | `웹디자인 웹디자인포트폴리오 uiux uiux포트폴리오 포트폴리오 portfolio Web-02.webp` | .webp | 1920x1335 | 138,800 | `c6ad2facb5953bd0` | ✅ | 待 Phase 1 |
| 3 | dash | `웹디자인 웹디자인포트폴리오 uiux uiux포트폴리오 포트폴리오 portfolio Web-03.webp` | .webp | 1920x1335 | 165,130 | `8a36867536a97ceb` | ✅ | 待 Phase 1 |
| 4 | dash | `웹디자인 웹디자인포트폴리오 uiux uiux포트폴리오 포트폴리오 portfolio Web-04.webp` | .webp | 1920x1335 | 138,454 | `25f39395f0ddd3d7` | ✅ | 待 Phase 1 |
| 5 | dash | `웹디자인 웹디자인포트폴리오 uiux uiux포트폴리오 포트폴리오 portfolio Web-05.webp` | .webp | 1920x1229 | 182,386 | `258809a8707aee7f` | ✅ | 待 Phase 1 |
| 6 | dash | `웹디자인 웹디자인포트폴리오 uiux uiux포트폴리오 포트폴리오 portfolio Web-06.webp` | .webp | 1920x1229 | 174,586 | `e047b21533ce4104` | ✅ | 待 Phase 1 |
| 7 | dash | `웹디자인 웹디자인포트폴리오 uiux uiux포트폴리오 포트폴리오 portfolio Web-07.webp` | .webp | 1920x1083 | 83,676 | `39115373f04ef03b` | ✅ | 待 Phase 1 |
| 8 | dash | `웹디자인 웹디자인포트폴리오 uiux uiux포트폴리오 포트폴리오 portfolio Web-08.webp` | .webp | 1920x1083 | 134,660 | `3d37e642245b3c04` | ✅ | 待 Phase 1 |
| 9 | dash | `웹디자인 웹디자인포트폴리오 uiux uiux포트폴리오 포트폴리오 portfolio Web-09.webp` | .webp | 1920x1084 | 70,160 | `aff669c3e1df38b4` | ✅ | 待 Phase 1 |
| 10 | dash | `웹디자인 웹디자인포트폴리오 uiux uiux포트폴리오 포트폴리오 portfolio Web-10.webp` | .webp | 1920x1083 | 44,590 | `85dceff4b196b1fa` | ✅ | 待 Phase 1 |
| 11 | dash | `웹디자인 웹디자인포트폴리오 uiux uiux포트폴리오 포트폴리오 portfolio Web-11.webp` | .webp | 1920x1083 | 70,994 | `4232b515bc4419fd` | ✅ | 待 Phase 1 |
| 12 | dash | `웹디자인 웹디자인포트폴리오 uiux uiux포트폴리오 포트폴리오 portfolio Web-12.webp` | .webp | 1920x1089 | 68,872 | `59c0e2971e5caa64` | ✅ | 待 Phase 1 |
| 13 | dash | `웹디자인 웹디자인포트폴리오 uiux uiux포트폴리오 포트폴리오 portfolio Web-13.webp` | .webp | 1920x1083 | 58,284 | `9f21d94421455838` | ✅ | 待 Phase 1 |
| 14 | dash | `웹디자인 웹디자인포트폴리오 uiux uiux포트폴리오 포트폴리오 portfolio Web-14.webp` | .webp | 1920x1083 | 116,864 | `2ff466ec76f1cfb3` | ✅ | 待 Phase 1 |
| 15 | dash | `웹디자인 웹디자인포트폴리오 uiux uiux포트폴리오 포트폴리오 portfolio Web-15.webp` | .webp | 1920x1080 | 93,442 | `ef822e61d95f4ae9` | ✅ | 待 Phase 1 |
| 16 | dash | `웹디자인 웹디자인포트폴리오 uiux uiux포트폴리오 포트폴리오 portfolio Web-16.webp` | .webp | 1920x1227 | 145,062 | `9ad08199cd05b677` | ✅ | 待 Phase 1 |
| 17 | dash | `웹디자인 웹디자인포트폴리오 uiux uiux포트폴리오 포트폴리오 portfolio Web-17.webp` | .webp | 1920x1080 | 124,038 | `075b1a104eb56d87` | ✅ | 待 Phase 1 |
| 18 | dash | `웹디자인 웹디자인포트폴리오 uiux uiux포트폴리오 포트폴리오 portfolio Web-18.webp` | .webp | 1920x1082 | 115,388 | `7371faa4ea16373e` | ✅ | 待 Phase 1 |
| 19 | dash | `웹디자인 웹디자인포트폴리오 uiux uiux포트폴리오 포트폴리오 portfolio Web-19.webp` | .webp | 1920x1082 | 120,278 | `1e435f95278d7c30` | ✅ | 待 Phase 1 |

> **近重复（dHash 汉明距 3）**：`웹디자인 웹디자인포트폴리오 uiux uiux포트폴리오 포트폴리오 portfolio Web-11.webp` ≈ `웹디자인 웹디자인포트폴리오 uiux uiux포트폴리오 포트폴리오 portfolio Web-12.webp` —— 同图不同格式／同图微差，**不重复加权**。

### D20数智服务分论坛|AI时代下的外卖履约新范式

- **seed 原文**：`D20数智服务分论坛｜AI时代下的外卖履约新范式`
- **文件数**：15　**扩展名**：.webp　**主编号方案**：`paren`
- **状态**：✅ 序号连续、无重复、无动态素材

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | none | `D20数智服务分论坛｜AI时代下的外卖履约新范式.webp` | .webp | 1080x608 | 43,298 | `666529ff1a3edb82` | ✅ | 待 Phase 1 |
| 2 | paren | `D20数智服务分论坛｜AI时代下的外卖履约新范式 (2).webp` | .webp | 1080x608 | 51,554 | `ae34e1556a3cd11a` | ✅ | 待 Phase 1 |
| 3 | paren | `D20数智服务分论坛｜AI时代下的外卖履约新范式 (3).webp` | .webp | 1080x608 | 26,644 | `bea2d1863d455b74` | ✅ | 待 Phase 1 |
| 4 | paren | `D20数智服务分论坛｜AI时代下的外卖履约新范式 (4).webp` | .webp | 1080x608 | 36,716 | `fee50559ce343ef1` | ✅ | 待 Phase 1 |
| 5 | paren | `D20数智服务分论坛｜AI时代下的外卖履约新范式 (5).webp` | .webp | 1080x608 | 39,174 | `0136da99c529593d` | ✅ | 待 Phase 1 |
| 6 | paren | `D20数智服务分论坛｜AI时代下的外卖履约新范式 (6).webp` | .webp | 1080x608 | 33,618 | `f1259c29509c35ea` | ✅ | 待 Phase 1 |
| 7 | paren | `D20数智服务分论坛｜AI时代下的外卖履约新范式 (7).webp` | .webp | 1080x608 | 14,554 | `9bbcc65a0f00e4e9` | ✅ | 待 Phase 1 |
| 8 | paren | `D20数智服务分论坛｜AI时代下的外卖履约新范式 (8).webp` | .webp | 1080x608 | 39,914 | `5eb206210b345fd3` | ✅ | 待 Phase 1 |
| 9 | paren | `D20数智服务分论坛｜AI时代下的外卖履约新范式 (9).webp` | .webp | 1080x608 | 18,576 | `b560b4cfd0d98f09` | ✅ | 待 Phase 1 |
| 10 | paren | `D20数智服务分论坛｜AI时代下的外卖履约新范式 (10).webp` | .webp | 1080x608 | 45,268 | `adf721e9e7515aae` | ✅ | 待 Phase 1 |
| 11 | paren | `D20数智服务分论坛｜AI时代下的外卖履约新范式 (11).webp` | .webp | 1080x608 | 28,166 | `94a648951abd5469` | ✅ | 待 Phase 1 |
| 12 | paren | `D20数智服务分论坛｜AI时代下的外卖履约新范式 (12).webp` | .webp | 1080x608 | 20,224 | `82922e17631d3ed4` | ✅ | 待 Phase 1 |
| 13 | paren | `D20数智服务分论坛｜AI时代下的外卖履约新范式 (13).webp` | .webp | 1080x608 | 59,890 | `f8f32dbdc465d136` | ✅ | 待 Phase 1 |
| 14 | paren | `D20数智服务分论坛｜AI时代下的外卖履约新范式 (14).webp` | .webp | 1080x608 | 32,222 | `e1347dca4a42a98d` | ✅ | 待 Phase 1 |
| 15 | paren | `D20数智服务分论坛｜AI时代下的外卖履约新范式 (15).webp` | .webp | 1080x608 | 46,730 | `872bf756a671f553` | ✅ | 待 Phase 1 |


### editorial portfolio Portfolio Homepage uiux Web Design 앱디자인 웹디자인 편집디자인 포트폴리오 포트폴리오 홈페이지

- **seed 原文**：`editorial portfolio Portfolio Homepage uiux Web Design`
- **文件数**：15　**扩展名**：.jpg　**主编号方案**：`paren`
- **状态**：✅ 序号连续、无重复、无动态素材

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | none | `editorial portfolio Portfolio Homepage uiux Web Design  앱디자인 웹디자인 편집디자인 포트폴리오 포트폴리오 홈페이지.jpg` | .jpg | 8000x4500 | 5,813,347 | `1f9322538f7fcede` | ✅ | 待 Phase 1 |
| 2 | paren | `editorial portfolio Portfolio Homepage uiux Web Design  앱디자인 웹디자인 편집디자인 포트폴리오 포트폴리오 홈페이지 (2).jpg` | .jpg | 8000x4500 | 5,078,249 | `df449788896b383a` | ✅ | 待 Phase 1 |
| 3 | paren | `editorial portfolio Portfolio Homepage uiux Web Design  앱디자인 웹디자인 편집디자인 포트폴리오 포트폴리오 홈페이지 (3).jpg` | .jpg | 8000x4500 | 3,659,805 | `462569a185afea7b` | ✅ | 待 Phase 1 |
| 4 | paren | `editorial portfolio Portfolio Homepage uiux Web Design  앱디자인 웹디자인 편집디자인 포트폴리오 포트폴리오 홈페이지 (4).jpg` | .jpg | 8000x4500 | 5,172,812 | `a7181d11f76e4226` | ✅ | 待 Phase 1 |
| 5 | paren | `editorial portfolio Portfolio Homepage uiux Web Design  앱디자인 웹디자인 편집디자인 포트폴리오 포트폴리오 홈페이지 (5).jpg` | .jpg | 8000x4500 | 5,482,938 | `5e8ff44f89b6e99b` | ✅ | 待 Phase 1 |
| 6 | paren | `editorial portfolio Portfolio Homepage uiux Web Design  앱디자인 웹디자인 편집디자인 포트폴리오 포트폴리오 홈페이지 (6).jpg` | .jpg | 8000x4500 | 4,398,261 | `4d297cc7f220d669` | ✅ | 待 Phase 1 |
| 7 | paren | `editorial portfolio Portfolio Homepage uiux Web Design  앱디자인 웹디자인 편집디자인 포트폴리오 포트폴리오 홈페이지 (7).jpg` | .jpg | 8000x4500 | 5,225,828 | `6f27ab2adb5ff949` | ✅ | 待 Phase 1 |
| 8 | paren | `editorial portfolio Portfolio Homepage uiux Web Design  앱디자인 웹디자인 편집디자인 포트폴리오 포트폴리오 홈페이지 (8).jpg` | .jpg | 8000x4500 | 5,660,612 | `2926f9f7752f99f3` | ✅ | 待 Phase 1 |
| 9 | paren | `editorial portfolio Portfolio Homepage uiux Web Design  앱디자인 웹디자인 편집디자인 포트폴리오 포트폴리오 홈페이지 (9).jpg` | .jpg | 8000x4500 | 4,828,621 | `1e21cfb265b4ef77` | ✅ | 待 Phase 1 |
| 10 | paren | `editorial portfolio Portfolio Homepage uiux Web Design  앱디자인 웹디자인 편집디자인 포트폴리오 포트폴리오 홈페이지 (10).jpg` | .jpg | 8000x4500 | 4,994,273 | `bcf4e8f41b371f1a` | ✅ | 待 Phase 1 |
| 11 | paren | `editorial portfolio Portfolio Homepage uiux Web Design  앱디자인 웹디자인 편집디자인 포트폴리오 포트폴리오 홈페이지 (11).jpg` | .jpg | 4000x2250 | 2,062,527 | `e772019ba9142ce2` | ✅ | 待 Phase 1 |
| 12 | paren | `editorial portfolio Portfolio Homepage uiux Web Design  앱디자인 웹디자인 편집디자인 포트폴리오 포트폴리오 홈페이지 (12).jpg` | .jpg | 8000x4500 | 5,558,362 | `9b73f968ab7aa9bc` | ✅ | 待 Phase 1 |
| 13 | paren | `editorial portfolio Portfolio Homepage uiux Web Design  앱디자인 웹디자인 편집디자인 포트폴리오 포트폴리오 홈페이지 (13).jpg` | .jpg | 8000x4500 | 5,715,365 | `390b79dec6de00ff` | ✅ | 待 Phase 1 |
| 14 | paren | `editorial portfolio Portfolio Homepage uiux Web Design  앱디자인 웹디자인 편집디자인 포트폴리오 포트폴리오 홈페이지 (14).jpg` | .jpg | 8000x4500 | 5,785,223 | `2170ec34599e90d3` | ✅ | 待 Phase 1 |
| 15 | paren | `editorial portfolio Portfolio Homepage uiux Web Design  앱디자인 웹디자인 편집디자인 포트폴리오 포트폴리오 홈페이지 (15).jpg` | .jpg | 8000x4500 | 6,027,438 | `08c6e182b5649495` | ✅ | 待 Phase 1 |


### portfolio 2023 design uiux Mobile app UIUX Figma app design user interface user experience Website

- **seed 原文**：`portfolio 2023 design uiux Mobile app UIUX Figma app design`
- **文件数**：14　**扩展名**：.webp　**主编号方案**：`paren`
- **状态**：✅ 序号连续、无重复、无动态素材

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | none | `portfolio 2023 design uiux Mobile app UIUX Figma app design user interface user experience Website.webp` | .webp | 1632x1080 | 505,150 | `b057553ca66ddc39` | ✅ | 待 Phase 1 |
| 2 | paren | `portfolio 2023 design uiux Mobile app UIUX Figma app design user interface user experience Website (2).webp` | .webp | 1632x1750 | 157,096 | `b2f2e0b7a0d97a30` | ✅ | 待 Phase 1 |
| 3 | paren | `portfolio 2023 design uiux Mobile app UIUX Figma app design user interface user experience Website (3).webp` | .webp | 1635x3621 | 283,740 | `5302288735136dfc` | ✅ | 待 Phase 1 |
| 4 | paren | `portfolio 2023 design uiux Mobile app UIUX Figma app design user interface user experience Website (4).webp` | .webp | 1635x1022 | 64,778 | `ee8e1d5433f8df4f` | ✅ | 待 Phase 1 |
| 5 | paren | `portfolio 2023 design uiux Mobile app UIUX Figma app design user interface user experience Website (5).webp` | .webp | 1635x1986 | 152,982 | `587039d28e4d9a16` | ✅ | 待 Phase 1 |
| 6 | paren | `portfolio 2023 design uiux Mobile app UIUX Figma app design user interface user experience Website (6).webp` | .webp | 1635x993 | 70,326 | `8bc6455dd7ad928b` | ✅ | 待 Phase 1 |
| 7 | paren | `portfolio 2023 design uiux Mobile app UIUX Figma app design user interface user experience Website (7).webp` | .webp | 1635x993 | 60,724 | `b89e124465d438fa` | ✅ | 待 Phase 1 |
| 8 | paren | `portfolio 2023 design uiux Mobile app UIUX Figma app design user interface user experience Website (8).webp` | .webp | 1635x1113 | 86,482 | `4d4367de421cce90` | ✅ | 待 Phase 1 |
| 9 | paren | `portfolio 2023 design uiux Mobile app UIUX Figma app design user interface user experience Website (9).webp` | .webp | 1635x1080 | 114,148 | `95d3e101b1f4d5a5` | ✅ | 待 Phase 1 |
| 10 | paren | `portfolio 2023 design uiux Mobile app UIUX Figma app design user interface user experience Website (10).webp` | .webp | 1920x923 | 114,660 | `4b9fac1e19ff170a` | ✅ | 待 Phase 1 |
| 11 | paren | `portfolio 2023 design uiux Mobile app UIUX Figma app design user interface user experience Website (11).webp` | .webp | 1920x1198 | 102,378 | `230e9b0508dc3b2a` | ✅ | 待 Phase 1 |
| 12 | paren | `portfolio 2023 design uiux Mobile app UIUX Figma app design user interface user experience Website (12).webp` | .webp | 1920x869 | 418,556 | `f19f7308b1a780a6` | ✅ | 待 Phase 1 |
| 13 | paren | `portfolio 2023 design uiux Mobile app UIUX Figma app design user interface user experience Website (13).webp` | .webp | 1920x1080 | 337,826 | `e7b7337cddb91c0a` | ✅ | 待 Phase 1 |
| 14 | paren | `portfolio 2023 design uiux Mobile app UIUX Figma app design user interface user experience Website (14).webp` | .webp | 1920x4443 | 2,442,218 | `a840dc9f39deb0e4` | ✅ | 待 Phase 1 |


### uiux app design mobile UIUX portfolio design interection AppRedesign uiux포트폴리오 uiux 포트폴리오

- **seed 原文**：`uiux app design mobile UIUX portfolio design interection AppRedesign`
- **文件数**：14　**扩展名**：.webp　**主编号方案**：`paren`
- **状态**：✅ 序号连续、无重复、无动态素材

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | none | `uiux app design mobile UIUX portfolio design interection AppRedesign uiux포트폴리오 uiux 포트폴리오.webp` | .webp | 1920x9904 | 540,430 | `590dd6b31cfac7bd` | ✅ | 待 Phase 1 |
| 2 | paren | `uiux app design mobile UIUX portfolio design interection AppRedesign uiux포트폴리오 uiux 포트폴리오 (2).webp` | .webp | 1920x2202 | 80,692 | `8ac476dd9f43b8a1` | ✅ | 待 Phase 1 |
| 3 | paren | `uiux app design mobile UIUX portfolio design interection AppRedesign uiux포트폴리오 uiux 포트폴리오 (3).webp` | .webp | 1920x1456 | 74,976 | `cd1d078a9a5d25c8` | ✅ | 待 Phase 1 |
| 4 | paren | `uiux app design mobile UIUX portfolio design interection AppRedesign uiux포트폴리오 uiux 포트폴리오 (4).webp` | .webp | 1920x7774 | 357,140 | `7429a399bd4b204b` | ✅ | 待 Phase 1 |
| 5 | paren | `uiux app design mobile UIUX portfolio design interection AppRedesign uiux포트폴리오 uiux 포트폴리오 (5).webp` | .webp | 1920x2620 | 228,830 | `4c16434d8c27a691` | ✅ | 待 Phase 1 |
| 6 | paren | `uiux app design mobile UIUX portfolio design interection AppRedesign uiux포트폴리오 uiux 포트폴리오 (6).webp` | .webp | 1920x1653 | 90,268 | `3362131dc1a4fbdb` | ✅ | 待 Phase 1 |
| 7 | paren | `uiux app design mobile UIUX portfolio design interection AppRedesign uiux포트폴리오 uiux 포트폴리오 (7).webp` | .webp | 1920x1787 | 77,812 | `8cb8e683c138573d` | ✅ | 待 Phase 1 |
| 8 | paren | `uiux app design mobile UIUX portfolio design interection AppRedesign uiux포트폴리오 uiux 포트폴리오 (8).webp` | .webp | 1920x2058 | 113,968 | `fa7a921e009b1f0f` | ✅ | 待 Phase 1 |
| 9 | paren | `uiux app design mobile UIUX portfolio design interection AppRedesign uiux포트폴리오 uiux 포트폴리오 (9).webp` | .webp | 1920x5121 | 270,580 | `921629fe13b833ce` | ✅ | 待 Phase 1 |
| 10 | paren | `uiux app design mobile UIUX portfolio design interection AppRedesign uiux포트폴리오 uiux 포트폴리오 (10).webp` | .webp | 1920x1626 | 61,544 | `ac803df05c3a316b` | ✅ | 待 Phase 1 |
| 11 | paren | `uiux app design mobile UIUX portfolio design interection AppRedesign uiux포트폴리오 uiux 포트폴리오 (11).webp` | .webp | 1920x4525 | 358,072 | `93801c4afbc140af` | ✅ | 待 Phase 1 |
| 12 | paren | `uiux app design mobile UIUX portfolio design interection AppRedesign uiux포트폴리오 uiux 포트폴리오 (12).webp` | .webp | 1920x1480 | 89,246 | `1e0d9c70af512e41` | ✅ | 待 Phase 1 |
| 13 | paren | `uiux app design mobile UIUX portfolio design interection AppRedesign uiux포트폴리오 uiux 포트폴리오 (13).webp` | .webp | 1920x1943 | 131,694 | `5830f8cba9d48296` | ✅ | 待 Phase 1 |
| 14 | paren | `uiux app design mobile UIUX portfolio design interection AppRedesign uiux포트폴리오 uiux 포트폴리오 (14).webp` | .webp | 1920x6768 | 460,556 | `fda3c5195c413543` | ✅ | 待 Phase 1 |

> **超长截图**（>8000px，整篇文章长图，Phase 1 须分段读取）：`uiux app design mobile UIUX portfolio design interection AppRedesign uiux포트폴리오 uiux 포트폴리오.webp` 1920x9904

### 商业与体验的平衡|应用商店9.0设计改版

- **seed 原文**：`商业与体验的平衡｜应用商店9.0设计改版`
- **文件数**：14　**扩展名**：.png / .webp　**主编号方案**：`paren`
- **状态**：✅ 序号连续、无重复、无动态素材

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | none | `商业与体验的平衡｜应用商店9.0设计改版.webp` | .webp | 1080x608 | 33,658 | `b8446dc0eb0e4968` | ✅ | 待 Phase 1 |
| 2 | paren | `商业与体验的平衡｜应用商店9.0设计改版 (2).webp` | .webp | 1080x606 | 40,228 | `e995a0d77e57a636` | ✅ | 待 Phase 1 |
| 3 | paren | `商业与体验的平衡｜应用商店9.0设计改版 (3).png` | .png | 1080x675 | 121,489 | `e1e53eb1847b2109` | ✅ | 待 Phase 1 |
| 4 | paren | `商业与体验的平衡｜应用商店9.0设计改版 (4).png` | .png | 1080x606 | 137,688 | `cc9f5ccc08b0f500` | ✅ | 待 Phase 1 |
| 5 | paren | `商业与体验的平衡｜应用商店9.0设计改版 (5).png` | .png | 1080x675 | 134,520 | `47c88cde782f0166` | ✅ | 待 Phase 1 |
| 6 | paren | `商业与体验的平衡｜应用商店9.0设计改版 (6).webp` | .webp | 1080x605 | 41,646 | `ea01bc015d722cb4` | ✅ | 待 Phase 1 |
| 7 | paren | `商业与体验的平衡｜应用商店9.0设计改版 (7).webp` | .webp | 1080x673 | 44,042 | `a4be50caec8ec294` | ✅ | 待 Phase 1 |
| 8 | paren | `商业与体验的平衡｜应用商店9.0设计改版 (8).webp` | .webp | 1080x607 | 37,284 | `619daf70d63e2f4b` | ✅ | 待 Phase 1 |
| 9 | paren | `商业与体验的平衡｜应用商店9.0设计改版 (9).webp` | .webp | 1080x675 | 42,066 | `82709824b8a5906a` | ✅ | 待 Phase 1 |
| 10 | paren | `商业与体验的平衡｜应用商店9.0设计改版 (10).webp` | .webp | 1080x607 | 36,060 | `f024453f92a969a4` | ✅ | 待 Phase 1 |
| 11 | paren | `商业与体验的平衡｜应用商店9.0设计改版 (11).png` | .png | 1080x608 | 160,315 | `cbf24a7d7b9ed0cb` | ✅ | 待 Phase 1 |
| 12 | paren | `商业与体验的平衡｜应用商店9.0设计改版 (12).png` | .png | 1080x608 | 29,664 | `c4479acac5f12957` | ✅ | 待 Phase 1 |
| 13 | paren | `商业与体验的平衡｜应用商店9.0设计改版 (13).png` | .png | 1080x608 | 24,135 | `4fce0df2edddc6c8` | ✅ | 待 Phase 1 |
| 14 | paren | `商业与体验的平衡｜应用商店9.0设计改版 (14).png` | .png | 1080x608 | 169,716 | `18add6371712a655` | ✅ | 待 Phase 1 |


### 淘宝答题抢免单,60+热搜背后的设计秘密!

- **seed 原文**：`淘宝答题抢免单，60+热搜背后的设计秘密！`
- **文件数**：14　**扩展名**：.webp　**主编号方案**：`paren`
- **状态**：✅ 序号连续、无重复、无动态素材

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | none | `淘宝答题抢免单，60+热搜背后的设计秘密！.webp` | .webp | 1080x808 | 89,286 | `afd5fc966c0b7672` | ✅ | 待 Phase 1 |
| 2 | paren | `淘宝答题抢免单，60+热搜背后的设计秘密！ (2).webp` | .webp | 1080x1872 | 139,226 | `2196255c9aebd5a5` | ✅ | 待 Phase 1 |
| 3 | paren | `淘宝答题抢免单，60+热搜背后的设计秘密！ (3).webp` | .webp | 1080x1614 | 95,050 | `036d74075fb57397` | ✅ | 待 Phase 1 |
| 4 | paren | `淘宝答题抢免单，60+热搜背后的设计秘密！ (4).webp` | .webp | 1080x886 | 51,130 | `5774b6d5ea7906db` | ✅ | 待 Phase 1 |
| 5 | paren | `淘宝答题抢免单，60+热搜背后的设计秘密！ (5).webp` | .webp | 1080x1768 | 115,160 | `2c9095f06f8bb8ca` | ✅ | 待 Phase 1 |
| 6 | paren | `淘宝答题抢免单，60+热搜背后的设计秘密！ (6).webp` | .webp | 1080x2058 | 121,734 | `a9cfd46d5d8de239` | ✅ | 待 Phase 1 |
| 7 | paren | `淘宝答题抢免单，60+热搜背后的设计秘密！ (7).webp` | .webp | 1080x2058 | 72,150 | `724fb5db795d6fe9` | ✅ | 待 Phase 1 |
| 8 | paren | `淘宝答题抢免单，60+热搜背后的设计秘密！ (8).webp` | .webp | 1080x1814 | 92,004 | `26a344f599ae27de` | ✅ | 待 Phase 1 |
| 9 | paren | `淘宝答题抢免单，60+热搜背后的设计秘密！ (9).webp` | .webp | 1080x1406 | 76,558 | `a2423c1873c1e242` | ✅ | 待 Phase 1 |
| 10 | paren | `淘宝答题抢免单，60+热搜背后的设计秘密！ (10).webp` | .webp | 1079x1095 | 62,880 | `a2744aece2a26944` | ✅ | 待 Phase 1 |
| 11 | paren | `淘宝答题抢免单，60+热搜背后的设计秘密！ (11).webp` | .webp | 1080x2353 | 144,504 | `0191cc41d0c37e04` | ✅ | 待 Phase 1 |
| 12 | paren | `淘宝答题抢免单，60+热搜背后的设计秘密！ (12).webp` | .webp | 1080x3075 | 256,088 | `939ba5c56fe40ceb` | ✅ | 待 Phase 1 |
| 13 | paren | `淘宝答题抢免单，60+热搜背后的设计秘密！ (13).webp` | .webp | 1080x1607 | 157,566 | `bf90b71ba65b7834` | ✅ | 待 Phase 1 |
| 14 | paren | `淘宝答题抢免单，60+热搜背后的设计秘密！ (14).webp` | .webp | 1080x930 | 34,160 | `d9b71f31a1bddf9b` | ✅ | 待 Phase 1 |


### 阿里云设计揭秘如何用AI开启体验度量新时代

- **seed 原文**：`阿里云设计揭秘如何用AI开启体验度量新时代`
- **文件数**：12　**扩展名**：.gif / .jpeg / .webp　**主编号方案**：`dash`
- **状态**：⚠️ **第二套编号 ['paren']**　动态素材 3 个

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | dash | `阿里云设计揭秘如何用AI开启体验度量新时代-1.gif` | .gif | 850x480 | 9,664,080 | `6107f7ba660f7cc9` | ✅ | 待 Phase 1 |
| 1 | dash | `阿里云设计揭秘如何用AI开启体验度量新时代-1.webp` | .webp | 1080x556 | 22,560 | `dec612a8cc0fbeed` | ✅ | 待 Phase 1 |
| 2 | dash | `阿里云设计揭秘如何用AI开启体验度量新时代-2.gif` | .gif | 570x323 | 10,482,126 | `59463072e75553d9` | ✅ | 待 Phase 1 |
| 2 | dash | `阿里云设计揭秘如何用AI开启体验度量新时代-2.jpeg` | .jpeg | 1080x608 | 90,274 | `71c34aa53e65c683` | ✅ | 待 Phase 1 |
| 3 | dash | `阿里云设计揭秘如何用AI开启体验度量新时代-3.gif` | .gif | 700x395 | 9,685,443 | `d47ca56ea88e3dbe` | ✅ | 待 Phase 1 |
| 3 | dash | `阿里云设计揭秘如何用AI开启体验度量新时代-3.webp` | .webp | 1080x554 | 27,962 | `664df6d5a3a15601` | ✅ | 待 Phase 1 |
| 4 | dash | `阿里云设计揭秘如何用AI开启体验度量新时代-4.webp` | .webp | 1080x462 | 21,818 | `757968531ce4d0b1` | ✅ | 待 Phase 1 |
| 5 | dash | `阿里云设计揭秘如何用AI开启体验度量新时代-5.webp` | .webp | 1080x465 | 20,404 | `5e28d868e42b9a27` | ✅ | 待 Phase 1 |
| 6 | dash | `阿里云设计揭秘如何用AI开启体验度量新时代-6.webp` | .webp | 1080x478 | 23,078 | `b4d65ca345dfa18c` | ✅ | 待 Phase 1 |
| 7 | dash | `阿里云设计揭秘如何用AI开启体验度量新时代-7.webp` | .webp | 1080x469 | 20,358 | `bce58f607f224830` | ✅ | 待 Phase 1 |
| 8 | dash | `阿里云设计揭秘如何用AI开启体验度量新时代-8.webp` | .webp | 1080x488 | 21,702 | `dc2916fdfa4d62cf` | ✅ | 待 Phase 1 |
| 2′ | **paren**(第二批) | `阿里云设计揭秘如何用AI开启体验度量新时代 (2).webp` | .webp | 1080x498 | 38,084 | `970044a4a5b61dab` | ✅ | 待 Phase 1 |

> **动态素材**（Phase 1 须抽代表帧并记录时间点，不得只取首帧）：`阿里云设计揭秘如何用AI开启体验度量新时代-1.gif`, `阿里云设计揭秘如何用AI开启体验度量新时代-2.gif`, `阿里云设计揭秘如何用AI开启体验度量新时代-3.gif`

### Figma Mobile app portfolio ui design uiux ux UX design uxui انجاز

- **seed 原文**：`Figma Mobile app portfolio ui design uiux ux UX design uxui`
- **文件数**：10　**扩展名**：.jpg　**主编号方案**：`paren`
- **状态**：✅ 序号连续、无重复、无动态素材

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | none | `Figma Mobile app portfolio ui design uiux ux UX design uxui انجاز.jpg` | .jpg | 7680x10528 | 11,719,984 | `28a66c5e17d1ec6d` | ✅ | 待 Phase 1 |
| 2 | paren | `Figma Mobile app portfolio ui design uiux ux UX design uxui انجاز (2).jpg` | .jpg | 7680x13084 | 7,142,079 | `600c0f9820dc2f28` | ✅ | 待 Phase 1 |
| 3 | paren | `Figma Mobile app portfolio ui design uiux ux UX design uxui انجاز (3).jpg` | .jpg | 7680x5968 | 2,536,407 | `ec025452a0fc255e` | ✅ | 待 Phase 1 |
| 4 | paren | `Figma Mobile app portfolio ui design uiux ux UX design uxui انجاز (4).jpg` | .jpg | 7680x5616 | 2,814,372 | `44d6fc0913d83dc7` | ✅ | 待 Phase 1 |
| 5 | paren | `Figma Mobile app portfolio ui design uiux ux UX design uxui انجاز (5).jpg` | .jpg | 5760x4236 | 3,299,365 | `ef5705c91e303987` | ✅ | 待 Phase 1 |
| 6 | paren | `Figma Mobile app portfolio ui design uiux ux UX design uxui انجاز (6).jpg` | .jpg | 7680x6360 | 3,108,799 | `547b5b0789af58de` | ✅ | 待 Phase 1 |
| 7 | paren | `Figma Mobile app portfolio ui design uiux ux UX design uxui انجاز (7).jpg` | .jpg | 7680x3928 | 2,195,587 | `4034d6dedf1225e1` | ✅ | 待 Phase 1 |
| 8 | paren | `Figma Mobile app portfolio ui design uiux ux UX design uxui انجاز (8).jpg` | .jpg | 7680x6904 | 3,350,658 | `4009abd2a58a91a7` | ✅ | 待 Phase 1 |
| 9 | paren | `Figma Mobile app portfolio ui design uiux ux UX design uxui انجاز (9).jpg` | .jpg | 7680x7208 | 2,388,521 | `3e12bb4d168856e0` | ✅ | 待 Phase 1 |
| 10 | paren | `Figma Mobile app portfolio ui design uiux ux UX design uxui انجاز (10).jpg` | .jpg | 7680x8156 | 3,762,783 | `df38322d84d789af` | ✅ | 待 Phase 1 |

> **超长截图**（>8000px，整篇文章长图，Phase 1 须分段读取）：`Figma Mobile app portfolio ui design uiux ux UX design uxui انجاز.jpg` 7680x10528, `Figma Mobile app portfolio ui design uiux ux UX design uxui انجاز (2).jpg` 7680x13084, `Figma Mobile app portfolio ui design uiux ux UX design uxui انجاز (10).jpg` 7680x8156

### design uiux portfolio

- **seed 原文**：`design uiux portfolio`
- **文件数**：10　**扩展名**：.jpg　**主编号方案**：`paren`
- **状态**：✅ 序号连续、无重复、无动态素材

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | none | `design uiux portfolio.jpg` | .jpg | 3841x2161 | 1,219,044 | `d436df7dafa72c21` | ✅ | 待 Phase 1 |
| 2 | paren | `design uiux portfolio (2).jpg` | .jpg | 3841x2161 | 816,122 | `291f495cd07c0aae` | ✅ | 待 Phase 1 |
| 3 | paren | `design uiux portfolio (3).jpg` | .jpg | 3841x2161 | 2,882,116 | `b979a7b681d56227` | ✅ | 待 Phase 1 |
| 4 | paren | `design uiux portfolio (4).jpg` | .jpg | 3841x2161 | 1,395,260 | `b6dfa30a9d90c576` | ✅ | 待 Phase 1 |
| 5 | paren | `design uiux portfolio (5).jpg` | .jpg | 3841x2161 | 1,749,701 | `c5ced4e08db1713c` | ✅ | 待 Phase 1 |
| 6 | paren | `design uiux portfolio (6).jpg` | .jpg | 3841x2161 | 1,328,069 | `ed26d77bbcc327f3` | ✅ | 待 Phase 1 |
| 7 | paren | `design uiux portfolio (7).jpg` | .jpg | 3841x2161 | 976,970 | `b4b31cad6dedf38e` | ✅ | 待 Phase 1 |
| 8 | paren | `design uiux portfolio (8).jpg` | .jpg | 3841x2161 | 1,009,102 | `8ff5ccec37cffc17` | ✅ | 待 Phase 1 |
| 9 | paren | `design uiux portfolio (9).jpg` | .jpg | 3841x2161 | 823,793 | `86f2034fd0798b77` | ✅ | 待 Phase 1 |
| 10 | paren | `design uiux portfolio (10).jpg` | .jpg | 3841x2161 | 1,032,657 | `cb7235c1702ab6b0` | ✅ | 待 Phase 1 |


### B端体验设计探索:如何缓解用户视觉疲劳

- **seed 原文**：`B端体验设计探索：如何缓解用户视觉疲劳`
- **文件数**：9　**扩展名**：.jpeg / .webp　**主编号方案**：`paren`
- **状态**：✅ 序号连续、无重复、无动态素材

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | none | `B端体验设计探索：如何缓解用户视觉疲劳.webp` | .webp | 1080x537 | 33,782 | `11d14dc56968dc1a` | ✅ | 待 Phase 1 |
| 2 | paren | `B端体验设计探索：如何缓解用户视觉疲劳 (2).webp` | .webp | 1080x537 | 43,250 | `88ff883e28272a71` | ✅ | 待 Phase 1 |
| 3 | paren | `B端体验设计探索：如何缓解用户视觉疲劳 (3).webp` | .webp | 1080x450 | 17,960 | `0a15b0521b11cf3b` | ✅ | 待 Phase 1 |
| 4 | paren | `B端体验设计探索：如何缓解用户视觉疲劳 (4).webp` | .webp | 1080x537 | 30,046 | `9a009511f182b9bc` | ✅ | 待 Phase 1 |
| 5 | paren | `B端体验设计探索：如何缓解用户视觉疲劳 (5).webp` | .webp | 1080x537 | 29,206 | `d04dfa9de8304dc7` | ✅ | 待 Phase 1 |
| 6 | paren | `B端体验设计探索：如何缓解用户视觉疲劳 (6).webp` | .webp | 1080x537 | 24,160 | `eb1533a9211d9a2c` | ✅ | 待 Phase 1 |
| 7 | paren | `B端体验设计探索：如何缓解用户视觉疲劳 (7).webp` | .webp | 1080x537 | 18,166 | `7f196715e205e571` | ✅ | 待 Phase 1 |
| 8 | paren | `B端体验设计探索：如何缓解用户视觉疲劳 (8).jpeg` | .jpeg | 1080x537 | 62,009 | `9c95921975d1d64c` | ✅ | 待 Phase 1 |
| 9 | paren | `B端体验设计探索：如何缓解用户视觉疲劳 (9).webp` | .webp | 1080x537 | 29,032 | `fa15393f4e0760b8` | ✅ | 待 Phase 1 |


### 从迷宫到航图,团队游详情页重构

- **seed 原文**：`从迷宫到航图，团队游详情页重构`
- **文件数**：9　**扩展名**：.webp　**主编号方案**：`dash`
- **状态**：✅ 序号连续、无重复、无动态素材

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | dash | `从迷宫到航图，团队游详情页重构-1.webp` | .webp | 1080x607 | 26,092 | `6cd9f2fe34adf5ce` | ✅ | 待 Phase 1 |
| 2 | dash | `从迷宫到航图，团队游详情页重构-2.webp` | .webp | 1080x607 | 46,064 | `d8471a8905600ea3` | ✅ | 待 Phase 1 |
| 3 | dash | `从迷宫到航图，团队游详情页重构-3.webp` | .webp | 1080x607 | 39,166 | `52b97ad153b982bf` | ✅ | 待 Phase 1 |
| 4 | dash | `从迷宫到航图，团队游详情页重构-4.webp` | .webp | 1080x607 | 34,560 | `e04d3d87621b8738` | ✅ | 待 Phase 1 |
| 5 | dash | `从迷宫到航图，团队游详情页重构-5.webp` | .webp | 1080x607 | 44,220 | `5d90a34f36244dcf` | ✅ | 待 Phase 1 |
| 6 | dash | `从迷宫到航图，团队游详情页重构-6.webp` | .webp | 1080x608 | 38,192 | `5ee83a0b8d945ba4` | ✅ | 待 Phase 1 |
| 7 | dash | `从迷宫到航图，团队游详情页重构-7.webp` | .webp | 1080x608 | 65,892 | `419450bcf244d48a` | ✅ | 待 Phase 1 |
| 8 | dash | `从迷宫到航图，团队游详情页重构-8.webp` | .webp | 1080x607 | 32,850 | `d2e861e2ddb743a4` | ✅ | 待 Phase 1 |
| 9 | dash | `从迷宫到航图，团队游详情页重构-9.webp` | .webp | 1080x608 | 38,578 | `0f41f4d4d5a80073` | ✅ | 待 Phase 1 |


### 研游笔记丨洞悉用户内心需求的绝招——“用研思维”究竟是什么?

- **seed 原文**：`研游笔记丨洞悉用户内心需求的绝招——“用研思维”究竟是什么？`
- **文件数**：9　**扩展名**：.webp　**主编号方案**：`dash`
- **状态**：✅ 序号连续、无重复、无动态素材

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | dash | `研游笔记丨洞悉用户内心需求的绝招——“用研思维”究竟是什么？-1.webp` | .webp | 1080x540 | 44,874 | `f84663b3be0b85dd` | ✅ | 待 Phase 1 |
| 2 | dash | `研游笔记丨洞悉用户内心需求的绝招——“用研思维”究竟是什么？-2.webp` | .webp | 1080x540 | 26,226 | `c29e33408c790895` | ✅ | 待 Phase 1 |
| 3 | dash | `研游笔记丨洞悉用户内心需求的绝招——“用研思维”究竟是什么？-3.webp` | .webp | 1080x540 | 34,854 | `fa618776ddea3660` | ✅ | 待 Phase 1 |
| 4 | dash | `研游笔记丨洞悉用户内心需求的绝招——“用研思维”究竟是什么？-4.webp` | .webp | 1080x538 | 31,584 | `a258607eef57740b` | ✅ | 待 Phase 1 |
| 5 | dash | `研游笔记丨洞悉用户内心需求的绝招——“用研思维”究竟是什么？-5.webp` | .webp | 1080x536 | 36,528 | `212b83e1ec8f9f87` | ✅ | 待 Phase 1 |
| 6 | dash | `研游笔记丨洞悉用户内心需求的绝招——“用研思维”究竟是什么？-6.webp` | .webp | 1080x540 | 48,820 | `8b16be7aef56b9e7` | ✅ | 待 Phase 1 |
| 7 | dash | `研游笔记丨洞悉用户内心需求的绝招——“用研思维”究竟是什么？-7.webp` | .webp | 1080x538 | 36,768 | `e5a9d61d0335e72c` | ✅ | 待 Phase 1 |
| 8 | dash | `研游笔记丨洞悉用户内心需求的绝招——“用研思维”究竟是什么？-8.webp` | .webp | 1080x540 | 46,810 | `477035bb6406c0f2` | ✅ | 待 Phase 1 |
| 9 | dash | `研游笔记丨洞悉用户内心需求的绝招——“用研思维”究竟是什么？-9.webp` | .webp | 1080x540 | 39,638 | `a07333acc6dd186e` | ✅ | 待 Phase 1 |


### 腾讯广告官网改版_·_晓文-品牌设计_来自小红书网页版

- **seed 原文**：`腾讯广告官网改版晓文-品牌设计_来自小红书网页版`
- **文件数**：9　**扩展名**：.jpg / .mp4　**主编号方案**：`mid_us`
- **状态**：⚠️ **缺号 [1, 2, 7, 10, 11]**　动态素材 2 个

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 3 | mid_us | `腾讯广告官网改版_3_晓文-品牌设计_来自小红书网页版.jpg` | .jpg | 1080x1440 | 168,844 | `f7a3b632b28e9b41` | ✅ | 待 Phase 1 |
| 4 | mid_us | `腾讯广告官网改版_4_晓文-品牌设计_来自小红书网页版.jpg` | .jpg | 1080x1440 | 96,338 | `58052f7a6b3fecd4` | ✅ | 待 Phase 1 |
| 5 | mid_us | `腾讯广告官网改版_5_晓文-品牌设计_来自小红书网页版.jpg` | .jpg | 1080x1440 | 109,962 | `fd5a25c5c023d85e` | ✅ | 待 Phase 1 |
| 6 | mid_us | `腾讯广告官网改版_6_晓文-品牌设计_来自小红书网页版.jpg` | .jpg | 1080x1440 | 137,662 | `cbf45b5dcd55b3a0` | ✅ | 待 Phase 1 |
| 8 | mid_us | `腾讯广告官网改版_8_晓文-品牌设计_来自小红书网页版.jpg` | .jpg | 1080x1440 | 164,467 | `37021d589eb1a5d9` | ✅ | 待 Phase 1 |
| 8 | mid_us | `腾讯广告官网改版_8_晓文-品牌设计_来自小红书网页版.mp4` | .mp4 | —(mp4) | 377,690 | `852feec1f5b1b59c` | ✅ | 待 Phase 1 |
| 9 | mid_us | `腾讯广告官网改版_9_晓文-品牌设计_来自小红书网页版.jpg` | .jpg | 1080x1440 | 167,434 | `ba49bfca09441920` | ✅ | 待 Phase 1 |
| 9 | mid_us | `腾讯广告官网改版_9_晓文-品牌设计_来自小红书网页版.mp4` | .mp4 | —(mp4) | 486,263 | `b07259d2fbf0d0c5` | ✅ | 待 Phase 1 |
| 12 | mid_us | `腾讯广告官网改版_12_晓文-品牌设计_来自小红书网页版.jpg` | .jpg | 1080x1440 | 316,114 | `ae87747d2837173f` | ✅ | 待 Phase 1 |

> **动态素材**（Phase 1 须抽代表帧并记录时间点，不得只取首帧）：`腾讯广告官网改版_8_晓文-品牌设计_来自小红书网页版.mp4`, `腾讯广告官网改版_9_晓文-品牌设计_来自小红书网页版.mp4`

### aı community new uiux ui design app design portfolio design Socialmedia

- **seed 原文**：`aı community new uiux ui design app design portfolio design Socialmedia`
- **文件数**：8　**扩展名**：.gif / .png　**主编号方案**：`paren`
- **状态**：动态素材 1 个

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | none | `aı community new uiux ui design app design portfolio design Socialmedia.png` | .png | 7680x10472 | 7,287,367 | `21e4da9fc39e7c3d` | ✅ | 待 Phase 1 |
| 2 | paren | `aı community new uiux ui design app design portfolio design Socialmedia (2).png` | .png | 7680x9332 | 19,301,295 | `ed9d2e8e29fa2c38` | ✅ | 待 Phase 1 |
| 3 | paren | `aı community new uiux ui design app design portfolio design Socialmedia (3).png` | .png | 7680x6660 | 839,987 | `bd6180d07275bec3` | ✅ | 待 Phase 1 |
| 4 | paren | `aı community new uiux ui design app design portfolio design Socialmedia (4).png` | .png | 7680x4480 | 2,611,227 | `097c85cf8143c5c7` | ✅ | 待 Phase 1 |
| 5 | paren | `aı community new uiux ui design app design portfolio design Socialmedia (5).png` | .png | 7680x5368 | 4,283,232 | `001408dea4b3b880` | ✅ | 待 Phase 1 |
| 6 | paren | `aı community new uiux ui design app design portfolio design Socialmedia (6).gif` | .gif | 1920x1234 | 3,248,933 | `58c918646b11ca9e` | ✅ | 待 Phase 1 |
| 7 | paren | `aı community new uiux ui design app design portfolio design Socialmedia (7).png` | .png | 7680x5524 | 1,124,844 | `679aeb1f31553dae` | ✅ | 待 Phase 1 |
| 8 | paren | `aı community new uiux ui design app design portfolio design Socialmedia (8).png` | .png | 7680x4320 | 3,206,374 | `8812b189d1129f62` | ✅ | 待 Phase 1 |

> **动态素材**（Phase 1 须抽代表帧并记录时间点，不得只取首帧）：`aı community new uiux ui design app design portfolio design Socialmedia (6).gif`
> **超长截图**（>8000px，整篇文章长图，Phase 1 须分段读取）：`aı community new uiux ui design app design portfolio design Socialmedia.png` 7680x10472, `aı community new uiux ui design app design portfolio design Socialmedia (2).png` 7680x9332

### branding graphic design portfolio uiux Web Design 그래픽디자인 디자이너포트폴리오 포트폴리오 웹디자인

- **seed 原文**：`branding graphic design portfolio uiux Web Design`
- **文件数**：8　**扩展名**：.png　**主编号方案**：`paren`
- **状态**：✅ 序号连续、无重复、无动态素材

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | none | `branding  graphic design  portfolio uiux Web Design  그래픽디자인 디자이너포트폴리오 포트폴리오 웹디자인.png` | .png | 3840x2400 | 2,158,761 | `462ff03e828d0851` | ✅ | 待 Phase 1 |
| 2 | paren | `branding  graphic design  portfolio uiux Web Design  그래픽디자인 디자이너포트폴리오 포트폴리오 웹디자인 (2).png` | .png | 3840x2400 | 2,617,155 | `9b5fa324a1c9e26a` | ✅ | 待 Phase 1 |
| 3 | paren | `branding  graphic design  portfolio uiux Web Design  그래픽디자인 디자이너포트폴리오 포트폴리오 웹디자인 (3).png` | .png | 3840x2400 | 243,384 | `afd7bf1c843b9808` | ✅ | 待 Phase 1 |
| 4 | paren | `branding  graphic design  portfolio uiux Web Design  그래픽디자인 디자이너포트폴리오 포트폴리오 웹디자인 (4).png` | .png | 2881x1801 | 2,303,980 | `d269678f96677982` | ✅ | 待 Phase 1 |
| 5 | paren | `branding  graphic design  portfolio uiux Web Design  그래픽디자인 디자이너포트폴리오 포트폴리오 웹디자인 (5).png` | .png | 3840x2400 | 2,118,680 | `f3eeb28641d9ef2c` | ✅ | 待 Phase 1 |
| 6 | paren | `branding  graphic design  portfolio uiux Web Design  그래픽디자인 디자이너포트폴리오 포트폴리오 웹디자인 (6).png` | .png | 3840x2400 | 3,696,999 | `ef52927924e048e5` | ✅ | 待 Phase 1 |
| 7 | paren | `branding  graphic design  portfolio uiux Web Design  그래픽디자인 디자이너포트폴리오 포트폴리오 웹디자인 (7).png` | .png | 5760x3600 | 1,020,111 | `428860cc7b21247a` | ✅ | 待 Phase 1 |
| 8 | paren | `branding  graphic design  portfolio uiux Web Design  그래픽디자인 디자이너포트폴리오 포트폴리오 웹디자인 (8).png` | .png | 3840x2400 | 1,985,576 | `477fb119d70707c0` | ✅ | 待 Phase 1 |


### 《以Agent为中枢的「设计」生产模式变革2026H1》

- **seed 原文**：`《以Agent为中枢的「设计」生产模式变革2026H1》`
- **文件数**：8　**扩展名**：.webp　**主编号方案**：`paren`
- **状态**：✅ 序号连续、无重复、无动态素材

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | none | `《以Agent为中枢的「设计」生产模式变革2026H1》.webp` | .webp | 1080x608 | 24,084 | `5e22630e75131961` | ✅ | 待 Phase 1 |
| 2 | paren | `《以Agent为中枢的「设计」生产模式变革2026H1》 (2).webp` | .webp | 1080x608 | 22,292 | `1dff9fe50b67a6ff` | ✅ | 待 Phase 1 |
| 3 | paren | `《以Agent为中枢的「设计」生产模式变革2026H1》 (3).webp` | .webp | 1080x608 | 17,816 | `8e9bb0ef5e63b212` | ✅ | 待 Phase 1 |
| 4 | paren | `《以Agent为中枢的「设计」生产模式变革2026H1》 (4).webp` | .webp | 1080x608 | 31,996 | `cf8f57c92d3a94fe` | ✅ | 待 Phase 1 |
| 5 | paren | `《以Agent为中枢的「设计」生产模式变革2026H1》 (5).webp` | .webp | 1080x608 | 43,674 | `79247a5e2f44f081` | ✅ | 待 Phase 1 |
| 6 | paren | `《以Agent为中枢的「设计」生产模式变革2026H1》 (6).webp` | .webp | 1080x608 | 29,748 | `22238bf25443a154` | ✅ | 待 Phase 1 |
| 7 | paren | `《以Agent为中枢的「设计」生产模式变革2026H1》 (7).webp` | .webp | 1080x608 | 34,924 | `1c83e32cebb4232a` | ✅ | 待 Phase 1 |
| 8 | paren | `《以Agent为中枢的「设计」生产模式变革2026H1》 (8).webp` | .webp | 1080x608 | 24,414 | `ac963cc33f500baa` | ✅ | 待 Phase 1 |


### 如果你在车里刷小红书App,这里是背后的故事

- **seed 原文**：`如果你在车里刷小红书App，这里是背后的故事`
- **文件数**：8　**扩展名**：.jpeg / .webp　**主编号方案**：`paren`
- **状态**：近重复 1 对

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | none | `如果你在车里刷小红书App，这里是背后的故事.jpeg` | .jpeg | 1005x564 | 83,652 | `45ab1ea49e3b0cfe` | ✅ | 待 Phase 1 |
| 1 | none | `如果你在车里刷小红书App，这里是背后的故事.webp` | .webp | 1005x564 | 29,590 | `ccbaf86062a73bfa` | ✅ | 待 Phase 1 |
| 2 | paren | `如果你在车里刷小红书App，这里是背后的故事 (2).webp` | .webp | 1005x1278 | 31,144 | `da5a442b3d04b0d9` | ✅ | 待 Phase 1 |
| 3 | paren | `如果你在车里刷小红书App，这里是背后的故事 (3).webp` | .webp | 1005x723 | 12,498 | `f56404c534e221ac` | ✅ | 待 Phase 1 |
| 4 | paren | `如果你在车里刷小红书App，这里是背后的故事 (4).webp` | .webp | 1005x756 | 32,806 | `73db60f13db5bcfc` | ✅ | 待 Phase 1 |
| 5 | paren | `如果你在车里刷小红书App，这里是背后的故事 (5).webp` | .webp | 1005x768 | 68,846 | `a777be0848860128` | ✅ | 待 Phase 1 |
| 6 | paren | `如果你在车里刷小红书App，这里是背后的故事 (6).webp` | .webp | 1005x735 | 34,154 | `89e6e04a02a62f1b` | ✅ | 待 Phase 1 |
| 7 | paren | `如果你在车里刷小红书App，这里是背后的故事 (7).webp` | .webp | 1005x972 | 79,448 | `15cb5d4ab19e814b` | ✅ | 待 Phase 1 |

> **近重复（dHash 汉明距 0）**：`如果你在车里刷小红书App，这里是背后的故事.jpeg` ≈ `如果你在车里刷小红书App，这里是背后的故事.webp` —— 同图不同格式／同图微差，**不重复加权**。

### branding design portfolio uiux 포트폴리오 Brand Design plogging visual identity 브랜딩 플로깅

- **seed 原文**：`branding design portfolio uiux Brand Design plogging visual identity`
- **文件数**：6　**扩展名**：.png　**主编号方案**：`paren`
- **状态**：✅ 序号连续、无重复、无动态素材

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | none | `branding  design portfolio uiux 포트폴리오 Brand Design plogging visual identity 브랜딩 플로깅.png` | .png | 7680x4320 | 1,418,975 | `921d1ea4f4d5f60a` | ✅ | 待 Phase 1 |
| 2 | paren | `branding  design portfolio uiux 포트폴리오 Brand Design plogging visual identity 브랜딩 플로깅 (2).png` | .png | 7680x4320 | 1,209,847 | `2826bfee6cbde46d` | ✅ | 待 Phase 1 |
| 3 | paren | `branding  design portfolio uiux 포트폴리오 Brand Design plogging visual identity 브랜딩 플로깅 (3).png` | .png | 7680x4320 | 6,330,633 | `508f7c0818daee07` | ✅ | 待 Phase 1 |
| 4 | paren | `branding  design portfolio uiux 포트폴리오 Brand Design plogging visual identity 브랜딩 플로깅 (4).png` | .png | 7680x4320 | 4,193,536 | `fce482785b2a434c` | ✅ | 待 Phase 1 |
| 5 | paren | `branding  design portfolio uiux 포트폴리오 Brand Design plogging visual identity 브랜딩 플로깅 (5).png` | .png | 7680x4320 | 4,423,374 | `f37d5a3d6a50dbf0` | ✅ | 待 Phase 1 |
| 6 | paren | `branding  design portfolio uiux 포트폴리오 Brand Design plogging visual identity 브랜딩 플로깅 (6).png` | .png | 7680x4320 | 4,831,928 | `3b2663443ac48c3b` | ✅ | 待 Phase 1 |


### app design Fintech graphic ios mobile Renewal banksalad uiux portfolio

- **seed 原文**：`app design Fintech graphic ios mobile Renewal banksalad uiux portfolio`
- **文件数**：3　**扩展名**：.webp　**主编号方案**：`paren`
- **状态**：✅ 序号连续、无重复、无动态素材

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | none | `app design Fintech graphic ios mobile Renewal banksalad uiux portfolio.webp` | .webp | 2800x4864 | 347,000 | `b4842a3abd9f956f` | ✅ | 待 Phase 1 |
| 2 | paren | `app design Fintech graphic ios mobile Renewal banksalad uiux portfolio (2).webp` | .webp | 2800x5560 | 334,030 | `c0e914916acb6099` | ✅ | 待 Phase 1 |
| 3 | paren | `app design Fintech graphic ios mobile Renewal banksalad uiux portfolio (3).webp` | .webp | 2800x3020 | 171,836 | `46049820edd910d0` | ✅ | 待 Phase 1 |


### portfolio uiux 디자인 포트폴리오

- **seed 原文**：`portfolio uiux 设计 portfolio`
- **文件数**：3　**扩展名**：.webp　**主编号方案**：`paren`
- **状态**：✅ 序号连续、无重复、无动态素材

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | none | `portfolio uiux 디자인  포트폴리오.webp` | .webp | 1920x1080 | 153,192 | `00edbcf4c54aab40` | ✅ | 待 Phase 1 |
| 2 | paren | `portfolio uiux 디자인  포트폴리오 (2).webp` | .webp | 1920x1080 | 343,860 | `344678e44e378eed` | ✅ | 待 Phase 1 |
| 3 | paren | `portfolio uiux 디자인  포트폴리오 (3).webp` | .webp | 1920x1080 | 195,572 | `590141b90f4ecb97` | ✅ | 待 Phase 1 |


### 淘宝闪购营销会场体验优化

- **seed 原文**：`淘宝闪购营销会场体验优化`
- **文件数**：3　**扩展名**：.webp　**主编号方案**：`dash`
- **状态**：✅ 序号连续、无重复、无动态素材

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | dash | `淘宝闪购营销会场体验优化-1.webp` | .webp | 1080x264 | 20,030 | `a2ac416d8e68a99c` | ✅ | 待 Phase 1 |
| 2 | dash | `淘宝闪购营销会场体验优化-2.webp` | .webp | 1080x641 | 49,438 | `0cfc3c687ef60779` | ✅ | 待 Phase 1 |
| 3 | dash | `淘宝闪购营销会场体验优化-3.webp` | .webp | 1080x400 | 26,710 | `9c65dca1836b3b60` | ✅ | 待 Phase 1 |


### FinBiz_SaaS_Bento_UI_苔光同族_bento-grid

- **seed 原文**：`FinBiz_SaaS_Bento_UI_苔光同族_bento-grid`
- **文件数**：1　**扩展名**：.png　**主编号方案**：`none`
- **状态**：✅ 序号连续、无重复、无动态素材

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | none | `FinBiz_SaaS_Bento_UI_苔光同族_bento-grid.png` | .png | 1501x1022 | 167,571 | `5d8339f958f64af5` | ✅ | 待 Phase 1 |


### FinBiz_SaaS_Bento_UI_苔光同族_dashboard

- **seed 原文**：`FinBiz_SaaS_Bento_UI_苔光同族_dashboard`
- **文件数**：1　**扩展名**：.png　**主编号方案**：`none`
- **状态**：✅ 序号连续、无重复、无动态素材

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | none | `FinBiz_SaaS_Bento_UI_苔光同族_dashboard.png` | .png | 1600x850 | 175,638 | `80598e843259804f` | ✅ | 待 Phase 1 |


### FinBiz_SaaS_Bento_UI_苔光同族_全页

- **seed 原文**：`FinBiz_SaaS_Bento_UI_苔光同族_全页`
- **文件数**：1　**扩展名**：.png　**主编号方案**：`none`
- **状态**：✅ 序号连续、无重复、无动态素材

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | none | `FinBiz_SaaS_Bento_UI_苔光同族_全页.png` | .png | 588x2000 | 241,711 | `c6f0fdb34ae02ace` | ✅ | 待 Phase 1 |


### Personalfolio_模板_about_S98

- **seed 原文**：`Personalfolio_模板_about_S98`
- **文件数**：1　**扩展名**：.png　**主编号方案**：`none`
- **状态**：✅ 序号连续、无重复、无动态素材

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | none | `Personalfolio_模板_about_S98.png` | .png | 1183x2048 | 1,673,034 | `6566bac5e27ac9f4` | ✅ | 待 Phase 1 |


### Personalfolio_模板_homepage_S98

- **seed 原文**：`Personalfolio_模板_homepage_S98`
- **文件数**：1　**扩展名**：.png　**主编号方案**：`none`
- **状态**：✅ 序号连续、无重复、无动态素材

| # | 方案 | 文件名 | 扩展名 | 像素尺寸 | 字节 | SHA-256（前 16） | 读取 | 页面责任 |
|---:|---|---|---|---|---:|---|---|---|
| 1 | none | `Personalfolio_模板_homepage_S98.png` | .png | 905x4096 | 2,085,697 | `831426f19b58adc6` | ✅ | 待 Phase 1 |


---

## 三 · 已裁定的两条重名 seed（2026-08-17 · user 看图指认）

原 manifest 有两条 seed 无法凭文件名区分，已生成缩略图对照页交 user 冷判，**裁定结果**：

| seed | → 家族 | 张数 | 依据 |
|---|---|---:|---|
| `design uiux portfolio` | `design uiux portfolio` | 10 | 家族名与 seed 逐字相同（Jaccard 1.00） |
| `portfolio uiux 设计 portfolio` | `portfolio uiux 디자인 포트폴리오` | 3 | 词序完全一致，中间两词是韩文「디자인 포트폴리오」＝「设计 portfolio」；seed 转写时写成了中文 |

第三候选 `design uiux UIUX design Figma portfolio 포트폴리오`（1 张长图）**不纳入**。
**待裁定项已清零（0）。**

---

## 四 · 相邻家族 —— 已裁定纳入（2026-08-17）

以下 4 个家族原不在 seed 清单内，**user 裁定纳入**，已并进上方 §三 的家族表：

| 家族 | 文件数 | 与哪个 seed 相邻 | 纳入后的定位 |
|---|---:|---|---|
| `淘宝闪购营销会场体验优化` | 3 | 淘宝闪购B端AI交互框架改版设计作品 | **同为「淘宝闪购」，但是两个项目**（C 端营销会场 vs B 端 AI 框架）。作为同产品线的对照，**不与 B 端那条合并计权** |
| `Personalfolio_模板_about_S98` | 1 | Personalfolio_模板_homepage_S98 | 同一模板的另一页 |
| `FinBiz_SaaS_Bento_UI_苔光同族_dashboard` | 1 | FinBiz_SaaS_Bento_UI_苔光同族_全页 | 同一稿的另一视图 |
| `FinBiz_SaaS_Bento_UI_苔光同族_bento-grid` | 1 | 同上 | 同上 |

**相邻但仍未纳入的家族：0。** 图库中与 seed 有 token 重合的家族已全部处置。


---

## 五 · 缺号家族 —— 已裁定，全部解除暂停

**user 裁定（2026-08-17）**：

> 「抓到的 `-1…-9` 以及 6/15，缺漏是我筛选后未保存的版面，其余家族同理。」

即：**缺号是人工筛版面的结果，不是抓取失败或数据丢失**。因此
① 四个家族**全部解除暂停**，按现存文件读；
② 同一家族的两套编号（`-N` 与 `(N)`）是**两轮筛选的留存**，各自成批，**仍不拼接成一条自然数序列**；
③ 序号不连续**不再作为 Phase 1 的阻塞项**，也不视为「资料不全」——现存的就是 user 要的那些版面。

下表保留，仅作读取时的批次说明：

| 家族 | 优先级 | 主序列 | 编号情况 |
|---|---|---|---|
| `商家开店的背后:由AI驱动的任务体验设计新范式` | P1 | `dash` 1–9（9 号位） | **第二套编号 `paren` = [4, 5, 6, 7, 13, 15]**（另一抓取批次，不可与主序列拼接） |
| `Porfolio 포트폴리오 uiux Interface 앱디자인 웹디자인 ` | P3 | `paren` 1–21（20 号位） | **缺号 [2]** |
| `腾讯广告官网改版_·_晓文-品牌设计_来自小红书网页版` | P3 | `mid_us` 1–12（7 号位） | **缺号 [1, 2, 7, 10, 11]** |
| `阿里云设计揭秘如何用AI开启体验度量新时代` | P3 | `dash` 1–8（8 号位） | **第二套编号 `paren` = [2]**（另一抓取批次，不可与主序列拼接） |

**逐条批次说明**

1. **`商家开店的背后：由AI驱动的任务体验设计新范式`（P1 最高优先级）** —— 两批：`-1…-9` 九张连续，`(4)(5)(6)(7)(13)(15)` 六张。第二批编号上限 15 说明原文至少 15 屏，user 只留了这 6 屏。**两批合计 15 张全部读**，但不假设 `(4)` 与 `-4` 是同一屏。
2. **`腾讯广告官网改版_·_晓文-品牌设计_来自小红书网页版`（P3）** —— 中段编号留存 3,4,5,6,8,9,12 共 7 屏；第 8、9 屏各有 `.jpg` + `.mp4` 一对（本图库 3 个 mp4 中的 2 个在这里），Phase 1 须对 mp4 抽代表帧。
3. **`Porfolio 포트폴리오 …`（P3）** —— 无编号那张占第 1 号，`(3)…(21)` 连续，第 2 号未留存。
4. **`阿里云设计揭秘如何用AI开启体验度量新时代`（P3）** —— `-1…-8` 八张 + 另一批的 `(2)` 一张，合计 12 张（含动态 3 个）。

其余 **32 个家族编号连续**；**全部 390 张读取成功，失败 0**。

---

## 六 · 与 user 原始列表的核对（2026-08-17）

user 贴出了未经整理的原始列表（18 条），与本次施工用的 seed 清单（31 条）核对结果如下。

### 6.1 原始列表 18 条 —— 全部命中，无落空

18 条逐条命中唯一家族。其中 6 条能在图库里找到**同名实体文件**，其余 12 条是**已归一的名字**（全角标点→半角、多空格合一、或原文件带中段编号）：
`腾讯广告官网改版晓文-品牌设计_来自小红书网页版.jpg` 在图库里**并不存在同名文件**——实际文件全部带中段编号（`…改版_3_晓文…`、`…改版_12_晓文…`），说明原始列表本身也经过一层整理。

### 6.2 ⚠️ 被漏掉的一个家族（已补回）

| 家族 | 张数 | 状态 |
|---|---:|---|
| `uiux Figma UX design Mobile app portfolio ux app design product design ui design challenge` | **24** | 原始列表第 3 条有，Codex 整理稿**未收录**；本次已补进 manifest |

**这是图库里最大的一个 portfolio 家族**，比任何一个已收录的 portfolio 系列都多。漏掉它会让「视觉近邻」一侧的样本明显偏小。

### 6.3 seed 清单比原始列表多出的 14 条

| 家族 | 张数 |
|---|---:|
| `D20数智服务分论坛\|AI时代下的外卖履约新范式` | 15 |
| `editorial portfolio Portfolio Homepage uiux Web Design …` | 15 |
| `portfolio 2023 design uiux Mobile app UIUX Figma app design …` | 14 |
| `uiux app design mobile UIUX portfolio design interection AppRedesign …` | 14 |
| `Figma Mobile app portfolio ui design uiux ux UX design uxui انجاز` | 10 |
| `design uiux portfolio` | 10 |
| `branding graphic design portfolio uiux Web Design …` | 8 |
| `《以Agent为中枢的「设计」生产模式变革2026H1》` | 8 |
| `如果你在车里刷小红书App,这里是背后的故事` | 8 |
| `branding design portfolio uiux 포트폴리오 Brand Design plogging …` | 6 |
| `app design Fintech graphic ios mobile Renewal banksalad uiux portfolio` | 3 |
| `portfolio uiux 디자인 포트폴리오` | 3 |
| `FinBiz_SaaS_Bento_UI_苔光同族_全页` | 1 |
| `Personalfolio_模板_homepage_S98` | 1 |

**处置：全部保留。** 理由：这些条目在启动 prompt 里带有明确的分组与用途说明（「核心产品案例、报告叙事与大厂项目」／「产品 UI、改版和视觉叙事参考」／「编辑排版、长页结构与作品集外壳参考」／「FinBiz 与当前苔光版本作为风格控制与反例」），不像转写噪声；且每一条都命中图库中真实存在的家族。
**判断依据是 prompt 的分组语义，不是文件名**——若其中有 user 并不打算读的，请指出，删除即可。

### 6.4 结论

原始列表与 seed 清单的差异**只影响覆盖范围，不影响已建 manifest 的正确性**：18 条原始条目全部在册，唯一的漏项已补回。

