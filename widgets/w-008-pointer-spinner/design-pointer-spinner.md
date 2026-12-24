# W-008 转指针 · 界面与交互设计

> 类型：界面与交互设计 ┃ 状态：v3.2（2026-12-24 20:21，`Get-Date` 实测）┃ 对应页面：`F:\ai\zhuoyou\widgets\w-008-pointer-spinner\design-pointer-spinner.html`
> v1.0 的人数键 / 座位号 / 结果区 / 开始键已在 v2.0 删除；v3.0 加回返回键、背景模糊、指针顺时针 + 放大 5%、表盘缩小 5%、指针加细描边；v3.1 返回键换素材库切图；**v3.2 只改视觉层质感（去塑料感）：暖色桌垫背景 + 纸纹颗粒 + 暗角、深褐托底圆座 + 金色细圈、表盘接触影与内沿、指针细描边随档位缩放 + 双层落影、悬停/焦点/按压光效。两个主元素素材、显示尺寸、玩法逻辑、指针结果计算、音效一律未动。**

## 一、版式

```text
┌──────────────────────────┐
│ ←                        │  左上返回键（桌面 48 / 手机 44px，整颗为切图）
│                          │
│         ╭──────╮         │
│         │ 表盘  │→指针     │  舞台 = min(100vw, 100dvh)
│         ╰──────╯         │
└──────────────────────────┘
```

- 舞台 `--box: min(100vw, 100dvh)` 正方形，`display:grid; place-items:center`，整块可点。
- 表盘 `inset:13.9%` → 盘径 = 舞台 **72.2%**（v3.0 起未变）。
- 指针图宽 = 新盘径 **69.6%**（v3.0 起未变），箭尾钉盘心。
- v3.2 新增 `.dial::before` 托底圆座：`inset:-4.4%` → 外径 = 盘径 **108.8%**（1440×900 盘 649.8 → 圆座 706.9px；390×844 盘 281.6 → 圆座 306.4px），只在盘后托底，不占布局、不改 `.dial` 的 boundingRect。

## 二、背景（分层只压背景，不压表盘与指针）

```css
.bg{position:fixed;inset:-30px;z-index:0;
    background:#20201d url("../../ui/sliced/背景2.png") center center / cover no-repeat fixed;
    filter:blur(15px) saturate(.78) sepia(.24) brightness(.98);pointer-events:none}
body::before{content:"";position:fixed;inset:0;z-index:1;               /* 纸纹颗粒：SVG 噪点 */
    background-color:rgba(146,102,60,.14);
    background-image:url("data:image/svg+xml,…feTurbulence…");
    background-size:180px 180px;opacity:.20;mix-blend-mode:soft-light;pointer-events:none}
body::after{content:"";position:fixed;inset:0;z-index:1;                /* 压暗遮罩 + 四周暗角 */
    background:rgba(26,23,19,.30);
    box-shadow:inset 0 0 150px 34px rgba(14,10,7,.50), inset 0 0 46px 6px rgba(14,10,7,.18);
    pointer-events:none}
.stage{z-index:2}
```

- 底图仍是 `背景2.png` + `cover` + `center` + `fixed` + `blur(15px)`；只追加饱和度 / 暖偏色 / 明度三项，把涂鸦底压成暖色桌垫。
- 颗粒层不用 CSS 渐变（`radial-gradient` / `repeating-linear-gradient` 全文 0 处，符合 ZY-040），用内联 SVG `feTurbulence` 噪点 data URI，`file://` 与线上都可显示。
- 遮罩底仍是与启动页一致的 `rgba(26,23,19,.30)`，暗角用 `box-shadow: inset` 实现。
- 模糊层 `inset:-30px` 外扩、内容在 `z-index:2`，不露糊边、不压主元素。

## 三、托底圆座与表盘（v3.2 新增）

