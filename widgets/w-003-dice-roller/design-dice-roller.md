# W-003 掷骰子 · 界面与交互设计

> 设计稿：[design-dice-roller.html](./design-dice-roller.html)
> 视觉沿用外壳同一套暖奶油纸感令牌；强调色为琥珀金（`--accent:#e0a95f` / `--accent-deep:#c98f43`）。
> 基准画布：桌面 1440 × 900；同时适配平板竖版与手机竖屏（无滚动）。

## 一、整体构图

正常界面只有三个区域，没有任何标题、状态、说明、结果列表或底栏：

```
┌──────────────────────────────────────────────┐
│ ⬅                                        ⚙  │ 左上返回 / 右上设置
│                                              │
│              🎲   🎲   🎲   🎲               │
│              🎲   🎲   🎲   🎲               │ 铺满画面的掷骰区
│                                              │
└──────────────────────────────────────────────┘
```

- 骰子区用 `position:fixed; inset:0` 铺满视口，骰子在其中居中。
- 上下留出 84px / 44px（手机 72px / 28px）安全边距，保证骰子不会压到角落按钮。
- 不设卡片外框、不设底栏、不设独立投掷按钮。

## 二、三个固定区域

| 区域 | 规格 | 行为 |
| --- | --- | --- |
| 左上返回 | 48px 连续圆角方块（手机 44px），暖白半透明底 + 米色描边 | `<a>` 直接指向 `../../design/design-shell.html`，单击一次立即返回，无二次确认 |
| 右上设置 | 与返回同规格的齿轮按钮 | 打开设置面板；再次点击遮罩、× 或“完成”关闭 |
| 掷骰区 | 占满剩余全屏，暖色纸感背景，骰子居中 | 单击单颗重掷，双击全部重掷 |

## 三、设置面板

- 桌面：从右上角下方展开，宽 `min(348px, 100vw - 36px)`，圆角 24px。
- 手机：改为底部抽屉，左右各 12px、距底 12px，最大高度 `100dvh - 88px`。
- 内容只有两项：
  - **人数**：`− / 数字 / +` 步进器，范围 1～8；“每人一颗”作为小字备注。
  - **骰子面数**：D4 / D6 / D8 / D10 / D12 / D20 六个按钮，3 × 2 排列，选中为琥珀渐变底 + 白字。
- 底部“完成”按钮只负责关闭面板；面板底部小字提示“单击一颗骰子只重掷这一颗；双击任意骰子，全部重掷”。

## 四、骰子尺寸

骰子尺寸不再固定，而是按“当前人数 + 可用视口”实时求解：

- 枚举 1～人数 的列数，计算每种行列组合能放下的最大边长，取其中最大者；
- 用 `0.012 × |列数 − 行数|` 做轻微惩罚，优先接近方形的排列；
- 结果再乘以 0.98 留出安全边，并受人数上限约束：

| 人数 | 1 | 2 | 3 | 4 | 5～6 | 7～8 |
| --- | --- | --- | --- | --- | --- | --- |
| 尺寸上限（现行，2026-12-21 放大 1.5 倍） | 480 | 450 | 420 | 420 | 375 | 330 |
| 尺寸上限（旧值，放大前，保留备查） | 320 | 300 | 280 | 280 | 250 | 220 |

