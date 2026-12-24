# W-004 璀璨宝石宝可梦

> 状态：**可交互 v1.0（2026-12-07）**。入口：启动页第 4 张卡片；页面：[design-splendor-pokemon.html](./design-splendor-pokemon.html)。

## 一、定位

《璀璨宝石：宝可梦》（Splendor: Pokémon）线下对局的桌面速记工具。只做四件事：

1. 2–4 位玩家的积分记录与 18 分高亮；
2. 每位玩家五种精灵球颜色的永久图标减免速记；
3. 12 个桌边吸附点的玩家座位拖动、交换与顺时针编号；
4. 规则图与进化路线原图查看。

- 不做公平轮、当前回合、大轮记录，也不判断对局何时结束。
- 不自动判断捕捉或进化是否合法，减免区只作心算参考。
- 不联网、不登录、不存档。

## 二、规则核对

联网核对来源：

- [Splendor: Pokémon Rulebook（RulesPal）](https://www.rulespal.com/splendor-pokemon/rulebook)
- [璀璨宝石：宝可梦（Ludoya）](https://www.ludoya.com/zh/games/pokemon-splendor-pokemon)
- [将第一世代的回忆装满卡牌，宝可梦璀璨宝石（Gamemeca 中文）](https://www.gamemeca.com/zh/view.php?gid=1773910)

与本工具直接相关的结论：

| 项目 | 规则事实 | 本工具处理 |
| --- | --- | --- |
| 人数 | 2–4 人 | 只提供 2 / 3 / 4 三档 |
| 胜利分 | 任意玩家达到 18 分后，本大轮结束再结算 | **只做达到 18 分高亮**，不追踪大轮、不判结束 |
| 精灵球 | 红（精灵球）、蓝（超级球）、黑（高级球）、粉（治愈球）、黄（快速球）五色，另有紫色大师球 | 每张座位卡只显示五色；大师球不显示、不计数 |
| 减免来源 | 已捕捉宝可梦卡牌提供的永久图标，不是手持精灵球代币 | 座位卡只记录这种永久图标 |
| 稀有 / 传说 | 每张提供两个永久图标，捕捉需要大师球 | 本工具不细分卡牌，按玩家心算后的图标总数记录 |
| 进化 | 回合结束时可用“已有永久图标”满足条件，进化不消耗图标，每回合最多一只 | 只提供进化路线原图查看，不做条件判断与勾选 |

## 三、界面与操作

1. **全屏大桌面**：整页只有一张大桌，桌面四边各 3 个吸附点，共 12 个；中央是低对比度标题，不再有左右分栏或独立小面板。
2. **玩家座位卡**：2–4 张，卡片本身就是座位。卡内包含玩家名、当前积分与五色减免；卡片使用纯 CSS 尺寸 `min(440px, 30vw, 51vh - 19px)`，高度固定为宽度的 0.48 倍，内部字号与球径按卡宽等比缩放，JS 不做尺寸计算。
3. **积分**：`− / +` 每次调整 1 分，并各播一个 Web Audio 合成的短音；数字可直接输入修改；达到或超过 18 分时整张座位卡金色高亮，低于 18 分立即恢复；每位玩家首次跨到 18 分时播放一次独立提示音，后续加减分不再重复；积分数字使用独立的几何数字字体，字号明显大于球上减免数字。
4. **18 分高亮**：3px 金色描边 + 多层金色外发光 + 金色底纹 + 缓慢呼吸动画，无额外徽标、无其他状态。
5. **玩家配色**：四名玩家复用 W-001 的马卡龙四色（`#ea9689`、`#87aedd`、`#88c6a3`、`#ecc566`），体现在卡片描边、左侧色带、玩家名与圆点上，金色强调使用 `#ffd479` / `#e7ad42`。
6. **精灵球减免**：每张卡一行五色球（红、蓝、黑、粉、黄），数量直接压在球图标正中；五个球统一为同明度浅色填充 + 2px 同色系深描边（红 `#ffe9e6`、蓝 `#e6f4ff`、黑 `#e8eef8`、粉 `#ffe9f5`、黄 `#fff7dc`），只保留一层轻阴影；单击球 +1、双击球 −1，各带一声 30ms 轻短拨动音，0–9 循环；球下不再有加减按钮，大师球不出现。
7. **拖动换座**：拖动座位卡到空吸附点落座，拖到已占点与对方交换；卡片按所在边旋转 0° / ±90° / 180°；卡上不显示独立编号角标，玩家编号写在名字里；最多 4 人。
8. **规则**：右上角与人数组相邻的书本图标按钮（无文字），打开后按顺序翻看三张规则图，可上一页 / 下一页 / 关闭。
9. **进化路线**：右上角与人数组相邻的分支图标按钮（无文字），打开后展示 `evolution-chart.jpg` 原图，可滚动查看、关闭；再次点击按钮也收起。
10. **人数切换**：右上角 2 / 3 / 4；减少人数时保留已填写数据，隐藏对应座位卡，编号立即重排。
11. **球样式面板**：右上角与人数 / 规则 / 进化同排的滑杆图标浮层，默认收起；可实时调整球上数字的字号（35–75%，默认 70%）、描边粗细与颜色、阴影模糊/强度/颜色、水平/垂直偏移，以及精灵球图片的模糊、描边宽度/颜色、对比度、不透明度、阴影颜色/强度/模糊、混合模式；所有参数存 `localStorage`，刷新后保留。

## 四、边界

- 座位上限固定 4，不提供 5 人以上。
- 积分下限 0、上限 99；减免数量 0–9 循环（加一超过 9 回 0，减一低于 0 回 9）。
- 不记录回合、公平轮、当前玩家、大轮与结束状态；达到 18 分只高亮该卡。
- 不校验捕捉费用、不计算大师球替代、不统计精灵球代币库存。
- 吸附点四边各 3 个：上 / 下长边 33.5% / 50% / 66.5%，左 / 右短边 25% / 50% / 75%，`insetX = 10%`、`insetY = 12%`；卡高 0.48 × 卡宽。长边外侧点内收后，左下 / 右下角侧边卡与下边外侧点卡在 1440×900、1024×632 下均留 12–14px 间隙；相邻长边点间距约 234px / 166px，同一长边相邻两卡仍会重叠，默认每边中点一张不受影响。
- 所有图片走相对路径，单文件 HTML，双击可打开。

## 五、文件

| 文件 | 作用 |
| --- | --- |
| [design-splendor-pokemon.html](./design-splendor-pokemon.html) | 可交互页面（启动页入口指向此处） |
| [design-splendor-pokemon.md](./design-splendor-pokemon.md) | 布局、交互、座位与弹窗说明 |
| [../../assets/splendor-pokemon/](../../assets/splendor-pokemon/) | 桌子背景、五色球图标、规则图、进化路线图 |

## 六、验收

- 启动页第 4 张卡片进入本工具，左上返回单击回到 `../../design/design-shell.html`。
- 整页只有一张大桌面；四边各 3 个吸附点，共 12 个；中央只有标题，没有精灵球装饰；暗色六边形底图正常显示。
- 人数 2 / 3 / 4 切换时，座位卡数量与编号同步变化。
- 积分 `+ / −` 与直接输入都生效；任意玩家积分达到 18 时该卡出现明显金色描边、发光与底纹，降到 17 时取消。
- 每张卡的五色减免：单击球 +1（延迟 250ms 防抖）、双击球 −1，0–9 循环；红/蓝/黑/粉/黄统一为浅色填充 + 2px 深色细描边；大师球不出现。
- 座位卡为纯 CSS 尺寸 `min(440px, 30vw, 51vh - 19px)`、高 0.48 × 宽，四边与任意人数同样大；默认 2 / 3 / 4 人布局下四张卡互不重叠，积分数字明显大于球上数字。
- 玩家配色复用 W-001 马卡龙四色，金色强调为 `#ffd479` / `#e7ad42`，在描边、名字与球上数字处清晰可辨且不刺眼。
- 拖动座位卡到空点落座、到已占点交换，座位卡随边旋转，编号按占位顺序连编。
- 右上角人数控制旁紧邻书本与分支两个纯图标按钮；书本可翻看 1–3 页规则图；分支可打开 / 收起进化路线。
- 右上角滑杆图标可展开球样式面板，数字描边/阴影/位置与球图模糊/描边/对比度/不透明度/阴影/混合模式实时变化，刷新后参数仍保留。
- 1440 × 900 桌面无横向滚动；`?view=debug` 可打开独立调试台，正常界面无调试入口。

## v1.1（2026-12-23 17:29）右上角控件闲置变淡 + 删多余说明小字

- 右上角整组（人数 `.corner-count` + 说明 `#rulesBtn` + 进化路线 `#evoBtn` + 设置 `#numStyleBtn`）：闲置 4 秒无操作后 `opacity:.55`，与左上角返回键同一透明度；任何操作、悬停或弹窗 / 面板 / 调试台打开时保持不透明（`.table.idle` class + 4 秒定时器，恢复条件不含 `:focus-within`）。
- 删掉三处说明小字：桌面中央副标题「积分与减免速记 · 达到 18 分高亮」、进化路线标题旁「原图展示 · 可滚动查看」、规则标题旁「共 3 页 · 可翻看」；功能、布局、样式参数、拖拽、计分逻辑均未动。
- 验证：`F:\ai\zhuoyou\.tmp\w004-r5-audit.mjs` 1440×900 与 390×844 连续 5 遍每遍 36/36（控件齐全、无小字残留、闲置透明度相等、操作恢复、三面板打开时不淡且功能正常、积分 +1、4 人卡不重叠、0 控制台报错），结果 `.tmp\w004-r5-audit.out.json`，截图 `.screenshots\w004-r5-audit\`。



## v1.2（2026-12-23 18:18）右上角闲置透明度再压到 0.3

- `.table.idle .corner-top-right{opacity:.3}`（原 0.55），左上返回键 0.55 不变；一碰 / 悬停 / 弹窗或面板打开恢复 1；其余未动。
- 验证：`.tmp\w004-r5-audit.mjs` 两档连续 5 遍每遍 36/36。



## v1.3（2026-12-23 18:32）设置面板重做 + 入口收拢 + 民间扩展

- 右上角只留一颗「设定」齿轮键；原面板里的球数字 / 球图片样式行全部删掉（`applyNumStyle()` 的默认值、`localStorage` 读取与 CSS 变量照旧生效，球外观未变；旧滑杆监听与 `saveNumStyle()` 删除）。
- 新面板四行（统一 `.set-row` 圆角行）：人数（2/3/4 金胶囊，原右上角人数胶囊搬进来）、规则书（`.set-entry` 入口行 + 金色箭头，点开原规则弹窗、翻页照旧）、进化路线（入口行同上）、民间扩展（开关 `#extToggle`，默认关）。
- 民间扩展开启后取消 18 分限制：`applyReached()` 里 `reached = !extUnlimited && score >= 18`，到 / 超 18 不再金色高亮、不再判定达标，计分 / 减免 / 拖拽照常；关掉开关立刻按 18 分口径恢复高亮。
- 未动：计分、五色减免、拖动换座、吸附点、球样式参数（CSS 变量与默认值）、闲置变淡。
- 验证：`.tmp\w004-r8-audit.mjs` 1440×900 与 390×844 连续 5 遍每遍 64/64（入口结构、面板四行顺序/等宽/不溢出、旧控件与旧文字清零、人数切 4 人不重叠、规则翻页、进化图加载、民间扩展开/关 18/19 分表现、球样式变量仍在、闲置 0.3、0 控制台报错）。



## v1.4（2026-12-23 18:52）音频收口 + 默认 4 人 + 开关文案

- 音频排查结论：本页没有循环音源——无 `setInterval`、无 `<audio>` / 音频文件、AudioContext 只在 `playTone` 里按需创建（只由加分 / 减分、点球、到 18 分三种点击路径触发），每个振荡器都在 `start + duration + 0.02` 停止（时长 0.03–0.16s）。但原实现没有离开页面 / 失焦时的统一静音与清理：AudioContext 创建后不关闭、球单击的 250ms 防抖定时器在离开后仍可能触发。已修：`activeTones` 记录每个振荡器 / 增益（`onended` 清理），`pendingBallTimers` 记录球防抖；`silenceAudio()` 立刻 stop + disconnect 全部振荡器、清掉所有待响定时器、`close()` AudioContext，挂在 `pagehide / beforeunload / blur / freeze` 与 `visibilitychange`（隐藏时）；`pageQuiet()` 在页面隐藏时禁止起音。再次点击按需新建 AudioContext，短促播一次即止。
- 默认人数 2 → 4：`setPlayerCount(4)` 且面板人数胶囊初始 4 亮；2 / 3 / 4 仍可切。
- 开关文案：「民间扩展」→「民间扩展（道馆玩法）」（可见文字与 aria-label），开关行为不变。
- 验证：`.tmp\w004-audio-audit.mjs` 两档连续 5 遍每遍 24/24（初始化 0 上下文 0 起音 0 循环定时器、点 + / 球 / 到 18 分短促后 active 归零、失焦立刻静音并清掉球防抖、响着时 pagehide 立刻全停、之后可恢复）；`.tmp\w004-r8-audit.mjs` 两档连续 5 遍每遍 68/68。


## v1.5（2026-12-24 23:33）界面接上宝可梦 UI 切图 + 音效改用项目现有 wav（已上线 commit 6188def）

- 触发：把宝可梦模块界面接上已切好的 UI 素材（优先用 `F:\ai\zhuoyou\ui\baokemeng` 下的图），并把该有的音效接进去；对应音效项目里找不到就停手报、不自造、不下载、不改音频文件；切图原像素 1:1、不缩放、保留透明底、不裁整块；页面既有文案 / 锚点 / 行高 / 尺寸 / 配色不许动。
- 画面改动（只动视觉层）：
  1. 桌面底图 `body::before`：`assets/splendor-pokemon/desk-background.png` → `ui/baokemeng/桌布.png`（`center/100% 100% no-repeat` 铺满、不裁桌布宝石边框；`body::after` 暗色遮罩与遮罩配色原样保留）。
  2. 积分 `− / +` 按钮 `.score-step`：去掉自绘圆角底与边框，改切图居中 `contain` 背景——减号 `ui/baokemeng/宝可梦UI图集切图_20261224/图集3_image2/10_红色圆形减号.png`、加号 `图集3_image2/11_绿色圆形加号.png`；尺寸 `calc(var(--card-w)*.128 × .145)`、字号 / 行高 / `aria-label` / 文本 `−` `+` 全保留（文字 `color:transparent` 仍在 DOM，悬停改 `filter:brightness(1.08)`，按下 `scale(.93)` 不变）。
  3. 设定面板 `.num-style` 外框：用 `图集1_image` 九宫格面板 8 片（角 23/25/29/31、边 24/30/26/28，`::before` `inset:-26px -26px -30px -30px`、角块 40×40 原像素、边块 `calc(100% - 80px)` 按可拉伸边界延展、`pointer-events:none`、`z-index:-1`、`isolation:isolate`）；面板本体宽 276px、内边距、四行文案与尺寸不变，外框不压控件；≤900 / ≤640 媒体查询同步外扩右边距（-22px / -19px）避免贴边裁切。
  4. 未替换：五色球仍是 `assets/splendor-pokemon/ball-{red,blue,black,pink,yellow}.png`——切图里 5 颗球是 红白 / 蓝 / 绿 / 紫 / 黄，与规则书五色（红精灵球 / 蓝超级球 / 黑高级球 / 粉治愈球 / 黄快速球）及球上数字配色不符，按「配色不许动」保留原球图。
  5. 补块：本次用到的 8 片面板 + 2 片圆形加减号在 `ui\baokemeng\宝可梦UI图集切图_20261224\` 的副本里齐全，**未从 `F:\ai\image editing\out\宝可梦UI图集切图_20261224\` 补任何块**（副本缺的 9 块 = 图集1 21/22/27、图集5 04、图集6 01/02/03/08/09 五球，本次均未引用）。
- 音效（三个 wav 原文件不改、未生成、未下载；实测参数：精灵球加 95ms / 峰值 0.5（−6.02 dBFS）、精灵球减 100ms / 0.5（−6.02 dBFS）、分数达标 190ms / 0.7（−3.10 dBFS））：
  1. 积分 `+` 按钮、单击球 +1 → `ui/baokemeng/精灵球加.wav`。
  2. 积分 `−` 按钮、双击球 −1 → `ui/baokemeng/精灵球减.wav`。
  3. 首次到 18 分 → `ui/baokemeng/分数达标.wav`（第 2 次跨 18 不重播，口径同前）。
  4. 实现：删掉原 Web Audio 振荡器合成（`playTone / ensureAudio / audioCtx / activeTones`），改 `new Audio(encodeURI(src))` 按需懒加载（初始化 0 音频对象 / 0 AudioContext / 0 wav 请求 / 0 循环定时器）；`playSfx(name)` 复用元素，`ended` 清活动表；`silenceAudio()` 改 `pause() + currentTime = 0`，仍挂 `pagehide / beforeunload / blur / freeze / visibilitychange`，并继续清 `pendingBallTimers`（失焦不暗加分、不补响）。
- 实测：
  1. 本地 `node F:\ai\zhuoyou\.tmp\w004-ui-audio-verify.mjs`（无头 Chrome `--mute-audio`，1440×900 / 1920×1080 各 20 项）**40/40 PASS**（`.tmp\w004-ui-audio-verify.json`）：初始化 0 音频 / 0 AudioContext / 0 wav 请求；五色球 5 张加载；`+ / −` 背景切图与文本；桌布已加载；面板 8 片全加载且 6 个控件 `elementFromPoint` 命中自己；点击 / 双击 / 达标的 wav 名与次数精确；第 2 次 18 分不重播；失焦清防抖 + 暂停在响音频；pagehide 暂停；静音后再点可响；锚点 / 文案 / 4 人默认 / 尺寸 / 无溢出 / 0 控制台报错 / 0 资源 404。
  2. `file://` 直开 `node .tmp\w004-file-probe.mjs`：五色球 naturalWidth 320 × 5、`body::before` 为 `桌布.png`、4 张卡、点 `−` 播 `精灵球减.wav`。
  3. 截图：本地 `.screenshots\w004-ui-r4\{main,panel,rule,evo}_{1440x900,1920x1080}.png`、`.screenshots\w004-ui-final\18_{1440x900,1920x1080}.png`；线上 `.screenshots\w004-ui-online\{main,panel,18}_{1440x900,1920x1080}.png`。
  4. 上线：commit `6188def`（`6188def5107d8346ef8754f30d7fc3fb6ed476b4`，2026-12-24 23:33:51 +0800，15 files +69/−66 = 页面 + 14 个引用素材，只 stage 这 15 个文件，未用 `git add -A` / `add .`），已 push `d50ed40..6188def`；Pages 23:35:32 轮询 15 个文件全部 200 且字节 = 提交 blob（页面 57,893 B、桌布 1,734,600 B 等）。
  5. 线上实测 `node .tmp\w004-ui-online.mjs`（直连 `https://cbw-sky.github.io/zhuoyou/`，两档各 18 项）**36/36 PASS**（`.tmp\w004-ui-online.json`）；线上 `pwa\precache.js` 仍 `20261224-04` 未动（U-277）。
- 未获用户「验收通过」，只写助手自检；`widget-splendor-pokemon.md` / `design-splendor-pokemon.md` 本节之外的文档改动未进本次提交（按任务只 stage 引用文件）。

## v1.6（2026-12-25 00:02）用户三点改：同色圆底加减键 + 玩家卡补九宫格边框 + 无背景数字切图（已上线 commit 7e4bc8d）

- 触发：用户令 ① 加减号不要红减绿加，用切图里不带字的纯色圆形当底 + 单独 +/− 符号拼成，同一玩家整列只用同一种颜色；② 把玩家卡和面板的边框一起套上切图那套边框，并在报告说明之前哪些位置没套、原因是什么；③ 页面数字换无背景那套（不要带背景的方形数字）；球不动。边界：文案 / 锚点 / 行高 / 配色体系不动；切图原样引用、透明底保留；只 stage 本次引用文件，禁 `add -A`；`precache` 与 `ZHUOYOU_VERSION` 不动；线上实测才准说上线；未获「验收通过」不许写。
- 改动（`F:\ai\zhuoyou\widgets\w-004-splendor-pokemon\design-splendor-pokemon.html`）：
  1. 加减键：`.score-step` 底图 `图集4_image3/05_红色圆形、06_蓝色圆形、08_绿色圆形、07_黄色圆形`（按 `data-pid` 对应玩家 1~4），上层 `10_米白减号 / 09_米白加号`；同一玩家 − / + 同色；不再引用 `图集3_image2/10_红色圆形减号 / 11_绿色圆形加号`。
  2. 边框：玩家卡 `.seat-card::before` 补 `图集1_image` 面板九宫格 8 片（角块 15px、可见带宽 11.25px 落在 18.1/12.1px 内边距带内，不压内容、不改卡片尺寸），设定面板九宫格外框保持原样。
  3. 数字：分数 / 球面减免 / 设定人数 2·3·4 / 规则书页码 1/3 统一换 `图集1_image/36~45_数字0~9.png` 无背景切图；原文本、输入框可编辑、aria 不变；18 分金色高亮用 `drop-shadow` 保留。
- 之前未套位置与原因（报告口径）：上一版只套了设定面板 `.num-style` 外框；玩家卡没套是因为九宫格切片可见带宽约 30px（角块 40×40 中 alpha>20 宽带 30px），而座位卡内边距只有 18.1px（下边仅 12.1px），直接套会压住「玩家 N」标题行与五色球列；且座位卡贴桌沿（1440×900 下底/顶距桌沿 0.5px），外扩 26~30px 会被 `.table{overflow:hidden}` 裁掉。本次改为把同一套 8 片按 15px 角块等比缩进内边距带（带宽 11.25px ≤ 12.1px），因此无需外扩、不压内容、不改版面。
- 补块：16 片新引用切图在 `ui\baokemeng\宝可梦UI图集切图_20261224\` 副本内齐全，**未从 out 补块**；切图文件原样引用未改、透明底保留（卡片边框因内边距物理限制按 15px 角块缩放显示，素材文件本身未改）。
- 实测：本地 `.tmp\w004-ui-r5-verify.mjs local` 两档 **56/56**（`.tmp\w004-ui-r5.json`）；线上 `online` 两档 **56/56**（`.tmp\w004-ui-r5-online.json`）；截图 `.screenshots\w004-ui-r5\`、`.screenshots\w004-ui-r5-online\` 各 8 张。上线：只 stage 页面 + 16 切图共 17 文件，commit `7e4bc8d`（17 files +118/−16，2026-12-25 00:02:51 +0800），push `70e0282..7e4bc8d`；Pages 00:04:02 轮询 17 文件 200 且字节 = blob；`pwa\precache.js` 未动（`20261224-04`）。
- 未获用户「验收通过」，只写助手自检。

## v1.7（2026-12-25 00:33）两处修：底图铺根层去旧层去遮罩 + 球音与加减键音分开（已上线 commit fc5c6e0）

- 触发：用户令 ① 底图残留（积分板下方还能看见上一套底图透出来）：把 `F:\ai\zhuoyou\ui\baokemeng\桌布.png` 铺到页面根层（`center/cover`），去掉旧底图所有引用，不许用加遮罩方式糊住，检查 body / 主容器 / 卡片各层；② 音效映射错（点精灵球与点加减键用同两个文件）：点精灵球用 `精灵球加.wav`（单击）/ `精灵球减.wav`（双击），加减分按钮恢复原本音效、不能再用这两个球音；不改音频文件本体只改引用。
- 改动（`F:\ai\zhuoyou\widgets\w-004-splendor-pokemon\design-splendor-pokemon.html`）：
  1. 删 `body::before` / `body::after`，`body` 根层 `background:#070a1a url("../../ui/baokemeng/桌布.png") center/cover no-repeat`；主容器 `.table` 与卡片 `.seat-card` 未改（仅渐变，无图片 url）。
  2. `SFX_FILES` 改 `ballPlus/ballMinus/reached`；`playBallSound` 单击→`精灵球加.wav`、双击→`精灵球减.wav`；`playScoreSound` 恢复 `ensureAudio/playTone` 双音（加分 760→1020 triangle、减分 540→400 triangle）；`playReachedSound` 仍 `分数达标.wav`；`silenceAudio` 同时停 `activeAudios` / `activeTones` 并关闭 `audioCtx`。
- 实测：本地 `.tmp\w004-r6-verify.mjs local` 两档 28/28；线上直连 `online` 两档 28/28（`.tmp\w004-r6-local.json` / `w004-r6-online.json`），覆盖初始化 0 音频 / 0 AudioContext / 0 wav 请求、单击球、双击球、加分、减分、到 18 分提示、底图各层与积分板下方截图；截图 `.screenshots\w004-r6\` / `.screenshots\w004-r6-online\` 各 10 张。
- 上线：只 stage 该 html 1 文件，commit `fc5c6e0d73f517266c902877e0303adc2c4aa17f`（1 file +61/−17，2026-12-25 00:33:48 +0800），push `a4f1898..fc5c6e0`；Pages 00:36:49 轮询已更新（页面 66,041 B / SHA256 `2D20C6905E934102A9FC88ABDAC4B189FED5FD68F2E89DD146F308B68D05F16E`，线上下载与本地一致）；`pwa\precache.js` 未动（`20261224-04`）。
- 未获用户确认，只写助手自检。

## v1.8（2026-12-25 00:59）视觉重做六件事：bg.png 四色切图卡底 + 同色系边框/方形加减键 + 装饰小件 + 去叠加框与毛玻璃 + 精灵球 saturate(0.9)（已上线 commit 3a8d90f）

- 触发：用户令六件事一起做——① 切 `F:\ai\zhuoyou\ui\baokemeng\ui\bg.png`（698,051 B，2026-12-25 00:26，SHA256 `CAB5CCEBCFA8EFF5F448D94DF51298AD850B676F43ED98A47B64E2D177907E89`）里红/蓝/黄/绿四色方块做玩家卡背景；② 玩家卡边框换对应颜色那套，卡背景与边框同色系、跟加减键玩家色一致；③ 加减键换 `图集3_image2` 方块底、底色跟玩家走、圆底不再用；④ 用 `宝可梦UI图集切图_20261224` 装饰小件点缀桌面，别堆满、别挡控件；⑤ 去掉 `.table` 半透明圆角叠加框直接露桌布，`.table` 与 `.seat-card` 的半透明渐变和 `backdrop-filter` 一并换切图边框方案；⑥ 所有精灵球显示 `filter: saturate(0.9)`、不改 PNG。边界：文案 / 锚点 / 人数档位 / 计分规则 / 18 分口径 / 加减键尺寸与 aria-label / 球显示尺寸与位置不动，不新增按钮或 logo；只 stage 本次引用文件、禁 `git add -A`、`precache` 与 `ZHUOYOU_VERSION` 不动。
- skill 与配色依据：S-010 design-taste-frontend 定方向——颜色取自材料（桌布中心采样 `#39515d`、四色方块中心采样 红 `#b95e53` / 蓝 `#618da6` / 绿 `#82b7ad` / 黄 `#b98740`），像素风一套语言，装饰克制；S-011 impeccable（Operate 模式 + `reference/craft-floor.md`）定方法——去掉装饰性毛玻璃与左竖条、对比度按大字号 ≥3:1 校验（浅奶油字在绿底仅 2.10:1、黄底 2.96:1 不达标，改墨色 `#241a14`：红 3.88 / 蓝 4.76 / 绿 7.56 / 黄 5.36，全部 ≥3:1），状态保留 hover/active/dragging/18 分高亮；S-003 Ponytail 只改 CSS 与 6 张装饰 `<img>`、不动 JS 逻辑/DOM 结构；S-001 i-have-adhd 组织回复；S-006 Humanizer 去 AI 腔。`impeccable context` 引擎因下载被网络重置未跑，按 skill 回退口径改读项目 `design-splendor-pokemon.md` 与 `reference/craft-floor.md`。
- 改动（`F:\ai\zhuoyou\widgets\w-004-splendor-pokemon\design-splendor-pokemon.html`，19 文件 +81/−77）：
  1. 新切图 `ui\baokemeng\宝可梦UI图集切图_20261225\bg_{红色,蓝色,绿色,黄色}卡片底.png`（bg.png 原像素 1:1 裁切，未缩放未重绘；源图 SHA256 前后一致）；`.seat-card::after` 用 `border-image: var(--pc-bg) 38 fill / 20px / 0 stretch` 九宫格铺满，删卡底渐变与 `backdrop-filter`。
  2. 玩家卡边框 `.seat-card::before` 改 `图集4_image3` 对应色像素方框（红 `12_红色方框` / 蓝 `14_蓝色方框` / 黄 `16_黄色方框` / 绿 `18_绿色方框`），`border-image: var(--pc-frame) 30 / 14px / 0 stretch` 叠在内边距带；玩家名与圆点改墨色 `#241a14`（圆点加奶油描边）保对比度。
  3. 加减键 `.score-step` 底图换 `图集3_image2` 同色方形按钮_A（红 `02` / 蓝 `01` / 绿 `03` / 黄 `04`），符号仍 `图集4_image3/09_米白加号` `10_米白减号`；删除 `图集4_image3/05~08` 圆形规则；按钮尺寸 / aria-label / 文本不变。
  4. 桌面装饰 `.desk-deco` 六件（`图集5_1/05_白色四角星` `19_小黄花` `22_红色蘑菇`、`图集6_2/16_金色双星闪光` `10_草丛_大` `13_绿芽`），只落四角，`pointer-events:none`、`z-index:2`、≤900px 隐藏；实测不压卡片 / 角落控件 / 中央标题。
  5. `.table` 删圆角 / 渐变 / 边框 / 阴影 / `backdrop-filter`，只留定位与 `overflow:hidden`，直接露出 `桌布.png`；18 分高亮改金色外环 + 外发光 + 边框提亮（卡底不再加渐变）。
  6. `.ball-art img` 计算 filter 追加 `saturate(0.9)`，PNG 原文件未改。
- 实测：`.tmp\w004-visual-verify.mjs local` 两档 **40/40 PASS**（`.tmp\w004-visual-local.json`）、`online` 直连 **38/38 PASS**（`.tmp\w004-visual-online.json`）；覆盖叠加框/玻璃层移除、四色卡底与同色边框/方形按钮断言、21 项图片加载、装饰 6 件不压控件、20 张球图 filter 含 `saturate(0.9)`、与 fc5c6e0 基线逐项几何对比 296 项（球/卡/加减键/积分尺寸与卡内位置 0 偏差）、4 人布局无重叠无出界、单击球 / 双击球 / 加分 / 减分 / 18 分提示与不重播 / 面板开关 / 2·3·4 档位、文案锚点 aria 未动、0 控制台报错 0 404；截图 `.screenshots\w004-visual\` 与 `w004-visual-online\` 各 8 张（整体 / 积分板 2x 特写 / 面板 / 18 分，两档）。
- 上线：只 stage 页面 + 4 张 bg 切图 + 图集3 方形按钮 4 + 图集4 方框 4 + 装饰 6 共 19 文件（禁 `git add -A`，`precache` / 版本号 / 两份 md 未入提交），commit `3a8d90f5f043ba9fe8579e5a5894a26efbdf419c`（父 `cea0929`，2026-12-25 00:59:02 +0800）；origin/main = 3a8d90f；`.tmp\w004-visual-pages-poll.py` 01:00:50 轮询 19 文件 200 且 SHA256 = 本地/提交（页面 66,729 B / SHA256 `39A4B554E38AB28A441F9B5C647CD7144D77467DDEC90A737D784E197BDFC86B`）。
- 未获用户「验收通过」，只写助手自检。


## W-004 宝可梦页球图成像参数三条（2026-12-25 01:19 · commit 49c1442）

- 触发：跨会话任务令改球图成像参数三条——① 去 `blur(1.5px)`（`numStyle` 默认 `imgBlur:1.5` 拼出）改 0，页面上球图不能有 blur；② 基础亮度抬 4%，常态加 `brightness(1.04)`；③ 悬停 `.ball-art` 的 `brightness(1.08)` 改 `brightness(1.04)`，与常态叠加约 +8.16%；不许动 `opacity 0.74`、`mix-blend-mode overlay`、`drop-shadow(0 4px 9px #566070)`、`saturate(0.9)`、球图尺寸与位置、加减键与其它样式。
- 改动（`F:\ai\zhuoyou\widgets\w-004-splendor-pokemon\design-splendor-pokemon.html`，66,729 B → 66,714 B，1 file +4 −4）：`.ball-art img` filter 前加 `brightness(1.04)`；`.ball-art:hover` `brightness(1.08)` → `brightness(1.04)`；`imgBlur:1.5` → `0` 且读档强制 `0`。
- 实测：`.tmp\w004-ballimg-verify.mjs` 本地两档 **33/33 PASS**（`.tmp\w004-ballimg-local.json`）、线上直连两档 **27/27 PASS**（`.tmp\w004-ballimg-online.json`），0 报错 0 404；覆盖无 blur、常态含 1.04、悬停 `.ball-art`=1.04 叠加 1.0816、opacity 0.74 / blend overlay 未变、球尺寸位置与 `git show HEAD:` 基线 0 偏差；截图 `.screenshots\w004-ballimg\` 与 `w004-ballimg-online\`（默认态 + 悬停态，两档）。
- 上线：只 stage 页面 1 文件（禁 `git add -A`，`precache` / 版本号 / 他人未提交改动未入提交），commit `49c1442d5ff0c691adfc96c1c7067bb2c6036066`（父 `1c81f59`，2026-12-25 01:11:09 +0800）；`.tmp\w004-ballimg-pages-poll.py` 01:18:46 轮询 200 且 SHA256 `F35937E1FE78D990…` = 本地（66,714 B）。
- 未获用户「验收通过」，只写助手自检。

## W-004 宝可梦页三处修：加减键符号居中 + 悬停去圆角叠加框 + 玩家名/设定面板配色（2026-12-25 02:04 · commit 9aefe1b）

- 触发：跨会话任务令三件事——① `图集3_image2` 方形按钮底上的米白加/减号视觉居中；② 鼠标悬停玩家卡去掉残留圆角半透明框，悬停只保留该有的变化、不许圆角叠加层；③ 玩家名与卡片同色系但对比度 ≥4.5:1、设定面板背景同改、面板保持直角不用圆角半透明框；配色问 skill。边界：锚点 / 尺寸口径 / 既有文案 / 计分与音效 / 球图参数 / 桌布底图不动；只 stage 本文件与必要图片；`precache` 与 `ZHUOYOU_VERSION` 不动。
- 改动（`F:\ai\zhuoyou\widgets\w-004-splendor-pokemon\design-splendor-pokemon.html`，1 file +20 −17，67,463 B / SHA256 `318CF27F2EBDA227C5F78A37AA92F1015DA7FE06FBAE15FFB4A755B5400F3600`）：
  1. `.score-step` 背景长属性化 + `background-color:transparent`；四色按 `alpha≥250` 主体包围盒中心加 `--sym-dx/--sym-dy`（红 `-.00201/-.00482`、蓝 `-.00238/-.00556`、绿 `-.00238/-.00482`、黄 `-.00240/-.00411` × 卡宽），符号墨迹中心对齐按钮主体中心。
  2. `.seat-card` `border-radius:0`、删悬停 `box-shadow`；悬停前后卡与伪元素 computed 无圆角/无叠加背景，按钮与精灵球悬停提亮保留。
  3. `.p-name` 按 `data-pid` 取卡底同色相深色墨 `#0c0101 / #0d181e / #142e29 / #1e1406`；实心字形对实际卡底最低对比度 4.63 / 4.92 / 6.42 / 5.63，OKLCH 色相差 3.6° / 5.2° / 1.3° / 1.2°；18 分态保留同色名字与金色光晕。卡底九宫格 slice `38→42` 去拉伸内阴影暗边。
  4. `.num-style` 直角、实色 `#282f48`（取自九宫格边框深蓝描边）、1px 同色占位边、删 `backdrop-filter`；面板内文字对比度 5.63~9.40。
- 实测：`.tmp\w004-r9-verify.mjs` + `.tmp\w004-r9-pixels.py` 本地两档 77/77、线上直连 69/69；符号偏差 1440 最大 0.25/0.417px、1920 最大 0.667/0.833px；4 人（页面上限 4 人，2/3/4 档）无重叠无出界；文案/锚点/球图/桌布/几何与 HEAD 基线一致；0 报错。截图 `.screenshots\w004-r9\` 与 `w004-r9-online\`。
- 上线：只 stage 页面 1 文件，commit `9aefe1b0e91016cf0644dfd693c9592e0273cd2b`（父 `bf940b9`，2026-12-25 02:04:06 +0800），push `bf940b9..9aefe1b`；Pages 02:05:12 字节 / SHA256 = 提交 blob。
- 未获用户「验收通过」，只写助手自检。


## v1.9（2026-12-25 02:56）`.table` 半透明底色层加回（已上线 commit 274b9d1）

- 触发：跨会话任务令「把桌面后面那层半透明底色加回来」，只动 `.table` 大底，玩家卡 `.seat-card` 一个字不动；约束直角 `border-radius:0`、不许 `clip-path` 切圆、不许毛玻璃、按桌布底图取色一个颜色贯穿、卡内文字实际像素对比度 ≥4.5:1、只 stage 本文件、`precache` 与 `ZHUOYOU_VERSION` 不动。
- 改动（`F:\ai\zhuoyou\widgets\w-004-splendor-pokemon\design-splendor-pokemon.html`，1 file +7 −0，67,882 B / SHA256 `F011EFA2AB82C0FF1818D5CFD6B581E05D56EC7E424E5B6EABF124D2151EDB0E`）：`.table` 加 `border-radius:0`、`background:rgba(19,41,54,.6)`（取自桌布中央区中位色 `#374e5c` 同色相 OKLCH 压深一档，单色无渐变）、`box-shadow`（外投影 + 1px inset 描边 + 顶部高光，不占布局），无 `backdrop-filter` / `clip-path`；玩家卡与卡内文字 / 尺寸 / 位置 / 配色、桌布底图、锚点、文案、加减键、球图参数、设定面板配色一行未动。
- 实测：`.tmp\w004-r10-verify.mjs` + `.tmp\w004-r10-pixels.py` 本地两档 105/105、线上直连两档 81/81；`.table` computed 逐项断言通过、rect 与 `9aefe1b` 0 偏差；玩家卡与卡内文字 / 加减键 / 球计算样式与几何与 `9aefe1b` 逐项一致；2/3/4 人无重叠无出界；玩家名实心字形最低对比 4.63 / 4.92 / 6.42 / 5.63（改前改后一致），中央标题 7.17 / 7.16（改前 5.11 / 5.12）；底色像素实测 = 0.6×面板色 + 0.4×改前像素，左上角 3px 已是叠加色；0 报错。截图 `.screenshots\w004-r10\` 与 `w004-r10-online\`。
- 上线：只 stage 页面 1 文件，commit `274b9d157e92a28d949d108ac0d535bac256af9a`（父 `9aefe1b`，2026-12-25 02:52:04 +0800），push `9aefe1b..274b9d1`；Pages 02:53:43 字节 / SHA256 = 提交 blob。
- 未获用户「验收通过」，只写助手自检。