- `.dial{isolation:isolate; transition:transform .18s cubic-bezier(.22,1.16,.36,1)}`：让托底的 `z-index:-1` 只落在盘下。
- `.dial::before` 托底圆座：`inset:-4.4%`、圆、底色 `#3a2a1e`（深褐）、描边 `1px solid rgba(242,213,124,.48)`（金色细圈），外投影 2 层 + 深色定边 1 层 + 金色外圈 1 层 + 柔光 1 层 + 内高光/内暗边/内定边 3 层，共 8 层 `box-shadow`。
- `.plate`（表盘切图本体未换、未重绘）加 `filter: drop-shadow(0 18px 20px rgba(8,6,4,.56)) drop-shadow(0 4px 6px rgba(8,6,4,.46))`：贴着托底落下的接触影 + 环境影。
- `.dial::after` 盘面内沿：`inset 0 2px 3px rgba(255,244,220,.20)` 上缘微亮、`inset 0 -12px 22px rgba(12,8,6,.36)` 下缘压暗、1px 内定边，做出实体圆盘厚度。
- 托底与内沿都是伪元素，DOM 仍只有原有 8 个可见元素，`body.innerText` 为空。

## 四、指针（v3.2 调整描边与落影）

- 结构不变：`.needle` 铺满盘面、只做 `rotate()`；内层 `img` 用 `translate(-3%,-50%)` 把箭尾钉在盘心，素材仍是 `ui/sliced/指针.png`。
- 描边：`--needle-edge: clamp(1.2px, calc(var(--box) * .0018), 1.9px)` → 390 档 1.2px、1440×900 档 1.62px、1920×1080 档 1.9px；颜色由 `#f4efe6` 调暖为 `#f7f0e2`，仍用四向 `drop-shadow` 跟着箭头外形走，不用黑边、不描 box。
- 落影：描边之后叠两层 `drop-shadow`（`0 .011×box .014×box rgba(8,6,4,.55)` 主影 + `0 .003×box .004×box rgba(8,6,4,.48)` 接触影），让指针浮在盘面之上；`filter` 合计 6 个 `drop-shadow`。
- 单个 `filter` 链，无 blur、无变色、无改形；`is-spinning` 过渡仍是 `4.4s cubic-bezier(.13,.72,.04,1)`，未改。

## 五、交互光效与返回键

- 悬停 `.stage:hover .dial::before`：金边 `rgba(242,213,124,.48) → .66`，金圈 `.14 → .22`、柔光 `.12 → .20`，`transition .28s ease`。
- 按下 `.stage:active .dial{transform:scale(.992)}`，`transition .18s cubic-bezier(.22,1.16,.36,1)`（只做按压反馈，不参与旋转）。
- 键盘聚焦 `.stage:focus-visible .dial::before`：实金边 `#f2d57c` + `0 0 0 3px rgba(242,213,124,.62)` + `0 0 26px 8px rgba(232,194,91,.42)` 可见焦点环（页面本身不出现任何文字）。
- 返回键 `.corner` 按 ZY-045 保持整颗切图：无底板、无边框、无 `filter`、无 `box-shadow`、子元素 1 个 `<img>`、`svg` 0 个；只保留原有 `translateY` 悬停/按压过渡。

## 六、转动与停位（未改）

1. 目标角 = `Math.random() × 360`（圆上等概率）。
2. 顺时针：CSS `rotate` 正角即顺时针，顺向差值 `delta = normalize(target - cur)` 恒为正；`delta < 24°` 时补一圈。
3. 圈数 4–5；总旋转 = `当前角 + 圈数×360 + delta`。
4. 过渡 `4.4s cubic-bezier(.13,.72,.04,1)`；先落初始角 → `void offsetWidth` → `requestAnimationFrame` 写目标角；`transitionend` + 4400+260ms 兜底。
5. 转动中 `spinning` 守卫，连点不重启；音效代码未动。

## 七、实测（2026-12-24 20:20，v3.2，无头 Chrome + CDP，脚本 `F:\ai\zhuoyou\.tmp\w008f-verify.mjs`，全 `file://`）

**40 项断言 40 PASS / 0 FAIL**。两档桌面：

| 视口 | 舞台 | 盘径 | 指针宽 | 托底圆座（外径） | `scrollW/H` | pageerror |
|---|---|---|---|---|---|---|
| 1440×900 | 900×900 | 649.8px（不变） | 452.3px（不变） | 707.0px | 1440 / 900 | 0 |
| 1920×1080 | 1080×1080 | 779.8px（不变） | 542.7px（不变） | 848.4px | 1920 / 1080 | 0 |

另测 390×844 与 844×390：盘径 281.6px、指针 196.0px 与改前一致；托底圆座 306.4px，完整在视口内（竖屏 x 41.8 / y 268.8，横屏 x 268.8 / y 41.8），`scrollW/H` = 视口。