> **2026-12-21 18:5x 放大 1.5 倍（现行）**：需求是按「现在的单颗尺寸 × 1.5」放大，桌面与手机同一个上限表。改法只有两处——`SIZE_CAP` 全部 × 1.5（480 / 450 / 420 / 420 / 375 / 375 / 330 / 330）、骰面描边上限 `clamp(3px, size×.022, 8px) → clamp(3px, size×.022, 11px)`（保证 480px 时描边比例与原 320px 一致）；排列公式、`0.98` 安全边、上下限与交互一行未动。
>
> 实测（无头 Chrome 真渲染，`F:\ai\zhuoyou\.tmp\w003-dice-size-measure.mjs`，改前 `w003-size-before.json` / 改后 `w003-size-after*.json`）——单位是 CSS 像素的「单颗盒子边长」（`--dice-size`），括号内是实际看得见的骰面边长（约 0.55 × 盒子）：
>
> | 人数 | 1440×900 改前 → 改后 | 倍率 | 1920×1080 改后 | 倍率 | 390×844 改前 → 改后 | 倍率 |
> | --- | --- | --- | --- | --- | --- | --- |
> | 1 | 320 → 480（面 171 → 264） | 1.50× | 480 | 1.50× | 320 → 350（面 171 → 188） | 1.09× |
> | 2 | 300 → 450 | 1.50× | 450 | 1.50× | 300 → 350 | 1.17× |
> | 3 | 280 → 420 | 1.50× | 420 | 1.50× | 235 → 235 | 1.00× |
> | 4 | 280 → 369 | 1.32× | 420 | 1.50× | 169 → 169 | 1.00× |
> | 5～6 | 250 → 369 | 1.48× | 375 | 1.50× | 169 → 169 | 1.00× |
> | 7～8 | 220 → 325 | 1.48× | 330 | 1.50× | 169 → 169 | 1.00× |
>
> 为什么不是所有格子都 1.5 倍：`长边能放下` 是硬约束。1440×900 的可用高度只有 772px（上下留 84 / 44 安全边），4 颗排 2×2 时单颗上限就是 369px；390×844 的可用宽度只有 358px，4 颗以上排 2 列时单颗上限就是 169px——要把 169 变成 253 需要 518px 宽的屏。所以手机上 3 颗以上是「视口物理上限」，不是没改到；要强上 1.5 倍只能让骰子在翻滚动画里互相压过或让页面出屏，与「不溢出、不遮挡、不出屏」冲突，已单列待拍板（见项目 WIKI V-20261221-06）。
>
> 全档回归（改后实测，五个尺寸 × 1～8 颗共 40 组）：出屏 0、页面滚动 0、骰子互相压叠 0、压左上返回 / 右上设置 0。


## 五、玩家配色

人数大于 1 时，骰子按玩家顺序上色，直接复用 W-001 回合倒计时的 8 色：

| 玩家 | 主色 | 深色 | 浅色 |
| --- | --- | --- | --- |
| 1 | `#c7766b` | `#b66258` | `#d7bdb7` |
| 2 | `#668ebc` | `#4771a3` | `#bec7d5` |
| 3 | `#68a584` | `#478866` | `#beccc4` |
| 4 | `#c9a547` | `#ac8621` | `#d7cbab` |
| 5 | `#8775ae` | `#685595` | `#c6c0d3` |
| 6 | `#c18798` | `#a1667b` | `#d5c0c6` |
| 7 | `#ce863c` | `#ac661b` | `#d9c1a8` |
| 8 | `#4a9a90` | `#297d72` | `#b7ccc8` |

> **2026-12-21 17:0x 改中明度暖纸（现行，取代 16:0x 的夜色系）**：页面底色 `#967c69`、卡片 `#a18672`、描边 `#72665b`、主文字 `#291d17`、次文字 `#2d211b`、弱文字 `#30261f`；背景 `radial-gradient(120% 85% at 50% -10%, #967c69 → #8f6e54 → #8f6e54 → #a3866c)`。骰子面抬到 L\*≈68（`#b6a390` 系）、侧面 L\*≈60，点数用深墨；口径整图平均 L\* 45–60、文字对比度 4.5–7。实测整图平均 L\* 58.7、亮部（L\*≥90）0%、文字对比度 6.73。玩家 8 色沿用 W-001 的中明度版；下表为 2026-12-20 压暗版旧值（保留备查）。

