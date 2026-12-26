# W-007 主持台 · 界面与交互设计

> 设计稿：[design-host-podium.html](./design-host-podium.html)
> 基准画布：桌面 1194 × 834；同时适配 iPad 横屏 1024 × 768 与窄屏。
> 视觉：沿用外壳（`design/design-shell.html`）的暖奶油纸感令牌，不引入新配色体系。

## 一、整体构图

```
┌──────────────────────────────────────────────────────────────┐
│ ← 主持台 [W-007]                                 [返回首页]   │
│   选游戏 → 选板子 → 选人数 → 勾角色 → 看校验 → 播主持词        │
├──────────────────────────────────────────────────────────────┤
│ 游戏  [阿瓦隆2·亚瑟传奇 4–10人] [瞎掰王 不需要人数/角色]        │
│ 板子  [标准板·官方人数表] [官方推荐可选角色包] [导演剪辑版 待核] │
│ 人数  [4人][5人][6人][7人][8人][9人][10人]                     │
├───────────────────────────────┬──────────────────────────────┤
│ 角色表                         │ 能不能开 · 实时校验           │
│ 必须上场（按人数固定）          │ 绿：可以开 / 红：开不了+原因   │
│ 可选角色（勾一个顶掉一个）      │ [看主持词]                    │
│ …（内部滚动）                  │ 视频区（iframe 或「还没配视频」）│
└───────────────────────────────┴──────────────────────────────┘
```

- 三行步骤固定高度，主体两栏 `1.1fr / 0.9fr`，两栏各自内部滚动，页面本身不出横向滚动。
- 左栏是「选什么」，右栏是「能不能开 + 播」，符合主持人的动作顺序：先点角色，再看结论。

## 二、设计令牌

| 项 | 值 |
| --- | --- |
| 页面背景 | 与外壳同一套径向渐变（`#fff9ee → #f0dfc8 → #ddc5a6 → #c9ab88`）+ 两层细纹理 |
| 主卡片 | `min(1180px,100%)`，圆角 30px，`#fffdf8 → #fdf7ec`，双层阴影 + 内描边 |
| 文字 | 主 `#4a4137`、次 `#8a7c6a`、弱 `#b4a591` |
| 主色 | 珊瑚 `#ea9689 → #d98176`（与 W-001 同色，选中态与主按钮共用） |
| 结论色 | 绿 `#3f8a5f` / 红 `#c25b52` / 待核 `#b98a3c` |
| 阵营点 | 好人 `#7cb894`、坏人 `#d98a80`、待核 `#d5ac63` |
| 圆角 | 卡片 22–30px、胶囊控件 11–12px、按钮 15px |
| 字号 | 标题 17px、步骤标签 11.5px、胶囊 13px、角色卡 12.5px、结论正文 12.5px |

## 三、交互规则

1. **切换游戏**：重置板子为第一块、人数为第二档（默认 5 人）、清空所有勾选、清空视频。
2. **切换板子 / 人数**：清空勾选与视频，避免把上一局的配置带进新校验。
3. **可选角色**：点一下勾上、再点取消；勾上即从忠臣/爪牙位里扣一个，必须上场列表里的「×N」跟着减，减到 0 显示「已被替换」。
4. **不可选的角色**：人数不够（悬停写明「要 N 人起」）或标了「待核」的角色直接置灰，点不动。
5. **校验结论**：每次点击立刻重算，绿色=可以开（标题直接写「可以开：N 人，X 好 Y 坏」），红色=开不了并逐条写原因，琥珀=待核（导演剪辑版）。
6. **看主持词**：只有校验通过才可点；命中视频就用 iframe 播；没配视频就把视频区换成「这条还没配视频」+ 当前配置摘要。
7. **只有播放一步的游戏**（瞎掰王）：隐藏板子/人数/角色面板，右栏直接是「播主持词」，点不到视频就写「这段还没配视频」。

## 四、响应式

| 断点 | 变化 |
| --- | --- |
| >900px | 两栏并排；基准 1194×834 与 iPad 横屏 1024×768 均一屏放下，无横向滚动 |
| ≤900px | 收成单栏（角色表在上、校验与播放在下），卡片圆角降到 24px |
| ≤640px | 隐藏标题徽标与副标题，控件高度降到 32–34px |

## 五、与其它页面的跳转

- 左上角返回箭头 / 右上角「返回首页」→ `../../design/design-shell.html`。
- 外壳第 7 张卡片 → `../widgets/w-007-host-podium/design-host-podium.html`。
- 相对路径同时适用于 `file://` 直接打开与局域网 HTTP 访问；数据文件用 `<script src>` 加载而不是 `fetch`，就是为了双击打开也能读到数据。

## 六、阿瓦隆皮肤：素材 → 页面位置对应表（2026-12-22 定稿，commit `a87dae2`）