- 可见元素：`div.bg`、`a.corner`、`img`、`main#stage.stage`、`div.dial`、`img.plate`、`div#needle.needle`、`img`（与改前完全一致），`innerText` 空，按钮/输入 0 个。
- 背景 computed：`backgroundImage` 指向 `ui/sliced/背景2.png`、`cover`、`50% 50%`、`fixed`；`filter` = `blur(15px) saturate(0.78) sepia(0.24) brightness(0.98)`；遮罩 `rgba(26, 23, 19, 0.3)`；源码 `radial-gradient` / `repeating-linear-gradient` 0 处、`<svg>` 标签 0 个。
- 托底圆座 computed：`inset` 实测 -28.58px（1440，盘宽 × 4.4%=28.57px）/ -34.30px（1920，×4.4%=34.31px）、`background-color: rgb(58, 42, 30)`、`border: 1px solid rgba(242, 213, 124, 0.48)`、阴影 8 层。
- 表盘 `filter` 2 个 `drop-shadow`；指针 `filter` 6 个 `drop-shadow`（描边 1.62px / 1.9px）；返回键 `background rgba(0,0,0,0)`、`border 0px`、`box-shadow none`、`filter none`、子元素 1 个、`svg` 0 个、`object-fit: contain`。
- 状态：悬停托底金边实测 `rgba(242,213,124,.66)`；Tab 两次聚焦 `#stage`，`:focus-visible` 命中、托底边框 `rgb(242,213,124)`。
- 转动：240ms 采一次可视角度矩阵，1440×900 七区间增量 `[323.07, 273.49, 159.9, 123.95, 185.12, 27.09, 22.68]`、1920×1080 `[1.69, 311.62, 200.73, 131.54, 236.25, 24.28, 18.78]`，全部为顺时针正增量；停针后 `spinning=false`、`chime=1`、`ticks 31/35`、analyser 峰值 0.4117/0.4124。
- 亮度（`F:\ai\zhuoyou\.tmp\w008f-stats.py`，整图平均 L\* / 亮部 L\*≥90 占比）：

| 视口 | 改前 | 改后 |
|---|---|---|
| 1440×900 | 平均 L\* 37.85；亮部 1.202%；均色 (88.1, 90.9, 83.6) | 平均 L\* 34.84；亮部 1.197%；均色 (83.7, 85.0, 75.2) |
| 1920×1080 | 平均 L\* 37.63；亮部 1.049%；均色 (87.8, 90.2, 83.0) | 平均 L\* 35.22；亮部 1.044%；均色 (84.9, 85.6, 76.0) |

- 截图：`F:\ai\zhuoyou\.screenshots\w008f_1440x900_idle.png` / `_hover` / `_focus` / `_mid` / `_done`、`w008f_1920x1080_*.png`、`w008f_390x844_idle.png`、`w008f_844x390_idle.png`；改前 `w008f_before_*`；并排对比 `w008f_compare_1440x900.png`、`w008f_compare_1920x1080.png`。

## 八、版本对照

| 项 | v1.0 | v2.0 | v3.0 | v3.2 |
|---|---|---|---|---|
| 元素 | 顶栏+表盘+座位号+结果区+人数+开始键 | 只有表盘+指针 | 返回键+表盘+指针 | 同 v3.0（DOM 不变） |
| 指针 / 盘径 | 0.50 | 0.63 | 0.696 | 0.696（未动） |
| 盘径 / 舞台 | — | 76% | 72.2% | 72.2%（未动） |
| 底色 | 米褐渐变 | 背景2 原图 + 30% 压暗 | 背景2 + blur(15px) + 30% 压暗 | 同 v3.0 + saturate(.78) sepia(.24) brightness(.98) + 纸纹颗粒 + 四周暗角 |
| 托底 / 层次 | 无 | 无 | 无 | 深褐托底圆座 + 金色细圈 + 表盘接触影 + 盘面内沿 |
| 指针描边 | 无 | 无 | 1.5px 米白四向 | 1.2–1.9px 随档位、暖米白 `#f7f0e2` + 双层落影 |
| 交互光效 | — | 无 | 仅返回键 hover | 悬停金圈提亮、按压轻缩、键盘金色焦点环 |
| 转向 | 顺时针 | 顺时针 | 顺时针（补 24° 下限） | 顺时针（未改） |