> 2026-12-20 全站配色压暗一档后的值；压暗前为 `#ea9689/#d98176/#f9ded8`、`#87aedd/#688fc4/#dfe9f7`、`#88c6a3/#66a884/#dfeee6`、`#ecc566/#cfa542/#f9edcc`、`#a794cf/#8773b5/#e8e1f5`、`#e3a7b8/#c2859a/#f7e2e8`、`#f2a65a/#d0843a/#fbe3c9`、`#6bbbb0/#4c9c91/#d8eeea`。页面底色 `#f1e5d3→#cfc3b2`，背景渐变 `#fff9ee→#f2e2cc→#e0c9aa→#cdb08d` → `#ddd7cc→#d0c0ab→#bea88a→#ac906e`。

- 骰面填充用主色，描边用深色，数字统一深棕 `#3f372e`，保证八种底色上都清晰。
- 只有 1 人时使用中性米白 `#fffaf0` → 压暗后 `#ddd8ce` + 暖棕描边，不引入玩家色。

## 六、点击规则

- 每颗骰子绑定点击：
  - 第一次点击启动 300ms 计时；计时结束仍没有第二击，则只重掷这一颗。
  - 300ms 内出现第二击（双击），取消单颗计时并立即全部重掷。
  - 同时保留原生 `dblclick` 作为兜底，两处都调用“全部重掷”，由投掷锁去重。
- 骰子区设置 `touch-action:manipulation`，避免手机双击触发页面缩放或 300ms 点击延迟。
- 投掷动画期间不再接受新的投掷，动画结束后恢复。

## 七、调试台

- 正常界面没有任何调试入口；仅访问 `design-dice-roller.html?view=debug` 时打开。
- 显示人数、面数、骰子数量、状态、最近结果；提供“全部重掷”和“关闭”。
- 调试台是开发工具，不属于玩法界面。

## 八、响应式与截图

| 场景 | 表现 |
| --- | --- |
| 1440 × 900 横版 | 4 人 2 × 2 / 369px；8 人 4 × 2 / 325px，居中不裁切（2026-12-21 放大前为 280 / 220） |
| 390 × 844 竖版 | 默认 1 颗 350px；8 人 2 × 4 / 169px，全部在屏内，无滚动（1 颗放大前 320，8 颗放大前后同为视口上限 169） |
| 手机设置面板 | 底部抽屉，人数、六种面数与完成按钮一行到底，无横向溢出 |

截图：

- [手机默认 1 人](../../assets/dice-roller/ui-phone-1.png)
- [手机 8 人](../../assets/dice-roller/ui-phone-8.png)
- [手机设置面板](../../assets/dice-roller/ui-phone-settings.png)
- [桌面 4 人](../../assets/dice-roller/ui-desktop-4.png)
- [桌面 8 人](../../assets/dice-roller/ui-desktop-8.png)
- [桌面设置面板](../../assets/dice-roller/ui-desktop-settings.png)

## 九、玩家编号牌与掷骰音效（2026-12-23）

- **玩家编号牌**：原先把 `num_0x_digit_x_*.png` 作为 `.dice-wrapper` 的背景图贴在底盘下缘，会被圆形 `border-radius:50%` 裁掉、又被 3D 骰面挡住。现改为每颗骰子内独立 `span.die-no`（`position:absolute; left:0; top:0; width:19.5%; height:19.5%`，`background:var(--plate) center/contain no-repeat`，`pointer-events:none`），贴左上角、不参与文档流、不改骰子尺寸与排列逻辑；1～8 人 8 色映射仍走 `PLATE_DICE`。
- **掷骰音效**：Web Audio 现场合成，不引任何 mp3/ogg/wav。`playRollSound()` 按 1.1s 滚动时长排 12 下带通白噪嗒嗒声（增益 0.12 递减至 0.07）；`playLandSound()` 在 roll Promise 停定后响一声低闷落地（triangle 240→120Hz，增益 0.15）加短脆点（sine 880Hz，增益 0.06）。`ensureAudio()` 只在点击/双击事件里首次创建或 `resume()`，点击前不创建 AudioContext，满足浏览器自动播放策略；音量峰值 0.15 与 W-001 钟声同一档。
- **实测**：`.tmp\w003-verify.mjs` 连续 5 遍 × 31 项 = 155/155 全过（1440×900 / 1920×1080 × 1～8 人 × 6 种面数：编号牌在屏内、不压可见骰面/角按钮/其它编号牌、中心点未被遮挡、`scroll=视口`、`pageerror=0`；点击前 `contexts=0`，点击后滚动 12 声，停定 2 个振荡器、`maxGain=0.15`；8 人双击全部重掷同样有滚动声与落点声）。截图 `F:\ai\zhuoyou\.screenshots\w003-player-plate\finaldefault-1440x900.png`、`finaldefault-1920x1080.png`、`final-1440x900-p8.png`、`final-1920x1080-p8.png`。