素材源目录：`F:\ai\zhuoyou\ui\awalong\`（只读，拷成网页尺寸副本放本目录 `assets\`，源图未动）。

| 素材（源） | 副本 | 用在页面哪里 |
| --- | --- | --- |
| `背景.png`（1920×1080 带花纹边框） | `assets/bg/page-frame.png` | 整页背景，`body` 铺满；内容全部约束在画框内窗（左 7.3% / 右 7.9% / 上 15.1% / 下 9.1%） |
| `sliced/awalong_01_frame_square_empty.png` | `assets/ui/frame-square.png` | 两块面板外框（角色表 / 能不能开）、预览位那张方形牌的外框 |
| `sliced/awalong_17_frame_bar_wide.png` | `assets/ui/bar-wide.png` | 主按钮（开始播报 / 下一步 / 判定） |
| `sliced/awalong_19_frame_bar_small.png` | `assets/ui/bar-small.png` | 顶部步骤胶囊、次级按钮 |
| `sliced/awalong_18_ring_circle_small.png` | `assets/ui/ring-small.png` | **可被替换的角色位**（备选区所有卡 + 上场区忠臣/爪牙位 + 预览牌头像圈） |
| `sliced/awalong_02_frame_circle_gear.png` | `assets/ui/ring-gear.png` | **固定不可替换的角色位**（摩根勒菲、王储、公爵、公爵、盲眼猎手、幻形妖等） |
| `卡牌/card_*.png` 里的角色圆形标示物 | `assets/token/<角色id>.png`（26 张，96×96） | 所有角色头像；骗徒原本缺，用 `卡牌/card_38_騙徒.png` 裁 96×96 补成 `trickster.png` |
| `卡牌/card_05_莫德雷德的爪牙.png` 等 6 张 | `assets/card/*.jpg`（360×500） | 4/5 人无主持私密看牌时亮出的角色卡面 |
| `阵营徽记`（正义 / 邪恶） | `assets/crest/good-crest.jpg`、`evil-crest.jpg` | 判定结论条左侧徽记；DC 4/5「正义方随机 2 张」占位卡 |
| `切图` 里的播放/暂停/箭头/勾叉/音量等 | `assets/ui/*.png` | 播报控制条按钮图标、倒计时环、进度条底、声音按钮 |

角色表结构（用户 2026-12-22 标注图）：左上「备选区」（正义方 / 邪恶方两个框）→ 右上「预览位」（方形牌，点一下弹出）→ 下方「上场区」（正义/邪恶分块，一位一牌）。交互三段：预览（`pvIn`）→ 确认（`pv-glow` 光效 + Web Audio 音效 + `pv-shred` 向下被上场区吃掉）→ 上场区头像 `slotPop` 弹出；取消 / 换人各有独立动画，总时长 ≈ 0.7s。拖拽走 HTML5 DnD，只允许落到同阵营的 `[data-dropcamp]`。

未用到的素材（记缺口，不自绘替代）：箭头 up/down/left/right、声音、竖条 pause、徽章 banner 这 6 张；音量滑块 / 滚动条 / 进度条没有对应素材，保留 CSS 纯色。

### 2026-12-23 补充：预览位改用官方方形角色卡（`assets/awcard/`）

- 素材：`F:\ai\zhuoyou\ui\awalong\卡牌\awalongcard_01..37`（303×424，按英文卡名命名，37 张里最后一个 `awalongcard_37_token_banner_crown` 是王冠 banner 不是角色卡）。
- 映射：26 个数据角色全部有卡，按角色 id 转存成 `assets/awcard/<角色id>.jpg`（同名多份取第一张；兰斯洛特成对取好人那张，仅备查）。例如 `scion→crown_prince(32)`、`youth→squire(34)`、`cleric→priest(10)`、`trickster→deceiver(35)`、`morgan→morgana(25)`、`blind-hunter→blind_assassin(06)`、`changeling→shapeshifter(09)`、`loyal-servant→loyal_servant(18)`、`minion→mordred_minion(14)`、`archduke→archduke(03)`、`boaster→braggart(07)`、`brute→barbarian(08)`、`lunatic→madman(24)`、`mutineer→traitor(26)`、`percivale→percival(28)`、`guardian→guard(33)`。
- 用法：预览位 `.pvcard` 直接放 `<img class="pv-art" src="assets/awcard/<id>.jpg">`，宽 172px、高度按 303:424 自适应，不再叠金框与圆头像；`pvIn / pvSwap / pvGlow / pvShred / pvOut` 动效与音效不变。
- 缺卡：无。

### 触屏与单层滚动（2026-12-23）

- 外层 `html,body` 锁死不滚；`#rolesBody` 是角色表唯一滚动容器（`.zone-pool` 取消内滚、`.zone-top` 高度自适应），`touch-action:pan-y` + `-webkit-overflow-scrolling:touch` + `overscroll-behavior:contain`。
- 触摸拖拽用 pointer 事件：按住 160ms 不动进入拖拽（ghost 跟手、同阵营高亮、边缘自动滚动、松手落位）；按下后移动 >10px 即判定为滑动，交给内容区滚动。拖拽/滑动后短时间忽略 click，避免误触点选。
- 瞎掰王音效：document 级 click 监听覆盖所有按钮（主按钮 confirm 音、其余短音），首次手势在 pointerdown/touchstart 时解锁 AudioContext。

### 2026-12-23 修正：预览位加回方形金框（套在方卡外、框在上层）

- 用户修正：预览位要「卡面 + 金框都在」，把 `assets/ui/frame-square.png`（源 `ui\awalong\sliced\awalong_01_frame_square_empty.png`，206×184，中心透明）加回预览位。
- 结构：`.pvcard` 宽 188、padding 13（内容 162×226.7），内放 `<img class="pv-art">`（z-index:1，303:424 原比例不拉伸）+ `<span class="pv-frame">`（绝对定位 inset:0，z-index:2，`border-image:var(--img-frame) 30 fill / 13px stretch`，`pointer-events:none`）；叉按钮 z-index:3、right/top:-5。`.zone-preview` min-height 258→270，保证 8px 顶距 + 252.7 总高不裁底、叉不裁顶。
- 动效与音效不变：`pvIn / pvSwap / pvGlow / pvShred / pvOut` 仍挂在 `.pvcard` 上，框随整张牌一起动。
- 定稿（2026-12-23）：卡面统一放大 10%——`.pv-clip` 宽 `calc((188px - 26px) * 1.10)`＝178.2px、`aspect-ratio:303 / 424`（高 249.4px），居中压框下，比例不变；四角按框内圈 10px 圆角 `border-radius:10px; overflow:hidden` 裁切，不露方卡 jpg 的黑角；金框仍 188×252.7 位置尺寸不动。
- 关闭叉改用素材图本身当按钮：`assets/ui/btn-close.png`（与 `ui\awalong\sliced\awalong_10_btn_close_x.png` 同一张，哈希一致），图标显示 22px、按钮点击区 30×30，`border:0`、无自画圆底/底板；`.pv-x` 置 z-index:3 于框右上角。

### 2026-12-23 定稿批次：阿瓦隆真 wav 音效 / 外投影 / 局部模糊 / 界面收敛（commit `bbcf643`）

- 阿瓦隆音效改为真音频：`ui\awalong\Sound\` 四个 wav 复制为 `assets/sfx/{click,pick,confirm,cancel}.wav`（点击按钮/选择角色/确定角色/取消选择）；每档 4 个 `<audio>` 轮转，首次手势解锁预加载池，音量跟 `S.bgmMute` 联系（静音时 0）；按钮点击全页统一 click.wav（角色表内选中/确认/取消/换人不重复出声），瞎掰王仍用原 WebAudio 合成音。
- 阿瓦隆外投影与瞎掰王同规格：`0 18px 46px 8px rgba(8,3,18,.82), 0 36px 96px 22px rgba(8,3,18,.55), 0 0 68px 16px rgba(217,178,106,.18)`。
- 工作区累计上移 12px：`.desk` `calc(14.8vh - 12px)` / `calc(11.8vh + 12px)`，高度不变。
- 两套皮肤背景都做 150° 局部模糊：清晰底 + 常驻 `blur(5px)` 模糊层（阿瓦隆 `body[data-theme="avalon"]::after` 叠在 body 背景上；瞎掰王 `::before` 清晰底 / `::after` 模糊层），`mask-image: linear-gradient(150deg, transparent 0 46%, #000 56% 100%)`。
- 顶部「默认口吻」三个按钮一行短文案：新手 全程教学模式 / 普通 只有第 1 段教学 / 老手 无教学全程播报模式（两套皮肤共用）。
- 删掉显示中的 W-007（标题与顶栏徽标）与说明小字（右栏 `.pick-sub` 整行，含瞎掰王同类说明行）。
- 右下选阶段按钮全部换阿瓦隆按钮素材：`.pick-btn.go` 用 `assets/ui/bar-wide.png`（awalong_17），其余 `.pick-btn` 用 `assets/ui/bar-small.png`（awalong_19）。

### 2026-12-23 17:41 四页流程与排布定稿：选游戏入口 / 阿瓦隆配置与准备分两页 / 瞎掰王顶栏排齐

- **入口第一屏**：新增 `.pickview#pickView` 选游戏页（与 W-009 说明书一致）：第一屏只显示两张游戏卡（阿瓦隆2、瞎掰王），点卡后才进对应讲解台；`S.view` = `pick` / `console`（瞎掰王）/ `config`（阿瓦隆第一页）/ `prep`（阿瓦隆第二页）；返回层级：游戏 → 准备页 → 配置页 → 选游戏。界面主题在 `pick` 页走夜色令牌（`body[data-theme="pick"]` 与 boot 同一套）。
- **阿瓦隆拆两页**：`config` 页只做配置（版本 / 人数 / 默认口吻 + 全宽角色表 + 底部校验与「进入」）；`prep` 页是原粉色框的选阶段块（`准备开始`、配置摘要、原 8 个阶段入口 + 「修改配置」，主按钮改「进入」，再点才 `startRun` 播 T00）。配置页全宽、角色表选人区不滚：备选区 / 上场区在左、预览位在右并排（`.roles-main.has-pool`），说明 / 脚注收进可滚的 `.roles-extra`；1440×900 与 1920×1080 下 3 版本 × 7 人数全部角色一屏可见。
- **文案**：步骤标签「板子」改「版本」；版本按钮改名「标准版」（删掉「· 官方人数表」），三个版本按钮一行不折行；数据文件可见文案与校验提示里的「板子 / 标准板」全部改「版本 / 标准版」。
- **瞎掰王排齐**：去掉进游戏后的「游戏」步骤行；`默认口吻` 在左、`倒计时` 在右上角（`grid-area:1/2`）；`.chip` 统一 `flex:0 0 auto`，口吻 / 倒计时放不下整颗换行，不压缩字宽，文字不再溢出框外；下方播控区不再被挤到截断。
- 玩法逻辑、台词 / 音频语义、勾选与校验口径零改动；`verify-flow-reconcile.js` 仍 588/588。

### 2026-12-23 18:26 玩家实玩反馈批次：选游戏入口换通用 UI / 阿瓦隆配置三栏重排 / 删多余小字

- 入口选游戏页（`data-theme="pick"`）改走启动页通用 UI 切图：`ui\sliced\背景1.png` 模糊 + 30% 压暗、`边框1.png` 主框、`1ui_13_frame_yellow.png` 卡片与面板框、`1ui_21_star_pink.png` 标题图标、`1ui_29_crown_purple.png` / `1ui_09_chat_teal.png` 字段图标、`常用\btn_03_arrow_left_green.png` 返回键、`常用\btn_04_arrow_right_purple.png` 箭头、`icon\主持台.png` logo；卡片文案只留游戏名与人数时长。
- 阿瓦隆配置页角色表重排为三列网格（`.cfg-grid`）：左列备选区（上正义方备选区 / 下邪恶方备选区）、中列卡牌展示区（`.zone-preview`，固定 `clamp(208px,15vw,250px)`）、右列上场区（上正义方上场区 / 下邪恶方上场区）；左右两栏 `0.92fr : 1.08fr`，上下两行等高等宽对齐；卡片尺寸随视口 `clamp` 缩放、名字 9.5–11px 不截断；4–10 人标准版 18 张备选 + 最多 6 张上场一屏放下。固定配置版本（官方推荐包 / 导演剪辑版）隐藏左中两列，上场区占满宽度并排 + 二选一 / 本局发牌块。
- 选人逻辑不变（点备选区→中列展示→再点一下或点牌确认上场）；确认动画 `pvShred` 由向下改为向右，`confirmPreview()` 实测展示区与上场区中心距写入 `--fly-x`。
- 上场区按 `compute()` 结果加光效：`.zone-stage.ok` 青绿确认光呼吸、`.zone-stage.bad` 红色错误光；底部 `#cfgBar` 那一行错误 / 结论提示位置不动。
- 删多余小字：顶栏 `.tb-sub`、选游戏副标题、角色表版本说明 `#rolesHint`、备选区 / 上场区 / 预览位教程句与脚注、卡片上的「可替换位 / 固定位 / 待选位」重复标签、配置页 `.roles-extra` 说明与脚注、`panelHtml` 的 `.src-line`；舞台页顶部 `#stBgm` 药丸与底部 BGM 行重复，删 `#stBgm` 只留 BGM 行曲目名。
- 验证：`.tmp\w007r61-verify.mjs` 1440×900 / 1920×1080 连续 5 遍 × 52 项 = 260/260；`verify-flow-reconcile.js` 588/588；截图 `.screenshots\w007r61_*`；`pwa\precache.js` 版本 `20261223-12` → `20261223-13`。

### 2026-12-23 22:25 口吻按钮去掉残留小字（上轮「删多余小字」漏项）

- 现象：平板实机上「默认口吻」三个胶囊里仍带着 `全程教学模式 / 只有第 1 段教学 / 无教学全程播报模式` 三段说明小字；这三段属上轮「删多余小字」漏项。
- 改法：`renderSteps()` 里口吻按钮只输出短名（`新手 / 普通 / 老手`），不再拼 `<small>` 说明；删掉 `.step[data-step="mode"] .chip small` 规则。`title` 保留（仅桌面悬停提示，平板上不可见）。三档口吻逻辑、默认值（普通）、按钮切换、阿瓦隆与瞎掰王共用关系均未动；瞎掰王倒计时三档的「老实人看答案」小字不动。整行「默认口吻」保留（口吻是摆盘配置，ZY-030 要求放配置页）。
- 验证：`.tmp\w007r62-mode-verify.mjs` 连续 5 遍 × 38 项 = 190/190（1440×900 / 1920×1080 × 在线态 + 安装态断网离线态：口吻行只剩短名、无 `<small>`、页面文本无泄漏、按钮在视口内、三档可切换、离线由 Service Worker 供页 0 报错）；截图 `.screenshots\w007r62-mode\{online,offline}_config_{1440x900,1920x1080}.png`。`pwa\precache.js` 版本 `20261223-20`。

### 2026-12-23 23:05 配置页三栏定尺排满 + 两阵营独立框 + 替换高亮不串台 + 展示牌等比入框 + BGM 真静音

- 排版：`.cfg-grid` `flex:1 1 auto;min-height:0` 撑满 `#rolesBody`（`overflow:hidden`，不再内部滚动）；三列 `0.92fr : clamp(280px,19.45vw,374px) : 1.08fr`、两行 `minmax(0,1fr)`、gap `clamp(8px,1.2vh,13px)`；`.zone-pool/.zone-stage` 间距同 gap。标准版 4–10 人备选 388.1×194.9 / 上场 455.6×194.9（1440×900）、528.2×259.9 / 620.1×259.9（1920×1080）固定不变；固定版本 `.roles-main.no-pool` 预留 112px 附加区（`.has-extra` 才生效），无附加块时取消留白。
- 卡位与网格：`.pool-camp/.camp-block .slot-grid` `auto-fit minmax(clamp(58px,4.7vw,92px),1fr)`、`grid-auto-rows:minmax(0,1fr)`；卡位 `height:100%;container-type:size`，头像 `min(76cqw,68cqh)`、名字 `min(1.25vh,14cqw,13px)`；固定版 3 列 × 2 行、卡高 `max-height:20vh` 居中。
- 展示区：`.pv-slot{container-type:size}`，`.pv-empty .ph-card` 按 `88cqw/88cqh` 等比；`.pvcard` 加 `--pvs` 与 `.pv-inner` 内层缩放，`fitPreviewCard()` 在 renderRoles/renderPlayer/resize 时按 `.pv-slot` 实测宽高等比写入（1440×900 1.4027、1920×1080 1.8906）。
- 上场区：`.camp-block` 实线 1.5px 阵营边框 + 渐变底，彼此间距 10.8/12.95px；确认/错误光改 `.zone-stage.ok/.bad .camp-block`，类名与 `#cfgBar` 不变。
- 替换态：`.slot.can-take` 2px 金边 + 金外圈呼吸；删 `.slot.dim`；点击固定位 `S.slotEdit=''`；点未点亮备选卡先清 `slotEdit/slotMsg` 再普通点选；点亮点才直接 `applyPick`。
- BGM：`S.bgmCap` 即输出音量；`bgmShownVol()/bgmIsMuted()/syncBgmUI()` 统一四处 UI；0% 全音轨 `volume=0` 并暂停；新增 `S.bgmLastVol` 供喇叭键恢复；`bgmBarHtml(compact)` 播报/读秒页不输出 `#bgmVolNum` 与 `#bgmNow`；`pick` 页 `v=0`；`bgmApply` 直接落档并暂停旧轨；`bgmEl` 加 `ended` 兜底；`onBgmVolInput` 同时绑 `input/change`。`pwa\precache.js` `20261223-20`→`20261223-21`。
- 验证：本地/线上各两档连续 5 遍 × 24 项 = 240/240（`.tmp\w007r62-verify.mjs`）；截图 `.screenshots\w007r62_config_*`、`w007r62_preview_*`、`w007r62_stage_*`；commit `be748e3`。


### 2026-12-24 00:07 可替换绿光逐张对应 + 默认口吻恢复原话文案

- 可替换态：删 `.zone-stage.ok .camp-block` 整块绿光；新增 `.slot.replace-target{border-color:rgba(79,154,142,1);border-width:2.5px;...;animation:replaceGlow}`；posList 每位加唯一 key（`g0/e1…`），seatCard 对未替换 swap 位输出 `data-replace-key`；`swapFree` 仅收「未替换 swap 位」并叠加 `poolCount[camp]>0` 才生成目标：`S.slotEditKey` 只亮选中卡；`S.dragId` 拖拽时悬停具体卡只亮该卡、否则逐张亮同阵营可替换卡；`S.preview` 只亮将替换的第一张；固定位 / taken / empty 永不进 targetSet；点具体卡→备选卡按 `S.slotPlace[id]` 落到该位；拖放按 `data-replace-key` 落位，固定位 / taken 拒绝落位；固定版本 `swap0=false`。
- 口吻恢复：`renderSteps()` 恢复 `<small>esc(xm[m].desc)</small>` 与 `.step[data-step="mode"] .chip small{font-size:9.5px;margin-left:4px}`；按钮文字恢复为「新手 全程教学模式 / 普通 只有第 1 段教学 / 老手 无教学全程播报模式」（原话见第 113 行 / WIKI L3189 / 交接文档 L74 / ZY-059）。
- 验证：`.tmp\w007r63-verify.mjs` 两档连续 5 遍 × 45 项 = 450/450；截图 `.screenshots\w007r63_*`；commit `daf637f`。


### 2026-12-24 00:59 阿瓦隆身份阶段停留按人数加长 + 瞎掰王口头解释版完整一局

- 身份阶段停留：新增 `isIdentityHoldSeg(id)`（T01 或 phase reveal）与 `identityHoldSec(count)`（3.5+(clamp(4,10,count)-4)*0.5）；`autoHoldSec` 优先返回；仍只在 `finishSegment`（末句音频 ended）后 `setGap`。4→10 人：3.5/4.0/4.5/5.0/5.5/6.0/6.5 秒；非身份自动段仍 ended+1.5s。
- 瞎掰王：`host-podium-data.js` game.xia 新增人数档（3–10）/官方 3–9/10 人提示/每人当局次数/初始 3 分/难度说明/16 题卡池；页面新增 xia 状态（xiaCount/xiaHost/xiaTotalRounds/xiaScores/xiaRoles/xiaPhase/xiaHistory/xiaSeen/xiaViewSeat 等）与 `resetXiaGame/drawRoles/drawCard/applyRound/nextRound/startGame`；`renderSteps` 加人数行；`panelHtml` 改为 xiaPanelHtml（总局数/分数/开始/继续/重开/10 人警告）；新增 `xiaPhaseHtml/xiaShell/xiaIdentityHtml/xiaCardBoxHtml/xiaSegExtraHtml` 覆盖身份逐个查看、选难度、看题、发言顺序、指认+质疑牌、本局结算、最终结算；X01/X02/X03 收尾改为进入对应阶段不循环；顶栏 `stageLabel` 与 `stageRunHtml` 轮次改用 `xiaRound` 并显示共 M 轮；`enterGame`/`resetXiaGame`/`xiaNextRound` 清轮次与 `modeRound`；修正 `xiaRoundMode` 笔误。
- 验证：`.tmp\w007r64-hold-verify.mjs` 34/34、`.tmp\w007r65-xbw-verify.mjs` 36/36、`verify-flow-reconcile.js` 659/659。


### 2026-12-24 17:49 主持台返工：音量真比例（BGM/音效双拉杆 GainNode）+ 版本改名 + 口吻行基线 + 可替换常亮弱光

- 音量：旧「音量」单拉杆只靠 `HTMLAudioElement.volume`，iPad / iOS Safari 忽略该属性（只有 0 档因暂停音轨才静音，1–99 档听不出变化）；改为 Web Audio 总线：`bgmGain` / `sfxGain` 两个 GainNode → destination，BGM 音轨 → bgmGain，阿瓦隆 wav 池 + 瞎掰王合成音 → sfxGain，已接总线元素自身 `volume=1`；两拉杆分别写 `S.bgmCap` 与新增 `S.sfxVol`（默认 1）；`bgmBarHtml()` 输出「音乐 / 音效」两条独立拉杆（播报页 compact 仍无百分比、无 BGM / 曲名文案），喇叭键只静音音乐不动音效；无 Web Audio 环境退回 `el.volume`。
- 音量实测（quest / xiabaiwang × 1440×900 / 1920×1080 四组全测）：BGM 与音效的 GainNode 实际增益五档均为 `0 / 0.25 / 0.5 / 0.75 / 1`；440Hz 测试音经真实总线 + AnalyserNode 实测 RMS ≈ `0 / 0.0885 / 0.177 / 0.265 / 0.354`（与档位成比例）；模拟 iPad 忽略 `el.volume` setter 后 0/25/100 档增益仍 0/0.25/1、RMS ≈0/0.0885/0.354；瞎掰王合成音真实出音峰值 100→0.40941 / 50→0.20471 / 25→0.10235 / 0→0，阿瓦隆 wav 50→0.22665 / 25→0.11331 / 0→0。
- 版本改名：`data/host-podium-data.js` 仅把 recommended 的 `name` 从「官方推荐可选角色包」改为「官方推荐」；`id`、`fixed`、配比表、校验与绑定逻辑一行未动。
- 口吻行基线：`.step{align-items:baseline}`；`.step .chip{display:inline-block;text-align:center;line-height:34px}`（xbw `line-height:20px`）；默认口吻主字字号与上方行统一（阿瓦隆 12.5px / 瞎掰王 13px）。DOM 基线探针实测：阿瓦隆版本 / 人数 / 默认口吻三行标签与主字偏移同为 22px，口吻主字与说明小字基线差 0px；瞎掰王人数 / 倒计时 / 默认口吻同为 23px、主字与小字差 0px；瞎掰王人数 8 颗 ≥1360 压紧单行（padding 4px / gap 4px，1440 下最右 703.8 ≤ 列右 712.6），口吻三段文案一字未改。
- 可替换常亮弱光：`renderRoles()` 新增 `availSet`＝有可选角色（`poolCount[camp]>0`）的阵营中全部未替换可替换位；`seatCard` 对未选中可替换位挂 `.replace-avail`（3.4s、1.5px 边、弱光晕），选中仍挂 `.replace-target`（1.35s、2.5px 边、强光晕 + 底色）；固定位 / 已替换位 / 空位永不挂；名额或可选角色用尽自动清零（5 人标准：初始 3 弱光 → 替换 1 剩 2 弱光、已替换位 0 光 → 替换 2 备选 0 个，剩 1 空可替换位也 0 光）。
- 验证：`.tmp/w007r66-audio-verify.mjs` 42/42（`.tmp/w007r66-audio.log` / `.json`）、`.tmp/w007r66-ui-verify.mjs` 44/44（`.tmp/w007r66-ui.log` / `.json`）、`.tmp/w007r66-sfx-real.mjs`、旧 `.tmp/w007r63-verify.mjs` 90/90、`verify-flow-reconcile.js` 659/659；截图 `.screenshots/w007r66_final_*.png`（1440×900 与 1920×1080）。未 commit、未 push、未改 `pwa/precache.js`。


### 2026-12-24 17:58 主持台 BGM 默认音量 70% → 60%

- 默认 BGM 音量 4 处同步 0.7→0.6：`S.bgmCap/bgmLastVol` 初值、`bgmShownVol()` 兜底、喇叭键恢复兜底、`bgmAuto` 复位；拉杆仍 0–100 默认显示 60，`bgmGain.gain=0.6`；音效路 `S.sfxVol=1` / `sfxGain=1` 不动。
- 实测：`.tmp\w007r68-bgm60-verify.mjs` 24/24，默认测试音经总线 RMS 0.21153–0.21301（理论 0.21213）；截图 `.screenshots\w007r68_default_bgm60_*`。未 commit / push / 改 precache。


### 2026-12-24 18:18 主持台音量条收成一条 BGM（音效回固定基准，删音效拉杆）

- 界面：`bgmBarHtml()` 只输出「音乐」一条拉杆（`#bgmVol` 0–100、默认 60% / 显示 60%）+ 喇叭键；删 `#sfxVol` / `#sfxVolNum` 与「音效」文案；两套皮肤、准备/讲解台与播报/读秒页（compact 无百分比）共用同一条，不留空位。
- 逻辑清理：删 `S.sfxVol`、`sfxShownVol()`、`syncSfxVolume()`、`onBgmVolInput` 的 sfx 分支、`syncBgmUI` 的 sfx 同步、`audioGraph.sfxGain` 增益节点；BGM 仍走 `bgmGain`（拉杆写 `S.bgmCap`，喇叭键静音/恢复 60%）；音效（阿瓦隆 wav 池 / 瞎掰王合成音）固定基准直连 `destination`（增益 1，与对齐 click.wav 那一档一致；合成增益 0.45 / 0.8 与前轮相同），媒体元素 `volume=1` 不变。取代 17:58 条里「音效那路 S.sfxVol=1 / sfxGain=1」的说法。
- 实测（`.tmp/w007r69-sfx-fixed-verify.mjs` 18/18，两游戏 × 1440×900 / 1920×1080）：可见 `.st-bgmbar input[type=range]` = 1 条 `#bgmVol`，value=60 / --p=60 / 显示 60% / `bgmCap=0.6` / `bgmGain=0.6`；`#sfxVol/#sfxVolNum` 0 个、bar 文本只剩「音乐60%」、`S.sfxVol` 无、`__w007Audio.sfxGain` 无；音效改前 → 改后：阿瓦隆 click.wav 峰值 0.4524–0.45286 → 0.45285–0.45286、最大 50ms RMS 0.09574 → 0.09574；瞎掰王短音峰值 0.40941 → 0.40941（同为单次采样 0.436/0.449 的波动改前改后都有）、最大 50ms RMS 0.10396–0.10405 → 0.10396；瞎掰王 confirm 峰值 0.78463 → 0.78463、最大 50ms RMS 0.21175 → 0.21175。
- 交互回归：`.tmp/w007r69-slider-check.mjs` 8/8（拖到 35% → `bgmGain=0.35` / 显示 35%；静音 → `bgmGain=0`、恢复回 35%；音量条仍 1 条）；`verify-flow-reconcile.js` 659/659。
- 截图：`.screenshots/w007r69_single_bgm_quest_1440x900.png`、`w007r69_single_bgm_quest_1920x1080.png`、`w007r69_single_bgm_xiabaiwang_1440x900.png`、`w007r69_single_bgm_xiabaiwang_1920x1080.png`。未 commit、未 push、未改 `pwa/precache.js`（等统一发版）。


### 2026-12-24 20:32 瞎掰王改纯主持流程（删屏幕看身份/看答案，主持核对实体牌报入计分）

- 触发：用户原话「瞎掰王这个主持台完全大错特错，他现在直接把身份让我在网页上看，可我是线下桌游，我不可能在网页上看完再去线下对身份；我只需要他像阿瓦隆那样，给我个流程，当个主持人就行了。」
- 数据（`data\host-podium-data.js`）：X 段新增 `hostAct` 主持提示——X01T/B「请把身份牌发下，各自私下查看后扣好；大聪明公开身份，其余人身份保密。」、X02T/B「请把答案给老实人看一眼，看完收回；其他玩家保持闭眼。」、X02E「请让老实人把题卡翻回正面放回桌上，确认答案已盖住。」、X03T/B「按顺序请每位玩家解释词语；大聪明可以随时追问，需要时把质疑牌给一位玩家（最多一人）。」；X01T/B `act` 改「发身份牌 · 私下查看」；X02E 去掉 `auto:1.2` 改手动；台词音频与 `audio/lines.js` 未改。
- 页面（`design-host-podium.html`）：删 `xiaDrawRoles/xiaDrawCard/xiaHints/xiaIdentityHtml/xiaCardBoxHtml`、`S.xiaRoles/xiaHonest/xiaCard/xiaUsed/xiaSeen/xiaViewSeat` 与逐个点开身份/盖回按钮、倒计时页正确答案、本局结算身份/答案列表；改纯主持流程：X01 发身份牌（主持提示）→ 身份确认面板直接进选难度 → 大聪明选难度 1/2/3（记录 N）→ 题卡与提示（提示换未用过的新题卡、按难度给类别提示，不显示题面/答案）→ X02 播报后点「下一步」才进看答案计时（10/20/30 秒，剩 5 秒读秒；页面只显示「请把答案给老实人看一眼，看完收回」与秒数）→ 倒计时到 0/提前结束进 X02E 翻回题卡（手动）→ X03 轮流解释与追问（发言顺序仍从大聪明左手边起）→ 指认老实人与质疑牌（大聪明点座位后主持核对实体身份牌点选「是老实人（猜中）/是瞎掰人（指错）」，质疑牌同理点「瞎掰人（给对）/老实人（给错）」，填完解锁）→ 本局结算（只显示分数变动与主持口头公布答案提示）→ 换人换题（大聪明传左手边、轮次+1、清难度/指认/质疑牌/单轮口吻）→ 最终结算/重开清态。
- 计分口径不变：猜中老实人 大聪明与老实人各 +N；指到瞎掰人 该瞎掰人 +N；质疑牌给到瞎掰人 大聪明+1/该人-1；给到老实人 大聪明-3；不用质疑牌 0。总局数、3–9/10 人提示、倒计时三档、默认口吻、BGM/音效均未动；阿瓦隆 T 段与页面区块未动。
- 定档/流程表/对账同步：`.tmp\w007-gen-flowspec.js` 加瞎掰王定档后重生成 `host-podium-flow-spec.md`（v2026-12-24-v2 第八节）与 `data\host-podium-flow-spec.js`；`.tmp\w007-flowdoc.mjs` 重生成 `flow-hosting-script.md`（X 段加「主持人要做」、X02E 改手动）；`verify-flow-reconcile.js` 增 56 条瞎掰王对账并重生成 `host-podium-flow-reconcile.md`：**715/715**（原 659 + 新增 56，未记录 5 条不变）。
- 实测：`.tmp\w007r70-xbw-host-verify.mjs` 两档 1440×900 / 1920×1080 **56/56 PASS**（`.tmp\w007r70-xbw-host-verify.log`）：5 人 10 轮从第 1 轮真打到最终结算，逐轮核对主持提示/无身份答案/难度/计时/发言顺序/指认报入/计分/换人换题/重开；两档主持视角每一步 `stage scrollHeight<=clientHeight` 一屏不滚动；0 报错 0 404。
- 截图（各 2 档共 28 张）：`F:\ai\zhuoyou\.screenshots\w007r70_xbw_host_{01_config,02_x01_roles,03_identity_prompt,04_difficulty,05_question,06_x02_answer_script,07_countdown,08_x02e_flip,09_x03_talk,10_accuse_empty,11_accuse_filled,12_result,13_settle,14_count10_warn}_{1440x900,1920x1080}.png`。
- 未 commit、未 push、未改 `pwa\precache.js`。

### 2026-12-24 23:20 瞎掰王再改纯指令流程（难度 / 指认 / 质疑牌只念文案，不点选、不记人选、不记分）

- 触发：用户原话（经上级会话转达）「页面让主持人/玩家在网页里点选本该线下完成的动作……『① 大聪明指认了一位玩家（必选）』下面一排 P2–P6 圆形按钮……『③ 质疑牌给谁（可不给）』下面『不给质疑牌 / P2 / P3 / P4 / P5 / P6』按钮，另外『本轮难度 3』那里的选难度控件同理……网页只负责念出『请让大聪明指认一位玩家』『请把质疑牌交给某位玩家』这种指令，不记录人选、不让人在软件里点。」只改瞎掰王这三处交互，阿瓦隆未动。
- 难度（`design-host-podium.html`）：三张难度卡由 `<button data-xia-diff>` 改静态 `<div class="xia-diff">`（文案 / 尺寸 / 配色不变，去掉 `cursor:pointer` 与 hover），提示改「`大聪明 P1` 请口头宣布本局难度；选完后请换一张新题卡放到桌上。」，新增推进按钮 `#xiaToQuestion`「难度宣布完 → 题卡与提示」；题卡页不再显示「本轮难度 N」，改「按大聪明口头宣布的难度给类别提示」并列出三档提示口径（沿用 `xiaDiffHint(1/2/3)` 原文）。
- 指认与质疑牌：删 `xiaSeatChips` / `data-xia-accuse` / `data-xia-accuse-kind` / `data-xia-doubt` / `data-xia-doubt-kind` / `#xiaAccuseHint` / `#xiaAccuseConfirm`，改纯指令文案「① 请让大聪明指认一位玩家（必选）」「② 请把质疑牌交给某位玩家（可不给）」+ 两段现场核对说明 + 推进按钮 `#xiaAccuseDone`「指认与质疑完成 → 本局结算」。
- 计分口径：页面不再按人选记分——删 `xiaSettleRound`、`xiaScoresHtml`、`xiaSeats()`、`S.xiaDifficulty/xiaAccuse/xiaAccuseKind/xiaDoubt/xiaDoubtKind/xiaRoundDelta/xiaHistory/xiaScores`、对应事件分支与 `.xia-cards/.xia-seat/.xia-scores/.xia-sc/.xia-hist/.xia-rank/.xia-rk/.xia-winner` 样式；本局结算只出主持提示「请按实体题卡口头公布正确答案，并按计分口径结算本局分数。」与五条计分口径（猜中老实人 大聪明与老实人各 +难度 N / 指到瞎掰人 被指认的瞎掰人 +难度 N / 质疑牌给到瞎掰人 大聪明 +1、该瞎掰人 -1 / 给到老实人 大聪明 -3、老实人不扣 / 不使用质疑牌 不加不减）；最终结算删「赢家 / 总分排名 / 每局得分记录」，保留「共打满 10 / 10 轮（5 人，每人当大聪明 2 次；开局每人 3 分）。」+ 主持提示 +「重开一局（清空轮次）」；控制台去掉分数区，副标题改「共 N 轮已打满 · 回到最终结算」「清空轮次」。
- 保留不动：X01/X02/X02E/X03 台词与音频、10 人提示、总局数、倒计时 10/20/30、默认口吻、BGM/音效、阿瓦隆全部区块。
- 定档 / 流程表 / 对账：`.tmp\w007-gen-flowspec.js` 同步瞎掰王第八节 → 重生成 `host-podium-flow-spec.md` 与 `data\host-podium-flow-spec.js`；`.tmp\w007-flowdoc.mjs` 重生成 `flow-hosting-script.md`；`verify-flow-reconcile.js` 瞎掰王主持流程 20 条按新交互重写（总数仍 715、条数不变）→ `host-podium-flow-reconcile.md` **715/715**（未记录 5 条不变；前两次复跑各有 1 条阿瓦隆音频计时类断言偶发不过，第三次全过，与本次改动无关）。
- 实测：`.tmp\w007r72-xbw-host.mjs` 两档 1440×900 / 1920×1080 **52/52 PASS**（`.tmp\w007r72_xbw_local-result.json`）：10 轮全程 `[data-xia-diff]` / `button.xia-diff` / `[data-xia-accuse]` / `[data-xia-doubt]` / `.xia-seat` / `.xia-cards` 均为 0，`#stage button` 无 `P2–P6` 文本，`S` 无难度 / 指认 / 质疑牌 / 分数 / 历史字段，三类提示口径齐全、全程无答案上屏、每步一屏不滚动、0 报错。
- 截图（各 2 档共 28 张）：`.screenshots\w007r72_xbw_local_{01_config,02_x01_roles,03_identity_prompt,04_difficulty,05_question,06_x02_answer_script,07_countdown,08_x02e_flip,09_x03_talk,10_accuse_instruction,11_result,12_round2_roles,13_settle,14_count10_warn}_{1440x900,1920x1080}.png`。
- 未 commit、未 push、未改 `pwa\precache.js`。

### 2026-12-26 瞎掰王流程精简：删 10 人档与选难度/题卡/身份确认页 + X01/X02/X02E 自动推进

- 触发（用户原话）：「① 停顿不对，需要人点击的地方太多了。只有在必要的时候才能让玩家去点击，其他时间尽量能不让玩家点击，就不要让玩家点击——也就是大部分环节自动往下走。② 那个「识人」的选项，直接删掉。③ 里面乱七八糟的，什么选难度啊那些，全删掉。注意：是让你删掉，不是把能按的变成不能按的（要真删 DOM 与相关脚本，不是 disable/置灰）。④ 网页不出题是硬要求，不许违反。」「识人」按上下文为语音同音的「十人」＝人数行 10 人档（此前唯一带「超出支持」且不能开局的档位）。只改瞎掰王，阿瓦隆流程/页面/文案未动。
- 删除（真删，不是 disable/置灰）：`data/host-podium-data.js` 瞎掰王 `counts` 去掉 10（只留 3–9）、删 `overMaxHint`；`design-host-podium.html` 删 `xiaPhase` 的 `identity` / `difficulty` / `question` 三个面板与 `xiaDiffHint`、`xiaToDifficulty` / `xiaToQuestion` / `xiaToAnswer` / `data-xia-to` 事件分支、`xiaValidCount` 与 10 人超限分支、`.xia-diffs` / `.xia-diff` / `.xia-warn` 样式；X01 阶段补一行既有题卡说明「请换一张本轮之前没用过的新题卡，正面朝上放到桌上；按大聪明口头宣布的难度给类别提示，不要露出答案面。」（原题卡页文案搬到 X01 面板，不新增规则）。
- 自动推进：`host-podium-data.js` 给 X01T/X01B 加 `auto: 8`、X02T/X02B/X02E 加 `auto: true`；`finishSegment` 去掉 X01 停在身份确认页的分支，统一走 auto 停留（X01 播完停 8 秒让大聪明口头定难度/换新题卡看词，可点「跳过停顿（8 秒）」；X02 播完 1.5 秒自动进看答案计时；计时到 0 自动 X02E；X02E 播完 1.5 秒自动 X03；X03 播完仍自动进指认与质疑牌指令页）。每轮只剩 2 次必要点击：指认与质疑完成 → 本局结算、本局结算 → 下一轮（最后为查看最终结算 + 重开一局）；开始第 1 轮 1 次。网页不出题（题卡/答案不上屏）未变。
- 流程定档 / 对账：`.tmp\w007-gen-flowspec.js`（版本 `2026-12-26-v1`）重生成 `host-podium-flow-spec.md` 与 `data\host-podium-flow-spec.js`（步骤 11 → 9，删难度/题卡步骤；`overMaxHint` 移除；分段 `auto` 保留数值）；`.tmp\w007-flowdoc.mjs` 重生成 `flow-hosting-script.md`；`verify-flow-reconcile.js` 瞎掰王段按新流程重写并重生成 `host-podium-flow-reconcile.md`：**718/718**（未记录 5 条不变）。
- 实测：`.tmp\w007r74-xbw-host.mjs` 本地 1440×900 / 1920×1080 **56/56 PASS**、线上直连 **56/56 PASS**（`.tmp\w007r74_xbw_local-result.json` / `w007r74_xbw_online-result.json`）：人数只列 3–9（7 颗、无 10 人、无超限提示）、3–9 总局数 9/12/10/12/14/8/9、X01→8 秒自动→X02→1.5 秒自动→倒计时→到 0 自动 X02E→1.5 秒自动→X03→自动指认页、10 轮全程无难度卡片/无 P 座位点选/无分数 DOM/无答案上屏、每步一屏不滚动、0 报错 0 请求失败；截图 44 张 `.screenshots\w007r74_xbw_{local,online}_{01_config … 11_settle}_{1440x900,1920x1080}.png`。
- 提交 / 线上：只 stage 7 个 w-007 文件（`design-host-podium.html`、`data\host-podium-data.js`、`data\host-podium-flow-spec.js`、`host-podium-flow-spec.md`、`flow-hosting-script.md`、`verify-flow-reconcile.js`、`host-podium-flow-reconcile.md`）；页面里原有未提交的 iPad 基线 hunk（`align-items:baseline` +4/−2）用 `.tmp\w007r74-revert-hunk.js` 拆出、提交后原样还原工作区；commit `40ba7e4`（2026-12-26 19:42:03 +0800，7 files +169 −247），push `2f56b20..40ba7e4`（远端含另一会话 W-006 提交 `2f56b20`）；Pages 19:43:05 更新，线上 `design-host-podium.html` 203,789 B / SHA256 前 16 `75A678DA2A58EEBE`、`data\host-podium-data.js` 42,413 B / `BDC8A980B428F26C`、`data\host-podium-flow-spec.js` 95,219 B / `7218CF195F98D742`，均 = 提交 blob；`pwa\precache.js` 与 `ZHUOYOU_VERSION` 未动（U-277）。
- 技能：S-010 design-taste-frontend（Operate 工具页克制：不加新视觉元素/不改配色锚点文案、删除后保留既有 `st-act / xia-panel / st-ctrl` 层级，1440×900 与 1920×1080 实屏核验不溢出）；S-011 impeccable（`reference/distill.md` 定「删步骤/删控件/删死代码」范围，`reference/craft-floor.md` 定「一屏一个主操作、状态/溢出/真实文案核验」，删后无残留 DOM/样式/脚本）。
- 留痕：`F:\ai\zhuoyou\验收条件.md` ZY-150、`F:\ai\zhuoyou\wiki_桌游\pitfalls.md` PIT-0157 / PIT-0158、`F:\ai\rule\踩坑归档.md` P-527 / P-528、`F:\ai\rule\总验收条件.md` Z-097 / Z-098、`F:\ai\rule\偏好.md` U-296、`F:\ai\rule\WIKI.md` 2026-12-26 条。未获用户「验收通过」，只写助手自检。


### 2026-12-27 01:03 阿瓦隆配置页胶囊按钮文字居中（「版本」「默认口吻」两排三档 ≤0.25px）

- 触发（用户原话）：「修 zhuoyou 主持台配置页按钮文字不居中的问题。这个按钮已经改过好几次还是偏，这次必须量出来再改，别再凭肉眼。」点名「版本」三颗（标准版 / 官方推荐 / 导演剪辑版）与「默认口吻」三颗（新手 全程教学模式 / 普通 只有第 1 段教学 / 老手 无教学全程播报模式），选中态「普通 只有第 1 段教学」尤其明显。
- 改前实测（canvas `actualBoundingBox*` + 零宽 inline-block 基线探针，三档一致）：ink 中心 vs 内容盒中心 dx=+0.14~+0.15px、dy=0.00px（5 颗）/ +0.50px（普通档）；行标签与主字基线差 0.00px、标签墨心比胶囊中心低 0.50px；外框 34.00px 同高、无伪元素/图标。
- 根因：`assets/ui/bar-small.png`（254×92，`background-size:100% 100%`）透明内窗源图 y=21.37–68.60（中心 45.0 比图心 46.0 高 1px），34px 高时内窗 y=7.90–25.35、中心 16.625px 比按钮中心 17px 高 0.375px；原 `padding` 上下 0 + `line-height:34px` 按 34px 整盒居中 → 相对内窗低 0.375px（普通档小字含下伸笔画墨底低 1px → 共 0.875px，距内窗下沿仅 0.46px）。横向 ink 中心在内容盒中心（+0.14px），不是横向 padding 问题。另 Chrome 行盒基线按整像素台阶落位（line-height 16.95→18.0px 跨台阶基线跳 1px）。
- 改法（`design-host-podium.html` L438-445、L935，+10 行）：`body[data-theme="avalon"] .step .chip{padding-top:8.375px;padding-bottom:9.125px;line-height:17.5px}`（内容盒按内窗做，高 16.5、中心 16.625；height 34px / 左右 padding 9px·12px / 锚点 / 配色 / 文案不动）；`@media (max-width:640px)` 同条 32px 高换算（padding 7.4/8.1、line-height 16.45）。瞎掰王皮肤未动（对称 8px 九宫格边框，改前后实测一致）。
- 实测：`.tmp\w007r75-chip-center.mjs` 本地 `.tmp\w007r75_local_localfix-20261227.json`、线上 `.tmp\w007r75_online_online-final-20261227.json`：1024×768 / 1440×900 / 1920×1080 六颗按钮 dx=+0.14~+0.15、dy=−0.25（5 颗）/ +0.25（普通档）；390×844 手机档 −0.23/−0.26/+0.24；`verify-flow-reconcile.js` 718/718；0 报错。栅格逐像素差分（`.tmp\w007r75_diffcheck.py`）因 DPR=1 量化 ±0.5px、字顶淡行低于阈值，读数 −0.45~+0.69px 波动，只作交叉验证。
- 提交 / 线上：只 stage 本轮 2 处 CSS hunk（HEAD 原文 + 本改动 = blob `d4ca8c91e6dcb468df9fa52aa8da19817250af54`，`git update-index --cacheinfo`，同文件他会话未提交改动未混入），commit `3a88b9b`（2026-12-27 01:01:34 +0800，1 file +10），push `cdd8880..3a88b9b`；Pages 01:03:02 更新，线上 HTML 205,157 B / SHA256 `0CB7B29ACDC830A5C91FDCB95627FF1E047509188418F7CA0C03210EEEB0FCCC` = 提交 blob；`pwa/precache.js` 未动（U-277）。截图 `.screenshots\w007r75_localfix-20261227\`（本地 27 张 + 改前改后对照）与 `.screenshots\w007r75_online-final-20261227\`（线上 27 张）。
- 技能：S-010 design-taste-frontend、S-011 impeccable（Operate 克制 + craft-floor，实屏三档）、S-003 Ponytail（最小改动面）、S-001 / S-006；留痕：本条、`widget-host-podium.md`、`wiki_桌游\README.md`、`pitfalls.md` PIT-0159、`验收条件.md` ZY-151、总 WIKI 2026-12-27 条、U-297、P-529、Z-100、Skill 登记表第六节。未写「验收通过」。


### 2026-12-27 01:33 倒计时胶囊删「老实人看答案」小字 + 阿瓦隆胶囊文字横向对齐金框内窗（commit a6795e6）

- 一、倒计时（瞎掰王）：`renderSteps()` 里 `cdChoices[d] + ' 秒<small>老实人看答案</small></button>'` 删掉 `<small>`；`.step[data-step="cd"] .chip` 补 `min-width:135.9219px`（改前实测外框宽）锁死尺寸，三档 3 颗胶囊 rect=135.9219×36.0000 与 x/y 逐项不变（1024 下 10/20 第一行、30 第二行不变），文案只剩「10 秒」「20 秒」「30 秒」。
- 二、阿瓦隆配置页横向对齐：改前线上三档 ink 中心 − 金框内窗中心：版本行 dx=−0.027/−0.061/−0.081、dy=−0.262/−0.267/−0.263；默认口吻行 dx=−0.135/−0.163/−0.203、dy=−0.263/+0.235/−0.265。根因：`bar-small.png`（254×92 整图拉伸）alpha 内窗横向 10.27%–90.26%、中心在按钮宽 50.266% 处（右偏 0.266%×宽 = +0.17~0.36px），文字 ink 只比内容盒中心右 +0.145px，净偏左 0.03~0.20px。改法：只加 `body[data-theme="avalon"] .step[data-step="board"] .chip{padding-left:12.046875px;padding-right:11.953125px}` 与 `body[data-theme="avalon"] .step[data-step="mode"] .chip{padding-left:9.171875px;padding-right:8.828125px}`（和仍为 24/18、取 1/64 网格，外框宽度与 x 坐标逐项不变）。改后线上：dx=+0.020/−0.014/−0.034 与 +0.037/+0.009/−0.031（|dx|≤0.037px），dy 未动；人数行与改前完全一致。默认口吻行文字总宽 89.9px 略宽于内窗 84.5px（左右各溢 ~2.7px）属字号/宽度既定设计，未动。
- 提交/线上：commit `a6795e61b69e38f613e20588998cada73c639a58`（1 file +11 −2，blob `cbb649add6697a2ebc02b05d07d4d1b0caafe4b2`），push `4960de8..a6795e6`，Pages 01:33:58 更新，线上 HTML 206,401 B / SHA256 `CB116E0FCDB610E64EE17E32A8C638DFDCEF911A1E0BEB0804077059FC1BE776`；`verify-flow-reconcile.js` 在 HEAD=cf64c91 干净 worktree 718/718；证据 `.tmp\w007r76-chip-measure.mjs`、`.tmp\w007r76_online_{before,after}.json`、`.tmp\w007r76_online_{before,after}_xiabaiwang.json`、截图 `.screenshots\w007r76_{before,after}\` 与 `w007r76_compare_*_3x.png`。


### 2026-12-27 02:43 阿瓦隆配置页行间空白修复 + 瞎掰王新台词与节奏（commit 57b37ab）

- 一、阿瓦隆配置页「版本」行与「默认口吻」行空白（根因不是空容器 / margin）：`.steps` 两列 grid 第 1 行右列「人数」7 颗在 1024–1360 宽换两行（34→75px），第 2 行 `mode` 被推下 41px；1024×768 / 1194×834 版本行底 → 默认口吻行顶 = 48px（含 7px gap），1440/1920 原为 7px。改法：L466-477 加 `@media (min-width:1024px)`：`body[data-view="config"] .step[data-step="count"]{grid-area:1/2/3/3}`、`.step[data-step="mode"]{grid-area:2/1/3/2}`、`.step[data-step="mode"] .chips{flex-wrap:nowrap}`；胶囊样式 / 文案 / 人数行不动，<1024 保持原排法。实测本地 / 线上四档全部 7.000px；胶囊 rect 逐项对比仅 1024/1194 默认口吻 3 颗 y 上移 41px（x/w/h 不变），1440/1920 0 项差异。
- 二、瞎掰王台词与节奏：`data/host-podium-data.js` X01T/X01B 合并同套 2 句 `p:[3,0]`、删 X02T/X02B；X02E「请老实人把题卡翻回去放在桌面上。」`p:[5]`；X03T 2 句 `p:[0,0]`、X03B 1 句 `p:[]`；去 `auto / hostAct / tip`。重录 6 句（L075 2.232s / L076 10.32s / L077 3.744s / L078 10.44s / L079 13.752s / L080 5.952s）。HTML L1554-1601 新增 `clearLineTimer / xiaAdvanceLine`（标秒从本句开始起算、`无` 不停、音频更长不截断），`finishSegment` L1605-1618 X01→直进 `startCd()` / X02E→X03 / X03→停住；`xiaPhaseHtml` L2376-2415 去掉主持人要做、`xiaStageHtml` L2527-2560 播放页只显示阶段标题 + 当前台词、发言念完展示五条记分规则 + 唯一按钮 `xiaTalkNext`「进行下一步」；`stageCdHtml` L2484-2497 数字环与文字分栏、只留 `cdSkip`；`xiaShell` 去「返回控制台」；删 `.xia-do` 样式与多余流程按钮。`host-podium-flow-spec.md` / `data/host-podium-flow-spec.js`（v2026-12-27-v1，步骤 8）、`flow-hosting-script.md`、`verify-flow-reconcile.js` 720/720。
- 验证：`.tmp\w007r77_xia_probe.mjs` 本地 / 线上教学 + 播报各一轮 0 报错 0 失败请求；本地 `L075→L076` 3005ms、`L077→L078` 5011ms、`L078→L079` 10525ms（10.44s 音频后无停顿直连）；线上 `L077→L078` 5059ms、第二轮缓存后 `L075→L076` 3015ms；`.tmp\w007r77_layout_probe.mjs` 本地 / 线上 1024×768 / 1440×900 / 1920×1080 倒计时与文字交叠 0、stage 溢出 0、每屏按钮数正确、无「主持人要做」；`.tmp\w007r77_gap_probe.mjs` 线上四档间距 7.000px。
- 提交 / 线上：commit `57b37ab`（31 files +531 −1099），push `0ab6a7e..57b37ab`；线上 HTML 208,121 B SHA256 `1b5ba749…`、data 41,312 B `c714a9c0…`、lines.js 35,471 B `505ec67a…` = 提交 blob；`pwa\precache.js` 未动（U-277）。截图 `.screenshots\w007r77_config_after_fix2\` / `w007r77_local2\` / `w007r77_online2\` / `w007r77_layout_online_commit2\`。
- 留痕：`验收条件.md` ZY-156~158、`pitfalls.md` PIT-0164~0166、`widget-host-podium.md`、`F:\ai\rule\WIKI.md` 2026-12-27 02:43 条、`偏好.md` U-302 / U-303、`踩坑归档.md` P-534、`总验收条件.md` Z-105 / Z-106。


### 2026-12-27 03:36 瞎掰王删重复页 + 修「继续当前局」+ 阿瓦隆加同一入口（commit dd6bc98）

- 一、瞎掰王删重复页（`design-host-podium.html`）：发言阶段 X03T/X03B 念完保留第 1 页（五条记分规则），底部按钮改 `id="xiaRoundNext"`、文案「指认与质疑完成 → 本局结算」（末轮「打满 N 轮 → 查看最终结算」），点一次调 `xiaAdvanceRound()`＝本局结算 + 大聪明传给左手边 + 轮次 +1 + 换身份牌与题卡；删掉 `accuse` 指认页与 `result` 本局结算页的整段 `xiaPhaseHtml`、旧 id `xiaTalkNext / xiaAccuseDone / xiaNextRound / xiaSettle`、`xiaToAccuse`、`goNext` X03 分支、`stageLabel`/`renderPlayer` 的 result/accuse 分支；`nextFrom('X03*')='end'`；教学版与播报版共用同一分支。
- 二、数据 / 音频清理：`.tmp\w007-gen-flowspec.js` 删 `accuse` / `result` 两步（步骤 8→6，版本 `2026-12-27-v2`）并重生成 `data\host-podium-flow-spec.js` 与 `host-podium-flow-spec.md`；`.tmp\w007-flowdoc.mjs` 重生成 `flow-hosting-script.md`；`data\host-podium-data.js` 只改流程注释。逐条核对 `audio\manifest.json` / `audio\lines.js`：X 段只有 X01T / X01B / X02E / X03T / X03B，85 句全被引用、0 孤儿条目，被删两页本来没有独立台词/音频条目可删。`verify-flow-reconcile.js` 同步改断言并加静态检查：旧 id 与旧指令文案 0 命中、`id="xiaRoundNext"` 恰好 1 处；对账 **718/718**（未记录 5）。
- 三、修「继续当前局」（用户口中的「重回牌局」）：现绑准备页 `#xiaResume`（`data-xia-resume="1"`），点击只把 `S.mode='run'`；根因是返回/选阶段时 `stopAudio()` 把 `S.curId / S.lines` 清成 null，继续后播报页没有当前段（句 0 / 0、无台词、无按钮）＝点了没用。新增 `snapResume()`（在 `backBtn` 与 `panelBtn` 离开前记 `{curId, mode, wait, doneSeg, lineIdx, cdLeft, xiaPhase}`）、`resumeSegment()`、`resumeRun()`：按快照恢复正在播的段（从退出那句续播）、看答案倒计时（从剩余秒数继续）、已念完的规则页/等待判定（wait=judge/hunt）状态；`startCd(fromLeft)` 支持剩余秒数起倒；`resetXiaGame / resetNewGame / cfgNext / 结束自然回面板 / 新开一局` 清空快照，避免旧局残留。
- 四、阿瓦隆加同一入口：`panelHtml()` 准备页 `.pick-grid` 第一颗新增 `id="avResume"` `<button class="pick-btn go">`（文案 `<b>继续当前局 · 第 N 轮</b><span>回到当前环节</span>`，与瞎掰王同位置同样式），只在有现场快照时出现；点击走同一个 `resumeRun()`，阿瓦隆其它流程 / 样式 / 文案未动。
- 验证：本地 `.tmp\w007r78_verify.mjs local local` **29/29**、0 页面报错 / 0 console error / 0 请求失败（教学第 1 轮 + 播报第 2 轮各只剩一页规则、一颗按钮、点完直接进下一轮；瞎掰王播放中 / 倒计时 / 发言中 / 规则页四种退出后继续；阿瓦隆播放中 / 选阶段 / 判定等待三种退出后继续 + 新开一局清快照）；线上同脚本 `online online` **29/29**、0 报错；线上 HTML 210,838 B SHA256 `44878868…` = 提交 blob，data 41,423 B `6150d74c…` = 提交 blob，Pages 2026-12-27 03:33:47 +0800 更新。
- 提交：commit `dd6bc98f7db488c02e80a66de709a49ad09ba8aa`（7 files +176 −145），push `3c2dee8..dd6bc98`；只 stage 本轮 hunk，同文件里他会话未提交的 ≤900 宽 `.step` 对齐 CSS hunk 未混入（仍留工作区）。截图 `.screenshots\w007r78_local\` / `w007r78_online\` 各 8 张（线上 772 KB–1.30 MB，背景与按钮切图齐全；线上首次截图曾因 SW 预缓存抢带宽缺背景，补 SW 禁用 + 切图 decode 等待后重截）。`pwa\precache.js` 与 `ZHUOYOU_VERSION` 未动（U-277）。
- 留痕：`验收条件.md` ZY-159 / ZY-160、`pitfalls.md` PIT-0167 / PIT-0168、`widget-host-podium.md`、`F:\ai\rule\WIKI.md` 2026-12-27 03:36 条、`偏好.md` U-304 / U-305、`踩坑归档.md` P-535 / P-536、`总验收条件.md` Z-107 / Z-108。