## 十、掷骰音效响度上调（2026-12-23 22:17，v2.3）

- **问题**：用户实玩反馈掷骰音效太小听不见。旧档 `playRollSound()` 增益 0.12→0.0705、`playRattle()` Q=1.1、dur 0.035s，`playLandSound()` 落地 0.15 + 脆点 0.06；OfflineAudioContext 实测滚动嗒声峰值仅 0.0626（-24.1 dBFS）、活跃 RMS 0.0082（-41.7 dBFS）、最大 50ms RMS 0.0063（-44.0 dBFS），落点声峰值 0.1516（-16.4 dBFS）、活跃 RMS 0.0317（-30.0 dBFS）、最大 50ms 0.0395（-28.1 dBFS）。
- **现行参数（与 W-007 已验收的瞎掰王合成音同档，该档对齐阿瓦隆真 wav）**：`playRollSound()` 增益 0.95→0.642（步差 0.028），`playRattle()` Q=0.8、dur 0.055 + i×0.003；`playLandSound()` 落地 triangle 240→120Hz 增益 0.44，脆点 sine 880Hz 增益 0.2；仍是 Web Audio 现场合成、参数结构不变，仅调增益/带宽/单声时长。
- **实测（OfflineAudioContext 48000Hz，改后随机噪声 6 次取最坏）**：滚动嗒声峰值 0.5978（-4.5 dBFS，6 次均值约 0.526 / -5.6 dBFS）、活跃 RMS 0.0570（-24.8 dBFS）、最大 50ms RMS 0.0591（-24.6 dBFS）、活跃时长约 432ms、削波 0；落点声峰值 0.4339（-7.3 dBFS）、活跃 RMS 0.0837（-21.6 dBFS）、最大 50ms RMS 0.1096（-19.2 dBFS）、削波 0。参照档（W-007 短音 0.45）同口径复算：峰值 0.4268（-7.4）、活跃 RMS 0.0814（-21.8）、最大 50ms 0.1131（-18.9）。
- **运行时验证**：`.tmp\w003-audio-verify.mjs`（1440×900 与 1920×1080 各 1 遍）18/18 通过：点击前 `contexts=0`，单击单颗 `contexts=1 / buf=12 / osc=2 / maxGain=0.95`，8 人双击全部重掷同样 `buf=12 / osc=2` 且 8 颗全出结果，0 报错 0 404。
- **留痕**：验收 ZY-108、项目坑 PIT-0109、总坑 P-461、偏好 2026-12-23 22:17 条、项目 wiki W-003 v2.3；`pwa\precache.js` 版本升到 `20261223-20`。

## 十一、2026-12-24 v2.4 掷骰音效换 wav + 滚动落定对齐 + D6 骰面贴图

> 第九、十节描述的是旧版 Web Audio 现场合成音效与旧响度，自 v2.4 起音效改为播外部 wav，旧两节保留作历史记录（旧条「不引音频文件 / 合成 12 下嗒声 + 落点声」口径由本节与验收 ZY-118 取代）。

- **需求（用户原话要点）**：① 音效换成 `F:\ai\zhuoyou\ui\dice_roll_card_game.wav`，替换原来难听的投骰音效；② 先实测 wav 实际时长，把滚动动画时长与落定时机对齐到音效结束点（滚完即开奖，不要音效结束了骰子还在转，或骰子停了还有一大截声音）；③ D6 骰面接用户按 1～6 命名的贴图，贴图缺失时保留现有默认样式兜底、不能变白块；④ 骰面图清晰不变形、按原图等比缩放；⑤ 只改本工具文件，不 commit / push / 改 `pwa\precache.js`，不动其它工具音效（全站音量由并发会话按 U-271 统一）。
- **wav 实测**：`ffprobe` + RIFF 解析 = **1.796508 s（1796.5 ms）**，79226 采样 / 44100 Hz / 16 bit 立体声（data 316,904 B，文件 338,492 B）；`volumedetect` 峰值 -0.3 dBFS、平均 -22.1 dB；`silencedetect -50dB` 末尾静音 57.6 ms → 最后可闻声止于 1738.9 ms。浏览器 `HTMLAudioElement.duration` 同为 1.796508 s。
- **滚动时长对齐**：
  - 公式：`总时长 = 骰子转动 speed + 落定过渡 0.6 s`（0.6 s 来自 css-dice-roller `.dice-result { transition: transform .6s }`）；`speed = max(0.2, rollSoundDur - 0.6)`。
  - 改前：`speed = 1.1 s`，配置总时长 **1700 ms**；1440×900 无头 Chrome 实测（MutationObserver 记 `.is-rolling` 起止 + `.dice-result` 的 `transitionend`）：单颗 1733.2 ms、8 人单击 1728.9 ms、8 人双击全部 1725.4 ms（转动 1103.2–1109.6 ms + 落定过渡 615.8–630 ms）。
  - 改后：`speed = 1.7965 - 0.6 = 1.1965 s`，配置总时长 **1796.5 ms**（与 wav 实测差 0.008 ms）；实测单颗 1813.9 / 1814.1 ms、8 人双击 1840.7 ms；音频 `playing → ended` 实测 1795.0 / 1797.1 / 1797.0 ms；`ended` 事件相对 DOM 落定 `transitionend` 为 **−19.7 / −17.3 / −44.1 ms**（声音先于落定事件 1–3 帧结束，不再出现音效完还在转或骰停后还留一大截声；总时长比改前 +96.5 ms / +5.7%）。
  - 时长读取：`loadedmetadata` 时若浏览器给出的 duration 与实测基准差 >20 ms 才跟随（换文件时自适应；Chrome 偶发偏小估算不覆盖实测值），元数据未就绪前用实测常量 1.7965 s。音频文件本身未改。
- **音效播放实现**：`new Audio('../../ui/dice_roll_card_game.wav')`（preload auto）；`playRollSound()` 在投掷开始暂停归零后 `play()`，wav 自带滚动+落点，旧 `playRollSound` 12 下嗒声 / `playLandSound` 两声已整段删除；单击单颗与双击全部重掷都只播 1 次。`ensureRollAudio()` 在首次点击/双击手势里建 `AudioContext` + `createMediaElementSource` → `GainNode(0.25)` → destination（点击前无 AudioContext，满足自动播放策略；也避免 iPad/Safari 忽略 `HTMLAudioElement.volume`，见 Z-062 / PIT-0121）；无 WebAudio 时才退回 `el.volume = 0.25`。
- **音量对齐全站基准（U-271 / Z-061）**：`rollAudio.volume = 1`，输出增益走 GainNode 0.25。按与 `zhuoyou-sfx-measure.mjs` 同口径（Chrome `decodeAudioData` 48 kHz 单声道混音）实测：wav 原电平 峰值 0.9661（-0.3 dBFS）/ 最大 50ms RMS 0.3858（-8.3 dBFS）/ 活跃 RMS 0.109；×0.25 后 峰值 **0.2415** / 最大 50ms RMS **0.0965（-20.3 dBFS）** / 活跃 RMS 0.0333 / 削波 0；对照 W-007 阿瓦隆 click.wav 峰值 0.4532 / 最大 50ms RMS 0.0957（-20.4 dBFS），最大 50ms 差 **+0.1 dB**（≤±3 dB）、峰值低于上限、无削波。未改 wav 文件、未动其它工具。
- **骰面贴图**：
  - 实际切图输出为 `F:\ai\zhuoyou\ui\骰子\1.png～6.png`（320×316，RGBA 全不透明整张牌面，82,781–107,206 B；文件名即点数 1～6，逐张目视核对过）。`FACE_TEXTURE_BASES = ['../../ui/骰子/', '../../ui/']`：先试子目录、再试根目录；每个候选目录都要求六张全部 load 成功（naturalWidth/Height > 0）才启用，否则整体保持默认样式。
  - 启用方式：加载成功后在 `#diceBoard` 写 `--face-tex-1..6 = url(...)` 并加 `has-face-tex` 类；CSS 只作用于 `.d6 .die-face .face-bg`（background-position:center / no-repeat / **contain** / z-index 2），隐藏默认 `.face-shape` 多边形与 `.face-content` 数字；新生成的骰子自动沿用 CSS 变量。D4 / D8 / D10 / D12 / D20 不匹配 `.d6`，保持默认 SVG+数字样式。
  - 等比不变形：原图 320×316（宽高比 1.0127:1）→ 正方形骰面盒 240×240 CSS px（1 人 480 盒子；8 人 325 盒子 → 162.5 盒）用 `contain` 等比装入 = **240×237**（缩放 0.75×，上下各 1.5 px 留边，无拉伸）；1x DPR 下显示像素小于原图（不清糊）；背景 `2.png` 透明区域不会出现（新图全不透明）。点数与结果对应关系用 `.dice-result` 目标朝向 + 实际截图逐次核对（6 次单颗 + 8 人多次全掷覆盖 1～6）。
  - 兜底：任一张 404 / 坏图 → 该候选目录判失败（all-or-nothing），下一候选也缺 → 不加 `has-face-tex`，D6 仍是原 `.theme-solid` 填充多边形 + 深棕数字（不是白块）；实测阻断 `ui/骰子/3.png` 与阻断两个候选目录全部 12 个 URL 两种场景，均回退默认样式且截图确认。
- **验收**：`.tmp\w003-wav-face-verify.mjs` **75/75 PASS**（1440×900 1 人 D6 连续 6 次单击：贴图映射/点数对应、wav 仅播 1 次、ended、GainNode 0.25、0 报错 0 404；1920×1080 贴图就绪 + 单击；8 人双击全部重掷多次：8 颗朝向全匹配；两档视口 × 1～8 人 × D4～D20 布局回归 16 组：编号牌/不遮挡/不滚动/无 404；D20 保持默认；缺一张 / 全缺兜底 / 解除阻断恢复），日志 `.tmp\w003-wav-face-verify.log`。`?face=4` 等默认样式截图 `F:\ai\zhuoyou\.screenshots\w003-wav-face\08-d20-default-1440x900.png`。时间实测 `.tmp\w003-timing-measure.mjs before|after4`（`.tmp\w003-timing-*.json/.log`）；响度 `.tmp\w003-wav-loudness.mjs`（`.tmp\w003-wav-loudness.json`）。
- **截图**（`F:\ai\zhuoyou\.screenshots\w003-wav-face\`）：`01-default-1440x900.png`（贴图 1 点）、`02-rolling-mid-1440x900.png`（滚动中）、`03-settled-1440x900.png`（落定）、`04-closeup-die-1440x900.png`（单颗特写）、`05-default-1920x1080.png`、`06-settled-1920x1080.png`、`07-8p-settled-1440x900.png`（8 人全掷）、`08-d20-default-1440x900.png`、`09-fallback-missing-3-1440x900.png`、`10-fallback-all-missing-1440x900.png`。
- **边界 / 待整合**：只改 `design-dice-roller.html` 功能代码与本文档；同一 HTML 内另有并发会话的「右上设置按钮圆形样式」改动（未覆盖，原样保留随统一发版）；未 commit、未 push、未改 `pwa\precache.js`；统一发版前需把 `ui\dice_roll_card_game.wav` 与 `ui\骰子\1～6.png` 加入 PWA 预缓存清单并按 U-257 升版本号（当前清单未收录，离线时新音频/贴图不会命中预缓存）。
- **留痕**（2026-12-24 17:55）：`F:\ai\zhuoyou\验收条件.md` ZY-118、`F:\ai\zhuoyou\wiki_桌游\README.md` W-003 v2.4 条、`F:\ai\zhuoyou\wiki_桌游\pitfalls.md` PIT-0123 / PIT-0124、`F:\ai\rule\踩坑归档.md` P-485 / P-486、`F:\ai\rule\偏好.md` U-273、`F:\ai\rule\WIKI.md` 2026-12-24 17:57 条、`F:\ai\rule\总验收条件.md` Z-063。

## 十二、2026-12-24 v2.5 掷骰音效按感知响度上调（0.25 → 0.6 + -1 dBFS 安全限幅）

- **触发（用户原话）**：「把掷骰子的音效再往上推，用户说还是太小」「我不是说了按那个音量标准来吗，你是认为他音量到了 1 就不能再往上加了是吧」。要求先确认基准与实际听感差异，再按 EBU R128 / A 计权感知响度重定增益（不能只单看未加权 50ms RMS），给改前改后峰值 / 最大 50ms RMS / 短时 LUFS 与定档依据；不改 wav、不动其它工具音效、不改动画时长与骰面，不 commit / 不 push / 不改 `pwa\precache.js`。
- **改前基准差异实测**（`F:\ai\zhuoyou\ui\dice_roll_card_game.wav` 对 `F:\ai\zhuoyou\widgets\w-007-host-podium\assets\sfx\click.wav`，click 实际播放增益 1.0）：
  - click.wav：峰值 0.4532（-6.87 dBFS）/ 最大 50ms RMS 0.0957（-20.38 dBFS）/ A 计权最大 50ms RMS -23.89 dBFS / A 计权活跃 RMS -29.87 dBA / K 计权最大 50ms -18.00 / ffmpeg `ebur128` 积分 **-25.4 LUFS**（M 最大 -25.48）。
  - 骰子 wav 原文件：峰值 0.9711（-0.25 dBFS）/ 最大 50ms RMS 0.3901（-8.18 dBFS）/ A 计权最大 50ms RMS -15.98 dBFS / A 计权活跃 RMS -24.33 dBA / K 计权最大 50ms -7.91 / R128 积分 -20.8 LUFS（M 最大 -14.73）。
  - ×0.25（旧档）：峰值 0.2415 / 最大 50ms RMS 0.0965（-20.31 dBFS，与 click +0.1 dB）/ A 计权最大 50ms **-27.96 dBFS（比 click 低 4.07 dB）** / A 计权活跃 **-36.37 dBA（低 6.50 dB）** / K 计权最大 50ms -19.95（低 1.95 dB）/ R128 积分 **-32.8 LUFS（低 7.4 LU）**。
  - **原因**：骰子 wav 66.6% 能量在 150Hz 以下低频轰鸣（click.wav 仅 2.5%，150–500Hz 占 54.9%）、且是 1.8s 持续滚动声；A 计权与手机 / iPad 小喇叭都会大幅衰减低频，同宽带 50ms RMS 并不等响。旧 U-271 单看未加权 50ms RMS 的口径把低鼓噪声判成与点击音等响，是用户「还是太小」的直接原因。
- **改动**（只改 `F:\ai\zhuoyou\widgets\w-003-dice-roller\design-dice-roller.html`）：
  - `ROLL_SOUND_VOLUME` 0.25 → **0.6**（+7.6 dB，振幅 ×2.4）。
  - `ensureRollAudio()` 链路：MediaElementSource → GainNode(0.6) → **DynamicsCompressorNode 安全限幅**（threshold -1 dBFS、knee 0、ratio 20:1、attack 0.003 s、release 0.1 s）→ destination；正常峰值 -4.74 dBFS 低于门限 3.74 dB，实测 reduction 0 dB、不压缩不改音色，只在信号逼近满幅时兜底防削波。无 WebAudio 时仍退回 `rollAudio.volume = 0.6`。
  - `window.__diceDebug.snapshot().sound` 增 `limiter: { thresholdDb, ratio, reductionDb }` 供核对。
  - 未改 wav 文件、未改 `speed = 1.1965 s` / 总时长 1796.5 ms、未改骰面贴图与兜底、未动其它工具音效、未改 `pwa\precache.js`。
- **改前 / 改后实测**（Chrome `decodeAudioData` 48k 单声道混音口径 + Python/ffmpeg 复算；限幅器当前峰值下透明，故改后响度按 ×0.6 线性换算实测一致）：

| 指标 | click.wav（基准） | 改前 0.25 | 改后 0.6 | 改后相对 click |
| --- | --- | --- | --- | --- |
| 峰值 | 0.4532（-6.87 dBFS） | 0.2415（-12.34 dBFS） | **0.5797（-4.74 dBFS）** | +2.1 dB |
| 最大 50ms RMS | 0.0957（-20.38 dBFS） | 0.0965（-20.31 dBFS） | **0.2315（-12.71 dBFS）** | +7.7 dB |
| A 计权最大 50ms RMS | -23.89 dBFS | -27.96 dBFS | **-20.42 dBFS** | **+3.5 dB** |
| A 计权活跃 RMS | -29.87 dBA | -36.37 dBA | **-28.77 dBA** | **+1.1 dB** |
| EBU R128 积分 | -25.4 LUFS | -32.8 LUFS | **-25.2 LUFS** | **+0.2 LU** |
| 削波（≥0.999 采样） | 0 | 0 | **0** | — |
| 限幅器 reduction | — | — | **0 dB** | — |

- **为什么定 0.6**：① EBU R128 积分对齐 click.wav 且略高 0.2 LU（-25.2 vs -25.4），满足「听感相当或略高」；② A 计权活跃响度 -28.77 dBA 比 click 高 1.1 dB、A 计权最大 50ms 高 3.5 dB，骰子滚动更突出；③ 峰值 0.5797（-4.74 dBFS）比 click 峰值高约 2.1 dB，留 4.74 dB 满幅余量不削波，正常下不触发限幅；④ 相比旧档 +7.6 dB 明显解决「还是太小」。取整选择 0.6（对齐需要约 0.589，0.6 干净且略高）。
- **验证**：`.tmp\w003-vol-boost-verify.mjs`（`.tmp\w003-vol-boost-verify.json`）：decodeAudioData 数值如上；页面实测 snapshot `gain=0.6`、`outputGain=0.6`、`volume=1`、`limiter={thresholdDb:-1, ratio:20, reductionDb:0}`、`speed=1.1965`、`total=1.7965`、`duration=1.7965`。`.tmp\w003-wav-face-verify.mjs`（增益断言更新为 0.6）**71/71 PASS**（`.tmp\w003-vol-boost-face-verify.log`）：贴图映射、点数、布局 16 组、落定时序、兜底、0 报错 0 404 均未退化。
- **留痕**（2026-12-24 20:16）：`F:\ai\zhuoyou\验收条件.md` ZY-124、`F:\ai\zhuoyou\wiki_桌游\README.md` W-003 v2.5 条、`F:\ai\zhuoyou\wiki_桌游\pitfalls.md` PIT-0131、`F:\ai\rule\踩坑归档.md` P-493、`F:\ai\rule\偏好.md` U-279、`F:\ai\rule\WIKI.md` 2026-12-24 20:16 条、`F:\ai\rule\总验收条件.md` Z-069。
