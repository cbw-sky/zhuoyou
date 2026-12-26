# 桌游小工具 · 项目 Wiki

> 项目地基。所有名词、命名、踩坑、偏好以本目录为准；与本目录冲突的临时约定一律作废。

## 项目定位

手机端线下桌游辅助小工具集合：一个统一外壳 + 若干独立小工具，每个小工具解决一个具体玩法、计算或记录场景。

**工具定位（全篇前置约束）**：它是线下桌游的辅助台，不是电子棋盘。玩家围桌玩实体牌；屏幕只做三件事——按流程提醒下一步动作、播报主持该说的话、记录并播报公开结果（第几轮、谁当队长、任务成败、比分、终局）。它看不到桌上的牌，也不知道谁手上是什么，不替玩家发牌、选牌、算牌，不把私密信息上屏。任何设计决定与这段冲突，以这段为准。

- 平台：**电脑浏览器为主**（面向桌面、鼠标点击；不做手机优先）
- 视觉：暖奶油纸感、柔和圆角、马卡龙强调色（以根目录 `ui-style-reference.jpg` 为准）
- 组织方式：**一个小工具 = 一个独立对话框**，只在该对话框内讨论与产出，不与其他小工具混谈

## 目录导航

| 文档 | 内容 | 状态 |
| --- | --- | --- |
| [glossary.md](./glossary.md) | 项目中各名词的解释 | 生效 |
| [naming.md](./naming.md) | 文件、目录、编号、会话的命名方案 | **LOCKED v1.0** |
| [pitfalls.md](./pitfalls.md) | 踩坑归档与预防检查项 | 生效（当前为空） |
| [preferences.md](./preferences.md) | 用户长期偏好与协作约定 | 生效 |
| [design-shell.md](../design/design-shell.md) | 外壳（启动页）：入口卡片、跳转、响应式 | 生效 |

## 小工具登记表

编号只增不减，删除的编号作废、不复用。每新开一个小工具对话框，先在此登记。

| ID | 名称 | 一句话职责 | 状态 | 文档 | 对话框 |
| --- | --- | --- | --- | --- | --- |
| W-001 | 回合倒计时 | 线下桌游每位玩家的回合倒计时，支持“每轮倒计时”与“玩家总剩余时间”两种模式 | 设计稿确认中 | [widget-turn-timer.md](../widgets/w-001-turn-timer/widget-turn-timer.md) | W-001 回合倒计时 |
| W-002 | 随机起始玩家 | 整屏按压版 v3.0：不再有设置抽屉，只留左上返回 + 右上人数按钮（显示当前人数，点开 2–8 选择、选完收起）；2–8 人统一同时按住；中央按「请把手指放到屏幕上 → k/N → 请在心中默数到 X 秒，X 秒时松手 + 小字 准备→开始 → 只留一行大字本轮目标 X 秒 → 揭晓」切换；进行中不显示任何计时；全部松手后按差值揭晓，只显示编号，并列只让并列玩家加赛；视觉继续用 `背景1` 与 `背景数字` 切图 | 可交互整屏按压版 v3.0 | [widget-start-player.md](../widgets/w-002-start-player/widget-start-player.md) | W-002 随机起始玩家 |
| W-003 | 掷骰子 | 全屏掷骰：默认 1 人，右上设置调人数 1～8 与面数 D4～D20；单击一颗只重掷该颗、双击全部重掷，多人按 W-001 八色上色；v2.4 起音效播 `ui\dice_roll_card_game.wav` 并与落定对齐 1796.5ms、D6 骰面接用户 1～6 贴图（缺图回退默认样式）；v2.5 音效按感知响度对齐主持台 click.wav（GainNode 0.25→0.6 + -1 dBFS 安全限幅） | 可交互 v2.5 | [widget-dice-roller.md](../widgets/w-003-dice-roller/widget-dice-roller.md) | W-003 掷骰子 |
| W-004 | 璀璨宝石宝可梦 | 2–4 人积分与 18 分高亮、五色精灵球永久图标减免速记、12 点桌边座位拖动/交换/连编、规则图与进化路线原图查看 | 可交互 v1.0 | [widget-splendor-pokemon.md](../widgets/w-004-splendor-pokemon/widget-splendor-pokemon.md) | W-004 璀璨宝石宝可梦 |
| W-005 | 日麻牌局助手 | 手机可用的日麻线下牌局记录：三麻/四麻、d20 定庄、掷骰与王牌引导、拍照识别手牌、日麻算分、立直/流局与结算动画 | 开发中 | [widget-riichi-score.md](../widgets/w-005-riichi-score/widget-riichi-score.md) | W-005 日麻牌局助手 |
| W-006 | 计分器 | 2–6 人通用计分：每人从 0 开始，点一下按**全场唯一一份**步长加分（默认 +1，可选 10/50/100/1000 或自定义，改一次全场生效、座位不单独设），可选「到分高亮」（默认留空，留空则任何分数都不亮），桌边 12 点座位拖动换座 | 可交互 v1.1 | [widget-score-counter.md](../widgets/w-006-score-counter/widget-score-counter.md) | W-006 计分器 |
| W-007 | 主持台 | 需要主持人念词的线下桌游选词台：选游戏 → 选板子（角色表版本）→ 选人数 → 勾可选角色 → 实时校验好坏人头/必选角色/可选位 → 播对应配置的主持词视频；数据全在 `data/host-podium-data.js`，加游戏不改页面（阿瓦隆2 走全套，瞎掰王只播视频） | 可交互 v1.0（未上线） | [widget-host-podium.md](../widgets/w-007-host-podium/widget-host-podium.md) | W-007 主持台 |
| W-008 | 转指针 | 开局随机选一位玩家：整页只有左上返回键（ui/sliced/常用/btn_03_arrow_left_green.png 切图，48/44px）+ 表盘 + 指针（`ui/sliced/yuan/yuan_05_circle_refresh_mint.png`、`ui/sliced/指针.png`）；底色 `ui/sliced/背景2.png` 单独一层 `blur(15px)` + 30% 压暗；点表盘/指针即顺时针转 4–5 圈缓停，指针 0.696 倍盘径带 1.5px 米白细描边；转动有「哒」声、停针有铃声（Web Audio 合成，零外部资源）；无人数、无座位号、无结果区、无开始键 | 可交互 v3.2（已上线，含转动/停针音效，未加入启动页入口） | [widget-pointer-spinner.md](../widgets/w-008-pointer-spinner/widget-pointer-spinner.md) | W-008 转指针 |
| W-009 | 说明书 | 每款桌游按统一九段模板（介绍五段 + 流程四段）纯文本记录规则：开局前速览、游玩中问答；规则正文由用户自己录入存 localStorage，不预置编造内容，未录入显示「未记录」；问答未填 DeepSeek Key 只查本地条目，填了走 DeepSeek（系统提示只写规则助手+边界，本局实况含人数/阵营配比/本局启用角色，不联网搜索）；讲解员用 Web Speech API 本地按九段朗读（暂停/停止/两档音色/两档语速）；页面用启动页通用 `ui\sliced\` 切图，启动页第 9 张入口用 `ui\sliced\icon\说明书.png` | 可交互 v1.1（阿瓦隆2 九段已填 + 讲解员，已上线） | [widget-manual.md](../widgets/w-009-manual/widget-manual.md) | W-009 说明书 |

## 新小工具标准流程

1. 新开一个独立对话框，标题按 `W-NNN 名称` 命名。
2. 在上方登记表登记 ID、名称、slug。
3. 建目录 `widgets/w-nnn-<slug>/`，主文档 `widget-<slug>.md`。
4. 需要时另写 `design-<slug>.md`（界面/交互）与 `spec-<slug>.md`（需求与验收）。
5. 过程中出现错误 → 记入 [pitfalls.md](./pitfalls.md)；出现新名词 → 记入 [glossary.md](./glossary.md)。

## 规划中的目录结构

```text
zhuoyou/
├── wiki/                 # 本目录：项目规则与档案
├── widgets/              # 每个小工具一个目录
│   └── w-001-<slug>/
├── design/               # 跨小工具的全局设计（外壳、设计令牌）
├── assets/               # 图标、截图等资源
└── src/                  # 代码（技术栈确定后创建）
```

## Wiki 维护规则

1. 四份核心文档职责单一，不互相复制内容；名词只在 glossary 定义一次。
2. 命名方案已锁定为 LOCKED v1.0；确需改名时先修订方案升版本，再批量改文件。
3. 踩坑当天登记，相关任务开工前先查 pitfalls。
4. 偏好变化时更新 preferences，而不是只在对话里口头约定。

## 文档状态

- 命名方案 [naming.md](./naming.md) 已于 2026-11-28 锁定为 **LOCKED v1.0**，之后所有文件按此命名。

## 版本记录

### V-20261211-01（2026-12-11 16:40）W-005 识别管线改造在途停工交接

- 交接文档：`F:\ai\zhuoyou\widgets\w-005-riichi-score\交接_W-005识别管线_v1_20261211.md`（v1，本项目首次交接，按总 WIKI《交接规则》七段固定格式）。
- 本轮已改并自测：标注页手工框选（画框 / 调整 / 只标 / 撤销 / 清空 / 删除这张图 / 导出带 `src` 与 `deleted`）；标注页默认朝向改取识别实际用的旋转角（修掉「框位置全错」）；四个评估脚本支持 `deleted` 剔除；识别层杠判定（明 / 暗 / 加）与 `calledTile`；`zoneLayout` 四段分区重写；赤 5 归一成普通 5 + 算分侧「按赤 5 计」开关（默认关）；模型可切换（nano / small，默认 small）。
- 在途未完成 12 条：small 权重接入（权重未下完）、红 5 归一回归、四段分区回归、拍照取景框、暗杠「背 明 明 背」建模、牌背 / 白板消歧、红 5 串色复核、重叠框去重、横置牌旋转通道、倒立牌逐张 0/180、评估口径 GT 归一、标注页四段调整。
- 卡点：赤 5 实拍样本不足（可验收样本仅 1 处）；用户手工标注仍在浏览器 localStorage，未导出到 `samples/annotations.json`；识别验收线 95 分待拍板；small 权重下载网络约 17KB/s。
- 未动：算分规则、外壳设计、其它小工具（W-001~W-004）。

### V-20261214-02（2026-12-14 03:35）W-005 发布用单文件版（46 槽贴图内嵌，file:// 直开）

- 起因：用户要发布/分享 `http://127.0.0.1:8770/widgets/w-005-riichi-score/design-riichi-score.html`，发布流程报 `dynamic target port not allowed`（回环地址 + 动态端口被拒）。
- 产物：`F:\ai\zhuoyou\widgets\w-005-riichi-score\design-riichi-score_standalone_20261214.html`（12.08 MB）。以 `design-riichi-score.html` 为底，内联 `ui-layout.json` 平板档 46 槽（1194×834，px→百分比）、46 槽贴图（去重 35 张 dataURL）、字体 / 桌布 / 分数条 / 牌背 / 数字位图 / 四家场风 / 骰子库 CSS+JS。
- 改造：`window.__RIICHI_STANDALONE__` 开启单文件模式；`ensureLayout()` 直接套 `STANDALONE_LAYOUT`（保留 name/group/rot/z/hidden，与编辑器读文件同口径）；`loadEditorLayout()`、`watchLayout()` 首行返回，`file://` 下零请求；运行时拼接图片统一走 `A()` 查内嵌表；构建标记 `build 2026-12-14-standalone`。
- 验收：1194×834 / 1920×1080 两档 `file://` 直开，外部请求 0、加载失败 0、控制台错误 0；`LAYOUT.order` 46 槽，牌桌 `[data-slot]` 45（ALL LAST 按设计隐藏），逐槽可视内容 wall 4 / 贴图 25 / 底板 8 / 立直棒 4，其余 4 个为状态位（骰子区、局名/本场与 `kyoku` 别名，开门后显示）；四面牌山 17 幢、下正立 / 上 180° 倒立 / 左右侧躺竖排。
- 证据：`F:\ai\zhuoyou\.screenshots\w005_standalone_1194x834_20261214.png`、`w005_standalone_1920x1080_20261214.png`；脚本 `F:\ai\zhuoyou\.tmp\w005\build-standalone.js`、`F:\ai\zhuoyou\.tmp\w005\verify-standalone.js`。
- 新增：项目踩坑 PIT-0014；总偏好 U-182（发布/分享前先出能脱离本地服务的单文件版）、总踩坑 P-037。
- 未动：源页 `design-riichi-score.html`、`ui-layout.json`、`F:\ai\zhuoyou\麻将参考\ui\ui-layout (2).json`（只读基准）。

### V-20261214-03（2026-12-14 03:48）W-005 交接文档 v3（全仓重核）

- 交接文档：`F:\ai\zhuoyou\widgets\w-005-riichi-score\交接_W-005日麻牌局助手_v3_20261214.md`（按总 WIKI《交接规则》七段固定格式；v2 `交接_W-005日麻牌局助手_v2_20261212.md` 与 v1 `交接_W-005识别管线_v1_20261211.md` 原样保留）。
- 重核现状：牌桌页 `design-riichi-score.html` 205,920 B / 3,709 行 / build `2026-12-14-0240`；编辑器 `ui-editor.html` 217,468 B / 4,180 行 / build `2026-12-14-0259`；布局 `ui-layout.json` 98,069 B / `version:4`（平板 46 槽、其余三档各 43 槽）；单文件版 12,667,811 B / build `2026-12-14-standalone`；服务 `serve.js` 7,618 B、`start-serve.cmd` 219 B（8770 起自动回退到 8785）。
- 文档覆盖：当前进度、关键文件用途、启动方式、平板 1194×834 布局模型、四面牌山参数（397,627 / 397,167 / 347,217 / 807,217，400×40 / 40×400，角度 0/180/90/270，桌心 597,417、中心距 230、每面 17 幢）、编辑器能力、单文件版用途。
- 待拍板 5 件：`kyoku` 重复槽删不删、立直棒素材换不换、局名与本场是否开局即显示、三麻版面做不做、发布怎么走（登录态影响）。
- 已关闭 4 条：`@font-face` 已接 `FZHT.ttf`；牌山实体刻度已做；定庄方式已定型（d20 定庄 + 两颗六面骰开门）；三麻王牌 18 幢口径已明确。
- 未动：源页、编辑器、`ui-layout.json`、单文件版、`F:\ai\zhuoyou\麻将参考\ui\ui-layout (2).json` 均一行未改；未 commit / 未 clean / 未 restore。

### V-20261214-04（2026-12-14 16:14）W-005 开局定风转盘真的转起来 + 骰子点数放大 + 单文件版重建

- 用户口径：「一是指针不转，要让它正常转起来；二是骰子上面那些黑色的点太小，要放大到看得清」；改完单文件版和牌桌页表现要一致。
- 转盘（`spinDealWheel()`，`F:\ai\zhuoyou\widgets\w-005-riichi-score\design-riichi-score.html` L1196-1217）：根因是 `#wheelDisc` 由 `innerHTML` 新建、同一任务里才写 `transition` + 终点 `rotate()`，元素没有「改动前的计算样式」，过渡不触发，直接跳终点。改为生成时带 `transform:rotate(0deg)`（L1159）、脚本里先 `transition:none` + `rotate(0deg)` → 读 `offsetWidth` 强制布局 → `requestAnimationFrame` 里写 `transition:transform 2.7s cubic-bezier(.12,.86,.05,1)` 与 `rotate(360*6+(360-center))deg`。
- 骰子点数：`.die span` 直径 `21%` → `56%`（相对 1/3 单元格），实测点数由 **7.9 px → 21.1 px**（骰面 115×115，约骰面 18%），1~6 各面截图可辨。
- 实测证据：`?stage=1194x834` 下动画中段每 300 ms 采样 `getComputedStyle(#wheelDisc).transform`——修前 T0~T2700 恒为 `matrix(0.707107,-0.707107,0.707107,0.707107,0,0)`（≡315°）；修后 T0 为恒等矩阵 → T300 `matrix(0.727913,0.685669,…)` → T600/T1200/T1500/T2100 逐帧变化，2.8 s 停在结果扇区且指针正对赢家（截图 `F:\ai\zhuoyou\.tmp\w005\crop_wheel_fix1.png` 旋转中段、`crop_wheel_end.png` 玩家4 定格）。
- 单文件版：`F:\ai\zhuoyou\widgets\w-005-riichi-score\design-riichi-score_standalone_20261214.html` 由 `F:\ai\zhuoyou\.tmp\w005\build-standalone.js` 重跑生成（12,668,250 B / 12.08 MB，build `2026-12-14-standalone-1612`；旧版先备份到 `F:\ai\zhuoyou\.tmp\w005\standalone_backup_20261214-1615.html`）。`file://` 直开 1194×834 与 1920×1080 两档：外部请求 0、加载失败 0、控制台错误 0、异常 0，`LAYOUT.order` 46 槽、`badImgs` 0；同一探针在单文件版上转盘逐帧旋转、点数 21.1 px，与牌桌页一致。
- 构建号：源页 `build 2026-12-14-1612`（原 `2026-12-14-0240`），单文件版 `2026-12-14-standalone-1612`。
- 未动：`F:\ai\zhuoyou\麻将参考\ui\ui-layout (2).json`（只读基准）、`ui-layout.json`、`ui-editor.html`、`F:\ai\zhuoyou\design\design-shell.html`；未 commit / 未 clean / 未 restore。
- 新增：项目踩坑 PIT-0016、总踩坑 P-038、总偏好 U-183。
- 更正（2026-12-14 04:02）：§1.1 / §1.3 的 `F:\ai\zhuoyou\麻将参考` 体量按 04:00 实测改写为 97 个文件 / 52.9 MB（根 31 张 PNG、`ui\` 66 个文件），并补历史注记：删除前 `ui\blender\chajian` 为 Blender 插件与资产库，87,445 MB / 77,087 个文件（含 24,268 MB `.qkdownloading` 残档、`asset.zip` 14,256 MB、`EasyEnv.zip` 6,024 MB），用户已自行删除，全仓由 88,766 MB 降到 2,434.4 MB / 33,885 个文件（2026-12-14 04:00 实测）。新增项目踩坑 PIT-0015（体积数字必须带测量时间点）。

### V-20261214-05（2026-12-14 17:03）W-005 牌山开局指示按日麻规则重算 + 记分分页 + 桌布/名牌/立直字牌

- 用户口径：①「开局掷骰后牌山开局位置指示是错的」；②「中间东一场/本场不需要背景；桌布换成 `F:\ai\zhuoyou\麻将参考\ui\建房背景.png`」；③「手动算分页面要能选择胡的是哪张牌」；④「只要有一家分数到负分，游戏直接结束」；⑤「玩家1/2/3/4 座位上方那行字根本看不清」；⑥「立直提示光效太淡，要更明显」+ 在中央场风块四边内凹处放 `F:\ai\zhuoyou\麻将参考\ui\立直2.png`（按座次旋转、仅立直显示）；⑦「胡牌方式与胡牌条件各自做成单独一页，不要堆在同一屏」，页面背景 `结算背景.png`、选中按钮 `建房选中.png`、未选中 `建房未选中.png`、确认按钮 `确定.png`。
- 牌山（`F:\ai\zhuoyou\widgets\w-005-riichi-score\design-riichi-score.html`）：新增 `wallRing() / wallIndex() / ringOffset()`，四面接成一圈按行牌方向编号（下 左→右 0..16、右 下→上 17..33、上 右→左 34..50、左 上→下 51..67，三麻每面 18 幢）；断点＝右手端−(出目−1)；王牌＝断点起逆时针 7 幢（前 4 幢宝牌指示牌、后 3 幢杠牌堆）、起始牌堆＝断点顺时针 4 幢，全部用环上偏移判定，可跨角。`wallInner()` 不再只在「开门那面」下判定，另三面也按同一条偏移上色。
- 桌面：桌布默认换 `felt_room.png`（`建房背景.png` 副本，`FELTS` 加 `room` 项、存量键改 `w005.feltv2` 避免旧绿桌布压住）；局名/本场去掉 `gen-round.png`、`gen-honba.png` 底图只剩文字；名牌加 `position:relative;z-index:2` + 亮字深描边（根因：绝对定位 `.texfill` 盖在静态文字上，见 PIT-0018）。
- 立直：`.stick-baked.on` 改三层金色外发光 + 1.15s 呼吸脉冲；`ui-layout.json` 新增 4 槽 `riichi_sign_b/r/t/l`（`F:\ai\zhuoyou\assets\riichi-score\ui\user\live\riichi-sign.png`，150×54 / 54×150，rot 0/270/180/90，z 26~29），`slotContent()` 增加「立直牌」分支，只在该家 `riichi` 时输出带流光动画的 `<img>`。
- 记分弹窗：拆成 4 页（①手牌 ②和牌方式 ③条件 ④算分），`draft.page` + `SCORE_PAGES` / `scoreStep()` 控制，底部「上一步 / 下一步」走 `建房未选中/选中` 底图，末页用 `确定.png` 触发 `confirmScore()`；弹窗整块套 `结算背景.png`（`.sheet.score-sheet`），输入框/结果区/牌库补深色态。手动番符模式新增「和的是哪张牌」牌库（`pickWinTile()`，`syncWinIndex()` 不再在无手牌时清掉它），和牌张同时写进弹窗抬头与牌局记录。
- 终局：新增 `bustedSeats()` / `finishByBust()`；荣和与流局两处结算后都先判「任一家分数 < 0」，是则不推进局数、直接出最终顺位（供托按规矩归第一名），`S.finishNote` 写明「某某 分数低于 0（被飞）」，结束页副标题显示该行。
- 布局：`F:\ai\zhuoyou\widgets\w-005-riichi-score\ui-layout.json` 平板档 46 → 50 槽（新增 4 个立直字牌位），其余三档未动；只读基准 `F:\ai\zhuoyou\麻将参考\ui\ui-layout (2).json` 一行未改。
- 实测验收：`verify-wall.js` 5 组（庄3点4 / 庄0点6 / 庄0点9 / 庄1点7 / 庄2点11）全部 PASS（dead 7 / start 4 / brk 1 / kan 3 与物理位置反推一致）；`verify-ui.js` 四页截图 + 手动番符选 3筒（抬头显示「和牌张 3筒」）+ 被飞终局；单文件版 `file://` 直开 49 个槽位可见、68 张牌、桌布 dataURL、立直字牌与四页弹窗一致。
- 产物：源页 `design-riichi-score.html` 218,790 B / 3,908 行 / build `2026-12-14-1703`；单文件版 `design-riichi-score_standalone_20261214.html` 13.23 MB / build `2026-12-14-standalone-1703`。
- 证据：`F:\ai\zhuoyou\.screenshots\w005_ui_table.png`、`w005_center_zoom.png`、`w005_name_zoom.png`、`w005_wall_d3_s4.png`、`w005_wall_d0_s6.png`、`w005_wall_d0_s9.png`、`w005_sheet_1hand.png`、`w005_sheet_2method.png`、`w005_sheet_3cond.png`、`w005_sheet_4score.png`、`w005_sheet_manual_picked.png`、`w005_standalone_table.png`；脚本 `F:\ai\zhuoyou\.tmp\w005\cdp-lib.js`、`verify-wall.js`、`verify-ui.js`、`verify-standalone.js`、`syntax-check.js`。
- 新增：项目踩坑 PIT-0017、PIT-0018；总踩坑 P-039、P-040；总偏好 U-184。
- 未动：`F:\ai\zhuoyou\麻将参考\ui\ui-layout (2).json`（只读基准）、`ui-editor.html`、`serve.js`；未 commit / 未 clean / 未 restore。

### V-20261214-06（2026-12-14 17:35）W-005 第二轮：删牌山标签 / 立直字牌归位 / 光效收弱 / 拍摄页换皮 / 四张上限 / 荣和选放铳者 / 结算背景2 / 按钮封顶 / 桌布再换 / 名牌字号

- 用户口径（9 条 + 2 条追加）：①牌山上「起始牌堆 · 第 N 幢」那行字删掉；②立直字牌左右两边位置不对要调正；③立直光效太亮要收弱；④拍摄页 UI 没跟着换；⑤字体统一换成那套字体资源；⑥手动录牌每种牌最多 4 张；⑦荣和选不了放铳者；⑧结算背景换 `F:\ai\zhuoyou\麻将参考\ui\结算背景2.png`；⑨按钮不要过度拉伸（最多到「和牌者」那排的宽度）；⑩玩家名字号调大；⑪桌布换 `F:\ai\zhuoyou\麻将参考\ui\桌布.png`。
- 牌山标签：`wallInner()` 里 `tag` 直接置空，`design-riichi-score.html` 不再输出 `.wall-tag`，只留起始牌堆高亮（探针实测 `.wall-tag` 计数 0）。
- 立直字牌：`ui-layout.json` 平板档四槽改坐标——`riichi_sign_t` (518,285) / `riichi_sign_b` (518,473) / `riichi_sign_l` (470,331) / `riichi_sign_r` (660,331)，一律「立直棒在外、字牌在内」贴住内凹板，左右不再压住 450~470 与 714~734 的竖立直棒；`percent` 同步重算。
- 立直光效：`.stick-baked.on` 外发光从三层（0 0 34px 12px / .65 alpha）收到两层薄光圈（0 0 9px 1px / .42），脉冲周期 1.15s→2.6s、幅度减半；`.riichi-sign` 去掉 `signGlow` 动画，只留 4px 柔边 drop-shadow。
- 拍摄页：`renderCaptureSheet()` 的 `openSheet` 改为 `{ cls: 'score-sheet' }`，套 结算背景2 + 建房按钮，头部补「拍/手/式/算」四步指示，底部「取消 / 手动录牌」走 `.sbtn`；新增 `.score-sheet .cap-stage / .cap-ico / .cap-title / .cap-hint / .cap-btns .btn / .thumb / .pill` 深色态。
- 字体：`@font-face` 新增 `MJFontB`（`HYWH.ttf`，麻将参考那套素材自带的第二套汉字字体）并接进 `--font` 栈，整页（含记分/拍摄弹窗显式声明 `font-family:var(--font)`）只用项目自带两套 ttf，缺字不再掉系统宋体/雅黑；实测 FZHT 对 27 个业务字（幢/墩/荣/铳/飜/符…）覆盖率 100%，字形本身不变。`F:\ai\zhuoyou\麻将参考\ui` 下只有 png/psd/json，没有字体文件，已按现有两套落地（待用户确认是否另指字体文件）。
- 录牌上限：`addTile()` 增加「同种牌（`normalizeTile` 后，赤 5 算普通 5）已有 4 张就拒绝」，toast 提示；实测连点 6 张「1筒」只进 4 张。
- 荣和：`setDiscarder()` 原来只 `refreshScoreResult()`、从不重渲染，选中态永远不动 → 改为 `renderScoreSheet()`；实测点「玩家4」后 `draft.discarder=3` 且该键高亮。
- 结算背景：`结算背景2.png` 拷成 `assets/riichi-score/ui/user/live/score-bg2.png`，`.sheet.score-sheet` 背景与 `build-standalone.js` 的 INLINE 列表同步换名。
- 按钮封顶：`.score-sheet .seg .btn` 改 `flex:0 1 auto;min-width:126px;max-width:156px`（对齐「和牌者」那排宽度），`.step-nav .sbtn` 132~176px，`.sheet-foot .btn` 120~164px、`flex-wrap:nowrap`，`确定` 不再被挤到第二行；实测底部键宽 128px。
- 名牌：`.seat-name` 字号 `.78cqw → 1.02cqw`（1194 档实测 12.18px）。
- 桌布：`F:\ai\zhuoyou\麻将参考\ui\桌布.png`（874,495 B）覆盖 `felt_room.png`，`FELTS` 标签「建房」→「桌布」，存量键 `w005.feltv2` 不用清。
- 产物：源页 220,368 B / 3,936 行；单文件版 19,199,122 B（18.31 MB，内嵌 FZHT + HYWH 两套字体、桌布、结算背景2）。
- 证据：`F:\ai\zhuoyou\.screenshots\w005_r2_table.png`、`w005_r2_center.png`、`w005_r2_capture.png`、`w005_r2_method.png`、`w005_r2_scoresheet.png`、`w005_font_compare2.png`；脚本 `F:\ai\zhuoyou\.tmp\w005\verify-r2.js`、`verify-r2b.js`、`probe-cover.js`、`probe-font2.js`。
- 新增：项目踩坑 PIT-0019；总踩坑 P-041；总偏好 U-185。
- 未动：`F:\ai\zhuoyou\麻将参考\ui\ui-layout (2).json`（只读基准）、`ui-editor.html`、`serve.js`；未 commit / 未 clean / 未 restore。

### V-20261214-07（2026-12-14 17:5x）W-005 终局顺位重做（名次背景 1~4）+ 手牌总张数含副露

- 用户口径：「结算界面（终局顺位那四行）重做：第 1~4 名分别用 `名次背景_1`~`名次背景_4` 做底图，把玩家名和分数按截图里的版式叠上去，填好数据后要与截图的效果一致」；追加：整页背景用 `结算背景.png`（不是结算背景2）、原按钮保留并换新底图、字体统一；另修「手牌录入页总张数没把副露算进去」。
- 素材：`名次背景_1~4.png`（849×185，名次数字已烘在图上）拷成 `assets/riichi-score/ui/user/live/rank1~4.png`；`结算背景.png` 沿用已有的 `score-bg.png`。
- 终局页（`renderFinished()`，`design-riichi-score.html`）：整屏改成 `.finish-wrap`（`结算背景.png` 铺满 + 深色文字），四行 `.fin-row` 用 `aspect-ratio:849/185` + `container-type:inline-size`，分数 `.fin-score` 用 `11.4cqw` 金色渐变字 + 深棕描边叠在蓝色带上（left 15% / right 31%），名字 `.fin-name` 用 `3.7cqw` 白字放在右侧深色标签里（left 73.5% / right 5.5%）；分数字符串去掉千分位、负号用「−」，与参考截图一致；按钮保留「重新开始 / 返回启动页」并换 `btn-on/btn-off` 底图；牌局记录收进可展开的 `.finish-hist`，不再整块占屏。
- 手牌计数：`tileCountHint()` 改为「手牌 X/Y 张（门前 A ＋ 副露 B）· 副露 N 组」，X＝门前手牌＋副露实体张数（杠按 4 张），上限 Y＝14＋杠数；实测 4 张门前 + 刻子 3 + 杠 4 → 「手牌 11/15 张（门前 4 ＋ 副露 7）」。
- 打包：`build-standalone.js` 的 INLINE 列表补 `score-bg.png` 与 `rank1~4.png`，单文件版 19.02 MB。
- 证据：`F:\ai\zhuoyou\.screenshots\w005_r3_finished.png`、`w005_r3_hand.png`、`w005_r3_standalone_finished.png`；脚本 `F:\ai\zhuoyou\.tmp\w005\verify-r3.js`、`verify-r3-std.js`。
- 新增：项目踩坑 PIT-0020；总踩坑 P-042。
- 未动：`F:\ai\zhuoyou\麻将参考\ui\ui-layout (2).json`、`ui-editor.html`、`serve.js`；未 commit。

### V-20261214-08（2026-12-14 18:2x）W-005 王牌分区分 5+2 / 宝牌指示牌录入恢复 / 宝牌自动推导 / 全弹窗换皮 / 四家立直流局

- 王牌分区：宝牌区 5 幢（上下 10 张，`off 0…4`）、岭上区 2 幢（4 张，`off 5…6`），`wallInner()` 与 `verify-wall.js` 断言同步（骰 6 开门右家时五幢落在 right#6…#2，实测 `.ws.dora-hit` = 5）。
- 宝牌指示牌录入：牌山宝牌区 5 幢直接可点（`.ws.dora-hit` → `openDoraPicker(off)`），托盘也保留 5 格；翻面 `object-fit:fill`，实测 face 38×24 与牌堆 38×24 完全一致，不缩不放。最多 5 张。
- 宝牌自动推导：`doraTileOf()` + `draft.dora/doraAuto`，记分页「宝牌数量（按宝牌指示牌自动）」改为只读显示，并列出「宝牌指示牌 → 宝牌」明细，不用手填。
- 术语统一：界面文案一律「宝牌指示牌」（托盘标题/提示、录入弹窗、教程、条件页）；「宝牌」只指推导出来的牌。
- 全弹窗换皮：`.score-sheet` 系列样式（结算背景2 底图、建房按钮、深色输入框、头脚固定中间滚动、牌库 13 列小图）整体提升到 `.sheet`，设置/流局/立直/记录/教程/宝牌录入所有弹窗统一；单文件版同步。
- 新功能：`maybeFourRiichi()` + `fourRiichiAbort()`——四家都立直后 0.7s 弹「四家立直，按途中流局结算吗？」，选是直接开流局弹窗并预选「途中流局 / 四家立直」；三麻不触发。
- 手动录牌修正（上一轮遗留）：同种牌（赤 5 归普通 5）门前＋副露合计满 4 张即拒，副露每张也按 4 张校验；总数上限 14＋杠数；牌库满 4 张/门前已满的牌置灰不可点。
- 产物：源页 223 KB；单文件版 19.09 MB。证据：`w005_dora_1_before.png`、`w005_dora_3_flipped.png`、`w005_manual_4_final.png`、`w005_manual_4_std.png`、`w005_four_riichi.png`、`w005_four_riichi_draw.png`、`w005_settings_sheet.png`；脚本 `verify-dora.js`、`verify-four.js`、`verify-manual.js`、`verify-manual-edge.js`。
- 新增：总偏好 U-186；项目踩坑 PIT-0021。

### V-20261214-09（2026-12-14 18:2x）W-005 全站统一素材皮肤

- `body:not(.table-mode)` 素材皮肤扩到 `body`：桌布 felt_room + 深蓝遮罩做底，卡片/顶栏/输入/标签/记录条深色化，按钮统一建房选中/未选中，所有弹窗与牌桌外壳一致.
- 更正：`render()` 没有 home/setup 分支，启动即牌桌；「首页/开局设置」实际是外壳旧样式.
- 单文件版 19.19 MB，`file://` 直开 49 槽 / 68 张牌，弹窗素材全部内嵌.
- 证据：`w005_skin_table_check.png`、`w005_skin_settings2.png`、`w005_skin_std.png`.

### V-20261214-10（2026-12-14 19:04）W-005 牌山方向 / 牌堆不消失 / 删宝牌音效 / 记录精简 / 终局页比例

- 左右牌山翻出的宝牌指示牌按该面朝向转 90°（选择器改用 [data-slot=\"wall_left|wall_right\"]，实测 transform matrix(0,1.06,-1.06,0,0,0)）。
- 起始牌堆不再 gone：录入指示牌后只收金色高亮（.start.quiet），4 幢牌堆保留（实测 gone=0 / start=4）。
- 删除录宝牌指示牌的音效 playSfx('baopai')。
- 牌局记录精简：和牌只记「第几局 · 谁和了」+ 四家加减分（负分写 −N）；流局同样只记局数与加减分。
- 终局页背景改回「内容居中一列 + 原图比例 100% auto」，不再整屏 cover 放大导致发糊。
- 待办：流局弹窗 +1/−1 改左右加减按钮、勾选框改按钮点亮、默认参数长按 1 秒解锁、教程页换皮并改翻页式。

### V-20261214-11（2026-12-14 19:07）W-005 条件页加减步进器/长按解锁 + 教程翻页换皮

- 条件页：本场/供托（三麻拔北）改成「左减号 − 输入框 + 右加号」步进器，原来 +1/−1 与勾选框全删；立直、海底/河底改成按钮点亮（	oggleDraftRiichi/	oggleHaitei 改走整块重渲染）。
- 默认固定参数：unlocked 表 + .lockmask 遮罩，默认锁住不可点，onpointerdown 连按 1 秒才解锁（holdUnlock/cancelHold），实测默认 2 个遮罩、解锁后该字段遮罩隐藏。
- 教程：openTips(page) 改翻页式，一页一步 + 对应 
ules_N.png，顶部 1~4 步骤点、底部「上一页 / 下一页 →」末页「知道了」，整屏套 score-sheet 素材皮肤。
- 单文件版重建并核对；证据 w005_r4_cond.png、w005_r4_tip.png，脚本 verify-r4.js。

### V-20261214-12（2026-12-14 19:13）W-005 番种表接入 / 场风·宝牌·赤5 解锁 / 终局页等比容器

- 番种表：`F:\ai\zhuoyou\麻将参考\ui` 下 1番/2番/3番/6番/满贯/役满/双倍役满/流局 八张 jpg 拷成 `fan1~8.jpg`，`openFanTable(page)` 一页一张、8 个标签切换、框内 46vh 滚动，`展开看全` 去掉高度上限，条件页加「番种表」入口按钮。
- 解锁范围扩到 5 个字段：场风/自风（解锁后两个下拉，写 `S.roundWindOv` / `S.seatWindOv`，`roundWindName` / `seatWindName` 已读覆盖值）、宝牌数（写 `draft.dora` 并置 `doraAuto=false`）、赤 5（`draft.akaOv`，算分 `opts.aka` 已改为优先读覆盖值）、本场、供托、拔北。
- 终局页：`.finish-wrap` 改为与背景图同比例的容器（`aspect-ratio:1024/736` + `max-height:calc(100dvh-16px)` + `container-type:inline-size`），背景 `100% 100%` 不再裁切/拉伸，标题/四行/分数/名字/按钮/记录全部改 `cqw` 与百分比（实测容器 1024×736、比例 1.391 与图一致，四行与 32000 分数正常）。
- 单文件版重建（内嵌番种表 8 张 jpg）；证据 `w005_r5_finished.png`、`w005_r5_fan.png`，脚本 `verify-r5.js`。

### V-20261214-13（2026-12-14 19:17）W-005 全弹窗默认素材皮肤 + 番种表 + 终局等比容器

- `openSheet()` 默认加 `score-sheet` 类：13 个弹窗（宝牌录入、流局确认、设置、牌局记录、四家立直、结束牌局、添加副露/杠、流局、记分、番种表、教程）一次性全套素材皮肤，不再逐个传 cls。
- 弹窗底部所有按钮（含没有 `sbtn` 的取消/确定/返回）统一建房素材底；顶栏返回/提示/设置图标键也换素材底。
- 番种表：`fan1~8.jpg` + `openFanTable` 一页一张、标签切换、46vh 滚动 + 展开看全；条件页加入口。
- 解锁扩到 5 个字段（场风自风/宝牌数/赤5/本场/供托/拔北），`roundWindName`/`seatWindName` 支持覆盖、算分 `opts.aka` 读 `draft.akaOv`。
- 终局页 `.finish-wrap` 与背景图同比例（aspect-ratio:1024/736 + container-type:inline-size），全部内容用 cqw/百分比（实测 1024×736、比例 1.391）。
- 单文件版 22.71 MB。- **V-20261215-01｜W-005 九轮：左右牌山翻面修复 + 123 条验收**
  - 左右两面的宝牌指示牌不再被裁：`doraFaceStyle()` 让图转 90° 后正好等于牌框（左 90°／右 270°）。
  - 宝牌指示牌托盘 5 格挂到中央块下方（此前 `renderDoraTray()` 是死代码，从未渲染）。
  - 赤 5 自动计番、终局供托同步、步进器锁定数字可见、宝牌 chip 文案、终局页等比与溢出一并修掉。
  - 验收报告：`widgets/w-005-riichi-score/验收_W-005_20261215.md`（123 条，数据线＋界面线＋一致性三列）。
- **V-20261215-02｜W-005 十轮：识别链路真正跑通 + 识别结果可改 + 收支守恒**
  - 默认权重补齐（13.7MB 截断 → 上游 37,963,138 B），`t0` 未定义修掉，识别第一次能出结果：`麻将参考/测试` 全目录 30 张 0 失败，单张 5.1–9.3s（wasm 单线程）。
  - 手牌 / 副露 / 和牌张都能点开改：替换、删除、追加，副露还能改明杠暗杠；改完直接进算分（实测跳满 6 番 40 符）。
  - 修庄家自摸每家按闲家价付（收支差 9000）；40 组 庄/闲 × 自摸/荣和 × 10 档全部守恒。
  - 有 GT 的 7 张逐位置 52.7%、副露分区仅 2/30 触发（1 例假阳性）——识别只当记分初值，不承诺准确。
  - 报告：`widgets/w-005-riichi-score/验收_W-005_20261215.md`（原 156 条 + 本轮 19 条）。
- **V-20261215-03｜W-005 十一轮：large 权重接入 + DeepSeek 视觉对照 + 手调校对页**
  - 新增 large 权重（`model/mahjong-yolol-best.onnx`，101,569,303 B，与上游 tree size 一致），模型选择扩成 large/small/nano 三档。
  - 同批 30 张三方对照：large 14 张命中 21（small 20）、≥13 张 27（small 25）、逐位置 55.8%（small 52.7%）、精确率/召回率 73.0/75.7（small 68.0/72.1），代价是单张 25.1s vs 6.9s；**副露/杠分区没有改善**（分区靠几何阈值，不靠权重）。
  - DeepSeek-V4.1-Flash（`deepseek-flash`，支持图片）：26/30 成功，逐位置 57.4%、精确率 67.3%、召回率 69.9%，单张 24.8s（含上传），21/26 给出 14 张。
  - 校对页 `widgets/w-005-riichi-score/proofread.html`：每副牌上原图下结果按 bbox 对齐、漏检留虚线占位、点格改牌/删除/补一张/设为和牌张、每条「确认无误」、三来源同屏对照、改动即时存 `/api/proofread`、可导出 JSON/CSV。
- **V-20261216-01｜W-005 十二轮：终局负号改文字减号 + 被飞提示可读化 + 启动页入口卡片（2026-12-16 16:44 提交 fc1d4a6）**
  - 负号：三处 `NEG_IMG`（`负.png` 实为棕色圆角块）全部换文字 `−`；终局页给负号自带金色渐变+深棕描边（手机档 1px），`.fin-score` 的 3px 硬投影改柔和投影（硬投影会把细横杠拆成两条，看着像「=」）；牌桌 `.baked-digits .neg` 提到 5cqh / #ffcf6b。
  - 终局提示：被飞原因从右上角小字改成独立一行 `.finish-note`（金色、900 字重）；手机档（≤640px）加字号下限——标题 13px、副行 9px、按钮 21px/11px，配合收内边距与 `.fin-list` 50% 宽度；实测 390×844 与 1194×834 两档 `scrollHeight` 都不超过容器（269 / 736）。
  - 兜底：`render()` 增加一条——任何一家分数 < 0 且不在终局页，先 `finishByBust()` 再渲染，覆盖没走到 `finishByBust` 的入口。
  - 启动页：`F:\ai\zhuoyou\design\design-shell.html` 的 W-005 卡片原来指向本地未发布的 `design-riichi-room.html`，改为 `../widgets/w-005-riichi-score/`，并随本次提交上线（第五张卡）。
  - 线上核对：`https://cbw-sky.github.io/zhuoyou/widgets/w-005-riichi-score/` 内容长度 3,245,266 B、Last-Modified 2026-12-16 08:45 GMT；线上手机视口实测 `screen=finished`、`.finish-note` 文案「玩家2 分数低于 0（被飞），牌局直接结束」、负分显示 `−1000`。
  - 未做：拍照识别默认 nano 仍不可用（置信 0.41 / 首次 111 秒），换 38MB `small` 与副露识别（2/30）待用户拍板。
- **V-20261216-02｜W-005 十三轮：计分页可用性八项（提交 92bc584，2026-12-16 17:29）**
  - 加减号真正生效：根因是 `.lockmask`（`position:absolute;inset:0` 长按 1 秒解锁的遮罩）盖住了整个步进器，点击被它吃掉；同时 `stepDraftNum()` 只调 `refreshScoreResult()` 不重画，即使改了 `draft` 输入框也还是旧值。改法＝步进器/场风/赤 5 全部去掉遮罩，`stepDraftNum` 末尾补 `renderScoreSheet()`；实测本场点两下 +、一下 − 后输入框为 1，供托点两下为 2。
  - 条件页重排：场风/自风｜立直 / 本场｜供托 / 宝牌数量｜赤 5 / 海底，`lockmask` 数量 0。
  - 算分页只留番数：删掉 `payRows` 与 `.res-pay`，现在只有「4 番 60 符 + 役种逐行」；收支改到结算卡。
  - 结算卡换主次并上深色皮：大字＝最终得分（21px 金色）、右侧小字＝加减（12px，正绿负红），卡片从 `#fffdf7` 改成深蓝渐变 + 金边。
  - 识别页：删掉「1 和牌者」栏（和牌者按谁按的「胡了」键，弹窗副标题仍显示是谁）；原图由 92×92 `object-fit:cover` 改成 `thumb wide`（宽 100%、`object-fit:contain`、`max-height:46vh`），整张图可见；小节编号顺延为 1 手牌 / 2 和牌方式 / 3 条件 / 4 算分。
  - 放铳者按钮带风位与色条：`南 · 玩家2` / `西 · 玩家3` / `北 · 玩家4`，左侧 4px 色条（金/青/粉/蓝）与 `on` 状态同色描边。
  - 免点「开始」：新增 `resetNextDeal()`（`S.opening=null; S.deal=newDeal('dice')`），庄家连庄与正常进局都直接摆两颗空白骰子，点骰子即开局；首局仍是「开始 → 转盘定庄」。
  - 东三后卡死：`confirmScore` 里庄家连庄走的是空分支，`S.deal` 停在上局状态，所以既没有开始键也没有骰子；同因 `advanceKyoku` 的 `if (!rotate) return;` 会让流局连庄也卡住。现在 `advanceKyoku` 不再早退，收尾统一 `S.deal = newDeal('dice')`。实测东三 → 东四、`PLAY ALL LAST` 横幅、骰子齐全。
  - 补一刀（提交 2bab91a）：数字框自带的上下箭头 CSS 隐藏，加减只留两侧按钮。
  - 回归：两版页面 `new Function` 语法编译 OK；线上（Content-Length 3,244,413、Last-Modified 2026-12-16 09:30 GMT）实测加减号、深色结算卡、连庄后骰子均正常。
  - 坑：`F:\ai\zhuoyou\wiki_桌游\pitfalls.md` PIT-0030 / PIT-0031。
  - 未做：用户这轮没回答的五个待拍板项（small 权重、副露识别立项、现场信息、打包链、源页入库）原样挂着。
- **V-20261216-03｜W-005 十四轮：连庄本场 + ALL LAST 贴图 + 桌面四家配色 + 骰子未掷态 + 流局听牌上色（提交 f5d1461，2026-12-16 17:52）**
  - 连庄本场：`S.honba = 0` 改成 `isDealer(winner) ? 1 : 0`；实测庄家自摸 → `honba=1`，闲家自摸 → `honba=0` 且庄位移到下一家。
  - ALL LAST：用布局里用户摆好的 `cmxksm0b1an` 槽位（26.05% / 37.29% / 46.9% / 22.42%）铺贴图，不再画文字横幅；该槽 `hidden:true` 且 `z=23`，渲染时单独 push 并抬到 z=41（位置尺寸不动），实测 rect 312,311,559,187。摆骰子阶段先让位给骰子。
  - 桌面配色：分数条 `.seat-ring` 同色描边（0.3cqw 内描边 + 1.1cqw 外发光）、名牌 `.seat-dot` + 同色字、四家自风指示物同色光晕；全局 `SEAT_COL = #e9c26a / #7fc8b3 / #cf98a0 / #8fa8d8`，弹窗与桌面共用。
  - 骰子未掷：`blank` 态显示 5.4cqh 大问号，掷出后显示点数。
  - 流局听牌：按钮「南 · 玩家1 · 未听牌」+ 左侧色条 + 选中同色描边。
  - 坑：牌桌真实渲染走 `slotContent()`，`baked*` 是旧路径；hidden 模板槽不参与循环 → `pitfalls.md` PIT-0032。
  - 线上：Content-Length 3,247,259、Last-Modified 2026-12-16 09:56:59 GMT。
- **V-20261216-04｜W-005 十五轮：骰子未掷单点 / 流局满贯达成者配色 / 源页入库（提交 ab37c45、de262d7，2026-12-16 18:08）**
  - 骰子未掷态：去掉大问号，改 22% 圆形 pip（径向渐变 + 内高光），即 1 点面；掷出后显示真实点数。
  - 流局满贯「达成者」：`pbtn` + `--pc` + 「风位 · 名字」，与「每家听牌」同款，色值同 SEAT_COL。
  - 源页 `design-riichi-score.html` 单独入库（4517 行），未重建产物；线上 `index.html` 仍是手工维护版，Content-Length 3,247,337 = 本地 3,251,900 − 4,563 CRLF，字节对得上。
  - 线上复测：骰子 `::after` 24.8px radial-gradient、流局满贯四行风位与颜色正常。
- **V-20261216-05｜W-005 十六轮：四风位像素微调（提交 4d62984，2026-12-16 18:26）**
  - 左下(下家) y 505→502、右下(右家) 504→498、左上(左家) 258→260、右上(上家) 258 不动（1194×834 基准 px）。
  - 两条链同改：`ui-layout.json`（本地开发读，未入库）与 `index.html` 内置 `BAKED` 百分比布局（线上 Pages 读）；只改前者线上不会变。
  - 实测本地与线上一致：446,502 / 691,498 / 447,260 / 689,258；对比图 `.screenshots\w005_wind_compare.png`。
  - 摆骰子阶段局名/本场继续透出，按用户要求不动。
- **V-20261216-06｜W-005 十七轮：骰子 3D 翻滚 / 结算页角键 / ALL LAST 限时（提交 8cc46cb，2026-12-16 18:52）**
  - 骰子：`dieShake` → `dieTumble .78s`（3D rotate3d 720° 回正 + 起落缩放，第二颗 50ms 延迟），外观沿用原 `.die`。
  - 结算页：`body.finish-mode` 下左上返回改用 `ui/user/desktop/back.png`（56px、无底框），右上 `#tipBtn` 隐藏；其他页面不变。
  - ALL LAST：按 `S.alKey`（场次-本场）+ `S.alAt` 计时，2.4s 后 `.out` 淡出、3.1s 后不再渲染，换局重播。
  - 实测：`dieTumble` / `matrix3d`、`.bk` 56px 且 `.chev` 与 `#tipBtn` 为 none、ALL LAST 四段时序与重播均符合。

- **V-20261216-07｜W-005 十八轮：结算页换桌布 / 名次原地不动 / 抬头-按钮-记录重排 / 名次刷入动画（提交 03af97e、710afb8，2026-12-16 19:10）**
  - 底图：删掉 `score-bg.png`（`.finish-wrap` 只留盒子尺寸），整页背景改 `ui/user/live/zhuobu.webp`（由 `麻将参考\ui\桌布.png` 转 webp 1920×1080，29 KB）`center/cover` 铺满；`index.html` 内联 data URI。
  - 四个名次窗口：改成绝对定位锚定实测位置（左 21.98% / 宽 56.05% / 顶 11.35% / 行距 .74cqw），实测与改版前逐行一致（11.35 / 29.37 / 47.39 / 65.41%）。
  - 抬头：居中标题（金色渐变 + 两侧金线）+ 场次/记录小字 + 可选的被飞备注；按钮区居中靠下、记录区改底部胶囊，展开面板抬到按钮上方（不再挡操作）。手机档抬头压成「备注一行 + 标题与小字一行」。
  - 动画：`.fin-list.anim` 下 4→3→2 依次从右往左刷入（0.16/0.38/0.62 s，各 0.44 s 动效 + 光带扫过），停约 0.55 s 再出第 1 名（1.2 s）；音效用库里现成的 `audio_mj/rank234.mp3` ×3 + `rank1.mp3`，已补进 `SFX_DATA` 内联表。只在这一轮进入结算页时播一次（`S.finAnim`），重开新局复位。
  - 坑：`back.png` 在线上破图（相对路径 + assets 不入库）→ 内联成 data URI；记录浮层被基类 `translateX(-50%)` 带偏，`[open]` 里要 `transform:none`。
  - 实测：1194×834 / 1920×1080 / 390×844 三档无溢出，线上 `Content-Length 3,342,744`、`Last-Modified 2026-12-16 11:18:15 GMT`。
- **V-20261216-08｜W-005 十九轮：骰子整套换掷骰小工具（W-003）的真 3D 骰子（提交 756ee30，2026-12-16 19:19）**
  - 用户判定上一轮 `rotate3d` 只是「一张贴图在晃」，作废「外观继续用现在这个骰子」，改为整套沿用小工具实现。
  - 做法：内联 `@gnuton/css-dice-roller 0.8.5`（MIT）的 CSS/JS；`mountDealDice()` 每次渲染在 `#diceHost` 里建 `DiceRoller`，两颗 `d6`，参数同 W-003（`theme-solid` / `#fffdf6` / `#b6a586` / 字色 `#3f372e` / `standard` / `speed .95`）。
  - 尺寸：库里骰子边长 = `--dice-size` 的一半，按槽位折算 `clamp(min(宽×0.64, 高×1.35), 40, 190)`（1194×834 下 159px → 边长约 80px）。
  - 掷骰：`rollDealD6()` 改为 `await dealRoller.rollAll()` 取两颗点数（失败退回 `rnd`），落定后仍按原逻辑定开门、走 `marking`。
  - 删掉旧的平面骰子样式（`.dice-pair` / `dieTumble` / `.die` 点数格 / `PIPS`），只留 `.dice-host` 宿主。
  - 实测：本地与线上都是 2 颗骰 / 12 个面 / `roll1` 帧可见两面转角 / 落定点数与 `S.deal.dice` 一致（2,1 / 3,1 / 6,2 / 手机 5,3）。

- **V-20261216-09｜W-005 二十轮：建房页恢复并接回线上 / 无参数自动跳建房 / detail 标准-快速接通 / 弹层滚动条改细金条（提交 93c4a5a，2026-12-16 21:23）**
  - 背景：用户问「整局开始前为什么没有牌局设置」。排查结论：`F:\ai\zhuoyou\widgets\w-005-riichi-score\design-riichi-room.html` 一直在本地（2026-12-13 做完），但 `git log --all -S"四人麻将"` 0 命中——从未入库，线上没有这一页；`F:\ai\zhuoyou\design\design-shell.html` 的入口直连 index.html，牌局页 `init()` 又是 `if (!S.players.length) startGame()`，于是直接按四麻半庄写死开桌。
  - 建房页重做（自包含 405,961 B）：FZHT / HYWH 按页面用字重新取子集（31 KB / 40 KB）、背景沿用牌桌那张 `--felt`（桌布）、四张 `rules_0..3.png` 转 webp（宽 1000）内联；按钮、标题、创建键按现牌桌与结算页那套（深蓝卡 + 金描边 + 金渐变选中），不再依赖 `room_bg.png` / `room_on.png` / `room_off.png` 这三张未发布的素材。
  - 流程：启动页入口 → 建房页（比赛 四人/三人、局数 一局/东风/半庄、高级设置 起始分数 / 北的处理 / 细节）→ 创建 → `index.html?players=&rounds=&start=&north=&detail=&open=1`。不带参数直接打开 index.html 时 `location.replace('design-riichi-room.html')` 送到建房页。
  - `applyRoomParams()` 补 `detail`：`std` 标准＝转盘定庄 + 每局点骰子开门；`fast` 快速＝不转转盘，直接随机定庄并自动滚骰开门（`rollDealD6` 收骰等待 1600 → 240 ms）。该字段此前建房页有传、牌局页没读，等于摆设。
  - 滚动条：`.score-sheet` 及其内部所有可滚区统一 `scrollbar-width:thin` + 金色 `scrollbar-color` + `::-webkit-scrollbar` 8px 圆角金条，去掉系统白轨与上下箭头（番种表内框、弹层正文都覆盖）。
  - 实测（本地）：三麻半庄 → `mode 3 / 3 人 / 35000 / hanchan`，ALL LAST 落在南 3（`maxKyoku()` 取人数）；四麻东风 + 起始 30000 → `mode 4 / 4 人 / tonpu`，ALL LAST 落在东 4（南 1 为 false）；三麻打 `m3` 被拦「三麻不含 2–8 万」；条件页出现「拔北数量（三麻）」；快速档点开始后自动定庄并出点（1+1，`phase done`）；无参数 index.html → 建房页。
  - 线上：`design-riichi-room.html` 200 / 405,961 B、`index.html` 200 / 3,344,624 B（与 `HEAD` blob 字节一致，含 `detail: 'std'` / `S.detail === 'fast'` / 细金条样式）；线上建房页 0 破图、`document.fonts.check('16px MJFont')` 为 true。
  - 本轮新坑：建房页若继续引 `assets` 线上必 404（PIT-0036）；`--hide-scrollbars` 或移动模拟下量不到滚动条宽度，会误判「样式没生效」（PIT-0037）；本机到 Pages 只有约 7 KB/s，3.3 MB 单文件无头浏览器要 5 分钟以上，容易误当成脚本挂了（PIT-0038）。

- **V-20261216-10｜W-005 二十一轮：ALL LAST 到点自己淡出并移除（提交 717dc08，2026-12-16 21:49）**
  - 现象：只打一局（`rounds=single`）时 ALL LAST 贴图一直挂着不消失。根因是上一轮的淡出只在「下一次重绘」时按 `Date.now() - S.alAt` 补 `.out`——一局档只有这一场、没有换局，玩家不操作就没有重绘，贴图永远不会淡出；东风/半庄同理，只是通常有操作顺手触发了重绘。
  - 另修：换局重播的 key 原来只有 `局-本场`，东 4 与南 4 都是 `4-0` 会撞车，重绘时反而不重播；改为 `场风-局-本场`。
  - 修法：新增 `scheduleAllLastFade()`，每次渲染后挂定时器——2.4 s 加 `.out`（0.7 s 淡出）、3.1 s 直接把节点移除，不再依赖用户操作；渲染时的 `passed` 判断保留，用于中途重绘不闪回。
  - 实测（本地密集取样，全程不手动重绘）：一局档 0.83 s 有贴图未淡出 → 2.70 s 已 `.out` → 3.13 s 节点消失 → 6.46 s 强制重绘仍不出现；东风东 4：0.01 s 出现 → 2.58 s `.out` → 3.45 s 消失 → 重绘无；半庄南 4 同（0.01 / 2.59 / 3.45）。
  - 线上：`Last-Modified 2026-12-16 13:48:39 GMT`、`ETag "6b2296b7-330c89"`，尺寸位 `0x330C89` = 3,345,545 字节，与 `HEAD` blob 完全一致。
  - 新坑：定时驱动的显隐动画不能只写在渲染函数里（PIT-0039）。

- **V-20261216-11｜W-005 二十二轮：一局档完全不播 ALL LAST（提交 68060f5，2026-12-16 22:12）**
  - 用户定：一局的牌局不用显示 ALL LAST。
  - 改法：`bakedCenterSlots()` 里 AL 的渲染条件加 `S.rounds !== 'single'`，一局档既不渲染也不计时（`S.alKey / S.alAt` 都不动）；东风/半庄保持上一轮的 2.4 s 淡出、3.1 s 移除。
  - 实测（密集取样，除最后一步外全程不手动重绘）：一局档连续 16 次取样（约 8 秒）`present` 全为 false，切回一局再重绘仍不出现；东风东 4：0.008 s 出现 / 2.58 s `.out` / 3.45 s 消失；半庄南 4：0.010 s 出现 / 2.61 s `.out` / 3.48 s 消失。
  - 线上：`Last-Modified 2026-12-16 14:10:56 GMT`、`ETag "6b229bf0-330d17"`，尺寸位 `0x330D17` = 3,345,687，与 `HEAD` blob 一致。
  - 途中 GitHub 443 多次连不上（`Test-NetConnection github.com:443` 失败，但 `cbw-sky.github.io:443` 正常），重试后推送成功，属外部网络抖动。

- **V-20261219-01｜W-005 二十四轮：牌型页改「手牌行＋副露行＋吃碰杠三个投放区」、记分页按点胡那家旋转、宝牌指示牌自动接格、三麻删第 4 面、红宝限 1 张、措辞改白话（提交 67664b2，2026-12-19 02:37）**
  - 牌型页重排（用户口径「上面一行放手牌，下面一行专门放副露，下面放吃的、碰的、杠的三个区」）：手牌行 → 和牌张行 → 「副露 · N 组」行（每组一个胶囊，`顺子/刻子/明杠/暗杠` 标签 + 牌）→ 「吃 / 碰 / 杠」三个投放区 → 牌库。投放区只做判定：牌库的牌可以 HTML5 拖进格子，也可以先点格子（高亮）再点牌库的牌；凑够 3 张（吃/碰）或 4 张（杠）且牌型合法就自动上推到副露行，不合法的第 3/4 张当场退回并写明「这几张不成吃：顺子：同色连着的 3 张」。杠默认按**明杠**上推，点副露行那一组切成暗杠（再点切回）。缓冲里的牌点一下可以拿回来，点格子清空。
  - 计分页朝向（用户口径「谁点胡谁在下方，别家点是反的看不见」）：`openSheet()` 按 `seatSide(draft.winner)` 给弹层加 `face-right / face-left / face-top`，右侧那家逆时针 90°、对家 180°、左侧那家顺时针 90°；旋转版用 `left:calc(50% - 100dvh/2);top:calc(50% - 100dvw/2);width:100dvh;height:100dvw` 重新居中（不能只写 `transform:rotate()`，会把 `.sheet` 原有的 `translate(-50%,-50%)` 覆盖掉；手机端 `margin:auto` 也不会给负外边距）。
  - 宝牌指示牌输入（用户口径「点一下指示区随便点一张牌就默认第 1 杠，再点第 2 杠按顺序不自跳；也能单独点一格换」）：托盘空格子点进去＝自动接第一个空格（宝牌 → 第 1 杠 → …），已填的格子点进去＝只替换那一张；`firstEmptyDoraSlot()` 统一分配。
  - 三麻第 4 面（用户口径「没有第 4 面就直接删了」）：`renderTable()` 在 `playerCount()===3` 时跳过 `wall_top` 整条槽位；四麻照旧。
  - 红宝牌（用户口径「之前能放 4 张红包牌进去，根本没有 4 张」）：`redAside()` 按「万/筒/索 5 各 1 张」计数，手牌、副露缓冲、替换、整组替换四处都拦；牌库里已经用掉的红 5 直接置灰。
  - 副露上限前置（用户补充）：投放区每放一张就先查「这种牌全手还剩几张」，超 4 张当场拒收并提示，不等凑齐才报错。
  - 措辞白话：`立直（已经报立直了？）/ 没立直 / 立直了 · 已加 1 番`；`一发（立直后一圈内就胡了？）/ 不是一发 · 点一下加上 / 一圈内胡的 · 已加 1 番`；`最后一张牌（海底 / 河底）` 按钮改 `牌山最后一张 · 已加 1 番 / 不是最后一张`。
  - 实测（设计页与线上单文件各一遍）：投放区 `吃 s3s4s5 / 碰 p7p7p7 / 杠 z3z3z3z3` 三副全部自动上推、杠默认「明杠」→ `tapMeld` 变「暗杠」；非法 `m5+m7+z9` 不成顺子被退回、缓冲保留 2 张；红 5 第一张 true、第二张 false；宝牌托盘连点三次依次落到 `m9 → p1 → s2`；右侧那家 `face-right` 整屏 1194×834、手机 390×844 rect `[0,0,390,844]`；三麻 `walls = wall_right / wall_bottom / wall_left`（没有 wall_top）。
  - 推送：`67664b2`；线上 `ETag 6b257d65-332fc9`，`0x332fc9 = 3,354,569` 与 `git cat-file -s HEAD:widgets/w-005-riichi-score/index.html` 一致，`Last-Modified 2026-12-19 02:37:25 +0800`。
  - 本轮新坑：PIT-0042（旋转弹窗 transform 覆盖 translate、手机 margin:auto 不出负值）、PIT-0043（补丁锚点落在同段新增函数上，漏搬前面的函数）；总踩坑 P-063 / P-064。

- **V-20261218-01｜W-005 二十三轮：一发可计番 / 宝牌指示牌收进桌心托盘 / 三麻上侧牌山不再重复王牌 / 连点误触与长按删除 / 副露改成牌型页内联区（提交 4435a0b，2026-12-18 23:35）**
  - 一发：条件页在「立直」下面加「一发」开关（未立直时置灰、立直撤掉时自动清掉一发）；`detectYaku()` 的七对子分支与普通分支各补 `一发 +1 番`，`buildOpts()` 传 `ippatsu`。巡目无法从现有记录稳定推出，做成可点开关而不是自动判定。
  - 宝牌显示：原来指示牌画在牌山那 5 幢格位上，断点靠近拐角时 5 张会跨到相邻那面墙（两面墙都出现），侧墙那张还要转 90°，看着像「面对面」。改为桌心下方固定托盘（`.dora-hud`，5 格＝宝牌 + 第 1~4 杠），永远一行、不跨墙、不旋转；牌山只保留王牌金色高亮，不再在格位上画牌面。旧 `doraBox()` / `doraFaceStyle()` 一并删掉（`bakedDora()` 从「定义了没被调用」改成真正渲染）。
  - 三麻：布局是四麻建的，多一条 `wall_top`；`wallIndex()` 用 `wallSideKeys().indexOf()`，三麻 keys 里没有 `top` → base 落到 0，与下侧同号，导致王牌高亮在上下两条牌山同时出现（PIT-0040）。修法：`wallInner()` 里 `ghost = playerCount() === 3 && sideName === 'top'`，这条墙照旧画牌背但不参与断点/王牌分类。
  - 杠宝牌口径：`autoDoraCount()` 按录入张数算（杠宝牌是任何一家杠都翻，不按本手杠数截断）；条件页给出「已录 N 张 → 宝牌 X；宝牌 1 张＋每次杠 1 张」，并在 N > 本手杠数+1 时提示「多出来的请确认是别家杠翻的」。托盘格位带「宝 / 1杠 ~ 4杠」徽标。
  - 连点误触（PIT-0041）：`addTile()` 每加一张就整页重绘 → 弹层滚动归零 + 和牌张行从文字变 48 px 缩略图，牌库整排位移。修法：`openSheet(html,{keepScroll})` 同页重绘保滚动（翻页仍回顶部）、和牌张行写死 `height:48px`、手牌行 `height:58px` + `tiles scroll`（nowrap 横向滚）、`addTile()` 40 ms 同牌去重。
  - 长按删除（用户口径「下面一点加到上面，删的话就点住上面，长按之后删除」）：手牌轻点＝替换/设和牌张页，长按 0.45 s＝删除；`.tile.holding` 放大＋红边做按压反馈，指针移动 >12 px 即取消（横滑不受影响），删除后 500 ms 内吃掉补发的 `click`，不再打开一张已位移的牌。手牌上那个常驻「×」去掉，删除只有长按与编辑页两条路。
  - 副露区：牌型页里直接开一块「副露区」，顶部「手牌 / 顺子 / 刻子 / 杠」切换接收方（杠再选明/暗），点牌库那张牌直接成组（顺子点起始牌）；`addMeld()` 不再关弹窗、放完留在原页并 toast；删掉旧的「添加副露 / 杠」弹窗与 `openMeldSheet / renderMeldSheet / pickMeldTile / meldDraft`。
  - 三麻座位（同批修的第二处显示问题）：座位是靠角度反推的（`seatFromRot`：0°/270°/180°/90° → 0/1/2/3 号），三麻只有下/右/左三个座位却沿用四麻四个角度，导致「上侧画着一条第 4 家的 35000、左侧第 3 家反而空着」。改成三麻时 180° 返回不存在的座位号 9（`slotContent` 里 `seat >= n` 直接不画）、90° 映射到第 3 家；修后三麻只剩三条分数条（下/右/左），立直棒与自摸/胡按钮也跟着落到正确的三处。
  - 实测（本地设计页与线上单文件各跑一遍）：托盘 `hud 1 / 墙面上 0 张指示牌 / 5 格`、桌面 1194×834 下托盘 222×58 居中；三麻 `wall_top:0 / wall_bottom:4 / wall_left:3`、每面 18 幢、杠宝牌选择器禁用 7 张（2–8 万）；连加 6 张牌库 `top` 位移 0（改前 14）；长按 0.75 s 后手牌 13→12 且 `.holding` 已清；副露区刻子/杠均在弹窗未关的情况下成组；一发把平和+三色同顺+立直那手从 5 番抬到 6 番（`立直/一发/三色同顺`）；真实开局 `open=1 + beginDeal` → 托盘 5 格、`setDoraIndicator(0,'m9')` → 宝牌 m1 手上一对 → `宝牌×2`、庄家自摸 6 番 18000 分、四家 25000 → 43000/19000×3；手机 390×844 无横向溢出（`scrollWidth 390`）。
  - 本轮新坑：PIT-0040（三面牌山复用 0 号序号）、PIT-0041（整页重绘连点误触）；总踩坑 P-061 / P-062。
  - 推送：本机到 `github.com:443` 反复 `Connection was reset`，循环重试后推上（`4435a0b` R17 → `27ed9f1` R17b 去掉牌山可点样式 → `b32a34f` R17c 识别提示文案 → `1a50996` R17d 手牌去掉 `touch-action:pan-x`，避免挡掉整页竖滑导致长按误删 → `6955ba4` R17e 三麻座位按三面算＋删掉线上残留的 `doraFaceStyle`）。线上核对：`ETag 6b25595c-330d57`，`0x330d57 = 3,345,751` 与 `git cat-file -s HEAD:widgets/w-005-riichi-score/index.html` 完全一致，`Last-Modified 2026-12-19 00:03:40 +0800`；`verify-online.py` 逐字节比对 `same as blob: True`，新标记 `dora-hud / holdTileStart / DROP_LABEL / toggleDraftIppatsu / setDropTarget / keepScroll / lastAddTile / ghost = playerCount()` 全部命中，旧标记 `if (off < 5) cls += ' dora-hit' / openMeldSheet / doraBox` 全部为 0。

- **V-20261219-02｜W-005 二十五轮：牌库可拖拽（鼠标 / 平板 / 手机统一 pointer）、三区窄屏 2+1、立直一发标签去括号（2026-12-19 19:47）**
  - 拖拽：删掉原生 `draggable`/`dzDragFrom`/`dzOver`/`dzDrop`，牌库按钮改 `onpointerdown/onpointermove/onpointerup/onpointercancel`；8 px 阈值后建 `.drag-ghost` 跟手、`elementFromPoint` 给落点格子加 `.hot`，松手命中就 `dzAdd()`。`.tile-picker .tile{touch-action:none}` 让手指按住不被滚页吃掉；轻点仍按「当前接收格」放牌，拖完 350 ms 内的补发 click 丢弃。
  - 攒副修正：`dzPointerUp()` 只设 `draft.dropTarget`，不再重置 `draft.zoneBuf`（原来每拖一张就清空，顺子攒不成）；清空只由 `dzAdd()` 在换格时做。
  - 三区窄屏：`.zone-row` 改 `display:grid` 三列，`@media (max-width:520px)` 吃/碰各半、杠 `grid-column:1 / -1` 独占一行。
  - 文案：条件区 `<label>立直</label>` / `<label>一发</label>`，括号解释句删掉；「最后一张牌（海底 / 河底）」与按钮文字按用户口径保持原样。
  - 同步方式：`F:\ai\zhuoyou\.tmp\w005\patch-r19.py` 六段锚点补丁（css-zones / js-zones / picker-btn / picker-label / 立直 / 一发），跑完自检 `dzDragFrom|dzOver|dzDrop` 为 0、`dzPointerDown|dzPointerUp` 各 1。
  - 实测：设计页与线上单文件——拖动中 `ghost 1 / hot 1`、`sequence/s3s4s5`、`triplet/明`、拖到空白 `melds 2→2`；平板 820×1180 手指拖 s7×3 → `triplet/s7s7s7`、`scrollY 0`；手机 390×844 三格 `155/155/318`、`scrollWidth 390`；条件页标签只剩短词。
  - 本轮新坑：PIT-0044（原生拖放触屏不触发）、PIT-0045（落格时重置缓冲清掉前面几张）、PIT-0046（三区 flex 三等分在手机太挤）；总踩坑 P-065 / P-066 / P-067。

- **V-20261220-01｜W-005 交接书升 v6：把 R18/R19 状态全量写进交接，开篇加「一句话 / 一段话」（2026-12-20 04:29）**
  - 新文件 `F:\ai\zhuoyou\widgets\w-005-riichi-score\交接_W-005日麻牌局助手_v6_20261220.md`（初版 202 行 / 20,461 B，2026-12-20 04:37 修订后 274 行 / 27,131 B），v2~v5 保留；结构照 v5：读文件顺序表 → 开工前环境检查 → 改完怎么验 → 上一棒状态（功能清单 / R18 与 R19 实测数字 / PIT-0040~0046 / 待拍板）→ 红线 → 回话方式。
  - 开篇两块按用户口径写：「给下一个 AI 的一句话」＝先读准则留痕、只改 design 再用锚点补丁搬 index、必须语法检查＋探针＋截图；「给下一个 AI 的一段话」＝双文件漂移、`buf` 有牌不代表成副、原生拖放触屏不触发、`transform` 覆盖 `translate`、已上线≠验收通过、push 常失败要重试。
  - 关键实测：仓库与远程 `45ce0ab`、线上 `ETag 6b26709d-3338fd` = 3,356,925 B（`Last-Modified 2026-12-19 19:55:09 +0800`）、`git status` 57 项（5 个 `D wiki/*.md` 属别人删的、52 未跟踪）、`ui-layout.json` 槽位 tablet 50 / desktop 43 / phone 43 / desktop2 43。
  - 说明：交接文档按项目惯例不入库，本轮只写文档、未改页面代码，无新坑。

- **V-20261220-02｜W-005 交接书 v6 修订：一段话改成整段散文，新增「用户要求与偏好」一节（2026-12-20 04:37）**
  - 用户口径：「我要的是一段话。还有把要求给我写清楚，尤其是我的偏好。」
  - `F:\ai\zhuoyou\widgets\w-005-riichi-score\交接_W-005日麻牌局助手_v6_20261220.md`：第 -0.5 条由「五条坑」改成不分条的一整段散文；新增第 0.5 条「用户要求与偏好」，按 A 回话方式 / B 验收口径 / C 需求边界 / D 红线 / E 改完必做 五组，编号原样引用 `绝对准则` 第 0、4、6 条与 `U-01/U-02/U-04/U-07/U-11/U-15/U-22/U-95/U-101/U-119/U-120/U-136/U-139/U-152/U-182/U-184/U-188/U-190/U-193/U-213`，并把「附加文件要带上」按用户会话指令单独列出。
  - 新记偏好 **U-217**（交接文档写法）；总 WIKI 2026-12-20 04:37 条同步记录；本轮只改文档、未改页面代码、未提交。

- **V-20261220-03｜新增 W-006 计分器：以 W-004 为基底删功能改造，2–6 人、可配加分步长、可选到分高亮（2026-12-20 05:42）**
  - 新增页面 `F:\ai\zhuoyou\widgets\w-006-score-counter\design-score-counter.html`（单文件，无外部素材依赖），启动页 `F:\ai\zhuoyou\design\design-shell.html` 加第 6 张卡片「计分器」，顶部「6 个工具可用」与页脚「共 6 个工具」同步改。
  - 基底沿用 W-004：大桌面（34px 圆角、冷蓝描边、暗色叠层）、四边各 3 点共 12 个吸附点、座位卡尺寸 `min(440px,30vw,calc(51vh-19px))`、玩家色 / 金色强调 / 数字字体 / 拖动换座与按边旋转全部照搬；卡高由 0.48 收到 0.34（去掉减免行后收紧）。
  - 删掉：五色精灵球减免整行、球样式面板、规则书三页弹窗、进化路线弹窗、中央「璀璨宝石 · 宝可梦」标题与副标题、原宝可梦桌面底图（改纯 CSS 渐变 + 六边形网格底纹）。
  - 新增：人数 2–6（默认 4）、每人 0 分起、默认点一下 +1、设定浮层里 5 档加分模板 `1/10/50/100/1000` + 自定义 1–9999、可选「到分高亮」（留空即永不高亮）、卡上步长胶囊提示当前加分值、5 人以上顶排动态下移避开右上角控件。
  - 实测（`F:\ai\zhuoyou\.tmp\w006\probe.js`，CDP 无头 Chrome 真实鼠标事件）：1194×834 与 844×390 两档开局、6 人布局两两重叠 0 且与控件相交 0、`+1` 后为 1、切 `+100` 后为 100、阈值 18 时 18 分 `reached=true`、清空阈值后 100 分 `reached=false`、玩家 1 从顶排拖到左中（66.5%/16.58% → 10%/50%，旋转 90°）；截图 `F:\ai\zhuoyou\.screenshots\w006_01…w006_10`。
  - 待用户裁定：需求清单写「阈值 18 下 19 分不高亮」，与「谁到分谁高亮」冲突；当前按 ≥ 实现，18/19/100 都亮。
  - 新坑：项目 PIT-0047 / PIT-0048（总踩坑 P-385 / P-386）。未动 W-001～W-005 任何文件。

- **V-20261220-04｜W-005 二十六轮：竖屏改「请横屏使用」提示、算分页确定键内联、条件页立直文案按门前清判（2026-12-20 05:45）**
  - 竖屏：`.mj.baked` 按 1194:834 等比缩，390×844 下整桌压成 390×272 一条、开始键 33×12、胡键 25×16。改为 `@media (orientation:portrait)` 里整页只显示 `#rotateTip`（米白卡 + 棕描边 + 圆角 26px，跟现有 `.sheet` 一套材质），`body.table-mode .tablecard` 与 `.float-btns` 一起 `display:none`；横屏 844×390 逻辑不动。
  - 确定键：线上 `#confirmScoreBtn img` 请求 `../../assets/riichi-score/ui/user/live/btn-ok.png` → 404、`naturalWidth=0`；`btn-ok.png`（9,285 B）写进 `index.html` 的 `ASSET_DATA`，`src` 改 `${A(...)}`，源页仍走 assets。P-055 / P-057 同族第三次。
  - 立直口径：链路本身是通的——条件页开关写 `draft.riichi`，`buildOpts()` 传 `riichi`，`detectYaku()` 两个分支各有 `if (opts.riichi && closed) 立直 1 番`，`closed = supplied.every(m => !m.open)`，暗杠仍算门前清。实测：门前清+立直开 4 番 30 符（立直/门清自摸/一气通贯）、关掉 3 番 30 符（少 1 番）；吃一副+立直开 `closed:false` → 立直不计（日麻要门前清，判对）；暗杠+立直开 2 番 60 符。原按钮文案在副露手也写「已加 1 番」，与结果矛盾；改成 `openMeld` 判：有吃/碰/明杠时显示「立直了 · 有副露不算这番」，未立直显示「副露手不能立直」。
  - 同步方式：`F:\ai\zhuoyou\.tmp\w005\patch-r20.py` 六段锚点补丁（css-rotate / body-rotate / riichi-label / openMeld-def / ok-inline / ok-asset），自检 `src="../../assets/...btn-ok.png"` 为 0、`A(...)` 为 1、`openMeld` 定义 1。
  - 实测：本地源页与本地 index、线上各跑一遍——竖屏 `stage [0,0,0,0]`、`tip 390×844` 全屏；横屏 `stage 558×390`、开始 47×17、胡 36×23、确定键 `natural 150×59`、整页破图 0、点确定后 `25000 → 29000/23000/24000/24000` 并写入 `东一场 · 玩家1 和了`；线上控制台 0 条消息、0 个失败请求。
  - 提交 `6533a4a`（只改 `design-riichi-score.html` 与 `index.html`）；线上 `Content-Length 3,371,168`（仓库 LF 版；本地 CRLF 版 3,376,105）。
  - 本轮新坑：PIT-0049（竖屏硬塞横屏画布）、PIT-0050（确定键 assets 路径第三次）；总踩坑 P-387 / P-388。

- **V-20261220-05｜W-002 按压区改全屏 + 默认 3 人 + 倒数压到 3 秒（2026-12-20 05:42）**
  - 文件：`F:\ai\zhuoyou\widgets\w-002-start-player\design-start-player.html`（v2.4 → v2.5）；同步 `design-start-player.md` / `widget-start-player.md` / 本 wiki 的 W-002 行。
  - 全屏：`.hold-stage` 由 `width:min(92%,min(76vh,860px));aspect-ratio:1/1` 改为 `position:fixed;inset:0;width:100vw;height:100dvh`，`.pad` 同步 100vw/100dvh、圆角与投影归零、`hover/active/is-holding` 的 transform 置 none；手机档原 `min(94%,min(78vh,520px))` 那行删掉。实测 1194×834 与 844×390 两档 `stageRect`、`padRect` 都等于视口，`scrollWidth/scrollHeight` 也等于视口（无溢出）。
  - 点击触发位置：CDP 真实触摸派发，左上 `(6,6)` 与右下 `(W-6,H-6)` 各点一次，`phase` 都从 `idle` 变 `waiting`。
  - 玩家点：三人分别按 `(6,6)` / `(W-6,H-6)` / `(W/2,6)`，落点 `(36,25)` / `(1158,809)` / `(597,25)`，不再聚在正中；`DEMO_POS` 改成铺满整屏。
  - 默认人数：`let count = 3`、`#countVal` 3、`fiMain` 已就位 0 / 3、`#qCount` 3 位、底栏 3 位；实测 `countVal=3`、`#qList .q-row=3`。
  - 时长：`COUNTDOWN_SEC` 5 → 3，实测倒数 3.01 s（1194×834）/ 3.02 s（844×390）；按下到揭晓合计 6.57 s / 6.45 s（含 2.5 s 按住）。揭晓动画仍是 CSS 0.7 s 回弹 + 1.6 s 光晕。
  - 顺手修：`.drawer` / `.dbg` 收起时仍带 `box-shadow`，影子漏进全屏按压区右缘（像素实测 x=843 为 150,93,82，中部 224,138,126），阴影改挂到 `.show`；改后同点取样与中部一致。
  - 如实说明：这一页没有转盘，「抽取」是开局随机目标秒数（瞬时），没有可压缩的转盘动画；6–8 人一人一次模式仍是原居中圆按钮，本轮未改。
  - 截图：`F:\ai\zhuoyou\.screenshots\w002-before-1194x834.png`、`w002-before-844x390.png`、`w002-after-1194x834.png`、`w002-after-844x390.png`、`w002-after-waiting-1194x834.png`、`w002-after-waiting-844x390.png`；脚本 `F:\ai\zhuoyou\.tmp\w002-verify.js`。

- **V-20261220-06｜阿瓦隆辅助工具开源调研（2026-12-20 06:01，只调研不改代码）**
  - 文件：`F:\ai\zhuoyou\阿瓦隆辅助工具清单_20261220.md`（新增）；本 wiki 只做登记，未新增 W 编号、未建 `widgets/` 目录。
  - 用途：作为「开源引用留档」（见 WIKI 2026-12-12 开源引用留档制度）。清单里 27 个仓库逐个实测 stars / pushed_at / license / 语言，README 与关键源码（`game.ts`、`MissionTracker.tsx`、`VotePanel.tsx`、`VoteTable.tsx`）实读，在线 demo 真发 HTTP 请求，单文件项目拆 HTML 文案核功能。
  - 与本项目最相关的三条结论：① `huzhihen/avalon-vote-counter`（React 19 + TS，MIT 之外无证）源码结构正好对上「一屏看第几轮 + 票数够不够 + 刺杀环节」；② `xiaoyaoing/avalon-notes` 的「我的身份 / 一键遮屏 / 本车失败牌 / 票型表」是最像线下手机用的交互范式，但仓库只有构建产物；③ 单文件离线做法（PWA + 单 HTML）可照 `ggggg0422/Avalon` 与 `xiaoyaoing/avalon-notes`，两者都实测可用。
  - 死链照实记录：`avalon.ist`、`syh1en.asia` DNS 失败，两处 GitHub Pages 404；Gitee 取不到数（见 `F:\ai\rule\踩坑归档.md` P-390）。
  - 状态：待用户拍板是否立项成新工具（如 W-007）；未改 W-001～W-006 任何文件。

- **V-20261220-08｜W-006 计分器 v1.1：加分步长收成全场唯一一份（删掉每张卡的步长胶囊）+ 到分高亮默认留空（2026-12-20 06:16，提交 eea6671）**
  - 用户口径（原话要点）：「我不想出现同一局游戏里，每个玩家的加分规则不一样，一个人每个人每次加 10，那就所有人都是每次加 10，不要给我出现一个人是加 1，一个人是加 10」；「高亮阈值是我自己填的，默认必须空着，空着就任何分数都不亮」。
  - 改动：`F:\ai\zhuoyou\widgets\w-006-score-counter\design-score-counter.html` 删掉 `.p-step` 步长胶囊（CSS 两条、建卡 DOM、`updateStepUI` 里的引用全部清掉，`cards.push` 不再带 `stepChip`）；设定浮层标题改「全场加分步长 +N」并实时显示当前值、补一行「全场只有这一份步长，改一次所有人都按它加减；座位卡上没有单独的步长」；设定按钮 `title` / `aria-label` 同步显示当前步长；`+ / −` 的 `aria-label` 带上玩家号。高亮阈值输入框默认无值、阈值初值 0 = 不亮。
  - 本地实测（1194×834 / 844×390，`F:\ai\zhuoyou\.tmp\w006\probe-r2.js`，CDP 真鼠标点按钮）：`.p-step` 元素 0 个、卡顶只读「玩家 1」；步长改 10 后连点三个座位增量 `[10,10,10,10,10,10]`、终值 10/20/30；阈值留空点到 100 → `reached=false`、`anyReached=false`；填 18 → 18 与 19 都 `reached=true`；6 人改 100 → 回 4 人仍 `stepNow=+100`、再点 `+` 增量 100（20→120）；6 人两两重叠 `[]`、控件相交 0；手机横屏增量 `[10,10,10]`、100 分不亮、无溢出。
  - 线上复验（GitHub Pages，2026-12-20 06:12 起）：线上文件 37,435 B、SHA256 前 12 `0A614F4275FB`，与本地一致；同一套断言全过，`window.__errs` 本地/线上均为 `[]`。截图 `F:\ai\zhuoyou\.screenshots\w006_r2_*`（本地）与 `w006_r2_live_*`（线上）。
  - 新坑 `PIT-0053`（全局参数被做进每张卡的胶囊里，用户会理解成每人一套规则）；未宣布验收通过。

- **V-20261220-07｜W-002 按压区改四角圆角按键盘 + 目标时长收窄；W-006 计分器首次入库并上线（2026-12-20 06:10，提交 3f9e484）**
  - W-002（`F:\ai\zhuoyou\widgets\w-002-start-player\design-start-player.html`，v2.7）：`.hold-stage` 仍 `position:fixed;inset:0` 作整屏命中层（四角与缝隙点了都触发、手指点百分比仍按整屏换算），`.pad` 改绝对定位子元素 `inset:clamp(10px,1.7vh,18px)`、`border-radius:clamp(26px,4.2vh,42px)`，视觉是一块留呼吸位的圆角按键盘。触点圈 v2.7 起 `46×46px`、描边 `3px`（玩家深色）、外白圈 + 同色光晕（见 V-20261220-10）。目标秒数：`drawTarget(mode)` 按模式取 **同时按住 3–6 / 一人一次 3–5**，`resetGame`、`beginRound`（mode 先算再抽）、调试强制（3–6）、URL `target` 校验、底栏文案、进度环分母（/10 → /6）同步收窄；`demoSequential` / `state=countdown|holding` 的演示目标从 7 改 4–5。
  - 实测（本地 `file://` 与线上 GitHub Pages 各一遍）：1194×834 圆角 `35.028px`、四边呼吸位 14px；844×390 圆角 `26px`、呼吸位 10px；四角 + 缝隙点击 `phase` 均从 `idle` → `waiting`，`elementFromPoint` 命中 `holdStage`；2–8 人每档抽 120 轮（`resetGame` 60 + `beginRound` 60）结果为 2/3/4/5 人 `3/4/5/6`、6/7/8 人 `3/4/5`；真人 3 人流程倒数→计时→揭晓，`holding` 阶段 `target` 与开局一致。
  - W-006（`F:\ai\zhuoyou\widgets\w-006-score-counter\` 三件）首次提交入库；线上首页第 6 张卡片「计分器」能进，`+` 连点两次玩家 1 变 `2`，4 人默认布局与按边旋转正常。
  - 线上控制台：页面自身 0 报错、0 破图、0 失败请求；唯一一条是浏览器自动请求站点根 `https://cbw-sky.github.io/favicon.ico` 的 404（全站共用、非本页资源，改前就有）。
  - 新增项目坑 `PIT-0052`（命中层与圆角视觉块必须分层）；本轮只提交 W-002 三件 + W-006 三件 + `design\design-shell.html` 第 6 张卡片，工作区里 `wiki\` 删除、`wiki_桌游\`、`w-005` 相关等属别的会话在做的改动一律未带入。
- **V-20261220-09｜阿瓦隆2《亚瑟传奇》(QUEST) 规则核准（2026-12-20 06:50，只调研不改代码）**
  - 文件：`F:\ai\zhuoyou\阿瓦隆2亚瑟传奇_规则核准_20261220.md`（新增）；本 wiki 只做登记，未新增 W 编号。
  - 核心结论：中文口中的「阿瓦隆2：亚瑟传奇」= 英文 **QUEST**（2021，Don Eskridge / Indie Boards & Cards），不是《The Resistance: Avalon》第二版。没有组队投票、没有梅林、没有刺杀；新增「魔法指示物」「护身符 / 褪色护身符」「退休标记」，收尾是「最终任务：5 分钟讨论 → 盲眼猎手狩猎 或 好人最后机会（每人指两人）」。
  - 依据优先级：Devir 官方西语规则书 PDF（已下载 `%TEMP%\quest_es.pdf`，PyMuPDF 抽 12 页文本到 `F:\ai\zhuoyou\.tmp\quest_es.txt`）> RulesPal 英文全文转写 > 日文代理页 / 栢龍繁中商品页配件表 > 中文二手（龐奇、邪之推手、B 站）。
  - 已核死的三张表：①每人数的好/坏配比；②每人数的 1–5 轮上车人数（4 人局两面为 2-3-3-2 / 2-3-2-3）；③7 人以上仅第 4 轮要 2 张失败。
  - 照实记录的官方自相矛盾：6 人局公爵（表 0 vs 角色说明「6 人起」）；角色总数 26 张 /18 种 vs 宣传 25 characters；印刷版第 7 页漏「有猎手时三胜先狩猎」（KS 第 22 次更新勘误，二手转写）。
  - 缺口：可打开的中文官方规则书 PDF 没找到（栢龍页给的 `cloud.longshore.com.hk` 入口连不上）；导演剪辑版（Director's Cut）只有「2 版图 + 1 角色牌 + 1 规则卡」的实物清单，具体配置无公开文本；BGG 316287 页面被 Cloudflare 拦住未真正打开。
  - 产出：第七条「主持板字段清单」按这套规则重写（每轮：队长 / 上车名单 / 魔法指示物归属 / 逐人出牌 / 失败票张数 / 阈值 / 判定 / 下一任队长 / 护身符发放与查验），并明确列出基础版才有的字段（投票、流票、刺杀梅林、湖中仙女、王者之剑、兰斯洛特）不要抄。
  - 状态：等用户拍板三件事（中文术语口径、导演剪辑版是否要、可选角色默认开哪几个）；未动任何 `widgets/` 代码。
- **V-20261220-10｜W-002 触点圈放大加深（v2.6 → v2.7，2026-12-20 07:04）**
  - 文件：`F:\ai\zhuoyou\widgets\w-002-start-player\design-start-player.html`（只动 `.finger-dot` + `renderFingers()` 一行内联变量）；两份 md 的 36px 描述同步为 46px。提交 `7058bec`，已 push（前三次 `Connection was reset`，第 4 次成功）。
  - 改前（`getComputedStyle` 原样）：`36 × 36`、`margin:-18px`、描边 `2px solid rgb(234,150,137)`、填充 `rgb(249,222,216)`、阴影 `rgba(90,60,40,.5) 0 4px 10px -4px` + 外白圈 `rgba(255,255,255,.32) 0 0 0 3px`、编号 `13px`。
  - 改后：`46 × 46`（+27.8%）、`margin:-23px`、描边 `3px solid rgb(217,129,118)`（玩家深色 `col.d`，新内联变量 `--fk`）、外白圈 `2px` 但透明度 `.95`、新增同色光晕 `0 0 16px 3px`（`--fg` = 玩家色 + `80`）、投影 `rgba(90,60,40,.62) 0 6px 16px -6px`、编号 `15px`。
  - 实测两档视口（本地 `file://` 与线上各一遍）：1194×834 / 844×390 均读到 `46 × 46`、`3px`、`rgb(217,129,118)`；三人按住三圈间距 102~126px 不压叠；揭晓态赢家 `59.8px`、其余 `37.7px`，`dotWin 0.7s` / `winHalo 1.6s` 未变；松开 60ms 内点移除（`releaseMs 62~63`），`transition` 仍 `0.2s`。
  - 四角与缝隙仍触发：1194×834 四角 (2,2)/(1191,2)/(2,831)/(1191,831) + 缝隙 (7,417, gap 14px)；844×390 四角 + 缝隙 (5,195, gap 10px)，`phase` 均 `idle → waiting`，`elementFromPoint` 命中 `holdStage`。
  - **如实说明**：这一版没有 `pointermove`，圈只在按下那一刻定位，拖动手指不跟手（实测圆心位移 `0` px）；本次未新增也未删除，按「保持不变」处理，要真跟手另议。
  - 线上：ETag `6b270d0d-14c56`（= 85,078 B，与本地同尺寸），无头浏览器按住实测 46px；控制台仅站点根 `favicon.ico` 404（全站共用）。新增项目坑 `PIT-0054`（总踩坑 P-392）。未宣布验收通过。
- **V-20261220-11｜阿瓦隆2《亚瑟传奇》(QUEST) 现成辅助工具调研（2026-12-20 07:06，只调研不改代码）**
  - 文件：`F:\ai\zhuoyou\阿瓦隆2亚瑟传奇_辅助工具调研_20261220.md`（新增）；本 wiki 只做登记，未新增 W 编号。
  - 判据先定死：有魔法指示物 + 有护身符/褪色护身符 + 终局是最终任务（盲眼猎手狩猎 / 好人最后机会）+ 没有组队投票与梅林刺杀，四条全中才算适用。
  - 三条有意义候选（**全部 `license=null`，只能参考不能拷贝**）：① `postman777li/Avalong`（TypeScript/React + Node Socket.IO，`magic=13 amulet=18 hunt=40 vote=0 merlin=0 assassin=0`，`docs/rule-config.json` 把配比 / 每轮人数 / 护身符发放轮 / 双失败阈值 / 300 秒讨论 / 三胜后猎杀写成数据表，带五组测试，demo 200 冷启动 23.5 s）；② `zhangjh915/Avalon2-WX_mini-program`《圆桌秘闻》（微信小程序 + 云函数，5–10 人，终局角色能力服务端判定，自评 V0.1 Beta）；③ `FrozenfireMinghang/quest-robot`（Node + discord.js，4–6 人，纯引擎 + 三组测试，明写无组队投票）。
  - **补上 V-20261220-09 的第 1 个缺口**：中文官方规则书 PDF 在 ② 的仓库 `docs/rules/阿瓦隆2 游戏完整说明书.pdf`（1,130,195 B / 14 页 / 内嵌等线+雅黑+宋体，raw 直链 200）；内容未逐页抽文核对，权威性待人工比对。
  - 判不适用：`karyl-chan/plugin-quest-game`、`0Miles/plugin-quest-game`（实为基础版阿瓦隆）、`StarfallMark/astrbot_plugin_game_companion`（AGPL-3.0，`avalon.py` 梅林 8 处无魔法/护身符）、`only307/dealing-assistant`（梅林/派西维尔）；`one-answer/awalong2` 有魔法+护身符但保留基础版 `TEAM_VOTE`、`GamePhase` 缺 `FINAL_QUEST`（第 706 行必抛 AttributeError）、官网 530 → 用不上。
  - 通道现状：BGG 页面与 files 页 403、xmlapi2 401、`api.geekdo.com/api/geekitems` 只给元数据（`file` 出现 0 次）→ files / variants 一条都取不到；iOS（US+CN）无任何 QUEST App；Google Play 打不开；Gitee 三条查询 + 对照 `q=vue` 全为 `[]`（P-390 复现）；中文侧无可下载计分表 / 记录表。
  - 结论：现成能直接抄的没有；自己写最省事的起点是照 `Avalong` 的 `rule-config.json` + `engine/game.ts` 做数据表与状态机，字段对齐 V-20261220-09 那份《规则核准》，界面套本项目现成外壳，中文术语用 ② 里的 PDF 兜底。新增总踩坑 `P-393`（同名异作必须用独有机制词计数判定）。未动 `widgets/` 代码，未 commit，未宣布验收通过。
- **V-20261220-12｜新增 W-007 主持台（阿瓦隆2 全套 + 瞎掰王只播），首页加第 7 张卡片（2026-12-20 07:5x，未 push）**
  - 用户口径：主持台要能「选游戏 → 选哪个板子（=角色表）→ 选这局几个人、里面有哪些角色 → 告诉我可不可以 → 跳这个角色表对应的主持词视频 → 点一下播放」；后又补两条：① 别从零写选角色逻辑，找基础版《阿瓦隆》现成的「人数 + 角色选择 + 合法性校验」抄过来再换数据层；② 做成通用底座，每个游戏在数据里声明自己走哪几步，瞎掰王这类只播视频的跳过人数与角色。
  - 新建 `F:\ai\zhuoyou\widgets\w-007-host-podium\`：`design-host-podium.html`（页面）、`data/host-podium-data.js`（唯一要改的数据文件）、`widget-host-podium.md`、`design-host-podium.md`。
  - 抄的开源代码（逐段写进主文档第五节）：`AlexLomm/avalon-engine`（MIT）`src/configs/level-presets.config.ts` 的「人数→好坏数」表结构 + `src/roles-assigner.ts` 的「先放指定角色、余位按阵营补忠臣/爪牙」+ `preparation-state.ts` 的启动顺序；`ImperialOctopus/avalon-app`（Apache-2.0）`lib/src/script_service.dart` 的「按在场角色拼主持词」思路。未抄：ProAvalon（房间状态机，与本段不重合）、huzhihen / ggggg0422（无许可证）。
  - 数据来源：`阿瓦隆2亚瑟传奇_规则核准_20261220.md`（主依据）+ 中文 14 页说明书 PDF（已用 PyMuPDF 抽 14 页全文核对，配比表一致）+ `postman777li/Avalong/docs/rule-config.json`。冲突照实标：6 人局公爵（表记 0 / 英文角色说明 6 人起）、盲眼猎手最低人数（英 6 人 / 中文说明书全人数）、捣乱者（6 vs 7）、不情愿的领袖阵营对不上、边缘人/破坏者/兰斯洛特人数未写、导演剪辑版原文未冻结。
  - 改动：`F:\ai\zhuoyou\design\design-shell.html` 加第 7 张卡片「主持台」（橄榄绿麦克风图标），顶栏胶囊与页脚都从 6 改 7；`design/design-shell.md` 同步列数、配色表、跳转与截图说明。
  - 实测（`F:\ai\zhuoyou\.tmp\w007-verify.mjs`，headless Chrome + CDP，本地 `python -m http.server 8799`）：21 项断言全 PASS——首页 7 卡、第 7 张能进；5 人默认 `data-ok=1` 且「看主持词」可点，点后 iframe 实载 `player.bilibili.com/...BV1va411k7a3...`（456×295、HTTP 200、画面在播）；4 人通过但明确写「这条还没配视频」且无 iframe；6 人通过；5 人+疯子（3 好 3 坏）、4 人+疯子（2 好 3 坏）、6 人塞 4 个好人（好人位不够）三组非法全被拦并写清原因；推荐包 6 人通过、导演剪辑版标待核；瞎掰王只剩播放一步且写「这段还没配视频」；1194×834 与 1024×768 均无横向滚动、0 脚本报错。
  - 截图 `F:\ai\zhuoyou\.screenshots\w007_*`（13 张），结果 JSON `F:\ai\zhuoyou\.tmp\w007-verify-result.json`。
  - 状态：未推上线、未宣布验收；等用户给 4/6 人等其他配置的视频地址与瞎掰王视频地址。
- **V-20261220-12｜QUEST 按人数角色配置三源对照表 + 圆桌秘闻小程序核清（2026-12-20 07:19，只调研不改代码）**
  - 文件：`F:\ai\zhuoyou\阿瓦隆2亚瑟传奇_角色配置对照表_20261220.md`（新增）；本 wiki 只登记，未新增 W 编号。
  - 表 A（4–10 人基础配比 + 护身符发放点 + 坏方失败次数）与表 B（每轮 1–5 轮上车人数 + 双失败轮）在《规则核准》、14 页中文 PDF、`Avalong` 三处**完全一致**；表 C（19 个可选角色的最少起用人数）三处有 8 处口径不同，已单列 C1–C14 冲突清单，未替任何一方填平。
  - PDF 本轮首次逐页抽文成功：PyMuPDF 抽 14 页 8,901 字符（逐页 135–802 字符），抽文 `F:\ai\zhuoyou\.tmp\quest\quest_zh.txt`；新发现 PDF 第 1 页写 36 张角色牌、正文列 27 个角色名（比英文标准版多 8 个），第 12–14 页还有「猎杀变体 / 未知角色变体 / 导演剪辑版」三套规则，其中导演版配比表抽文列错位、未逐格还原。
  - 小程序核清：4 个页面（index / room / play / result）+ 云函数 `avalonGame`（`gameCore.js` 规则引擎 + `index.js` 20+ 接口）；规则写死在代码常量（`roleInfo` 27 键、`missionPresets` 只 5–10、`roleLimits`、`factionTotals`），客户端与服务端各一份；身份、任务、魔法、护身符、5 分钟讨论、猎杀、最终指认、公爵/大公/学徒/叛徒/揭露者修正都有实现；测试 24 个 295.1 KB；**无 LICENSE、无根 README、无运行截图**；`appid` 与云环境是作者的 → **能导入、开不了一局**，换自己的 AppID + 云开发环境 + 上传 113 个云存储图，半天到一天可跑 5–10 人；4 人局不支持。
  - 新增总踩坑 `P-394`（多版本并表：角色集与译名不同、PDF 表格抽文按列错位）。未动 `widgets/` 代码，未 commit，未宣布验收通过。
- **V-20261220-13｜W-006 计分器 R3：卡上新增「本局所选游戏的积分项」（卡卡颂 / 花砖物语 / 拉斯维加斯），6 人两档不溢出（2026-12-20 09:0x）**
  - 用户口径（原话要点）：原来宝可梦卡上「精灵球减免」那一块现在空着，要放「本局所选游戏的积分项」；不选游戏时界面必须跟现在完全一致；选了游戏逐项填数量、按官方规则折算、实时进总分，改小或清零要回落；每个游戏做成独立数据块方便以后加；分值规则写进页面（折叠说明）；6 人局桌面 1194×834 与手机横屏 844×390 都不许撑破；只动 w-006 与首页，不碰 w-007。
  - 文件：`F:\ai\zhuoyou\widgets\w-006-score-counter\design-score-counter.html`（唯一的页面文件，单文件无外部依赖）；两份 md 同步（`widget-score-counter.md` 新增第七、八节，`design-score-counter.md` 新增第七、八节）。
  - 数据层：`GAMES` 对象三个游戏各一块（`carcassonne` 9 项、`azul` 3 项、`lasvegas` 6 项），每项 `{k,name,tip,wide,fields[],calc(v)}`，以后加游戏只加一条对象 + 一个按钮。
  - 分数模型：`总分 = base(手填底分) + bonus(积分项合计)`，任何一次改项都整份重算；手填分数按 `base = 输入 − bonus`（下限 0）回存；每个游戏的输入按 `players[i].picks[游戏]` 分开存，切走再切回原样恢复。
  - 布局：`.table.game-on` 把卡宽收到 `min(340px,28vw)`、卡高改 `auto`；落座环换成上 / 下各 3 点（20/50/80%），`y` 按实测卡高反算并兜底「上排 + 卡高 + 8px ≤ 下排」；普通与游戏模式座位各存一份，切游戏不打乱拖过的座位。
  - 实测（`F:\ai\zhuoyou\.tmp\w006-r3.js`，CDP 无头 Chrome 真点，结果 `F:\ai\zhuoyou\.tmp\w006-r3-local.out.txt`）：卡卡颂「完成道路 6 块 + 完成城市 5 块 2 盾 + 完成修道院 1 座 + 农田 2 个完成城市」各项 `+6/+10/+4/+9/+6`、总分 **35**（手算一致）；道路 6→4 总分 35→**33**、4→0 得 **29**；农田 − 到 0 得 26→**23**；花砖 3 行 / 2 列 / 2 色 = `+6/+14/+20` **40**；拉斯维加斯 3 张×20 千 + 2 张×50 千 = `+60/+100` **160**；切回不选游戏 `.item-grid` 计算值 `none`、卡高 122、分数回 0；6 人桌面卡 334×229、6 人手机卡 236×128，两档重叠 / 控件相交 / 超出桌面全部 `0`，54 个积分格无残格；`window.__errs` 两档均 `[]`。
  - 截图 `F:\ai\zhuoyou\.screenshots\w006_r3_01..10_*.png`（桌面 8 张、手机横屏 2 张）。
  - 新增项目坑 `PIT-0056`（积分项网格稀疏排布留空洞多出一行 + 两排卡按百分比算的上下边距会叠 8px）。提交与线上见本节后续补记；未宣布验收通过。

  - 收尾：提交 `5efb658`（只带 `widgets/w-006-score-counter/` 三个文件），`git push origin main` 第 1 次即成功；线上与本地同为 54,779 字符，线上复跑同一支脚本结果 `F:\ai\zhuoyou\.tmp\w006-r3-live.out.txt`（35 / 33 / 29 / 26 / 23 / 40 / 160 / 复原 0 / 6 人两档重叠全 0 / 控制台 `[]`），与本地逐项一致；截图前缀 `w006_r3_live_`。未宣布验收通过。

### V-20261220-14 W-005 日麻牌局助手：条件页「海底 / 河底」一行改版（2026-12-20 19:17）

- 用户口径（原话要点）：把「最后一张牌（海底 / 河底）」里的「最后一张牌」删掉，标签只写「海底 / 河底」；那一排点选按钮的字全部改成「是 / 否」；按同页其它项对齐重排，别比上下宽、别挤成一条。
- 改动（`design-riichi-score.html` 与 `index.html` 同版，锚点补丁 `F:\ai\zhuoyou\.tmp\w005\patch-r21.py`）：① `<label>最后一张牌（海底 / 河底）</label>` → `<label>海底 / 河底</label>`；② 原来一条整宽按钮（文案「不是最后一张 / 牌山最后一张 · 已加 1 番」）换成 `.seg` 里两个按钮「否 / 是」，内联 `flex:1 1 0;min-width:0;max-width:100%` 让两个键平分该列，选中键走 `.sheet .seg .btn.on` 金底；③ 底部说明补一句「海底 / 河底选「是」：牌山摸最后一张＝海底摸月 +1 番，荣和别家打出的最后一张＝河底捞鱼 +1 番。」
- 实测（`F:\ai\zhuoyou\.tmp\w005\probe-r21-haitei.js`，CDP 无头真点，结果 `F:\ai\zhuoyou\.tmp\w005\r21-before.out.txt` / `r21-after.out.txt` / `r21-index.out.txt` / `r21-live.out.txt`）：改前该格是 `button.btn` 339×44、文案「不是最后一张」；改后 `div.seg` 起于 x=601、宽 339、高 44，与同列「立直」条（339×44）、同排「赤 5」步进器（339×46）同列同宽；按钮实测 `["否*","是"]`；点「是」→ `draft.haitei=true`、`buildOpts().haitei=true`、番数 3 番 → 4 番并出现 `海底摸月`（点数 6000 → 11700）；点「否」→ `haitei=false`、按钮回 `["否*","是"]`；再点「是」仍为 `["否","是*"]`（不会卡在反状态）。手机 390×844：`docW=390` 无横向溢出，两键 74×44 并排不换行。
- 线上：提交 `b81464c`（只带 `design-riichi-score.html` 与 `index.html`），`git push origin main` 第 1 次成功；线上 `https://cbw-sky.github.io/zhuoyou/widgets/w-005-riichi-score/` 复跑同一支探针，标签与两键一致、点「是」得 4 番含 `海底摸月`、控制台 `[]`、破图 0。
- 截图：`F:\ai\zhuoyou\.screenshots\w005_r21_before_cond_desktop.png`（改前）、`w005_r21_after_cond_desktop_on.png` / `_off.png`（改后）、`w005_r21_after_cond_mobile390.png`、`w005_r21_live_cond_desktop_on.png` / `_off.png`（线上）。

### V-20261220-15 W-005 日麻牌局助手：条件页列项顺序重排（2026-12-20 19:35）

- 用户口径（原话）：条件页那一列按「从左到右、从上往下」依次是 场风（含自风）→ 本场 → 供托 / 立直棒 → 赤 5 → 宝牌数量 → 拔北（仅三麻，有才跟在宝牌后面）→ 立直 → 一发 → 海底 / 河底；只改排列顺序与随之而来的行距对齐，不改任何计分逻辑与数值联动。
- 改动：`design-riichi-score.html` 的 `pageCond` 里 `.grid2` 子项整块重排（只挪位置，`stepField(...)`、`${draft.akaOv != null ? ...}`、`setDraftNum`、`toggleDraftRiichi/Ippatsu/Haitei` 表达式一字未改）；`index.html` 用锚点补丁 `F:\ai\zhuoyou\.tmp\w005\patch-r22.py` 抽 design 的整块替换过去，两文件同版。
- 最终顺序（行号＝`design-riichi-score.html` / `index.html`）：场风 / 自风 3779 / 3782；本场 3784 / 3787；供托 / 立直棒 3785 / 3788；赤 5 3786 / 3789；宝牌数量 3788 / 3791；拔北（三麻）3790 / 3793；立直 3791 / 3794；一发 3793 / 3796；海底 / 河底 3795 / 3798。
- 实测（`F:\ai\zhuoyou\.tmp\w005\probe-r22-order.js` 与 `probe-r22-sanma.js`）：四麻 1194×834 顺序与目标一致，四行分别是（场风|本场）（供托|赤5）（宝牌|立直）（一发|海底），格宽 339、格高 64 / 62；手机 390×844 格宽 154、四行同上、`docW=390` 无横向溢出；三麻（`players=3`，`northRule=nuki`）顺序里「拔北数量（三麻）」插在第 6 位（宝牌之后、立直之前）；数值联动未破：赤 5 输入框自动显示手牌红 5 张数 `2`（`m5r`、`p5r`），宝牌仍 `0`、本场 `2`、供托 `1` 原样带回；点「立直」后「一发」从 disabled 变可点、点完 `riichi/ippatsu` 都 `true`；「海底 / 河底」点「是」仍 `haitei=true`，算分得 4 番含「海底摸月」（11700）。
- 线上：提交 `683371b`，`git push origin main` 第 1 次成功；线上复跑同一支探针，桌面 1194×834 与手机 390×844 / 横屏 844×390 顺序全部与目标一致，控制台 `[]`。截图 `F:\ai\zhuoyou\.screenshots\w005_r22_*`。

### V-20261220-16 全站配色压暗一档：启动页 + W-001 / W-002 / W-003（含 samples/annotate）（2026-12-20 23:5x）

- 用户口径（原话要点）：「默认配色太亮了，看着眼睛疼，把每个用默认配色的页面都降低一点亮度」「统一把底色和亮部压暗一档（保留原有配色关系和识别度，不改布局、不改文案、不改功能）」；不要动 `F:\ai\zhuoyou\widgets\w-007-host-podium\`；有线上单文件副本的一起同步。
- 盘点结论（实测，不是看代码猜）：仍用默认暖奶油亮色的只有 5 个文件——`design\design-shell.html`、`widgets\w-001-turn-timer\design-turn-timer.html`、`widgets\w-002-start-player\design-start-player.html`、`widgets\w-003-dice-roller\design-dice-roller.html`、`widgets\w-005-riichi-score\samples\annotate.html`。**W-004 / W-005 / W-006 原本就是深色**（W-004 桌面平均 L\* 8.8、W-005 11.9、W-006 7.9），W-005 的 `index.html` 单文件副本同版深色，故这三页 0 改动。
- 换算规则（全站同一套，写在脚本里可复算）：CIELAB 里亮部（L\* ≥ 50）整体 `L* -= 12`（≈ 一档），深色（L\* < 50，主文字/深块）`L* × 0.70` 按比例收，`a*/b*` 不动以保持色相与冷暖关系；近白 `rgba()` 高光与半透明深字同样按此换算并保留 alpha；`<meta name="theme-color">` 一并更新。
- 关键色值（改前 → 改后）：页面底 `#f1e5d3 → #cfc3b2`；卡片 `#fffdf7 → #dddbd5`；描边 `#e8d9c1 → #c6b8a0`；主文字 `#4a4137 → #372e25`；次文字 `#8a7c6a → #6b5e4d`；弱文字 `#b4a591 → #948672`；珊瑚主色 `#ea9689 → #c7766b`；背景渐变 `#fff9ee/#f0dfc8/#ddc5a6/#c9ab88 → #ddd7cc/#cebea7/#bba486/#a88b6a`。
- 实测亮度（1440×900 同尺寸截图整图统计，平均 L\* / 亮部 ≥90 的像素占比）：启动页 87.7→75.7 / 58.1%→0.0%；W-001 89.2→77.4 / 70.9%→0.0%；W-002 69.3→57.4 / 1.8%→0.0%；W-003 82.5→70.5 / 22.3%→0.0%。
- 文字对比度（真机渲染后按「文字色 vs 祖先链合成底色」取 WCAG 比值，取最低那块）：启动页 2.31→2.50；W-001 1.98→2.10；W-002 7.03→5.84；W-003 8.17→7.21。最低值全部**没降**或降幅可解释（W-002 珊瑚底整体压暗后中灰底与深棕字更接近），主行正文仍 5.84~7.21，远高于 AA 4.5；启动页与 W-001 那两块 2.3~2.5 是原有的 `--ink-3` 页脚小字与彩色座位号，改动前就很低、本次只升不降。
- 功能回归（无头 Chrome 真点）：W-001 点大圆 `00:30 → 00:29`；W-002 `pointerdown` 后 `hold-stage` 类变化正常；W-003 点骰子出现 `is-rolling` 且骰面重绘；四页 `pageerror` 均为 0；全仓检查确认没有任何 JS 解析/比较颜色字符串（`getComputedStyle().color`、`hexToRgb`、`=== '#xxx'` 全 0 命中），配色改动不会影响逻辑。
- 文件与证据：改的是 5 个 HTML（只改颜色字面量，一行布局/文案/脚本都没动）；对照截图 `F:\ai\zhuoyou\.screenshots\palette-dim-20261220\`（`before\` / `after\` / `*-before-vs-after.png` 左改前右改后，同尺寸 1440×900）；文档同步 `design\design-shell.md`、`widgets\w-001-turn-timer\design-turn-timer.md`、`widgets\w-002-start-player\design-start-player.md`、`widgets\w-003-dice-roller\design-dice-roller.md` 的配色表。
- 新增项目坑 `PIT-0058`（「整站压暗一档」不能只改 CSS 变量：大量色值是硬编码字面量，且匀速压暗会把落在大面积中灰底上的深字对比度拉低）；同批总坑 `P-409`、总偏好 `U-230`、项目验收条目 `ZY-026`、总验收条目 `Z-024`。
- 上线（2026-12-21 00:2x）：提交 `2c760ad`（只带 4 个页面 + 4 份 design 文档，共 8 文件；`git add` 前后都核对过暂存清单，另一会话未提交的 `wiki_桌游/README.md`「4 个工具→7 个工具」等改动与 `wiki/*.md` 删除**没有**被卷进来——本次先把 `design/design-shell.md` 里混着的他方改动临时保存、回退、只提交配色那几行，提交后再还原）。`git push origin main` 第 1 次即成功（`e5e651b..2c760ad`）。
- 线上复验（`https://cbw-sky.github.io/zhuoyou/`，轮询到 HTML 出现 `#cfc3b2` 后再测，无头 Chrome 1440×900 真渲染）：`--paper` 实测已是 `#cfc3b2`；平均 L\* 与亮部 ≥90 占比——启动页 75.7 / 0.0%、W-001 77.4 / 0.0%、W-002 57.4 / 0.0%、W-003 70.5 / 0.0%，与本地新版逐项一致；最低文字对比度 2.50 / 2.10 / 5.84 / 7.21，与本地一字不差；四页 `pageerror` 全 0。线上截图与「改前 vs 线上」对照在 `F:\ai\zhuoyou\.screenshots\palette-dim-20261220\live\`。未宣布验收通过。
- 本次未动：`F:\ai\zhuoyou\widgets\w-007-host-podium\`（另一会话在改）、`F:\ai\zhuoyou\widgets\w-005-riichi-score\samples\eval-gallery.html`（另一套中性灰白，按用户指示保持现状）。
- 注意（照实记）：这次 `git add` 时 `design-riichi-score.html` 里还有另一个会话正在写、尚未搬进 `index.html` 的改动（`.sheet .field .btn.on` 选中态描边、`meld-chip .ml-alt`、王牌幢位 title 等），被一起提交进 `683371b` 的 design 侧；线上 `index.html` 只含本次排序改动，行为不受影响。要拆开需等那个会话收尾后单独梳理。

### V-20261221-01 新建项目验收条件清单 `F:\ai\zhuoyou\验收条件.md`（2026-12-21 00:00）

- 依据：`F:\ai\rule\绝对准则.md` 第 9 条（犯过的错当场回写成验收条件）、第 10 条（验收不达标自己做到标准）。
- 内容：25 条（致命 3 / 严重 11 / 一般 10 / 轻微 1，总权重 500）；《开工前初始版》12 条（按 W-005 立项口径回溯，不假装当时就有文件）+ 回填 13 条。
- 2026-12-20 当轮 14 起事故逐条对上：ZY-001 ~ ZY-006 收在项目表，其余 8 起收在 `F:\ai\rule\总验收条件.md`（Z-001 / Z-002 / Z-003 / Z-004 / Z-006 / Z-007 / Z-008 / Z-009）。
- 计分：致命 40 / 严重 25 / 一般 10 / 轻微 5；单条扣分 = 权重 ÷ 参验总权重 × 100；加权得分 = 100 − 未过扣分合计；任一致命未过总分记 0；低于 95 不许交付。
- 抽检（本轮真跑 3 条，权重合计 120，3 条全过）：ZY-001 三麻选牌 `sanmaNoTile` 在 `design-riichi-score.html` L3430、`tilePickerList` L3434、列表构建点 L1850 已带过滤；ZY-002 副露 4 张守卫 L3487 / L3554 / L3597，`index.html` 同步守卫 L3530 / L3640；总表 Z-004 发布件 `ASSET_DATA` 100 键、`A()` 字面量实参 0 未命中、9 个资源目录 9/9 存在。
- 边界：只新建清单与版本记录，未改任何页面代码；未动 `w-007-host-podium`（另有会话在写）与全站配色。

### V-20261221-02 W-007 主持台 v9：配色统一、三档口吻、上一步、去重、阵营说明、瞎掰王多轮、BGM 释放、导演剪辑版更正（2026-12-21 00:2x）

- 提交：e1f6d48（v9 主体）/ e5e651b（修 xiaModeFor 残留引用）/ 67bf6c6（文档）。线上：https://cbw-sky.github.io/zhuoyou/widgets/w-007-host-podium/design-host-podium.html
- 内容：瞎掰王改夜色底与阿瓦隆统一；新手 / 普通 / 老手三档口吻两个游戏通用，「本轮口吻」搬进游戏界面；新增「上一步」；「播放本句」→「播放」；删 T30 与 7 条重复 tip；获胜条件补阵营与颜色；瞎掰王去人数控件、同界面连续多轮、跳过卡死修复；返回键回配置层；BGM 默认 70%、三条离开路径释放音轨；导演剪辑版按官方 FAQ 更正为「三胜直接获胜、不触发猎杀」。
- 实测：本地 .tmp/w007r15-verify.mjs 17/17、线上 .tmp/w007r16-online.mjs 11/11；截图 w007r15_* / w007live9_*。
- 新增踩坑 PIT-0060 / PIT-0061（总踩坑 P-410 / P-411），新增验收条件 ZY-027 / ZY-028。

### V-20261221-03 W-007 主持台 v10：文档口径对齐、删空控件、游戏界面只留播放/音量（2026-12-21 01:1x）

- 文档：widget-host-podium.md 298 / 303 行改成与 432 行一致，并留「已于 v9 更正，见 432 行」。
- 界面：删掉瞎掰王建房页那格点不动的「轮次」；游戏界面收走「本轮口吻」与 BGM 选曲（1-1 / 2-1 / 自动 / 静音 / 音乐暂停），只留播放/暂停 · 上一步 · 下一步 · 音量条；选曲与音乐暂停移回建房页。
- 实测：.tmp/w007r17-verify.mjs 12/12；1194×834（scrollH 834 / app 798）与 1024×768（768 / 732）均不溢出；音量条 40% 时 cap=0.4、音轨 0.372；BGM 仍按阶段自动切、默认 70%。
- 新增踩坑 PIT-0062 / PIT-0063（总踩坑 P-412 / P-413），新增验收条件 ZY-029 / ZY-030。

### V-20261221-04 全站换夜色系（启动页 + W-001 / W-002 / W-003）+ DC 角色表 4/5 人文案按官方原文改口径（2026-12-21 16:0x–16:5x）

- 用户口径（原话要点）：上一版「只做亮度下移」判死，要求「换色调（深褐 / 墨绿 / 暗蓝一路低明度低饱和），四页一套色，字要看得清」，且 `w-005 / w-006 / w-007` 一个都别碰；DC 角色表 6–10 人按官方原文列全，4/5 人先锁着。
- 配色（只改颜色字面量，布局 / 文案 / 脚本一行未动）：`design\design-shell.html`（323 行 / SHA256 前 12 位 `6F7E09FF48C9`）、`widgets\w-001-turn-timer\design-turn-timer.html`（1701 / `0AA976021AEF`）、`widgets\w-002-start-player\design-start-player.html`（2042 / `31B1AD14CD93`）、`widgets\w-003-dice-roller\design-dice-roller.html`（570 / `BC13B4C61861`）。现行令牌：`--paper #332e27`、`--card #373634`、`--line #433d33`、`--ink #cdc6bf`、`--ink-2 #aba297`、`--ink-3 #b3aca2`、主色 `--accent #603e39`；背景 `radial-gradient(130% 80% at 50% -10%, #373530 → #332c23 → #2d2418 → #453a2c)`。
- 本轮补的三处（上一版夜色系遗留）：① 四页背景渐变末档 `#544636/#554737` 与倒数第二档相差 15 个 L\*，页面下方一条亮带 → 收到 `#453a2c`，纵向 L\* 台阶由 10.6 降到 5.1；② 重扫 `rgb()/rgba()` 字面量，确认近白 `rgb(221,221,221,.11/.12)` 只作低 alpha 光晕、`rgb(217,206,198,.86)` 只作浅色文字，不存在大面积近白填充；③ 座位 8 色与 W-002 按压区已全部换深色版。
- 实测（`F:\ai\zhuoyou\.tmp\pal-r2-measure.mjs`，无头 Chrome 1440×900 真渲染 + 截图像素分析；改前取 2026-12-20 压暗版同尺寸图）：整图平均 L\* / 亮部（L\*≥90）占比 / 最低文字对比度——启动页 22.3 / 0.00% / 4.93，W-001 24.4 / 0.00% / 4.62，W-002 26.9 / 0.00% / 4.88，W-003 20.7 / 0.00% / 6.52；四页 `pageerror` 全 0。纵向 L\* 采样（上→底）：启动页 20.1→25.2、W-001 22.3→24.8、W-002 33.3→25.0、W-003 20.5→25.2。
- 交互回归（`F:\ai\zhuoyou\.tmp\acc-r2.mjs`，17/17 通过）：启动页 7 张卡片逐个点开全部渲染、无报错、无横向溢出；W-001 点圆盘 00:30→00:29、带存档二次加载不白屏；W-002 按下 idle→waiting；W-003 `待掷→投掷中→已出结果`；W-005 单文件 `file://` 打开正文 1524 字、无报错；W-006 点「+」0→1；W-007 1194×834 `scrollHeight 834` 不溢出、无报错。手机 390×844：三页 `scrollWidth` 均为 390、可见控件 0 出屏。
- DC 角色表（`widgets\w-007-host-podium\data\host-podium-data.js` 531 行 / `4269934738EC`，页面 `design-host-podium.html` 1525 行 / `864B97069553`）：6–10 人按官方原文列全（6 人 3 好 3 坏、7 人爪牙 2、8 人加忠臣、9 人大公替公爵爪牙 3、10 人 5 好 5 坏），`boards[2].required` 与 `either`（侍从/捣乱者二选一）联动；4/5 人仍锁着，但文案改成官方口径——「从 3 张正义方角色牌里随机取 2 张，再和邪恶方角色牌洗匀发牌，多出的那张面朝下扣在版图下」，因此官方表这两档比人数多列 1 张（4 人 5 张、5 人 6 张）是扣置牌，不是配比错；`dcRules` 补两条官方例外（6 人以上盲眼杀手不竖大拇指、邪恶方不知道其身份；8 人以上任务 3、任务 4 各需 2 张失败牌）。
- DC 实测（`F:\ai\zhuoyou\.tmp\w007r19-dc.mjs`，11/11 通过）：6/7/8/9/10 人张数=人数且校验「可以开」，4/5 人显示新文案（含「随机取 2 张」「面朝下扣在版图下」「等你确认」），脚注不再出现「张数对不上 / 少哪张」，全程无脚本报错；截图 `F:\ai\zhuoyou\.screenshots\w007r19_dc_6_1194x834.png`、`w007r19_dc_10_1194x834.png`。（**4/5 人「等你确认」口径已于 V-20261222-13 更正：按官方原文解禁并实现扣置牌**）
- 文档同步：`design\design-shell.md`、`widgets\w-001-turn-timer\design-turn-timer.md`、`widgets\w-002-start-player\design-start-player.md`、`widgets\w-003-dice-roller\design-dice-roller.md` 的配色表改成夜色系（旧压暗版值标注「已由夜色系取代」保留）；W-007 文档里 4/5 人旧说法已全文搜过，0 命中。
- 新增坑 `PIT-0064`（总坑 `P-414`）；验收条目沿用 `ZY-031`。截图 `F:\ai\zhuoyou\.screenshots\palette-night-20261221\`（`*-r3.png` 本轮改后、`*-r1.png` 上一版夜色系）。

### V-20261221-05 夜色系作废，四页改「中明度暖纸」（2026-12-21 17:0x）

- 用户退回原话：「太暗了，太丑了让你调低一点对比度，你全他妈调得暗的，你有病是吗」。上一版（V-20261221-04 深褐夜色系）整轮作废，不再是微调。口径改回「对比度低一点」：整图平均 L\* 45–60，文字 WCAG 对比度最低 ≥4.5、最高 ≤7，亮部（L\*≥90）占比 <1%；解法是「底色抬到中明度 + 文字压成深墨」，不是整张图往下压。
- 只动四页、只换颜色字面量：`F:\ai\zhuoyou\design\design-shell.html`（323 行 / `43FBE5C187C5`）、`F:\ai\zhuoyou\widgets\w-001-turn-timer\design-turn-timer.html`（1701 / `9A67F1FC6E52`）、`F:\ai\zhuoyou\widgets\w-002-start-player\design-start-player.html`（2042 / `DAA8725A03EC`）、`F:\ai\zhuoyou\widgets\w-003-dice-roller\design-dice-roller.html`（570 / `E9954D15FA9A`）。现行令牌：`--paper #967c69`、`--card #a18672`、`--line #72665b`、`--ink #291d17`、`--ink-2 #2d211b`、`--ink-3 #30261f`、点睛 `--accent #a77d64`。W-005 / W-006 / W-007 的配色与结构一行未动。
- 改法：按角色重算全部颜色字面量（`#hex` 与 `rgb()/rgba()` 各一遍）；`rgb()/rgba()` 按落地属性分角色——`color:` 类换深墨、`background` 且不透明度 ≥0.85 的当实底、<0.85 的当光泽、`box-shadow` 当淡影；改完逐行比对「去掉颜色后完全一致」= 411/411，零非颜色改动。
- 实测（`F:\ai\zhuoyou\.tmp\rep2-measure.mjs`，`rep16.log`；无头 Chrome 1440×900 真渲染 + 截图像素分析）：整图平均 L\* / 亮部占比 / 文字对比度（最低–最高）——启动页 60.1 / 0.00% / 4.75–5.61，W-001 58.5 / 0.00% / 5.13–6.90，W-002 60.0 / 0.00% / 4.67–5.93，W-003 58.7 / 0.00% / 6.73–6.73；四页 `pageerror` 0。对照 V-20261221-04（平均 L\* 21–27）是整体抬明度 + 换色相，不是回头。
- 交互回归（`F:\ai\zhuoyou\.tmp\acc-r3.mjs`，17/17 通过）：启动页 7 卡逐个打开、W-001 00:30→00:29 与存档二次加载、W-002 idle→waiting、W-003 待掷→投掷中→已出结果、W-006 0→1、W-005 `file://` 正文 1524 字、W-007 1194×834 不溢出；手机 390×844 三页 `scrollWidth`=390、出屏控件 0。
- 新增坑 `PIT-0065`（总坑 `P-415`）；验收条目 `ZY-032`（总表 `Z-026`）。截图 `F:\ai\zhuoyou\.screenshots\repaint-paper-20261221\`（`*-before.png` 改前夜色系、`*-after.png` 本版、`*-live.png` 线上）。

### V-20261221-06 启动页改用素材库切图（2026-12-21 18:xx，只动 design-shell.html）

- 用户原话：「这里面 F:\ai\zhuoyou\ui\sliced 有一套素材把它替换掉，现在的」「我说的是通用的这条素材，不要给我动那些工具里面的」。范围：只改 `F:\ai\zhuoyou\design\design-shell.html`；W-001 / W-002 / W-003 / W-005 / W-006 / W-007 一行未动；配色不再统一重做。
- 视觉落点：页面底 `ui/sliced/背景1.png`（center/cover fixed）→ 卡片外框 `边框1.png` 九宫格（`96 / 30px / 0 round`，无 fill）→ 七个入口外框 `1ui_13_frame_yellow.png`（`36 / 10px / 0 stretch`）→ 图标底七张纹理切图（2ui_15 / 1ui_10 / 2ui_19 / 2ui_22 / 2ui_18 / 2ui_17 / 2ui_21）→ 标记 `1ui_33_target_blue.png`、可用态 `1ui_03_check_green.png`、分区星标 `1ui_21_star_pink.png`；全部 `../ui/sliced/...` 相对路径，`file://` 可直开。
- 实测：1440×900 `scrollWidth=1440`、`scrollHeight=900`、`pageerror` 0、破图 0；390×844 `scrollWidth=390`、出屏控件 0、`pageerror` 0；七张卡片逐个打开 7/7；整页平均 L\* 68.8（含插画底）、内容区 L\* 99.1–99.8、文字对比 7.15–15.7。
- 交互回归 17/17（`F:\ai\zhuoyou\.tmp\acc-r3.mjs`）。截图 `F:\ai\zhuoyou\.screenshots\art-20261221\`（before/after 双端 + after-file）。
- 新增坑 `PIT-0066`（总坑 `P-416`）；验收 `ZY-033`（总表 `Z-027`）。文件 323 行 / `A2DFF2DE2C29`。
- 补充（2026-12-21 20:1x，线上补验）：13 张素材最初没入库 → GitHub Pages 全 404、线上整页无图，补提交 `6cbe8a8`；补完后线上截图仍像丢图是探针只等 `document.readyState`（CSS 背景图不受其约束）+ 实测带宽约 33KB/s，`F:\ai\zhuoyou\.tmp\art-live.mjs` 加 `ensureAssets()` 预载全部 `url()` 后重跑 `live7` 通过（12 张素材 load、`pageerror` 0、`scrollWidth` 1440/390、出屏 0）。新增验收 `ZY-036`（总表 `Z-030`）、偏好 U-233 第 6 条。

### V-20261221-07 W-006 计分器人数上限 6 → 8（2026-12-21 20:0x，只动 w-006 目录）

- 用户令（跨会话交办）：「把计分器的人数上限改到 8 个人」「计分器是 `F:\ai\zhuoyou\widgets\w-006-score-counter\`，只改这个目录里的文件，别的组件一律不碰」「人数选择项、上下限校验、存档 / 状态里的人数钳制都要一起对齐到 8」。
- 落点：`F:\ai\zhuoyou\widgets\w-006-score-counter\design-score-counter.html`（单文件）、`widget-score-counter.md`、`design-score-counter.md`。`MAX_PLAYERS 6 → 8`；`#countSeg` 由 5 键加到 **7 键（2–8）**；`PLAYER_COLORS` 六色补到 **八色**（新增 `#7fc9c0` / `#d8a06e`，前六色原值不动）；`DEFAULT_SEATS` / `GAME_SEATS` 补 7、8；`reachedPlayed` 改为按 `MAX_PLAYERS` 生成；`normalizeSeats()` 在 7–8 人时按密排环 0–7 补位。页面不读写任何存档，所以「状态里的人数钳制」就是 `setPlayerCount()` 的 `clamp(count, 2, MAX_PLAYERS)`，刷新仍回默认 4 人。
- 布局：7–8 人另开 `buildDenseRing()`——上下两排各 4 点（`12.5 / 37.5 / 62.5 / 87.5%`），`y` 按实测卡高反算并让开右上角控件、兜底两排至少 10px；卡宽由 `applyDense()` 按桌面实测宽 ×0.238（60–320px 钳制）写进 `--card-w`，回 2–6 人撤掉行内变量恢复 `min(440px, 30vw, calc(51vh - 19px))`；普通模式与「本局游戏」模式共用这一份宽度。
- 实测（`F:\ai\zhuoyou\.tmp\w006-r4.js` 布局、`w006-r4b.js` 交互、`w006-r4c.js` 竖屏；CDP 无头 Chrome，真鼠标事件）：桌面 1194×834——8 人 279×95、7 人 279×95、8 人+卡卡颂 279×192（72 格）、回 6 人 358×122 原环；手机横屏 844×390——4 人 180×61 回归、8 人 194×66、8 人+卡卡颂 194×119、7 人+卡卡颂 194×119；竖屏 390×844 8 人 89×30。三档「两两重叠 0 / 与右上角控件相交 0 / 超出桌面 0 / 横向纵向溢出 0 / 积分格无残格 / `window.__errs` 空」。交互：8 人拖拽换座真交换（座位 2 ↔ 4）、点 2 / 点 8 钳制正常、第 8 位 2 分切 2 人再回 8 人仍是 2、阈值留空全不亮 / 填 2 只亮 2 分那张。
- 本轮自查出并修掉的两处越界：① 人数键 5 → 7 后控件宽 60px，844×390 上压住 4 人顶排卡 12×38px → `@media (max-width:900px)` 键宽 26px / 间距 1px；② 密排卡宽下限写死 150px，390×844 竖屏 8 人 6 处重叠 + 4 张出桌 → 改按桌面宽反算、下限 60px。
- 文档：`widget-score-counter.md` 第十节补本轮实测表；`design-score-counter.md` 第二、四节补八色与密排口径。新增坑 `PIT-0069`（总坑 `P-419`）、验收 `ZY-034`（总表 `Z-028`）。
- 边界：W-001 / W-002 / W-003 / W-004 / W-005 / W-007 与启动页一行未动；20:0x 只留本地没推，23:3x 才推上线（commit 6ea91c3，见 V-20261221-12）。未宣布验收通过。

### V-20261221-06 W-003 掷骰子单颗尺寸放大 1.5 倍（只动 `widgets\w-003-dice-roller\`）

- 任务：跨会话交办——每颗骰子放大到原来的 1.5 倍（桌面与手机都要），放大后不溢出、不遮挡、390×844 不出屏；只改 W-003，别的组件一律不碰。
- 改法（两处）：`design-dice-roller.html`（571 行 / `3AF68B7E5B87`）`SIZE_CAP` 全部 ×1.5 → 1～8 人为 480 / 450 / 420 / 420 / 375 / 375 / 330 / 330；骰面描边 `clamp(3px, calc(var(--dice-size) * .022), 8px) → …11px`（480px 时描边比例与原 320px 一致）。排列公式、`0.98` 安全边、`--dice-size` 驱动方式、配色与交互一行未动。文档同步：`design-dice-roller.md` 第四节（新上限表 + 逐格实测 + 为什么不是全部 1.5 倍）与第八节响应式表；`widget-dice-roller.md` 状态 v2.1 与验收尺寸行。
- 实测（`F:\ai\zhuoyou\.tmp\w003-dice-size-measure.mjs`，`w003-size-before.json` / `w003-size-after.json` / `w003-size-after-multi.json`）：1440×900 盒子 320→480 / 300→450 / 280→420 / 280→369 / 250→369 / 250→369 / 220→325 / 220→325，倍率 1.50 / 1.50 / 1.50 / 1.32 / 1.48 / 1.48 / 1.48 / 1.48；1920×1080 全部 1.50；390×844 为 320→350 / 300→350 / 235 / 169 ×5。可见骰面约 0.55 倍盒子（单颗 320px 盒子看得见 171px）。五尺寸 × 1～8 颗 40 组全部「出屏 0 / 页面滚动 0 / 骰子压叠 0 / 压角落控件 0」。
- 为什么不是全部 1.5 倍（照实记）：1440×900 可用高度只有 772px，4 颗排 2×2 时单颗上限就是 369px；390×844 可用宽度只有 358px，4 颗以上排 2 列时单颗上限就是 169px。手机 3 颗以上已顶在该屏物理上限，要 253px 需 518px 宽的屏。
- 待拍板（1 条）：手机端 3 颗以上要不要用「骰子允许在翻滚动画里互相掠过 / 或页面允许滚动」换 1.5 倍？现版本按用户三条硬约束（不溢出 / 不遮挡 / 不出屏）取「物理上限」，不改。
- 新增坑 `PIT-0068`（总坑 `P-418`）、验收条目 `ZY-035`（总表 `Z-029`）；编号说明：与并发的 W-006 会话同时算出 PIT-0067 / P-417 / Z-028 / ZY-034，落地时 W-006 已占，本条统一顺延为 0068 / 418 / Z-029 / ZY-035。
- 截图 `F:\ai\zhuoyou\.screenshots\w003-before-*` 与 `w003-after-*`（1440×900 的 1 / 4 / 8 颗、390×844 的 1 / 8 颗）。
- 边界：启动页与 W-001 / W-002 / W-004 / W-005 / W-006 / W-007 一行未动；未联网、未 commit、未推线上。未宣布验收通过。
### V-20261221-08 启动页七个入口圆形图标位换成 yuan 圆形徽章（2026-12-21 20:3x，只动 design-shell.html）

- 用户原话：「圆形的F:\ai\zhuoyou\ui\sliced，这里添加了几个yuan，用那里面的」。范围：只改 `F:\ai\zhuoyou\design\design-shell.html`；W-001～W-007 一行未动；布局骨架、文案、跳转不变。
- 选套：`ui/sliced/` 下三套圆徽章（`yuan/` 8 张、`yuan2/` 3 张扁平、`yuan3/` 6 张）只选 `yuan/` 一套 7 张，`yuan_07_circle_lightning_orange.png` 未用，不混搭。
- 对应：回合倒计时 `yuan_01_circle_lightning_teal` / 随机起始玩家 `yuan_02_circle_star_black_red` / 掷骰子 `yuan_03_circle_splat_blue_pink` / 璀璨宝石宝可梦 `yuan_08_circle_shards_pink` / 日麻牌局助手 `yuan_04_circle_brick_orange_green` / 计分器 `yuan_05_circle_refresh_mint` / 主持台 `yuan_06_circle_wave_blue`。
- 改法：`.e-ico` 从「cover 纹理底 + 白线稿 svg + 白描边 + 压暗内阴影」改成「contain 徽章整图 + 透明底 + drop-shadow」；七个 `<svg>` 与 `.e-ico svg` 两条尺寸规则删除；容器仍是桌面 68px / 手机 48px。
- 实测：1440×900 `scrollWidth=1440 / scrollHeight=900`、`pageerror` 0、破图 0；390×844 `scrollWidth=390`、出屏 0、`pageerror` 0；`file://` 图标背景为 `file:///F:/ai/zhuoyou/ui/sliced/yuan/...`；七卡逐个打开 7/7。截图 `F:\ai\zhuoyou\.screenshots\art-20261221\before-1440x900.png` / `after-1440x900.png`（另各有 390×844 与 file:// 版）。
- 新增坑 `PIT-0070`（总坑 `P-421`）；验收 `ZY-037`（总表 `Z-032`）；偏好 U-233 第 7 条；提交 `58849e2`。

### V-20261221-09 启动页图标改 ui/sliced/icon 七张单层圆徽章、底图去模糊（2026-12-21 22:3x）

- 用户原话：「还是屎。把图标去了F:\ai\zhuoyou\ui\sliced\icon直接用这套，不模糊」。只改 `F:\ai\zhuoyou\design\design-shell.html`；W-001～W-007、布局、文案、跳转不动。
- 图标：七个 `.e-ico` 换成 `ui/sliced/icon/` 同名七张（回合倒计时 / 随机起始玩家 / 掷骰子 / 璀璨宝石宝可梦 / 日麻牌局助手 / 计分器 / 主持台），`contain` 等比、透明底、无滤镜、不叠白线稿；`yuan` 圆盘全撤（icon 自带圆徽章，叠圆盘会双环）→ **七条均为单张**。
- 底图：去掉 `blur(16px)`，恢复 `center/cover fixed` 清晰版；保留 `body::after` 压暗遮罩 `rgba(26,23,19,.30)`。
- 实测：1440×900 `scrollWidth=1440 / scrollHeight=900`、`pageerror` 0、破图 0；390×844 `scrollWidth=390`、出屏 0；七卡 7/7；`file://` 直开图标解析正常。截图 `F:\ai\zhuoyou\.screenshots\art-20261221\icon-1440x900.png` / `icon-390x844.png` / `icon-file-1440x900.png`。
- 提交 `f7abedb`（页面 + 七张 icon 同批入库）；新增坑 PIT-0071（总坑 P-422）、验收 ZY-038（总表 Z-033）、偏好 U-233 第 8 条。

### V-20261221-10 W-008 转指针新工具（2026-12-21 22:5x）

- 需求原话：新增工具「转指针」随机选定一位玩家；指针用 `F:\ai\zhuoyou\ui\sliced\指针.png`、表盘用 `F:\ai\zhuoyou\ui\sliced\yuan\yuan_05_circle_refresh_mint.png`（相对路径引用、`file://` 直开要能显示）；人数 2–8 可切换；点开始指针带缓停转几圈停在随机一位；结果区明确显示选中的玩家；390×844 与 1440×900 不溢出不出屏；只用这两张素材，不许自绘表盘或指针。启动页先不加入口。
- 目录：`F:\ai\zhuoyou\widgets\w-008-pointer-spinner\`（`design-pointer-spinner.html` 页面 + `design-pointer-spinner.md` 设计 + `widget-pointer-spinner.md` 主文档），命名对齐 `w-00x` 规范。
- 页面：表盘整图铺满正方形盘面，指针整图宽 = 盘面 50%、箭尾钉在盘心，外层只做 `rotate()`；座位号 2–8 沿圆周等角排布（玩家 1 在正上方、顺时针），中奖位圆片加亮放大；点开始或点表盘都能转，4–5 圈 `4.4s cubic-bezier(.13,.72,.04,1)` 缓停，落点随机偏移 ±0.18 扇区；转动中锁人数键与开始键、连点只转一次；转完按钮变「再转一次」。
- 动画可靠性：按 PIT-0016 走「先落初始角 → `void offsetWidth` 强制布局 → `requestAnimationFrame` 写目标角」，`transitionend` + 4400+260ms 兜底双保险。
- 实测（`F:\ai\zhuoyou\.tmp\w008-verify.mjs`，无头 Chrome + CDP，全用 `file://`）：42 项断言 **42 PASS / 0 FAIL**。四档视口 390×844 / 1440×900 / 844×390 / 1024×768：素材出图、`scrollWidth/Height` 不超视口、四区都在屏内、2–8 人座位数正确且两两不叠不出盘、7 个档位键不重叠不超容器、中段 `transform` 矩阵逐帧变化（真的在转）、停位落在中选扇区内（实测偏差 0.74°~8.54°，扇区 60°）、转完可再转、连点只转一次、无 JS 报错；另测 24 次转动出现 6 个不同赢家、换人数后结果复位。
- 尺寸：390×844 表盘 327.6px、结果区 358×61.9、开始键 358×52；1440×900 表盘 414px、结果区 440×61.9、开始键 440×52；横向 844×390 走左右分栏，表盘 241.8px（首版挤到 163.8px，已修）。
- 配色按 U-232 中明度暖纸基线（页底 `#9b816e`、卡面 `#ad9784`、描边 `#776b60`、主文字 `#291d17`、页底直排文字 `#1b120c`）；文字 WCAG 对比度实测最低 5.01 / 最高 6.87（`F:\ai\zhuoyou\.tmp\w008-contrast.mjs`）。
- 边界：启动页 `F:\ai\zhuoyou\design\design-shell.html` 一行未动（按用户要求暂不加 W-008 入口）；W-001～W-007 未动；未 commit、未推线上。
- 新增坑 PIT-0076（总坑 P-427）、验收 ZY-043（总表 Z-038）；截图 `F:\ai\zhuoyou\.screenshots\w008_390x844_*.png` / `w008_1440x900_*.png` / `w008_844x390_*.png` / `w008_1024x768_*.png`。

### V-20261221-11 W-008 转指针 v2.0：只留表盘和指针 + 指针加大 + 底换背景图（2026-12-21 23:2x）

- 用户原话：「人数给我去了，整个页面就一个表盘和指针，指针加大」；补一条：「背景为什么还是那个屎一样的颜色，改的图呢？」「背景图给你都不用是吧」。
- 删除：人数 2–8 档位键、盘面上的座位数字、结果区（含「玩家 N」与提示）、开始按钮、顶栏（返回键与 W-008 标题）——页面可见元素只剩 `main#stage` / `div.dial` / `img.plate` / `div#needle` / `img`，`body.innerText` 为空、按钮与输入控件 0 个。
- 指针：仍是 `F:\ai\zhuoyou\ui\sliced\指针.png` 原图，宽度从 0.50 倍盘径加到 **0.63 倍盘径**（390×844 盘径 296.4px / 指针 186.7px；1440×900 盘径 684px / 指针 430.9px），箭尾钉盘心，不加滤镜不加描边。
- 交互：点表盘、点指针或舞台任意处即开始转（键盘 Enter / 空格同效），转动中再点不重复触发；仍是 4–5 圈 `4.4s cubic-bezier(.13,.72,.04,1)` 缓停；停位改为 `Math.random()×360`（圆上等概率，不再预设人数扇区）；转完可继续点。
- 背景：`body` 改 `#20201d url("../../ui/sliced/背景2.png") center center / cover no-repeat fixed`，上叠 `body::after` 的 `rgba(26,23,19,.30)` 压暗遮罩；v1.0 的米褐径向渐变与纹理 `repeating-linear-gradient` 全部删除。选背景2 是因为四张里它最暗（深藏蓝 + 黑块占大面积），压暗后薄荷绿表盘与金色指针最清楚，且箭头图案与「转指针」呼应。
- 版式：舞台 `min(100vw,100dvh)` 正方形、表盘 `inset:12%`（盘径 76% 舞台），指针扫过直径 0.96 舞台，任何角度不出舞台。
- 实测（`F:\ai\zhuoyou\.tmp\w008b-verify.mjs`，无头 Chrome + CDP，全 `file://`）：28 项断言 **28 PASS / 0 FAIL**。390×844 `scroll 390/844`、舞台 390×390、盘径 296.4；1440×900 `scroll 1440/900`、舞台 900×900、盘径 684；844×390 `scroll 844/390`；背景实测 `url(file:///.../背景2.png)` + `cover` + `50% 50%` + `fixed` + 遮罩 `rgba(26, 23, 19, 0.3)`；点表盘后 620ms / 1520ms 矩阵不同（真在转）、转动中连点不重复触发、停稳后不再动、再点能继续转且停位不同、`pageerror` 0；24 次停位覆盖 8 个 45° 扇区。
- 截图：`F:\ai\zhuoyou\.screenshots\w008b_390x844_idle.png` / `w008b_390x844_mid.png` / `w008b_390x844_done.png` / `w008b_1440x900_idle.png` / `w008b_1440x900_mid.png` / `w008b_1440x900_done.png` / `w008b_844x390_*.png`。
- 新增坑 PIT-0073（总坑 P-424：有现成背景图不用、页面又造米褐渐变底）；新增验收 ZY-040（总表 Z-035）。
- 边界：只动 `F:\ai\zhuoyou\widgets\w-008-pointer-spinner\`；启动页、W-001～W-007 一行未动；未 commit、未推线上。

### V-20261221-12 W-001/W-002/W-003 底图换 ui/sliced 背景 + 圆形件换圆形切图（2026-12-21 23:29）

- 范围：只动 `F:\ai\zhuoyou\widgets\w-001-turn-timer\design-turn-timer.html`、`F:\ai\zhuoyou\widgets\w-002-start-player\design-start-player.html`、`F:\ai\zhuoyou\widgets\w-003-dice-roller\design-dice-roller.html`；启动页与 W-004～W-008 未动。
- 底图：W-001 `背景3.png`、W-002 `背景1.png`、W-003 `背景2.png`，`#141821 url(...) center/cover no-repeat fixed`，上叠 `body::before` 的 `rgba(14,17,22,.42~.50)` 压暗；原米褐渐变/纹理全部删除。
- 圆形件：W-001 中央盘 `yuan_01_circle_lightning_teal.png`、座位 `1ui_33_target_blue.png`、侧边圆钮 `yuan_05_circle_refresh_mint.png`；W-002 中央圆 `yuan_03_circle_splat_blue_pink.png`、方形态 `yuan_07_circle_lightning_orange.png`、头像位 `yuan_04_circle_brick_orange_green.png`；W-003 骰子容器 `yuan_08_circle_shards_pink.png`。每个圆 = 深色径向压底 + 圆形切图，尺寸/位置/层级/点击全不变。
- 文字：暗底统一浅字，最低实测对比 W-001 12.94 / W-002 16.69（≥7）。
- 实测（`F:\ai\zhuoyou\.tmp\ui-skin-probe.mjs`，`file://` 直开，无头 Chrome + CDP）：1440×900 与 390×844 六组全部 `pageerror=0`、`scroll=视口`、越界 0；功能回归 W-001 `running→paused→00:35→下一位 running`、W-002 `waiting→countdown→holding→reveal`、W-003 双击重掷 `last=[3]` 且骰子容器 480px（1.5 倍未回退）。
- 截图：`F:\ai\zhuoyou\.screenshots\ui-skin-20261221\`（6 张主图 + 2 张设置面）。
- 新增坑 PIT-0074（总坑 P-425：多层压暗/路径漏目录/BOM），新增验收 ZY-041（总表 Z-036）。
- 已 commit 并推送 GitHub Pages（`https://github.com/cbw-sky/zhuoyou`）。


### V-20261221-12 W-006 计分器 8 人版推上线（2026-12-21 23:3x，commit 6ea91c3）

- 触发：用户 23:2x「计分器的人数呢，我让你加到 8 个人，加的东西呢」——线上仍是 v1.2（6 人），本地 20:0x 的改动没 commit、没推。
- 推送：只暂存 `widgets/w-006-score-counter/` 三个文件；W-001 / W-002 / W-003 的改动、`wiki/` 删除、`ui/`、`assets/`、`w-005` 未跟踪文件、`.tmp`、`.trae` 一律未动。commit `6ea91c3`，`765a9f8..6ea91c3 main -> main`。
- 线上实测（`F:\ai\zhuoyou\.tmp\w006-r4-online.js`，结果 `w006-r4-online.out.txt`，截图 `F:\ai\zhuoyou\.screenshots\w006_r4_online_*.png`）：`https://cbw-sky.github.io/zhuoyou/widgets/w-006-score-counter/design-score-counter.html` 返回 200，内容带 `MAX_PLAYERS = 8` 与 data-n="7" / data-n="8"（人数键 2–8 共 7 个，默认只有 4 亮）；桌面 1194×834 8 人 279×95、7 人 279×95、8 人+卡卡颂 279×192（72 格）；手机横屏 844×390 8 人 194×66、8 人+卡卡颂 194×119、7 人+卡卡颂 194×119；三档重叠 / 控件相交 / 超出 / 溢出 / 积分格残格 / `window.__errs` 全 0；8 人各 +1 全为 1，回 6 人再回 8 人分数不丢。
- 教训：U-235（用户只认线上）、P-426（只改本地等于没做）、PIT-0075、ZY-042、Z-037。

### V-20261221-10 启动页删四处小字 + 底图 blur(15px)（2026-12-21 22:5x）

- 用户截图点名删四处小字：`共 7 个工具 · 更多工具陆续加入`、`进入后，左上角箭头回到本页`、`点一下入口，直接进入小工具`、`线下桌游` 胶囊（文字+胶囊）；并要求底图加 `blur(15px)`、遮罩保留。
- 落点：`design-shell.html` 删 `.tb-sub`、`.mode-chip`（含内联 svg）、整个 `<footer class="hub-foot">`；CSS 删 `.mode-chip` / `.tb-sub` / `.hub-foot` / `.hub-foot b` 与手机档两条；`body` 底图移到 `body::before`（`inset:-48px`、`center/cover`、`filter:blur(15px)`），`body::after` 遮罩 `rgba(26,23,19,.30)`；`.desk{z-index:1}` 不变。
- 实测：小字残留 0、`blur(15px)` 1 处；1440×900 `scrollWidth=1440 / scrollHeight=900`、`pageerror` 0、破图 0；390×844 `scrollWidth=390`、出屏 0；七卡 7/7；`file://` 正常。截图 `F:\ai\zhuoyou\.screenshots\art-20261221\final-1440x900.png` / `final-390x844.png` / `final-file-1440x900.png`。
- 提交 `836cf69` 已推送；新增坑 PIT-0076（总坑 P-427）、验收 ZY-043（总表 Z-038）、偏好 U-233 第 9 条（含「以后一律提交推送线上」）。

### V-20261221-11 W-006 计分器：人数键扩到 2–8，锚点与尺寸全部保持原版（2026-12-21 23:5x）

- 用户两连否上一版擅自改锚点与卡尺寸（「谁允许你改锚点位置」「记分板大小谁允许你改」），已 `git checkout 6ea91c3^ -- widgets/w-006-score-counter/` 全部回滚到 v1.2。
- 本轮只做人数：人数键 2–8；`MAX_PLAYERS` 6 → 8；`PLAYER_COLORS` 按原格式补两色；`normalizeSeats` 的 7/8 落座兜底复用既有 `order`（SEAT_ORDER 补位次序），不新增坐标、不改尺寸公式。
- 2–6 人实测与改动前逐值一致（锚点 33.5/50/66.5/10/90 %、卡 358.2×121.8、字号 56.6/18.7、圆角 24.18px、底排间距 28.6px、人数键宽 30px；手机横屏卡 179.9×61.2 同样一致）。
- 8 人按原锚点放不下：桌面左下 / 右下角各缺 162.3 / 172.3px，手机横屏缺 71.0 / 84.9px；用 12 点环则 4 处重叠、底排间距 -164.8px。已按用户要求先报结论，未推线上，等指示。
- 教训：U-236、P-428、PIT-0077、ZY-044、Z-039。

### V-20261221-12 W-008 转指针 v3.0：返回键 + 背景模糊 + 指针顺时针/放大/描边 + 上线（2026-12-21 23:5x）

- 上线：`https://cbw-sky.github.io/zhuoyou/widgets/w-008-pointer-spinner/design-pointer-spinner.html`；提交 `a470257`（v2.0 首次上线）+ 本轮 v3.0 提交（见下条）；推 `main` 需走本机代理 `127.0.0.1:7890`（直连 443 超时）。
- 用户五条：① 加回左上返回键（样式沿用其它工具页：桌面 48px / 手机 44px 圆角键，`href=../../design/design-shell.html`）；② 底图单独一层 `blur(15px)`、四周外扩 30px 防露白、压暗遮罩保留、表盘指针在模糊层之上保持锐利；③ 指针顺时针；④ 表盘 ×0.95、指针 ×1.05（以 v2.0 线上版为基准）；⑤ 指针加一圈细描边，颜色要在涂鸦底上分得开、不糊黑边。
- 实现：`.bg` 固定层 `inset:-30px` + `filter:blur(15px)` + `背景2.png` cover/center/fixed，`body::after` 压暗 `rgba(26,23,19,.30)`，`.stage` 抬到 `z-index:2`；表盘 `inset:12% → 13.9%`（盘径 76% → 72.2%）；指针 `width:63% → 69.6%`（相对新盘径，绝对长度 +5%）；描边用四向 `drop-shadow(±1.5px 0 0 #f4efe6)` 叠出跟形细边；转向显式注明「CSS 正角 = 顺时针」，`delta<24°` 时补一圈。
- 实测（`F:\ai\zhuoyou\.tmp\w008c-verify.mjs`，无头 Chrome + CDP，全 `file://`）：32 项断言 **32 PASS / 0 FAIL**。390×844 盘径 296.4→281.6（×0.9501）、指针 186.7→196.0（×1.0496）；1440×900 盘径 684→649.8（×0.95）、指针 430.9→452.3（×1.0496）；背景层 `blur(15px)` + `inset:-30px` + 遮罩 `rgba(26, 23, 19, 0.3)`；转动中每 240ms 采角度、11 个区间全为正增量（净转 1060.8° / 807.4°）；返回键点击落到 `file:///F:/ai/zhuoyou/design/design-shell.html`；`scrollW/H` 等于视口；`pageerror` 0。
- 指针边界（`F:\ai\zhuoyou\.tmp\w008c-bounds.mjs`，全角度 5° 步进）：390×844 最右 388.9px（右边距 1.1px）、最左 1.1px；1440×900 最右 1167.5px、最上 2.5px——都在视口内，未出现裁切。
- 截图：`F:\ai\zhuoyou\.screenshots\w008c_390x844_idle.png` / `_mid` / `_done` / `w008c_1440x900_*.png` / `w008c_844x390_*.png`；`file://` 直开截图同上（脚本全走 `file://`）。
- 踩坑：本轮无新增坑（总归档已记「无新增坑」一行）。
- 边界：只动 `F:\ai\zhuoyou\widgets\w-008-pointer-spinner\`；启动页、W-001～W-007 未动。

### V-20261221-13 W-006 计分器：8 人按原表 8 点落位 + 人数键搬进设定面板（2026-12-22 00:1x，commit 4cb161e）

- 8 人只加两行座位表（`7:[2,5,11,9,0,6,3]`、`8:[2,5,11,9,0,6,3,8]`，全为原吸附点），坐标 / 尺寸 / 朝向来源不动；线上实测桌面 1194×834 与手机横屏 844×390 均 0 重叠、0 出界，6 人六锚点与 v1.2 逐值一致。
- 人数键 2–8 从右上角整排搬进设定面板，七档 / 默认 4 人 / `clamp` / `setPlayerCount` 原样，只换位置；删掉 `.corner-count` 死样式。
- 已知瑕疵：右列上卡与右上「设定」按钮相交 3.7×40.6px（原点位如此，未移点），等用户定。
- 截图：`F:\ai\zhuoyou\.screenshots\ev_online2_1194_8p.png`、`ev_online2_844_8p.png`、`pnl_online_panel.png`、`pnl_online_main.png`；数据：`.tmp\w006b\ev_online2_1194.json`、`ev_online2_844.json`、`pnl_online.json`。

### V-20261221-14 W-008 转指针 v3.0 线上复验（2026-12-22 00:1x，commit fa5dad9）

- 线上：`https://cbw-sky.github.io/zhuoyou/widgets/w-008-pointer-spinner/design-pointer-spinner.html` 返回 **200**；`ui/sliced/指针.png`、`ui/sliced/yuan/yuan_05_circle_refresh_mint.png`、`ui/sliced/背景2.png` 三个素材均 **200**。
- 提交：`a470257`（v2.0 首次上线：W-008 目录 + 补入未入库的指针素材）、`fa5dad9`（v3.0 五条改动）；远端 `main` = `fa5dad9`。直连 `github.com:443` 超时，推 `main` 走本机代理 `127.0.0.1:7890`。
- 线上实测（`F:\ai\zhuoyou\.tmp\w008c-live.mjs`，无头 Chrome 走同一代理，1440×900 与 390×844 两档）：**16 项断言 16 PASS / 0 FAIL**。两档 `scrollW/H` = `1440/900` 与 `390/844`（不溢出）；盘径 649.8 / 281.6、指针 452.3 / 196.0；背景层 `blur(15px)` + 遮罩 `rgba(26, 23, 19, 0.3)`；返回键 `https://cbw-sky.github.io/zhuoyou/design/design-shell.html` 点击真跳转；点一下指针就转，角度采样全为正增量（顺时针）；`pageerror` 0。
- 过程披露（已自查纠正）：线上首跑 390×844 一项 FAIL，原因是校验脚本自己把 `stage.y` 重复相加导致点在了舞台外（页面没问题）；改为 `cy = stage.y + stage.w/2` 后两档全过，对应总验收条件 Z-018「自己的校验脚本误报」。
- 截图：`F:\ai\zhuoyou\.screenshots\w008c_live_1440x900_mid.png` / `w008c_live_1440x900_done.png` / `w008c_live_390x844_mid.png` / `w008c_live_390x844_done.png`（线上）；本地 `file://` 版见 `w008c_390x844_*.png`、`w008c_1440x900_*.png`。

### V-20261221-15 W-008 转指针 v3.1：返回键换素材库绿色左箭头切图（2026-12-22 00:2x，commit eda0b13）

- 改动：`a.corner` 里自绘的 SVG 箭头删除，整颗按钮换成 `<img src="../../ui/sliced/常用/btn_03_arrow_left_green.png">`（249×250，`object-fit:contain`）；原来的底板背景、1.5px 描边、内阴影、`backdrop-filter` 全去掉，只剩这张切图；尺寸/位置/href 不变——48px（手机 44px）、top/left 18/14px、仍指 `../../design/design-shell.html`；图片无滤镜无描边。
- 素材未入库：`ui/sliced/常用/btn_03_arrow_left_green.png` 在此之前是未跟踪文件，本次随页面一并提交，否则线上必 404。
- 线上：页面 200；返回键切图推送后首查 404，约 24s 后 GitHub Pages 构建完成转 200（轮询 3 次才拿到）。
- 实测：本地 `file://` 脚本 `F:\ai\zhuoyou\.tmp\w008d-verify.mjs` **16 项 16 PASS**；线上脚本 `F:\ai\zhuoyou\.tmp\w008d-live.mjs` **16 项 16 PASS**。两档（1440×900 / 390×844）：返回键盒子 48/48/18/18 与 44/44/14/14、`svg` 0 个、子元素 1 个、背景透明、边框 0px、无阴影无滤镜、图片 `naturalWidth` 249 出图且 `object-fit:contain`；点返回键真跳 `https://cbw-sky.github.io/zhuoyou/design/design-shell.html`；点表盘仍顺时针缓停；`pageerror` 0；不溢出。
- 截图：本地 `F:\ai\zhuoyou\.screenshots\w008d_1440x900_idle.png`、`w008d_390x844_idle.png`；线上 `w008d_live_1440x900_idle.png`、`w008d_live_390x844_idle.png`。

### V-20261221-15 W-001/W-002/W-003 数字与图标换切图、骰子随底盘上色（2026-12-22 00:5x）

- W-001：倒计时 00:30 改 `ui/sliced/无背景标点数字/sym_01`–`sym_10` + `sym_17_colon`（多层背景 + 只读同步，文案/计时/DOM 不动），字号 `min(原clamp, var(--d)*.315)` 保证整行 ≤ 盘径 0.82（实测 1440×900 0.77 / 1366×768 0.818 / 1920×1080 0.76 / 390×844 0.665）；暂停→`常用/btn_12_pause_orange`、继续→`btn_11_fast_forward_green`、+5→`btn_05_plus_red`、-5→`btn_06_minus_blue`。
- 三页返回键整颗按钮换 `常用/btn_03_arrow_left_green.png`，设置按钮换 `2ui/2ui_08_icon_gear_orange.png`，去边框去阴影，`contain` 等比，尺寸位置与跳转不变（实测三页返回都跳 `design-shell.html`）。
- W-002：手指弹出圆编号 1→`背景数字/num_02_digit_1_teal` … 8→`num_09_digit_8_lavender`（无 0 号牌），并加 `0 12px 22px -8px rgba(0,0,0,.70)` 柔和投影把圆托起来。
- W-003：底盘不再是 yuan 图，改成玩家数字圆牌（22% 贴底盘下缘，避免被 263px 骰面压住）；骰面主色按圆牌取色浅化（1`#49b59d` 2`#d16c53` 3`#9271be` 4`#d8b13d` 5`#5ba5d6` 6`#70c097` 7`#c7534d` 8`#a484c7`），描边用原色，黑点对比 ≥4.5，骰子尺寸 480 与投掷逻辑未动。
- 实测：W-001 `00:30→00:29`；W-002 两点按住出 1/2 号圆牌、`dbgSim` 揭晓 `2 号`；W-003 八人八骰、八个底盘各自对应、掷后无报错；全部 `pageerror=0`、`scroll=视口`。
- 截图：`F:\ai\zhuoyou\.screenshots\ui-icon-20261221b\`。
- 留痕：PIT-0078（总坑 P-429）、ZY-045（总表 Z-040）。

### V-20261222-11 启动页追加第八张入口「转指针」（2026-12-22 00:0x）

- 用户原话：「就直接加到启动页里，主持台右边不是空着的吗接着往右加啊」。只改 `design-shell.html`，在主持台卡后追加第八张「转指针」→ `../widgets/w-008-pointer-spinner/design-pointer-spinner.html`，图标 `ui/sliced/yuan/yuan_05_circle_refresh_mint.png`（单层圆徽章、无滤镜）；前七张零改动（`git diff` 仅 +5 行）。
- 实测：1440×900 八卡 5+3、`scrollWidth=1440 / scrollHeight=900`、`pageerror` 0、破图 0；390×844 两列 4 行、出屏 0；八卡逐个打开 8/8（第 8 张正文 1563）；`file://` 正常。截图 `F:\ai\zhuoyou\.screenshots\art-20261221\eight-1440x900.png` / `eight-390x844.png` / `eight-file-1440x900.png`。
- 提交 `e015e0e` 已推送；线上页面 200 且含 `w-008-pointer-spinner`，`yuan_05` 200、`design-pointer-spinner.html` 200。新增坑 PIT-0079（总坑 P-430）、验收 ZY-046、偏好 U-233 第 10 条。
- 未动：顶栏「7 个工具可用」胶囊（用户未点名，已在汇报中标出待拍板）。

### V-20261222-12 启动页删掉右上角「N 个工具可用」胶囊（2026-12-22 00:4x）

- 用户原话：「直接把右上角那个几个工具可用直接删掉」。只改 `design-shell.html`：删 `.tb-right` 容器 + `.awake` 胶囊 + `.awake i`，并清掉 `.tb-right` / `.awake` / `.awake i` / 手机档 `.awake` 四条专用样式；`git diff` = `-14` 行。
- 实测：残留搜索 0；1440×900 / 390×844 双档无溢出、`pageerror` 0、破图 0；八卡 8/8 打开；`file://` 正常。截图 `F:\ai\zhuoyou\.screenshots\art-20261221\noawake-1440x900.png` / `noawake-390x844.png` / `noawake-file-1440x900.png`。
- 提交 `27e69c6` 已推送；线上轮询到「个工具可用 / awake」为 False（Pages 构建延迟约 20–30 秒）。新增坑 PIT-0080（总坑 P-431）、验收 ZY-047、偏好 U-233 第 11 条。

### V-20261221-16 W-001 座位号/上下一位换切图 + W-002 圆点放大与小字改浅（2026-12-22 01:2x）

- W-001：座位圆里的号数改 `背景数字/num_02`–`num_09`（1–8 号），文字透明、圆底色与拖动不动；上一位 `常用/btn_03_arrow_left_green.png`、下一位 `btn_04_arrow_right_purple.png`，整颗按钮 contain，实测 0→1→0。
- W-002：手指弹出圆 46→64px（手机 56px）、牌面 82%，号字随之变大；焦点态「本轮目标 X 秒」的 `<b>` 补成 `#fff8ee` 并给焦点小字加 text-shadow，对比中位 13.0–16.7（≥7）。
- 实测：两页 `pageerror=0`、`scroll=视口`、无越界；截图 `F:\ai\zhuoyou\.screenshots\ui-icon-20261221c\`。
- 留痕：PIT-0079（总坑 P-430）、ZY-046（总表 Z-041）。

### V-20261221-17 W-001 继续键换播放切图 + 秒数闪烁修复（2026-12-22 02:0x）

- 继续键：`.table[data-state="paused"] #btnPause` 整颗换 `ui/sliced/1ui/1ui_01_play_blue.png`，`border:0`、`box-shadow:none`、`contain`，尺寸/位置/点击不变，内部 svg 隐藏。
- 闪烁根因：`renderClock()` 原来每帧（约 60fps）无条件写 `clockEl.textContent`，即使秒数没变也重排重绘 528px 圆盘（5 层切图背景），肉眼即闪。最小修复：只在文本真正变化时写入。
- 证据：同一 3 秒窗口内 `#clock` 变更次数 线上(修复前) 188 → 本地(修复后) 9；同秒相邻帧 25 对，数字区 0 差异、换秒时数字区变/圆盘区 0 变；同秒两帧截图逐字节一致。
- 实测：1440×900 / 1920×1080 两档 `pageerror=0`、`scroll=视口`、四座全在屏内；截图 `F:\ai\zhuoyou\.screenshots\ui-flicker-20261222\`。
- 留痕：PIT-0080（总坑 P-431）、ZY-047（总表 Z-042）。

### V-20261221-18 W-001 播放态按钮去掉叠加层（2026-12-22 02:3x）

- 现象：暂停后按钮上除蓝色播放切图外还压着一张绿色快进图。
- 根因：上一轮给 `.mini` 加了 `::before` 内嵌图标（62% 大小），其中 `.table[data-state="paused"] #btnPause::before` 指向 `常用/btn_11_fast_forward_green.png`，与整颗切图叠在一起。
- 修复：该伪元素在暂停态 `content:none; background-image:none`；按钮本体仍只有 `1ui_01_play_blue.png` 一张、`contain` 居中、`background-color` 透明、`box-shadow:none`、无边框、内部 svg `display:none`。
- 实测：computed `background-image` 仅 1 条、`::before/::after` 均 `content:none`、`bg none`；按钮 56×56 位置不变；`pageerror=0`。
- 截图：`F:\ai\zhuoyou\.screenshots\ui-playbtn-20261222\playbtn-zoom.png`、`w001-paused-1440x900.png`。
- 提交：`68e7bfe`，已推送；线上页面 200 且含该改法。

### V-20261222-13 W-007 导演剪辑版 v11：4/5 人解禁随机发牌 + 扣置牌，6–10 人角色定死（2026-12-22 02:1x）

- 用户口径：「4 人 / 5 人的导演剪辑版解禁（现在锁着），按官方规则实现发牌——从 3 张正义方角色牌中随机取 2 张，与邪恶方角色牌洗匀后随机发给每位玩家，未使用的那 1 张面朝下扣在版图下；这张扣置牌要能在猎杀环节由盲眼杀手识别」；「6–10 人的角色/板子组合已经确定，直接按现有 boards 定死并进入游戏，不再出现让用户选择或确认的步骤；2 选 1 只保留在 4/5 人这条随机抽取上」。
- 数据：`boards[2].counts=[4..10]`；新增 `deal`（4/5 人 `goodPool: 教士/公爵/侍从`、`take: 2`，邪恶方全发：4 人 2 张、5 人 3 张）；~~删 `either`，6–10 人侍从定死~~（**已于 V-20261222-14 撤回：`either` 恢复，6–10 人二选一交给玩家**）；`dcRules` 补 4/5 随机发牌与扣置、4/5 竖拇指 / 6+ 不竖、8+ 任务 3、4 各需 2 张失败牌；`notes/footnotes/desc` 同步，旧「先不开 / 等你确认」清零。
- 页面：`ensureDeal()` 抽牌 + 分座 + 记录 `aside`；角色表出「本局发牌」组（含重新发牌、主持发牌表）；猎杀段出扣置牌状态与「识别扣置牌」；DC 6+ 揭露去掉 T03/T06，4/5 保留并按基础版竖拇指；DC 三胜不播 T35、T23 的「没有盲眼杀手」提醒在 DC 下不播；8+ 任务 3/4 双失败（第 3 轮屏幕提示、第 4 轮播 T17）。
- 实测：`.tmp/w007r20-dc45.mjs` 46/46 PASS（1440×900 / 1920×1080，`pageerror 0`、不溢出）；截图 `w007r20_dc4_config_1440x900.png` 等 6 张。
- 上线：commit `246da74` → `main`；线上复验 `.tmp/w007r20-online.mjs` 13/13 PASS，线上截图 `w007r20_online_dc5_config_1440x900.png`、`w007r20_online_dc5_hunt_1440x900.png`。
- 未改：配色 / 样式 / BGM / 音频 / 其它工具一行未动；未取到公开依据处按「导演剪辑版自己定死」自行拍板并写进数据脚注。
- 留痕：PIT-0081（总坑 P-435）、ZY-048 / ZY-049、总 WIKI 2026-12-22 02:1x 条、偏好 U-239。

### V-20261222-14 W-007 v11.1：6–10 人「侍从 / 捣乱者」恢复玩家自选（2026-12-22 03:0x）

- 用户纠正：「什么叫捣乱者定为死士是我说的，他们说的是按板子来，如果是 2 选 1，那就让玩家自己去 2 选 1，你定死干嘛呢」。口径：板子上写「2 选 1」的角色位一律交给玩家自己选，工具只记录；板子上固定死的角色保持固定；4/5 人官方随机取 2 张 + 扣置保持现状。
- 数据：`either` 恢复（6–10 人 `['youth','troublemaker']`）、`required` 去掉 `youth`；`dcRules` 首条改「由玩家自己二选一，工具只记录，不替玩家定死」；`notes` 6/10 人、`footnotes`、`desc` 同步。
- 页面：`S.either` 记录选择；角色表新增「N 人局二选一」两个可点按钮（点击高亮、可改选、不选也能开）；`needGood` 重新计入二选一位；固定板文案改为「选谁都不改好坏人数」。
- 实测：`.tmp/w007r21-either.mjs` 24/24 PASS（4–10 人张数、二选一可选可改、选后流程不变、4/5 扣置牌回归、1440×900 + 1920×1080 不溢出、pageerror 0）；线上 `.tmp/w007r21-online.mjs` 20/20 PASS。
- 截图：`w007r21_dc6_either_unpicked_1440x900.png`、`w007r21_dc6_either_picked_1440x900.png`、`w007r21_online_dc6_either_picked_1440x900.png`。
- 上线：commit `e09ed2e` → `main`，https://cbw-sky.github.io/zhuoyou/widgets/w-007-host-podium/design-host-podium.html
- 留痕：PIT-0082（总坑 P-436）、ZY-050、总 WIKI 2026-12-22 03:0x 条、偏好 U-240。

### V-20261222-15 W-007 v11.2：4/5 人无主持可用——角色界面零选择、流程内私密看牌、三职业台词固定（2026-12-22 03:4x）

- 核对现状：4/5 人改前只有「发牌表（主持）」一次列出全员身份，没有逐个私密看牌，无主持时没法让每人只看自己那张（截图 `w007r22_before_online_dc4_*`）。
- 用户口径：① 角色界面去掉一切点选，只留规则说明，直接进流程；② 流程台词/步骤文案覆盖教士、公爵、侍从三套，不因牌面增删；6–10 人二选一仍玩家自选。
- 改动：角色界面 `#rolesBody` 按钮数 = 0；`openSeatsHtml()` 在流程 `open` 段常驻 P1–Pn 座位，点开只看自己一张、盖回；`S.deal.seen/openSeat` 记录；4/5 的 T31 只播第一句（原「本局有教士」会误报），屏幕补扣置牌说明；三职业能力文案固定展示。
- 实测：`.tmp/w007r22-seatview.mjs` 19/19 PASS（角色界面 0 控件、4/5 座位私密看牌、六段可进、猎杀扣置识别、6 人二选一仍在、1440×900 + 1920×1080 不溢出、pageerror 0）；线上 `.tmp/w007r22-online.mjs` 10/10 PASS。
- 截图：`w007r22_dc4_rules_only_1440x900.png`、`w007r22_dc4_flow_seats_1440x900.png`、`w007r22_dc4_private_card_1440x900.png`、`w007r22_dc5_hunt_aside_1440x900.png`、`w007r22_dc5_flow_seats_1920x1080.png`、`w007r22_online_dc5_hunt_1440x900.png`。
- 上线：commit `132b6d3` → `main`；留痕：PIT-0083（总坑 P-437）、ZY-051 / ZY-052、偏好 U-241、总 WIKI 2026-12-22 03:4x 条。

### V-20261221-16 W-008 转指针加音效：转动哒声 + 停针铃声（2026-12-22 00:4x，commit bea092b）

- 用户要求：转动过程与停针各一个声音，不引外部网络资源，`file://` 与线上都要响；页面仍只有表盘和指针，不新增可见元素或文字。
- 实现：全部用 Web Audio 现场合成，零音频文件。转动声 = 方波 1450Hz、5ms 起的短「哒」，每转过 24° 触发一次（跟着指针真实转角打点，缓停时自然变稀，约 48–54 声/次）；停针声 = 三角波 988Hz→1319Hz 两声上行短铃（间隔 85ms，各 0.42s 衰减）。信号链 `osc → gain → master(0.55) → analyser → destination`，`analyser` 只用来量峰值、不发声。
- 解锁：`AudioContext` 在点击/键盘触发 `spin()` 时创建或 `resume()`（用户手势内），`file://` 与 https 都正常。
- 页面零新增：可见节点仍是 `div.bg / a.corner+img / main#stage / div.dial / img.plate / div#needle / img`，`body.innerText` 为空；`performance` 资源只剩 3 张图 + 背景图，无 audio/fetch/xhr。
- 实测（平板横屏两档 `F:\ai\zhuoyou\.tmp\w008e-verify.mjs`，本地 `file://`）：**16 项 16 PASS**。1440×900：ctx running、900ms 36 声 → 1800ms 46 声 → 结束 49 声、chime 1、analyser 峰值 0.2072、`pageerror` 0、不溢出；1920×1080：39/50/54 声、chime 1、峰值 0.1605、不溢出。
- 线上复验（`F:\ai\zhuoyou\.tmp\w008e-live.mjs`，走代理）：**16 项 16 PASS**，1440×900 37→46→50 声、峰值 0.2072；1920×1080 36→48→48 声、峰值 0.1567；两档 chime 1、`pageerror` 0、不溢出；资源清单仅 `btn_03/表盘/指针/背景2` 四张图，没有音频文件。
- 截图：`F:\ai\zhuoyou\.screenshots\w008e_1440x900_mid.png`、`w008e_1920x1080_mid.png`（本地）、`w008e_live_1440x900_mid.png`、`w008e_live_1920x1080_mid.png`（线上）。
- 线上：`https://cbw-sky.github.io/zhuoyou/widgets/w-008-pointer-spinner/design-pointer-spinner.html` 200（音效版推送后约 36s 构建完成）。
- 新增验收 ZY-046（音效必须零外部资源 + 可测量证据）；总表 Z-041。

### V-20261222-16 W-005 日麻：删掉单独的宝牌指示浮层，回到牌堆里显示（2026-12-22 18:37，commit 4b7d7f6）

- 用户原话：「这个日麻里面这个宝牌指示的这个玩意儿，你放到这上面，那家怎么点立直呢 直接把那个宝牌指示删了，添加到那个牌堆里面去像之前那样显示在宝牌堆里，不要单独拎一个出来」。
- 问题：上一版把宝牌指示做成桌面浮层 `.dora-hud`（`left:50%;top:27.5%;z-index:36`），正好压住上家立直棒 `stick_t`（平板档 y≈31.5%~33.9%，z=32）。线上 `document.elementFromPoint(立直棒中心)` 返回托盘里的 `img.dora-face`，点下去无反应，上家整局立不了直；其余三根棒正常，截图肉眼看不出。
- 改动（`index.html` 与 `design-riichi-score.html` 同版，每份 79 行 diff，只动宝牌相关）：① 删 `.dora-panel/.dora-cap/.dora-row/.dora-tile/.dora-idx/.dora-hud/.dora-plus` 一组样式；② 删 `bakedDora()` 函数与 `renderTable()` 里的 `html.push(bakedDora())` 挂载点；③ `wallInner()` 恢复在牌山宝牌区 5 幢上画 `.ws.dora-face`（`inds[off]` 原地翻面，点哪一幢调 `openDoraPicker(off)` 录哪一张，侧墙走 `doraFaceStyle` 把图转 90° 塞回牌框）；④ 教程第 ② 条文案改成「就在宝牌堆那 5 幢上」。布局、配色、其余交互一行未动。
- 实测（`F:\ai\zhuoyou\.tmp\w005\probe-r22.js`，本地 file:// / 源页 http / 线上三处 × 1440×900 与 1920×1080）：`hud:0`、`faces:5`（`naturalWidth:80` 全部真图）、四根立直棒 `clickable:true` 且 `topEl:stick-baked`、`overlap:null`、鼠标点 `stick_t` 得 `true→false`、`overflowX/Y:0`；断点 6 档（7/1/3/5/12/14 幢）含宝牌区跨墙与全落右侧墙，均无压棒、`maxOutOfWallSlot:3.7~3.9px`（王牌金框原有的外抬量）。
- 交互回归（`.tmp\w005\verify-r22.js`）：触摸点 `stick_t` 三次得 `true→false→true`；点第 4 幢开「录入第 3 杠宝牌指示牌」面板 → 选一张 → `doraIndicators[3]` 落值、牌面 3→4 张、面板自动关；三麻 5 张不重复（上侧装饰牌山不渲染）。
- 截图：`F:\ai\zhuoyou\.screenshots\w005-r22-live1440_1440x900.png`、`w005-r22-live1920_1920x1080.png`、`new1920_zoom_1920x1080.png`、`w005-r22-design1440_1440x900.png`、`w005-r22-t1920_rightwall_1920x1080.png`、`w005-r22-t1920_corner_1920x1080.png`。
- 线上：commit `4b7d7f6` → `main`，`https://cbw-sky.github.io/zhuoyou/widgets/w-005-riichi-score/` 的 `index.html` Content-Length 3,371,255 = `git cat-file -s` 一致（直连 134s / 走 `127.0.0.1:7890` 2.6s）。
- 留痕：坑 PIT-0084（总坑 P-438）、验收 ZY-053、偏好 U-242、总 WIKI 2026-12-22 18:37 条。

## W-007 主持台 · 阿瓦隆角色表定稿（2026-12-22，commit `a87dae2`）

- 改动（只动 `design-host-podium.html`，流程/台词/校验一行未改）：① 角色表重排成「左上备选区 / 右上预览位 / 下方上场区」，备选区按阵营分左右两个框，只列本人数规则允许且未上场的可选角色；② 一位一牌，不再用「×4」合并；未定席位画成待选位（只有圆框+方框轮廓）；③ 点一下先在预览位弹出方形金框牌，再点一下（或点牌）确认上场：光效 + Web Audio 音效 + 牌向下移动被上场区上沿吃掉 + 上场区头像弹出；点叉/点别处取消，预览中点别的角色换牌；④ 备选区可拖进上场区同阵营落位；点上场区可替换位列出「能换上谁」并可直换，点固定位给提示；⑤ 可替换位用 `awalong_18` 细圆环、固定位用 `awalong_02` 齿轮框；⑥ 步骤区改两行两列平铺，安全区按用户标注改为左 7.3%/右 7.9%/上 15.1%/下 9.1%；⑦ 骗徒头像从官方卡面 `card_38_騙徒.png` 裁 96×96 补进 `assets\token\trickster.png`。
- 实测：`.tmp\w007r25-check.mjs` 本地两档各 25 项 **50/50 PASS**（动效起止、拖拽、点人换人、待选位、互斥、4 人 DC 无控件、6 人二选一、瞎掰王三屏、pageerror 0、不溢出）；`.tmp\w007r25-online.mjs` 线上 **10/10 PASS**。
- 截图：`F:\ai\zhuoyou\.screenshots\w007r25_panel_*.png`、`w007r25_preview_*`、`w007r25_shred_*`、`w007r25_after_*`、`w007r25_slotedit_*`、`w007r25_drag_*`、`w007r25_dc4_*`、`w007r25_dc6_*`、`w007r25_xbw_{panel,run,cd}_*`、`w007r25_online_*`。
- 线上：`https://cbw-sky.github.io/zhuoyou/widgets/w-007-host-podium/design-host-podium.html`（commit `a87dae2` 已推 `main`）。
- 留痕：坑 PIT-0085 / PIT-0086（总坑 P-441 / P-442）、验收 ZY-054、偏好 U-243、总 WIKI 2026-12-22 21:2x 条。

## W-007 主持台 · 瞎掰王音效 / 触屏单层滚动 / 预览位方卡（2026-12-23，commit `5c75e2b`）

- 瞎掰王全按钮接清亮音：document 级 click 监听（主按钮 confirm 语义、其余短音），首次手势 pointerdown/touchstart/mousedown/keydown 解锁 AudioContext；阿瓦隆石头音未动。
- 触屏：外层页面锁死不滚，角色表只剩 `#rolesBody` 一层滚动（备选区不再内滚），`touch-action:pan-y` + 惯性滚动 + `overscroll-behavior:contain`；按住 160ms 不动＝触摸拖拽（ghost/同阵营高亮/自动滚动/落位），一滑即放行滚动；拖拽与滑动后短时间内忽略 click。
- 预览位改整张官方方卡：`assets\awcard\<角色id>.jpg`（26 张，303×424，由 `ui\awalong\卡牌\awalongcard_01..37` 转出），按原比例显示、无金框圆头像；三段动效与音效保留；无缺卡。
- 实测：`w007r32-touch-audio.mjs` 19/19、`w007r34-preview.mjs` 7/7、`w007r25-check.mjs` 50/50、`w007r30-check.mjs` 27/27、`w007r35-online.mjs` 线上 5/5。
- 截图：`w007r32_*.png`、`w007r34_preview_apprentice_1440x900.png`、`w007r34_preview_galahad_1440x900.png`、`w007r35_online_*.png`。
- 留痕：总 WIKI 2026-12-23 条、偏好 U-247/U-248。

## W-007 主持台 · 删源说明小字 / BGM 保底与验证 / 工作区上移 5px+阴影 / 圆形头像统一（2026-12-23，commit `4ba0f0a`）

- 删掉阿瓦隆配置页两行小字（voiceLabel 行、BGM 占位行）连同容器。
- BGM 实测：`bgm/1-1.mp3`、`bgm/2-1.mp3` 本地与线上 200，点「从开场播」后 1-1 播放、currentTime 递增、音量 0.175，切猎杀换 2-1 继续；`unlockAudio()` 里补调 `bgmApply()` 做首次手势重试，不再吞 play 失败。
- `.desk` padding 上下各挪 5px（`calc(14.8vh - 5px)` / `calc(11.8vh + 5px)`）；`.app` 加 `--app-shadow`（阿瓦隆深紫+金、瞎掰王暖橙褐）。
- 26 张圆形头像按 alpha 内容包围盒统一重裁进 96×96 的 92×92 中心区；渲染后包围盒宽 90–92px，比例一致；骗徒按同一口径缩放。
- 实测：`w007r39-check.mjs` 17/17、`w007r41-online.mjs` 线上 6/6、`w007r25-check.mjs` 50/50、`w007r32-touch-audio.mjs` 19/19。
- 截图：`w007r39_*.png`（阴影/头像/BGM/猎杀）、`w007r40_avatars_zoom_1440x900.png`、`w007r40_preview_{apprentice,outsider}_1440x900.png`、`w007r41_online_*.png`。

## W-007 主持台 · 预览位方卡加回方形金框（2026-12-23，commit `4eabd06`）

- 预览位 `.pvcard` 宽 188、padding 13：`img.pv-art`（162×226.7、303:424 原比例，z 1）+ `.pv-frame`（绝对定位压上层 z 2、`border-image:var(--img-frame) 30 fill / 13px stretch`、`pointer-events:none`）；`.zone-preview` min-height 258→270；叉按钮 z 3。弹出/换牌/确认/取消动效与音效保留。
- 实测：`w007r43-local-frame.mjs` 本地 12/12；`w007r44-online-frame.mjs` 线上 14/14（两档 26 张方卡 200、框 z 2 > 图 z 1、框卡同尺寸、图内缩 13px、卡与叉都在预览位内、确认取消通过、无溢出、pageerror 0）。
- 截图：`w007r44_online_frame_open_1440x900.png`、`w007r44_online_frame_swap_1440x900.png`。
- 留痕：总 WIKI 2026-12-23 预览位金框条、偏好 U-251、坑 P-444、验收 ZY-057。

## W-007 主持台 · 预览位卡面定稿 +10% / 四角圆角裁切 / 素材关闭叉（2026-12-23，commit `9c1c665`）

- 卡面统一放大 10%：`.pv-clip` 宽 `calc((188px - 26px) * 1.10)`＝178.2px、`aspect-ratio:303 / 424`（高 249.4px），居中压在框下；`border-radius:10px; overflow:hidden` 按框内圈裁掉方卡 jpg 的黑色直角；金框 188×252.7 位置尺寸不动。
- 关闭叉改用 `assets/ui/btn-close.png`（= `ui\awalong\sliced\awalong_10_btn_close_x.png`）本身当按钮：无自画底板/描边/圆底，图标 22px、点击区 30×30。
- 实测：`w007r48-compare-9-10.mjs` 本地 6/6（+9%/+10% 对比）；`w007r49-online-enlarge10.mjs` 线上 14/14（两档 178.2×249.4、303:424、框 188×252.7、26 张方卡 200、弹出/换牌/确认/点叉取消通过、无溢出、pageerror 0）。
- 截图：`w007r49_online_enlarge10_open_1440x900.png`、`w007r49_online_enlarge10_swap_1440x900.png`。
- 留痕：总 WIKI 2026-12-23 定稿条、偏好 U-252、坑 P-445、验收 ZY-058。

## W-007 主持台 · 阿瓦隆真 wav 音效 / 外投影 / 局部模糊 / 界面收敛（2026-12-23，commit `bbcf643`）

- 阿瓦隆音效改真 wav：`assets/sfx/{click,pick,confirm,cancel}.wav`（复制自 `ui\awalong\Sound\`），每档 4 个 `<audio>` 轮转，音量跟 BGM 静音开关联动；瞎掰王合成音不变。
- 阿瓦隆外投影同规格（深紫主影＋金色环境扩散）；工作区累计上移 12px；两套皮肤背景都做 `linear-gradient(150deg, transparent 0 46%, #000 56% 100%)` mask 局部模糊。
- 顶部口吻 3 按钮一行短文案；删除显示的 W-007 与说明小字；右下选阶段按钮改阿瓦隆 bar-wide / bar-small 素材。
- 实测：`w007r51-local-wav-layout.mjs` 本地 36/36；`w007r52-online-all.mjs` 线上 36/36（两档四 wav currentTime 递增、无溢出、pageerror 0）。
- 截图：`w007r52_online_avalon_1440x900.png`、`w007r52_online_xbw_1440x900.png`。
- 留痕：总 WIKI 2026-12-23 条、偏好 U-253、坑 P-446、验收 ZY-059。

### 2026-12-23 03:54 交接文档重建（只写文档，HEAD `ecd29ba`）
- 新建 `F:\ai\zhuoyou\交接文档.md`：顶部「给下个 AI 的话」，正文含工程与部署、启动页与 W-001～W-008 现状、W-007 阿瓦隆/瞎掰王两套皮肤状态、`908d0a1`→`ecd29ba` 提交分组、未完成清单、新增素材（`assets\awcard\` 26、`assets\sfx\` 4、`assets\ui\` frame-square/btn-close/bar-wide/bar-small、`.skill\` 可删）、红线与关键坑。
- 工程代码零改动；未改验收条件与踩坑文件。
### 2026-12-23 03:58 交接文档补充两条下一位待办（只写文档）
- F:\ai\zhuoyou\交接文档.md 新增「六、给下个 AI 的待办（用户已定，交给下一位执行）」：6.1 背景局部模糊按用户新口径重做（整条斜带清晰、左上/右下两侧约半屏模糊、宽羽化 + 噪波颗粒过渡，需双侧遮罩 + 边缘噪波层；标记不是本棒遗留缺陷）；6.2 新建工具「说明书」（未开工，仅登记需求，来源用户本轮口头指定）。
- 原六～九节顺延为七～十节；工程代码零改动。
## W-007 主持台 · 背景双侧局部模糊重做 / 音量条修复 / 阿瓦隆配置页 BGM（2026-12-23 05:45）

- 背景局部模糊按用户新口径重做（两套皮肤）：`design-host-podium.html` 背景层改 SVG 双侧遮罩 `--bg-blur-mask`（150deg 斜带 34–66% 清晰、0–20% / 80–100% 模糊、20–34% / 66–80% 宽羽化；feTurbulence+feDisplacementMap 不规则波浪边；模糊区靠斜带一侧细颗粒噪波，越靠拐角越少、最拐角干净）；xbw 用 `mask-size:83.7%` 抵消 inset -8% + scale 1.03。
- 音量条：`#playbox` 与 `#stage` 都绑 `onBgmVolInput`；填充终点按滑块圆心 `calc(var(--thumb)/2 + (100% - var(--thumb)) * var(--p)/100)` 对齐（xbw `--thumb:28px`）；`--p` 改无单位数值。
- 阿瓦隆 BGM：`bgm/1-1.mp3`、`2-1.mp3` 与 `data.audio.bgm` 本就在且 run/cd 可播；补配置页 BGM（去掉 panel 强制 v=0，panel 阿瓦隆走 open→track1、瞎掰王走 xia→track3）与 `bgmChip()` 配置页曲名更新。实测配置页首次手势后 track1/track3 `currentTime` 递增、音量与百分比同步；1440×900 与 1920×1080 无溢出。
- 截图：`.screenshots\w007-bg-avalon-1440x900.png`、`w007-bg-xbw-1440x900.png`、`w007-bg-avalon-1920x1080.png`、`w007-bg-xbw-1920x1080.png`、`w007-bgm-panel-avalon-1440x900.png`、`w007-bgm-panel-xbw-1440x900.png`；参考图 `w007-bg-blur-ref-20261223.png`、`w007-volume-bug-ref-20261223.png`。
- 留痕：总 WIKI、偏好、踩坑归档、验收条件 ZY-060。

## W-009 说明书（2026-12-23）

- 新建 `widgets\w-009-manual\`：`design-manual.html`（页面）、`data\manuals-data.js`（模板 + 默认游戏条目，不含任何规则正文）、`widget-manual.md`（主文档）。
- 模板固定九段：介绍五段（游戏背景 / 你的角色 / 最终目标 / 达成目标的方法 / 附加条件与细节）+ 基础流程四段（设置 / 开始 / 游戏中 / 结算）；页面分栏显示，编辑浮层九段分开存，全部纯文本（不接规则书图片/截图/扫描件）。
- 游戏条目只列项目已列明的 7 款（阿瓦隆2：亚瑟传奇、瞎掰王、璀璨宝石：宝可梦、卡卡颂、花砖物语、拉斯维加斯、日本麻将）；阿瓦隆2 作样例搭好结构，未录入字段一律显示「未记录」，不预置编出来的正文。录入存 `localStorage`（`zhuoyou.manual.games.v1`）。
- 问答：不预置密钥，Key 由用户填存 `localStorage`（`zhuoyou.manual.apikey.v1`）；未填 Key 只查本地已录入条目，空条目/未命中直接说没记录；填了走 DeepSeek（`deepseek-chat`，系统提示只写「你是《X》的规则助手」+ 没记录/不编造边界，不塞整本规则；用户消息先拼本局实况人数/阵营配比/本局启用角色，再拼玩家问题；不联网搜索）。
- UI 沿用启动页通用套件：`ui\sliced\背景1.png` + `边框1.png` + `1ui\` 三块面板框与九个字段图标 + `常用\btn_03_arrow_left_green.png` + `icon\说明书.png`；启动页 `design\design-shell.html` 加第 9 张入口「说明书」，既有 8 张不动。约定：以后所有小工具 logo 统一放 `ui\sliced\icon\`。
- 实测：`.tmp\w009-verify.mjs` 本地 http + `file://` 44/44（两档无溢出、三栏在视口内、图片全加载、pageerror 0；九段默认未记录；录入保存刷新仍在；本地问答命中/未命中；DeepSeek 请求体顺序与系统提示边界；Key 存取与清除；启动页 9 入口）；截图 `w009_1440x900_main.png`、`w009_1440x900_editor.png`、`w009_1920x1080_main.png`、`w009_shell_1440x900.png`。
- 留痕：总 WIKI、偏好 U-254、踩坑归档维护记录、验收条件 ZY-061。

## W-009 说明书 v1.1 · 阿瓦隆2 九段填充 + 讲解员（2026-12-23）

- 阿瓦隆2：亚瑟传奇九段全部按模板填好并每段末尾标「来源：…」：介绍五段（游戏背景 / 你的角色 / 最终目标 / 达成目标的方法 / 附加条件与细节）＋流程四段（设置 / 开始 / 游戏中 / 结算）；来源为项目内 `阿瓦隆2亚瑟传奇_规则核准_20261220.md`、`.tmp\quest\quest_zh.txt`（中文说明书 14 页抽文）、`widgets\w-007-host-podium\data\host-podium-data.js`、`阿瓦隆2亚瑟传奇_角色配置对照表_20261220.md`，并对照 `https://www.rulespal.com/quest/rulebook` 核对。
- 身份配置按用户指定直接取 `host-podium-data.js` 的 `boards[2].required`（导演剪辑版配置表）：4 人 = 摩根勒菲 + 盲眼猎手（正义方从教士/公爵/侍从取 2 + 扣置 1）；5 人 = 爪牙 + 摩根勒菲 + 盲眼猎手（同样取 2 + 扣置 1）；**6–10 人档显示「未记录」，不自行补，等用户确认**。
- 新增讲解员：中间面板顶部 `讲解员` 栏，Web Speech API 本地朗读当前游戏九段（按顺序、跳空段与来源行、长段切句），支持暂停/继续、停止、两档音色（一/二，单音色时音色二降调）、两档语速（标准 1.0 / 慢速 0.85），当前段高亮并滚入视口；不联网、不引外部服务、不加依赖；切游戏/保存自动停止。
- 实测：`.tmp\w009r2-verify.mjs`（注入语音桩）本地 + `file://` 35/35；两档无溢出、讲解员栏与正文不重叠、切图 18 张全加载、pageerror 0；截图 `w009r2_1440x900_main.png`、`w009r2_1440x900_narrating.png`、`w009r2_1920x1080_main.png`、`w009r2_1920x1080_narrating.png`。
- 线上验收：`.tmp\w009r2-online.mjs` 两档 16/16（九段有来源、4/5 配比已填 / 6–10 未记录、19 张切图全加载、无溢出/报错、讲解员九段顺序/暂停/继续/停止/换音色/换语速）；首次线上抓到 `ui\sliced\2ui\2ui_03_btn_pause_orange.png` 与 `2ui_05_btn_close_green.png` 未入库 404，补提交 `15cfdf8` 后复验全过（回写 ZY-063）。
- 还缺：6–10 人档身份配置（未记录，待确认）；未知角色 / 猎杀变体未逐条抄录；其余 6 款游戏九段仍为未记录。
- 留痕：总 WIKI、偏好 U-255、踩坑归档维护记录、验收条件 ZY-062 / ZY-063、交接文档 3.1 / 6.2；commit `460b91f` + `15cfdf8`。

## W-009 说明书 v1.2 · 阿瓦隆2 九段按新写法重写 + 讲解员朗读过滤（2026-12-23）

- 朗读过滤：`design-manual.html` 新增 `sanitizeSpeechText()`，朗读前彻底删掉「来源：」整行、盘符/反斜杠路径、`.md` 等文件名、括号里的出处、URL、引号反引号；界面仍保留来源行显示，讲解员只念人话正文。自动化用例断言朗读全文不含 `F:\`、`.md`、`来源：`、反斜杠、括号出处、URL，并加脏文本单测。
- 阿瓦隆2 九段重写：顺序固定为游戏背景 → 你的角色 → 最终目标 → 达成目标的方法 → 附加条件与细节 → 设置流程 → 开始流程 → 游戏中流程 → 结算流程；背景 2 句带出场景/身份/动机；角色只写「你是谁、手里有什么、你要做什么」；最终目标只用玩家话写怎么赢，页面不再显示「目标大类」分类名；方法按「目标 + 获得方法」用真实规则写；细节从笼统到详细（身份配置、上车人数、魔法指示物、领袖、护身符、角色能力、变体）；流程四段按设置/开始/游戏中/结算写，结算补「无公平轮、无平局」；身份配置仍取 `host-podium-data.js` 的 `boards[2].required`，6–10 人保持未记录；各段末尾保留来源行。
- 实测：本地 + file:// `.tmp\w009r2-verify.mjs` **39/39**，线上 `.tmp\w009r2-online.mjs` **20/20**；两档无溢出、讲解员栏不压正文、切图全加载、pageerror 0；提交 `a92db58`。截图 `w009r2_1440x900_main.png`、`w009r2_1920x1080_main.png`、`w009r2_online_1440x900.png`、`w009r2_online_1920x1080.png`。
- 坑：讲解员直接念字段原文导致把来源路径念给玩家，已记 `F:\ai\zhuoyou\wiki_桌游\pitfalls.md` PIT-0087 并回写验收 ZY-069。
- 留痕：总 WIKI、偏好 U-256、踩坑归档维护记录、验收条件 ZY-069、交接文档 3.1 / 6.2。

## W-009 说明书 v1.3 · 来源行彻底移出页面可见区（2026-12-23）

- 用户可见区域不再出现任何来源行：`data\manuals-data.js` 字段正文删掉「来源：…」行，来源只保留在数据文件头注释与 `widget-manual.md` 供核对；`stripSourceLines()` 在渲染、编辑器取值、本地问答入口兜底剔除，`sanitizeSpeechText()` 继续过滤朗读文本。
- 自动化断言：页面可见文本（`document.body.innerText`）、所有 textarea 值、本地问答答案、讲解全文均不得出现 `F:\`、`.md`、`来源：`；本地 + file:// `.tmp\w009r2-verify.mjs` **41/41**，线上 `.tmp\w009r2-online.mjs` **22/22**；两档无溢出、讲解员栏不压正文、切图全加载、pageerror 0；提交 `2e84331`。截图 `w009r2_1440x900_main.png`、`w009r2_1920x1080_main.png`、`w009r2_online_1440x900.png`、`w009r2_online_1920x1080.png`。
- 留痕：总 WIKI、偏好 U-256、踩坑归档维护记录、验收条件 ZY-070、交接文档 3.1 / 6.2。

## W-007 主持台 · 瞎掰王音效响度对齐 / T01 看身份牌自动进 T34（2026-12-23 06:05）

- 音效实测（阿瓦隆 wav 44100Hz 立体声，离线解码；瞎掰王 OfflineAudioContext 48000Hz 渲染）：click 峰值 0.453 / 活跃 RMS 0.058 / 最大 50ms RMS 0.096；pick 0.969 / 0.159 / 0.219；confirm 0.816 / 0.093 / 0.226；cancel 0.533 / 0.072 / 0.094。瞎掰王旧短音 0.05 → 峰值 0.047 / RMS 0.010（-40.4 dBFS），旧 confirm 0.12 → 峰值 0.119 / RMS 0.018（-35.1 dBFS）。新短音 0.45 → 峰值 0.409 / RMS 0.074（-22.7 dBFS）/ 最大 50ms 0.104（-19.7 dBFS）；新 confirm 0.8 → 峰值 0.793 / RMS 0.104（-19.7 dBFS）/ 最大 50ms 0.212（-13.5 dBFS）。
- 流程：`data/host-podium-data.js` T01 加 `auto: 3`；实测 T00→T01→T34 自动衔接，T01 三句 L003/L004/L005 全播、p 停顿 8s/5s、提示 L006 后停 3s 自动进 T34 L007，未点「下一步」。
- 截图：`.screenshots\w007-auto-step-ref-20261223.png`。留痕：验收 ZY-061、ZY-062。

## W-007 主持台 · 终局误判修复 / 自动推进统一 / 领袖随机顺延 / T18 去重（2026-12-23 06:40）

- 终局误判根因：`startRun()`/`jump()` 从配置页开新局未清 `S.good/S.bad`，上一局比分残留；`afterJudge` 先判 `S.good>=3`，所以点「任务失败」也跳 T23（截图比分 5 好 2 坏）。修复：新增 `resetNewGame()` 在 `startRun/jump`（panel 进入）与配置变更时清零 `round/good/bad/marks/hist/deal/either`。
- 自动化 `.tmp\w007-batch-test.js` 21/21：①两次失败 → T19 继续 → 第 2 轮再失败 → T19 → 第 3 轮 T12；②三次失败 → T25「进入最终任务」（bad=3/good=0，文案「邪恶方已经造成足够多的任务失败，本局进入最终任务阶段。」；按规则稿 §4.2 三次失败触发最终任务，不是立即判邪恶方胜）；③三次成功 → T23「正义方三胜」（good=3/bad=0，文案「正义方获胜」）；④7 人第 4 轮 `doubleFail()=true`、T16→T17 显示「两张失败牌」，count7 round3 / count6 round4 为 false；另验残留比分清零。
- 自动推进：阿瓦隆 `auto` 全部改 `true`，`autoHoldSec` 有播报＝音频 ended 后 1.5s、无播报＝按字数 4 字/秒最低 8s；自动段 T00/T01、T34–T38、T02–T11、T17、T22、T23/T24/T29/T32/T33；保留按钮 T12–T16、T18–T21、T25–T28、T31。实测 T04 缓冲 1.5s（总 9.384+1.5=10.884s）、T11 4.3s 自动进 T12、T22 15.3s 后 round 2 / leader 3→4 进 T12。
- 领袖：`drawFirstLeader()` Math.random 1..人数（30 次实测出现 6 种座位）；舞台顶栏「本轮领袖：P#」，T12 首句「本轮领袖：P#。」；`leaveRound` 顺延下一座位（6→1、2→3）并给旧领袖打退伍标记。
- T18：规则提醒 L043 播到时正文隐藏，只留「规则提醒」条（L042/L043 文案不同，未改音频）。
- 截图：`.screenshots\w007-judge-bug1-ref-20261223.png`、`w007-judge-bug2-ref-20261223.png`、`w007-auto-step-ref-20261223.png`、`w007-auto-step2-ref-20261223.png`、`w007-auto-hold-ref-20261223.png`、`w007-leader-ref-20261223.png`、`w007-t18-dup-tip-ref-20261223.png`。留痕：验收 ZY-063/064/065。

## W-007 主持台 · 阿瓦隆流程定档 / 身份阵营提示改写 / 对账 347 过（2026-12-23 07:05）

- 定档文件：`F:\ai\zhuoyou\widgets\w-007-host-podium\data\host-podium-flow-spec.js`（可核对 JS 表，生成脚本 `F:\ai\zhuoyou\.tmp\w007-gen-flowspec.js`）与 `F:\ai\zhuoyou\widgets\w-007-host-podium\host-podium-flow-spec.md`（文档）。覆盖 4–10 人 7 档 × 3 个档位（standard/recommended 已核；directors-cut 规则未记录仅工具配置），含身份配比、每轮规则与段序、38 个 T 段全部台词原文/音频时长/停顿/提醒/自动手动/停留规则、终局条件、未记录 5 条。
- 规则核对与改写：T34 L008/L009 可当众公开（只讲公开归类与蓝/红标志，不点名玩家）；已改故事口吻并重配音频（L008 11.832s、L009 12.696s），同步 `data\host-podium-data.js`、`audio\lines.js`、`audio\manifest.json`、`audio\L008.mp3`、`audio\L009.mp3`。
- 对账脚本：`F:\ai\zhuoyou\widgets\w-007-host-podium\verify-flow-reconcile.js`，结果 `F:\ai\zhuoyou\widgets\w-007-host-podium\host-podium-flow-reconcile.md`：总数 347，通过 347，不过 0；未记录 5 条不计入。留痕：验收 ZY-066、ZY-067。

## W-007 主持台 · 私密信息不上屏 / 定档变体分组 / 工具定位 / 对账 583 过（2026-12-23 07:30）

- 修复：T34 默认流程去掉屏幕翻牌入口（P1–P5/牌面/重新发牌全删），只留文字「请各自查看手中的身份牌，不要给旁人看」；无主持自助改为配置页单独开关（默认关闭），逐人单张、看完立即盖回、盖回锁定不能连续翻看；扣置牌只记「已由盲眼杀手私下查看（不公开）」，不显示角色名。
- 定档：`data\host-podium-flow-spec.js` 与 `host-podium-flow-spec.md` 置顶「工具定位」，`variants` 分 standard / recommended / directors-cut 三组各自写清人数、身份、每轮规则、流程、结算；新增私密信息与提醒式台词底线条款。
- 对账：`verify-flow-reconcile.js` 扩展至 583 条（变体分组、默认无翻牌入口、自助开关/逐人/盖回、扣置牌不泄角色、台词无看屏幕牌面写法、工具定位置顶），结果总数 583 / 通过 583 / 不过 0，未记录 5 条。留痕：验收 ZY-068；硬规矩写入总验收条件/偏好。

## 全站体检与当场修复（2026-12-23 07:xx）

- 范围：启动页 `design\design-shell.html`、W-001、W-002、W-003、W-004、W-005（room / index / 源页）、W-006、W-008；未动 W-007 与 W-009。
- 全站统一：9 个入口页面标题统一为「工具名 · 桌游小工具」（去掉 `W-00x` 编号与「UI 设计稿」）；所有页面补 `<link rel="icon" href="data:,">`，两档视口控制台错误与 404 归零；W-003 设置眉标去掉 `W-003`。
- W-001：默认模板「标准回合 60 秒」实际 30 秒 → `data-sec` 与 `cfg.roundSec` 改 60；删掉无持久化却写着的「自动记住」。
- W-002：目标秒数说明改为实际范围「3 – 6 秒（6 人以上 3 – 5 秒）」；一人一次按住补 `is-holding` 按压态；倒数中止在 focus 模式补提示；删「自动记住」。
- W-003：8 人 D20 实测骰子全在屏内不重叠、单击只重掷该颗、双击全部重掷（单次约 2.3s）。
- W-004：18 分高亮卡 hover 不再覆盖金色描边（`:not(.reached)`）。
- W-005：庄家连庄本场累加（0→1→2）；「一局」档 `maxKyoku=1`；流局满贯供托归达成者、本场/轮庄按达成者并移除无意义按钮；终局统一 `finishRanking()` 分配供托；四家立直判重改 `.open`；两页删 `#buildTag`；设置里调试按钮仅 `?view=debug` 显示；`wheelStop` 音量 0.72→1；`index.html` 与 `design-riichi-score.html` 同步；`ui-layout.json` 入库。
- W-006：`--card-w` 改 `min(440px, 30vw, calc(50vh - 22px))`，8 人侧列上下卡不再重叠。
- W-008：转到停、哒声与停针铃声、峰值实测（0.13~0.16）全部通过。
- 验证：`.tmp\verify-5pass.mjs` 连续 5 遍 × 两档视口，每遍 86/86（见 `.tmp\verify-5pass.log` 与 `.tmp\verify-5pass.json`）；各 widget 细项见 `.tmp\audit-w00*.mjs`。
- 未修/待拍板：W-004 精灵球样式面板打开时覆盖右侧玩家卡；W-005 源页静态服务下 SSE `/api/events` 404（编辑器用，线上主链路不走）；W-005 一局档庄家和了按连庄继续；W-006 约 1200px 宽时右列上卡与设定按钮相交约 3.4px；各页音效峰值 0.05 左右偏轻；W-002 正常界面仍保留调试入口。
- 留痕：验收 ZY-071~ZY-078；坑 PIT-0088~PIT-0091。
- 线上：commit `3aa08ee` 已推 `main`；`.tmp\verify-online.mjs` 19/19 文件线上内容与本地一致（含 `ui-layout.json` 200）；`.tmp\verify-online-browser.mjs` 线上两档 18/18（9 页 × 2 档，标题一致、0 控制台错误、0 个 404、无溢出）。

## W-007 主持台 · 玩家视角卡点修复与 5 遍连续 100% 验收（2026-12-23 08:20）

- 玩家视角修复：判定按钮旁加「任务结果由主持人口头报入」提示并去掉误导的「点下一步/流程结束」；T26 播完直接出「发动猎杀/放弃猎杀」；T29/T32 播报后出赢家按钮由主持人口头报入记录 winner/winHow；T33 收场顶部显示「本局结果：正义方/邪恶方获胜（胜因）」。
- 5 遍连续验收（每遍对账 588/588 + 玩家视角 6/6）：第1遍 588/588、6/6；第2遍 588/588、6/6；第3遍 588/588、6/6；第4遍 588/588、6/6；第5遍 588/588、6/6。6 场景覆盖标准版 5/7/10 人与导演剪辑版 5/7/10 人，分别走到 T23 三次任务成功、T32 猎杀判定、T29 最后机会指认并显示本局结果。留痕：验收 ZY-069。

## W-001 回合倒计时 v3.4 · 当前玩家光效放大（2026-12-23）

- 只改视觉层：`.seat.active` 金色光效放大为 5px 金实环 + 2px 深色分隔 + 3px 金半环 + 28px/62px 外扩柔光 + 内侧金色内发光；`.seat.active::after` 改为 `inset:-18px`、3px `#f2d57c` 金环并带 18px/40px 光晕；悬停选择器并入 `.seat.active, .seat.active:not(.dragging):hover`，避免被普通 hover 覆盖（PIT-0092）。
- 未动范围：计时逻辑、座位号切图、上一位/下一位切图、座位 112px 尺寸与布局均未改。
- 验证：`.tmp\w001-glow-verify.mjs` 悬停光效保留 / 切下一位唯一跟随 / 上下一位切图不变 / 0 控制台错误全过；两档截图 `F:\ai\zhuoyou\.screenshots\w001-glow-after_1440x900.png`、`w001-glow-after_1920x1080.png`（改前 `w001-glow-before_*.png`）。
- 留痕：验收 ZY-079、PIT-0092、`design-turn-timer.md` / `widget-turn-timer.md`。

## PWA 离线能力（2026-12-23 16:35，提交 `5e76dbb`）

- **清单与图标**：`F:\ai\zhuoyou\manifest.json`（name/short_name「桌游小工具」、display `standalone`、orientation `landscape`、theme_color/background_color `#997f6c` 取暖纸底、start_url `./design/design-shell.html`、scope `./`、icons 192/512/maskable 512）；图标由 `ui\sliced\icon\掷骰子.png` 派生到 `F:\ai\zhuoyou\pwa\icons\`（`icon-192.png`、`icon-512.png`、`icon-maskable-512.png`、`apple-touch-icon-180.png`，暖纸底 `#997f6c`）。
- **Service Worker**：`F:\ai\zhuoyou\sw.js`，作用域 `/zhuoyou/`；`F:\ai\zhuoyou\pwa\register.js` 负责注册（`file://` 静默跳过），挂到启动页、根跳转页与 9 个入口页的 `<head>`（同一批 `<head>` 还加 manifest、apple-touch-icon、apple-mobile-web-app 系列 meta / theme-color；W-007 补 `<link rel="icon" href="data:," />`）。只加离线层，页面功能与视觉零改动；W-005 单文件版 `widgets\w-005-riichi-score\index.html` 未改任何内容。
- **预缓存**：`F:\ai\zhuoyou\pwa\precache.js`（`ZHUOYOU_VERSION = '20261223-1'`，320 个文件 / 52.12MB）= 启动页 + 根跳转页 + 9 个入口页（W-005 含 `design-riichi-room.html` 与线上单文件版 `index.html`）+ 各页引用到的切图/字体/音频（含 W-007 全部 96 句 mp3、4 首 BGM、四类 sfx wav、26 张 awcard、26 张 token 等）。W-005 的 1.79GB 本地素材（`assets\riichi-score\`，未入库）不在清单内、不预缓存；`web-assets\` 的拍照识别模型与运行时（约 20MB）也不在清单内，识别功能需联网。
- **策略**：install 8 并发逐个 `fetch(cache:'reload')` 写入 `zhuoyou-pwa-20261223-1`，任一条失败则安装失败；fetch 对同源 `/zhuoyou/` 下 GET 一律「先给缓存、后台更新」（stale-while-revalidate；导航忽略查询串并把无查询 URL 作为缓存键；只缓存 200 basic 完整响应）；activate 删除其它 `zhuoyou-pwa-*` 旧缓存并 `clients.claim()`。发新版要让 iPad 拉到新内容：把 `pwa\precache.js` 的 `ZHUOYOU_VERSION` 改大（如 `20261224-1`），新 SW 激活即清旧缓存。
- **添加到主屏幕（iPad 用法）**：Safari 打开 `https://cbw-sky.github.io/zhuoyou/` → 点「分享」按钮 → 「添加到主屏幕」→ 名称「桌游小工具」→「添加」。第一次联网从主屏图标（或 Safari）打开后停留十几秒，等后台把离线包下完（约 52MB；控制台 `caches.keys()` 应出现 `zhuoyou-pwa-20261223-1`，`caches.open(...).keys()` 320 条）。之后断网也能打开启动页与 9 个工具；联网打开一次再关掉重开即用上新版本。W-005 的拍照识别需联网。
- **验收**：本地 `.tmp\pwa-verify.mjs`（按 `/zhuoyou/` 路径起静态服务，每遍先联网首访等 320 条预缓存装完 → 关停服务 + 浏览器离线 → 逐个打开启动页 + 9 个工具 + W-005 单文件版带参数，1440×900 与 1920×1080 两档，每遍 115 项、连续 5 遍 115/115；截图 `.screenshots\pwa-offline-20261223\` 11 页 × 2 档）；线上 `.tmp\pwa-verify-online.mjs`（GitHub Pages 首访 → 页面会话 + Service Worker 目标会话一起离线 → 两档 115/115；截图 `.screenshots\pwa-online-offline-20261223\`）；版本切换清旧缓存 `.tmp\pwa-cache-version-test.mjs` PASS；线上 20 文件回查与本地一致（HTML 仅 CRLF/LF，PWA 文件 SHA256 全同）。
- **坑**：PIT-0093（JS 字符串数组里的切图漏预缓存）、PIT-0094（缺 favicon 链接断网请求出作用域）、PIT-0095（页面级离线模拟不拦 Service Worker 自身 fetch，离线验收假过）。

## W-003 掷骰子 v2.2 · 玩家编号牌独立可见 + 掷骰音效（2026-12-23 17:01）

- 玩家编号：原先数字牌是 `.dice-wrapper` 的背景图贴在底盘下缘，被圆形 `border-radius:50%` 裁掉又被骰面压住；现改为每颗骰子内独立 `span.die-no`（左上角 19.5% × 19.5%，`--plate` 作 `background`，`pointer-events:none`），骰子数量 / 面数 / 尺寸 / 排列 / 8 色映射均未动。1440×900 与 1920×1080、1～8 人、D4～D20 全部完整可见、不压骰面、不压角按钮、不出屏。
- 音效：Web Audio 现场合成，无外部音频文件；`playRollSound()` 滚动 1.1s 内 12 下带通白噪嗒嗒声（增益 0.12→0.07），`playLandSound()` 停定一声低闷落地（240→120Hz，增益 0.15）+ 880Hz 短脆点（0.06）；首次点击（点击/双击事件）才创建/`resume()` AudioContext，点击前 `contexts=0`，峰值 0.15 与 W-001 钟声同一档。
- 验证：`F:\ai\zhuoyou\.tmp\w003-verify.mjs` 连续 5 遍 × 31 项 = 155/155（`.tmp\w003-verify-5pass.log`）；截图 `F:\ai\zhuoyou\.screenshots\w003-player-plate\finaldefault-1440x900.png`、`finaldefault-1920x1080.png`、`final-1440x900-p8.png`、`final-1920x1080-p8.png`。
- PWA：`pwa\precache.js` 版本 `20261223-2` → `20261223-3`，让已装主屏的 iPad 拉取新版。留痕：验收 ZY-084、项目坑 PIT-0096、`widget-dice-roller.md` / `design-dice-roller.md`、`F:\ai\rule\WIKI.md` 2026-12-23 17:01 条。

## W-009 说明书 v2.0 · 玩家实玩反馈返工（2026-12-23 17:05）

- **三页分离**：进来只显示「选一款游戏」页（7 张游戏卡片），不再和规则同页；点卡片进该游戏的说明书页，左上返回键回选游戏页；说明书页右上单独一个「DeepSeek 问答」入口按钮，点了才进独立问答页（左右两栏：提问准备 + 规则问答），不再挤在最右边。
- **规则两版**：数据文件每款游戏新增 `brief`（简要说明，九段，每段一两句）与 `fields`（详细规则）两版；说明书页用「简要说明 / 详细规则」页签切换，默认简要说明。讲解员（Web Speech API）只读 `game.brief`，不读 `fields`；状态条写「正在讲简要版 N/9」「已念完 · 简要版共 N 段」。编辑浮层每段改成「简要说明 + 详细规则」两个输入框，分别存 `brief` / `fields`。
- **通用切图**：选游戏卡片改用启动页同一套 `ui\sliced\1ui\1ui_13_frame_yellow.png` 九宫格外框 + `1ui` 字段图标 + `常用\btn_04_arrow_right_purple.png` 箭头；返回键用 `常用\btn_03_arrow_left_green.png`；三页主面板继续用 `1ui_12/13/14_frame_*` 框；删除旧 `.game-list/.game-item` 列表。`pwa\precache.js` 重新生成补进新用到的 4 张 1ui 切图（版本已由并行 W-003 升到 `20261223-3`）。
- **角色名统一**：以 `widgets\w-007-host-podium\data\host-podium-data.js` 的 `roleMeta` 为唯一基准：`archduke.zh` 由「大公」改为「公爵」（注：9 人起第二位公爵，能力改为改变一只手方向），W-007 角色选择面板与说明书都不再出现「大公」；W-009 详细规则同步把「蛮夫」改「野蛮人」、「盲眼杀手」改「盲眼猎手」，全文无 `大公|蛮夫|盲眼杀手`。
- **验证**：本地 `.tmp\w009r3-verify.mjs` 连续 5 遍 × 61 项 = 305/305（`.tmp\w009r3-verify-5pass.log`），含 file:// 直开；线上 `.tmp\w009r3-online.mjs` 连续 5 遍 × 26 项 = 130/130（`.tmp\w009r3-online-5pass.log`）；两档 1440×900 / 1920×1080 各视图无溢出、切图全加载、pageerror 0；讲解员朗读全文无路径 / `.md` / 来源行；W-007 对账 588/588 仍通过。截图 `.screenshots\w009r3_1440x900_pick.png`、`_brief.png`、`_full.png`、`_qa.png` 与 1920 对应件、`w009r3_online_*`。commit `54fce18`。
- **留痕**：验收 ZY-085~ZY-089、项目坑 PIT-0097、总坑 P-449、偏好 U-258、总 WIKI 与总验收、`widgets\w-009-manual\widget-manual.md` 第十一节。

## W-006 计分器 v1.4 · 三款游戏计分改版（2026-12-23 17:06）

- 玩家实玩反馈四件事，只改三款游戏的计分交互与按钮（人数 / 拖动换座 / 不选游戏模式 / 其它游戏未动）：
- 拉斯维加斯：删掉 6 行赌场积分项，按「万」计分；`currentStep()` 固定 10000，每次 + / − 1 万（最低 1 万分），分数按「万」显示（输入框 + `.score-unit`「万」字，宽度按位数 ch 自适应使万紧贴数字），直接填数与到分高亮都按「万」口径；上限 9999 万；设定里步长胶囊与自定义行隐藏，stepNow 显示 `+1万`。
- 花砖物语：删掉三个小字积分项，卡下方改三个大按钮 `+2 / +7 / +10`（只留 +N，不写文字标签），点一次直接加对应分；桌面三列、≤700px 竖排一列；实测 1440 为 98.9×52.7、390 竖屏 96×52、844×390 横屏 98×52。
- 卡卡颂：删掉 9 项积分项，只用座位卡上面的加减键，按个位数加减（`stepCap:9`，步长在卡卡颂下封顶 9）。
- 加减键：三款游戏统一放大到不小于 48×52（`max(48px,.128×卡宽)` × `max(52px,.145×卡宽)`），≤700px 窄卡改为分数独占一行、加减键各占一半并排（45×50），参考 W-004 的 `− 分数 +` 做法。
- 顺手修复旧缺陷：`layoutCards()` 原先对隐藏座位也读 `SEAT_SNAPS[seats[i]]`，游戏模式 6 点环索引 6/7 为 undefined 抛异常，导致 `setGame` 后半段（refreshScore / refreshReached）不执行；现对 `el.hidden` 直接跳过。
- 验证：`F:\ai\zhuoyou\.tmp\w006-r5-audit.mjs`，1440×900 与 390×844 连续 5 遍每遍 244/244；844×390 横屏单跑 122/122；截图 `F:\ai\zhuoyou\.screenshots\w006-r5-audit\`。
- 留痕：验收 ZY-090、坑 PIT-0098、`design-score-counter.md` / `widget-score-counter.md` 第十节。



## W-007 主持台 · T31 主持词重录 + 旧角色名清零（2026-12-23 17:28）

- 触发：上一轮 W-009 返工只改了 W-007 角色面板与说明书，主持台预录音频里 T31 仍念「盲眼杀手…公爵、大公、学徒都按忠臣算」；本轮按交接要求重录。
- **台词与数据**：`F:\ai\zhuoyou\widgets\w-007-host-podium\data\host-podium-data.js` 全部「盲眼杀手」改「盲眼猎手」（30 处，含 say/tip/notes/dcRules），T31 第 1 句改「盲眼猎手公开身份，现在说出两位正义方玩家的角色。」、第 2 句改「本局有教士，教士必须是其中之一；公爵、学徒都按忠臣算。」（去掉重复的旧名，保留现行角色名）；`design-host-podium.html` 可见 UI 文案与 `design-host-podium.md` / `widget-host-podium.md` / `verify-flow-reconcile.js` 同步清零「大公 / 蛮夫 / 盲眼杀手」。
- **音频重录**：用既有 `.tmp\w007-tts-gen.mjs`（同音色 zh-CN-XiaoyanNeural、同语速 0.9、同 pitch 1）只重录文本变化的 15 句：L009 / L013 / L014 / L015 / L019 / L020 / L023 / L055 / L056 / L057 / L061 / L062 / L068 / L069 / L072；其余 81 句复用。格式保持 mono 24000Hz / 48kbps；ffmpeg volumedetect 邻句实测 mean_volume：L067 -19.7 dB、L068 -18.9 dB、L069 -19.3 dB、L070 -19.6 dB、L071 -19.2 dB，max_volume -3.5~-4.5 dB，与相邻句同档。T31 新时长：L068 5.856s（原 5.832s）、L069 7.536s（原 8.4s）；manifest.json / lines.js 自动更新。
- **定档与对账**：重跑 `.tmp\w007-gen-flowspec.js`（spec.js/spec.md）与 `.tmp\w007-flowdoc.mjs`（flow-hosting-script.md）；清掉对账 Chrome 缓存后重跑 `verify-flow-reconcile.js`：**总数 588，通过 588，不过 0**（未记录 5）。
- **上线回查**：commit `29b26d2`，PWA 预缓存版本升到 `20261223-6`；线上 `audio/L068.mp3`、`audio/L069.mp3`、`audio/lines.js`、`audio/manifest.json` 与本地 SHA256 全同，线上 L069 文案为「本局有教士，教士必须是其中之一；公爵、学徒都按忠臣算。」且旧名 0 命中。
- 留痕：验收 ZY-091、项目坑 PIT-0099、总坑 P-451、总 WIKI 2026-12-23 17:28 条。

## W-009 说明书 v2.1 · 讲解员只留第二个音色 + 删语速 + 清教程小字（2026-12-23 17:28）

- **音色/语速**：删掉音色一与音色选项，只保留第二个音色（`TTS.voiceIdx = 1`，优先取浏览器中文音色列表第 2 个，只有 1 个时用第 1 个并 `pitch 0.85`）；语速选项整个删掉，固定 `rate = 1` 标准语速；UI 只留一个静态「音色 二」标签，无两个选项按钮。
- **删教程式小字**：删掉选游戏页/问答页的说明段（规则由用户录入、页面不预置密钥、本页是独立问答入口等）、页签副标题（讲解员照着念 / 想细看自己翻）、讲解员状态尾巴（待命 · 只念简要版、正在讲简要版、已念完 · 简要版共 9 段 → 改为 待命 / 正在讲 N/9 · 段名 / 已念完）、九段字段加的小字解释（世界观或情境、玩家扮演什么等）、问答页 key-note / qa-hint / 输入框示例、聊天默认开场白、编辑浮层说明段与字段小字；顶栏去掉副标题，只留页面/游戏名，说明书页只留游戏名 + 人数标签 + 页签 + 讲解员操作按钮 + 九段正文。
- **验证**：本地 `.tmp\w009r3-verify.mjs` 连续 5 遍 × 65 项 = 325/325（`.tmp\w009r3-verify-5pass.log`）；线上 `.tmp\w009r3-online.mjs` 连续 5 遍 × 28 项 = 140/140（`.tmp\w009r3-online-5pass.log`）；两档 1440×900 / 1920×1080 无溢出、切图全加载、pageerror 0；`file://` 直开通过；断言含「无两项音色选项、无语速选项、朗读用 Fake Male / pitch 0.85 / rate 1、无教程式小字、教程文案 0 命中」。截图 `.screenshots\w009r3_1440x900_brief.png`、`_qa.png` 等。
- **上线**：commit `ff9715b`；PWA 预缓存版本升到 `20261223-6`。留痕：验收 ZY-092、项目坑 PIT-0099、总 WIKI 2026-12-23 17:28 条、偏好 U-259。

## W-006 / W-004 同批追加 · 右上角控件闲置变淡 + 删多余说明小字（2026-12-23 17:29）

- W-006 计分器：右上角设定键在闲置 4 秒后 `opacity:.55`，与左上角返回键（`.corner-back{opacity:.55}`）同一透明度；一有操作 / 悬停 / 面板打开即恢复 1。删掉设置面板四处说明小字（人数 / 步长 / 高亮 / `#gameHint`），规则折叠文字压成一句话，保留 placeholder 与折叠区。
- W-004 宝可梦页：右上角整组（人数胶囊 + 说明 + 进化路线 + 设置）同规则闲置变淡；删掉中央副标题「积分与减免速记 · 达到 18 分高亮」、进化路线标题旁「原图展示 · 可滚动查看」、规则标题旁「共 3 页 · 可翻看」。功能、布局、样式面板参数均未动。
- 坑：恢复条件不能用 `:focus-within`——鼠标点过按钮 / 关闭面板后焦点还留在按钮上，会让 idle 永远进不去；改用 hover + 操作监听（PIT-0100 / P-452）。
- 验证：W-006 `.tmp\w006-r5-audit.mjs` 两档连续 5 遍每遍 256/256、844×390 横屏 128/128；W-004 `.tmp\w004-r5-audit.mjs` 两档连续 5 遍每遍 36/36。留痕：验收 ZY-093、PIT-0100、P-452。

## W-007 主持台 · 入口选游戏 + 阿瓦隆配置拆两页 + 瞎掰王排齐（2026-12-23 17:41）

- **入口流程**：第一屏只选游戏（`#pickView` 两张游戏卡，与说明书一致），选中游戏后再进对应讲解台；返回层级：游戏 → 准备页 → 配置页 → 选游戏。
- **瞎掰王修复**：去掉游戏步骤行；`默认口吻` 在左、`倒计时` 移到右上角；`.chip` 统一 `flex:0 0 auto`，口吻三句与倒计时三项文字不再溢出框外，下方播控区五个按钮 + BGM 行完整不截断。
- **阿瓦隆修复**：进入后拆两页——`config` 页只做版本 / 人数 / 默认口吻 + 角色表 + 底部校验与「进入」（全宽，备选 / 上场区在左、预览位右并排，说明收进可滚 `.roles-extra`；3 版本 × 7 人数全部角色一屏看全不靠翻）；`prep` 页是原粉色框的选阶段块（`准备开始` + 配置摘要 + 原阶段入口 + 「修改配置」，主按钮「进入」），再点「进入」才开始游戏 T00。版本按钮三颗一行，「标准版」删掉「· 官方人数表」；界面文案「板子」统一改「版本」。
- **验证**：`.tmp\w007r60-verify.mjs` 两档 1440×900 / 1920×1080 连续 5 遍 × 40 项 = 200/200（`.tmp\w007r60-verify-5pass.log`）；`verify-flow-reconcile.js` 588/588；截图 `.screenshots\w007r60_*_{1440x900,1920x1080}.png`（另有 1047×761 / 1024×768 窄屏测试确认瞎掰王原溢出与截断已消）；PWA 预缓存版本 `20261223-8`。commit `2bffb48` 已推 `main`；线上同一脚本复跑 40/40（`.tmp\w007r60-online.log`），线上 HTML / data / precache 均已是新版且「板子」0 命中。
- **留痕**：验收 ZY-094、项目坑 PIT-0101、总坑 P-453、总验收 Z-048、总 WIKI 2026-12-23 17:41 条、`design-host-podium.md` / `widget-host-podium.md` 补充节。


## W-005 日麻牌局助手 R23 · 「一局」档一手牌即终局结算（2026-12-23 17:08）

- 现象：玩家实玩选「一局」却打了一整场，庄家和了后仍停在牌桌（东一场本场 1、分数已加），原话「这就是你给我说的只打一小局？」。根因：`maxKyoku()=1` 只在 `advanceKyoku(true)` 轮庄时拦；庄家和了走 `resetNextDeal()` 连庄、流局 `rotate=false` 走 `advanceKyoku(false)`，都绕开上限。
- 改法：`confirmScore()` 与 `confirmDraw()` 记账 / 被飞判断后加 `else if (S.rounds === 'single') finishRanking();`；终局副标题一局档写「一局结束」；`design-riichi-score.html` 与 `index.html` 同步。
- 验证：`.tmp\w005\probe-r23.js` 本地 + 线上 × 1440×900 / 844×390 连续 5 遍全过（覆盖庄家荣和 / 闲家自摸 / 荒牌流局庄家听牌 / 流局满贯庄家达成 / 途中流局），终局页出现、停在第 1 局、无下一局骰子、名次分数正确、0 报错 0 404；截图 `.screenshots\w005-r23-*.png`。commit `2796f87` 已推 `main`，线上 Content-Length 3,370,757 与 git blob 一致。
- 留痕：验收 ZY-095、PIT-0102、总坑 P-454。

## W-005 日麻牌局助手 R24 · 建房页素材重做 + 牌桌骰子间隙 + 记分手牌页交互 / 牌库 / 关闭叉（2026-12-23 17:54）

- **建房页**：`design-riichi-room.html` 改用 `assets\riichi-score\ui\crop2` 素材：`room_bg` 背景、`room_other` 透明叠层（创建房间标题 / 返回 / 规则说明 / 三行标签 / 创建键）、`room_on` / `room_off` 选中未选中按钮、`bg` 高级设置与规则弹窗面板底、`麻将参考\ui\关闭键.png` 作关闭键，全部内联 webp；选项与高级面板按 2048×1152 参考坐标以 cqw 定位，不压创建键；视觉对齐 `麻将参考\建房.png`。
- **牌桌**：`.dice-host` gap `6%`→`3%`，两颗骰子间隙实测 8.08px@1440 / 3.5px@844（占宿主宽 0.03，原为 0.06）。
- **记分弹窗**：删掉 `tapZone` / `zoneBuf` / `dropTarget` 点选投放；吃 / 碰 / 杠只接受拖拽（牌库牌或手牌拖入，落格自动补齐上推）；点牌库牌直接加进上方手牌；点手牌直接选为和牌张（不弹改牌页）；手牌拖回牌库删除；右上角关闭叉改 `close.png` 素材；手牌页 37 张牌库一屏放全（桌面 23 列×2 行、手机横屏短屏两栏 12 列×4 行、`sheet-body` 无滚动），删掉轻点 / 长按 / 还没有副露 / 接收格 / 自动补齐等说明字；修回 `.sheet.sheet` 宽度规则盖掉计分页按座位旋转的问题。
- **验证**：`.tmp\w005\probe-r24-room.js`（8/8）、`probe-r24-interact.js`（13/13，含牌库拖投放区、手牌拖回牌库删除、手牌拖投放区、点投放区无反应、空白落点无变化、37 张全可见、骰子间隙、关闭叉素材）、`probe-r24-flow.js` 玩家视角从建房到终局连续 5 遍全过；本地源页 / 线上单文件 × 1440×900 / 1920×1080 / 844×390 全过，0 报错 0 404；线上 `index.html` 3,379,363 B、`design-riichi-room.html` 768,390 B 与 git blob 一致；`pwa\precache.js` `20261223-8`→`20261223-9`。commit `e7264a6` 已推 `main`。
- 截图：`.screenshots\w005-r24-room-*.png`、`w005-r24-hand2-1440x900.png`、`w005-r24-h8-844x390.png`、`w005-r24-interact-*.png`、`w005-r24-flow-*.png`。
- 留痕：验收 ZY-096、PIT-0103、总坑 P-455。

## W-006 计分器 · 拉斯维加斯去「万」单位 + 改回全场步长（2026-12-23 18:04）

- 按玩家反馈：拉斯维加斯分数旁删掉「万」字，屏幕只显示数字（1 就是 1 万、2 就是 2 万），删 `.score-unit` 与 `fitScore()`；直接填数与到分高亮仍按「万」口径。
- 改回用原来那份「全场加分步长」：胶囊新增 `10000`（1 / 10 / 50 / 100 / 1000 / 10000），`MAX_STEP` 99999、自定义 5 位；切进拉斯维加斯默认步长 10000（点一次加 1 万），切走恢复原步长；删掉固定 1 万分支；卡卡颂个位数封顶不变。
- 未动：吸附点、人数、拖动换座、花砖 / 卡卡颂、右上角闲置变淡。
- 验证：`.tmp\w006-r5-audit.mjs` 1440×900 与 390×844 连续 5 遍每遍 254/254；844×390 横屏 127/127。留痕：验收 ZY-097。



## W-006 / W-004 闲置透明度再压到 0.3（2026-12-23 18:18）

- 计分器右上角设置键与 W-004 右上角整组（人数胶囊 + 说明 + 进化路线 + 设置）闲置 4 秒后 `opacity` 由 0.55 降到 **0.3**；左上返回键仍 0.55；一碰 / 悬停 / 面板或弹窗打开恢复 1。只改这两处透明度，吸附点、人数、计分口径均未动。
- 验证：`.tmp\w006-r5-audit.mjs` 5 遍 254/254、`.tmp\w004-r5-audit.mjs` 5 遍 36/36。留痕：验收 ZY-098。


## W-005 日麻牌局助手 R25 · 建房页加带边框半透明暗色面板并重新对齐（2026-12-23 18:15）

- **底框**：建房页原先把整张 `room_other` 叠层直接铺在桌布上、选项靠绝对坐标贴标签右边，三行选项与标签浮在背景上糊成一片。现把叠层裁成头部 / 规则键 / 三张行标签（275×91）/ 创建键独立素材内联，三行选项放进 `.panel`：带边框（`rgba(233,194,106,.62)`）、半透明暗色渐变底（`rgba(13,22,46,.84)`→`rgba(5,10,24,.88)`）、圆角、外阴影 + 内高光，与背景明显区分。
- **对齐**：行内标签固定宽 `12.9cqw` + gap `1.7cqw`、选项统一 `12.3cqw × 4.66cqw` 同 gap；高级设置作为面板内 `.adv-box` 向下扩展；创建按钮用裁切素材放进面板下方 `.body` 同轴居中（gap `2.4cqw`），展开高级设置也不压创建键；全部用 cqw 随 16:9 舞台等比，两档视口一致。
- **验证**：`.tmp\w005\probe-r24-room.js` 新增 `panelFrame` / `alignment` 检查，本地 1440×900 / 1920×1080 / 844×390 与线上 1440×900 / 1920×1080 各连续 5 遍全过（三行标签左缘与首选项左缘各自对齐、按钮尺寸唯一、面板中心与创建键中心偏差 ≤1.5px、互不相交、高级面板展开不压键、0 报错 0 404）；`probe-r24-flow.js` 线上 1440×900 与 844×390 各 5 遍全过。线上 `design-riichi-room.html` 707,353 B 与 git blob 一致；commit `d9289be` 已推 `main`；PWA 预缓存版本 `20261223-11`。
- **截图**：`.screenshots\w005-r24-room-r25-1440x900.png`、`w005-r24-room-adv-r25-1440x900.png`、`w005-r24-room-r25m-844x390.png`。
- **留痕**：验收 ZY-099、PIT-0104、总坑 P-456。

## W-007 主持台 · 选游戏入口换通用 UI + 阿瓦隆配置三栏重排 + 删多余小字（2026-12-23 18:26）

- **选游戏入口**：`design-host-podium.html` 的 `data-theme="pick"` 改用启动页 / 说明书那套通用 UI 切图：`ui\sliced\背景1.png` 模糊 + 30% 压暗、`边框1.png` 主框、`1ui_13_frame_yellow.png` 面板与游戏卡框、`1ui_21_star_pink.png` 标题图标、`1ui_29_crown_purple.png` / `1ui_09_chat_teal.png` 字段图标、`常用\btn_03_arrow_left_green.png` 返回键、`常用\btn_04_arrow_right_purple.png` 箭头、`icon\主持台.png` logo；去掉了选游戏副标题等小字。
- **阿瓦隆配置页重排**：角色表三列网格——左列备选区（左上正义方 / 左下邪恶方）、中列卡牌展示区、右列上场区（右上正义方 / 右下邪恶方）；左右栏 `0.92fr : 1.08fr`、中列 `clamp(208px,15vw,250px)`、上下两行等高等宽对齐；卡片 `clamp` 缩放、名字不截断，4–10 人标准版 18 张备选与最多 6 张上场一屏放下；官方推荐包 / 导演剪辑版固定配置上场区占满宽度并排。
- **动效与光效**：点备选区先在中列出牌、再点一下确认上场，牌由向下改为向右飞进上场区；上场区配对正确亮青绿确认光、不正确亮红色错误光；底部 `#cfgBar` 那一行错误 / 结论提示位置不变。
- **删多余小字**：顶栏副标题、选游戏/角色表说明、备选 / 上场 / 预览位教程句、卡片重复标签、配置页脚注说明、`.src-line`；舞台页顶部与底部 BGM 行重复的 `#stBgm` 药丸删掉，只留 BGM 行一处曲目名。
- **验证**：`.tmp\w007r61-verify.mjs` 1440×900 / 1920×1080 连续 5 遍 × 52 项 = 260/260（日志 `.tmp\w007r61-verify-5pass.log`）；`verify-flow-reconcile.js` 588/588；截图 `.screenshots\w007r61_config_standard_{4..10}_{1440x900,1920x1080}.png`、`w007r61_pick_*`、`w007r61_prep_*`、`w007r61_run_*`；`pwa\precache.js` `20261223-12` → `20261223-13`。玩法逻辑、台词语义未动。
- **留痕**：验收 ZY-100、PIT-0105、总坑 P-457、总验收 Z-049。
- **上线回查**：commit `8c64a61` 已推 `main`；线上 `design-host-podium.html` 与本地内容一致（忽略 CRLF，154124 B）、`pwa/precache.js` 版本 `20261223-13`；线上两档视口复跑 52/52 全过（`.tmp\w007r61-online.log`）。


## W-004 宝可梦页 · 设置面板重做 + 入口收拢 + 民间扩展（2026-12-23 18:32）

- 右上角只留「设定」齿轮键；原面板里的球数字 / 球图片样式行全删（样式默认值与 `localStorage` 读取、CSS 变量应用原样保留，球外观不变）。
- 新面板四行统一 `.set-row` 样式：人数（2/3/4 金胶囊搬入）、规则书入口行、进化路线入口行（金箭头，点开原弹窗，翻页 / 进化图照旧）、民间扩展开关（默认关）。
- 民间扩展开启后取消 18 分限制：到 / 超 18 不再金色高亮与达标提示，计分照常；关闭即恢复。
- 未动：计分、五倍减免、拖拽、吸附点、球样式参数、闲置变淡。
- 验证：`.tmp\w004-r8-audit.mjs` 两档连续 5 遍每遍 64/64；截图 `.screenshots\w004-r8-audit\`。留痕：验收 ZY-101。

## W-002 随机起始玩家 v3.0 · 删设置只留右上人数 + 四段式文案（2026-12-23 18:5x）

- **设置收口**：设置抽屉（`.drawer` / `.scrim`）及其中按住方式说明、目标秒数说明、揭晓提示音开关、调试台入口全部删除；右上角改为独立人数控件 `#countBtn`（默认显示 `3 人`），点开 `#countMenu` 列出 2–8 七项，选中即改人数重开并自动收起，再点 / 点空白 / Esc 也会收起；正常界面不露调试入口（仅 `#view=debug`）。
- **统一流程（2–8 人）**：不再区分 2–5 同时按住 / 6–8 一人一次，全部走同一个整屏多点触控：`idle` 显示「请把手指放到屏幕上」→ 有手指放上 `waiting` 显示 `1/N`、`2/N`…（离开减回）→ 放满 `prepare` 主行「请在心中默数到 X 秒，X 秒时松手」+ 小字「准备」（1200ms）→ `go` 小字变金色「开始」（900ms，此刻开始计时）→ `holding` 只留一行大字「本轮目标 X 秒」→ 全部松手 `reveal` 揭晓起始玩家 / 并列加赛。
- **视觉**：继续复用 `ui/sliced/背景1.png`、`常用/btn_03_arrow_left_green.png`、`背景数字/num_02…num_09` 编号圆牌；返回键与人数控件固定在左上 / 右上 16px；揭晓动画、皇冠、四音提示音保留。
- **验证**：`.tmp\w002v3-audit.mjs` 两档视口（1440×900 / 1920×1080）× 2–8 人逐档 × 连续 5 遍 = 70 条完整流程、2829 项断言全过（`.tmp\w002v3-local-result.txt`），0 控制台错误 / 0 资源 404；另用 CDP 真多点触控验证 1→2→3 根手指进入准备；390×844 与 820×1180 两档响应式无溢出（`.tmp\w002v3-mobile.mjs`）；截图 `.screenshots\w002v3_local_*.png`、`w002v3_mobile_*.png`。
- **留痕**：验收 `F:\ai\zhuoyou\验收条件.md` ZY-104、项目坑 `F:\ai\zhuoyou\wiki_桌游\pitfalls.md` PIT-0106、总坑 `F:\ai\rule\踩坑归档.md` P-458、偏好 `F:\ai\rule\偏好.md` U-260、总 WIKI 对应条；文档 `design-start-player.md` / `widget-start-player.md` 同步为 v3.0。
- **上线回查（2026-12-23 19:13）**：commit `cd7ef3f` 已推 `main`；线上 `https://cbw-sky.github.io/zhuoyou/widgets/w-002-start-player/design-start-player.html` RawContentLength `38890` 与 git blob 大小 `38890` 一致；线上复跑两档视口（1440×900 / 1920×1080）× 2–8 人逐档 × 连续 5 遍 = 70 条流程 / 2829 项断言全过、0 报错 0 404（`.tmp\w002v3-online-result.txt`、截图 `.screenshots\w002v3_online_*.png`）；PWA 预缓存版本 `20261223-17`（同批 1c9d8d8 一并升）。


## W-004 宝可梦页 · 音频收口 + 默认 4 人 + 开关改名（2026-12-23 18:52）

- 音频排查：页面无循环音源（无 `setInterval`、无音频文件；AudioContext 仅在点击类操作里创建，音长 0.03–0.16s 并定时 stop）。补齐收口：`activeTones` / `pendingBallTimers` 统一清理，`silenceAudio()` 在 `pagehide / beforeunload / blur / freeze / visibilitychange(hidden)` 立刻停振、清定时器、关 AudioContext；`pageQuiet()` 阻止隐藏页起音；`onended` 断开节点。
- 默认人数 2 → 4（面板 2/3/4 仍可切）；民间扩展开关文案改为「民间扩展（道馆玩法）」，行为不变。
- 本机残留清理核对：无头 Chrome 0 个、`python -m http.server` 0 个、测试端口（8964–8982 / 9664–9682）监听 0 个。
- 验证：`.tmp\w004-audio-audit.mjs` 5 遍 24/24、`.tmp\w004-r8-audit.mjs` 5 遍 68/68。留痕：验收 ZY-102 / ZY-103。



## W-009 说明书 v3.0 · 新游戏 logo + 21 款游戏两版九段全填 + 讲解音量/点步/清 AI（2026-12-23 19:16）

- **新 logo**：`ui\sliced\icon\` 新一批 20 枚游戏 logo 入库；W-009 选游戏卡片与说明书页头统一改用对应游戏 logo（璀璨宝石：宝可梦仍用原旧 logo）；W-007 主持台选游戏卡片改用 `阿瓦隆2.png` / `瞎掰王.png`；启动页入口图标未动。
- **游戏补齐**：游戏列表 7 款 → **21 款**：新增 赎罪之旅、星杯、勃垦第城堡、情书、达芬奇密码、牛头王、忍者刺杀之夜、印加宝藏、德州扑克、王冠之心、兔女郎公司、恶魔轮盘、骗子酒馆、flip7；原有 瞎掰王 / 璀璨宝石：宝可梦 / 卡卡颂 / 花砖物语 / 拉斯维加斯 / 日本麻将 一并补全。
- **两版九段全填**：`data\manuals-data.js` 全部 21 款游戏 `brief`（讲解员念的简要版）与 `fields`（详细规则）各九段全部写满，全文 0 处「未记录」（含阿瓦隆2 原 6–10 人身份配置按标准人数表补齐）；旧存档空字段自动回退默认数据。
- **讲解员与交互**：删除「音色 二」标签与音色/语速选项（固定第二音色、标准语速）；页签行「详细规则」右侧加音量条（0–1，实时改 `SpeechSynthesisUtterance.volume`，朗读中拖动即时生效）；简要版九段卡片可点，点任意一步直接从该步开始讲，讲解途中点另一步立即切换；删掉右上「编辑说明书」按钮；删掉 DeepSeek / AI 问答整套页面、入口按钮、Key/上下文/聊天代码。
- **详细规则加粗**：`fields` 用 `**关键**` 标记，详细版渲染为加粗，只标真正关键的条件与数字（阿瓦隆2 约 147/4644 字 = 3.2%），简要版不加粗；21 款每款详细版均有加粗。
- **离线包**：`pwa\precache.js` 重新生成（版本 `20261223-17`，337 文件 / 53.04MB），把 20 枚新 logo 全部纳入预缓存；`.tmp\pwa-verify.mjs` 离线验收连续 5 遍 × 115 项 = 575/575（`.tmp\pwa-verify-5pass-w009.log`）。
- **验收**：本地 `.tmp\w009r4-verify.mjs` 连续 5 遍 × 49 项 = 245/245（`.tmp\w009r4-verify-5pass.log`，含 file:// 直开）；线上 `.tmp\w009r4-online.mjs` 连续 5 遍 × 22 项 = 110/110（`.tmp\w009r4-online-5pass.log`）；两档 1440×900 / 1920×1080 各视图无溢出、切图全加载、pageerror 0；W-007 对账 588/588。截图 `.screenshots\w009r4_1440x900_pick.png`、`_brief.png`、`_full.png` 等。commit `1c9d8d8`；线上新 logo 与 precache SHA 回查一致。
- 留痕：验收 ZY-105 / ZY-106、项目坑 PIT-0107、总坑 P-459、偏好 U-261、总 WIKI 2026-12-23 19:16 条。

## W-002 随机起始玩家 v3.1 · 默数文案改「默数到第 X 秒时松手」+ 人数菜单 2–8 加固（2026-12-23 22:0x）

- **文案**：`prepare` / `go` 主行由 `请在心中默数到 X 秒，X 秒时松手` 改为 `请在心中默数到第 X 秒时松手`（如「请在心中默数到第 5 秒时松手」），不再重复两次秒数；`holding` 仍单行「本轮目标 X 秒」。
- **人数菜单排查**：本地/线上源码实际均为 2–8 七个选项；本机 4 档视口（1440×900 / 1920×1080 / 390×844 / 820×1180）实测菜单 222×118px、七项全部在视口内且 `elementFromPoint` 命中自身、触控逐个点选 2–8 均生效并收起，未复现「只剩 2、3」。为消除「选项写死在静态 HTML + 菜单宽度依赖 `width:max-content`，遇窄容器 / 样式覆盖 / 截断会少档」的隐患：选项改由 `MIN_COUNT–MAX_COUNT` 统一生成，菜单固定宽度 4 列网格（桌面 222px / 手机 196px，`grid-auto-rows` 固定，`overflow:visible`），验收新增逐项在视口内且命中自身断言。
- **验证**：`.tmp\w002v3-audit.mjs` 两档（1440×900 / 1920×1080）× 2–8 人 × 连续 5 遍 = 70 流程 / 2899 项断言全过（含菜单七项在视口内且可命中），0 报错 0 404（`.tmp\w002v3-local-result.txt`）；`.tmp\w002v3-menu-probe.mjs` 4 档视口触控逐项点 2–8 全过；截图 `.screenshots\w002v3_local_*.png`、`w002-menu-probe-*.png`。
- **留痕**：验收 `F:\ai\zhuoyou\验收条件.md` ZY-107、项目坑 `F:\ai\zhuoyou\wiki_桌游\pitfalls.md` PIT-0108、总坑 `F:\ai\rule\踩坑归档.md` P-460、偏好 `F:\ai\rule\偏好.md` U-262、总 WIKI 2026-12-23 22:0x 条；`design-start-player.md` / `widget-start-player.md` 同步 v3.1。
- **上线回查（2026-12-23 22:26）**：commit `91fe221` 已推 `main`；线上页面 `38709` B 与 git blob 大小一致；线上 1440×900 与 1920×1080 各 35 流程 / 1450 项断言（合计 70 流程 / 2900 项）全过、0 报错 0 404（`.tmp\w002v3-online-1440-result.txt`、`w002v3-online-1920-result.txt`、`w002v3-online-result.txt`）；PWA 预缓存版本 `20261223-18`。

## W-003 掷骰子 v2.3 · 掷骰音效响度上调到 W-007 已验收档（2026-12-23 22:17）

- **问题**：用户实玩反馈掷骰音效太小听不见，要求提到与其他已验收工具同档，并确认单击单颗与双击全部重掷都有声、不破音。
- **改前实测**（OfflineAudioContext 48000Hz，模拟页面合成链，随机噪声 6 次取最坏）：滚动嗒声峰值 0.0626（-24.1 dBFS）、活跃 RMS 0.0082（-41.7 dBFS）、最大 50ms RMS 0.0063（-44.0 dBFS）；落点声峰值 0.1516（-16.4 dBFS）、活跃 RMS 0.0317（-30.0 dBFS）、最大 50ms 0.0395（-28.1 dBFS）。
- **改动**（`F:\ai\zhuoyou\widgets\w-003-dice-roller\design-dice-roller.html`）：`playRollSound()` 增益由 0.12−i×0.0045 改 0.95−i×0.028；`playRattle()` Q 1.1→0.8、单声时长 0.035+i×0.003 改 0.055+i×0.003；`playLandSound()` 落地增益 0.15→0.44、880Hz 脆点 0.06→0.2；其余代码、结构、配色一行未动，仍为 Web Audio 现场合成。
- **改后实测**：滚动嗒声峰值 0.5978（-4.5 dBFS，6 次均值约 0.526 / -5.6 dBFS）、活跃 RMS 0.0570（-24.8 dBFS）、最大 50ms 0.0591（-24.6 dBFS）；落点声峰值 0.4339（-7.3 dBFS）、活跃 RMS 0.0837（-21.6 dBFS）、最大 50ms 0.1096（-19.2 dBFS）；削波样本 0。参照 W-007 已验收短音（0.45）同口径复算：峰值 0.4268（-7.4）、活跃 RMS 0.0814（-21.8）、最大 50ms 0.1131（-18.9）——落点声与参照三项均在 ±1 dB 内，滚动嗒声峰值略高、活跃 RMS 低约 3 dB，同档可闻且不刺耳。
- **验证**：`.tmp\w003-audio-measure.mjs`（改前 `F:\ai\zhuoyou\.tmp\w003-audio-before.json`、改后 `F:\ai\zhuoyou\.tmp\w003-audio-after.json`）；`.tmp\w003-audio-verify.mjs` 18/18（1440×900 与 1920×1080：点击前 contexts=0，单击单颗 contexts=1 / buf=12 / osc=2 / maxGain=0.95，8 人双击全部重掷 buf=12 / osc=2 且 8 颗全出结果，0 报错 0 404）。
- **PWA**：`pwa\precache.js` 版本 `20261223-19` → `20261223-20`。留痕：验收 ZY-108、项目坑 PIT-0109、总坑 P-461、总验收 Z-050、偏好 2026-12-23 22:17 条、`widget-dice-roller.md` / `design-dice-roller.md` 第十节。

## W-007 主持台 · 口吻按钮去残留小字（2026-12-23 22:25）

- **现象**：用户在平板上从主屏图标打开站点，阿瓦隆配置页「默认口吻」这一行三颗胶囊里还挂着 `全程教学模式 / 只有第 1 段教学 / 无教学全程播报模式` 三段说明小字，原话「平板打开了，这东西为什么还在这」。实查本地与线上源码相同，`renderSteps()` 仍拼 `<small>esc(xm[m].desc)</small>`，不是平板缓存旧版（截图里已是 8c64a61 的三栏配置页）。
- **改法**：`widgets\w-007-host-podium\design-host-podium.html` 的 `renderSteps()` 口吻按钮只输出短名 `新手 / 普通 / 老手`，去掉 `<small>` 拼接与 `.step[data-step="mode"] .chip small` 样式；`title` 保留（仅桌面悬停可见）。整行「默认口吻」保留（ZY-030 要求口吻作为摆盘配置放配置页），三档逻辑 / 默认「普通」/ 切换交互 / 两游戏共用关系不动；瞎掰王倒计时三档的「老实人看答案」小字不动。
- **验证**：`.tmp\w007r62-mode-verify.mjs` 5 遍 × 38 项 = 190/190（`.tmp\w007r62-mode-verify-5pass.log`）：1440×900 与 1920×1080 两档 × 在线态 + 安装态断网离线态（Service Worker 供页），口吻行只剩短名、无 `<small>`、页面可见文本无这三段文案、按钮都在视口内、三档仍可切换、默认仍普通、0 报错 0 404；离线启动页 9 入口与主持台都能打开。截图 `.screenshots\w007r62-mode\{online,offline}_config_{1440x900,1920x1080}.png`。
- **留痕**：验收 ZY-109、项目坑 PIT-0110、总坑 P-462、偏好 U-263、`design-host-podium.md` / `widget-host-podium.md` 2026-12-23 22:25 节。
- **上线回查**：commit `f6c20a4` 已推 `main`；线上页面 `data-modeset` 按钮 `small` 0 命中、`.step[data-step="mode"] .chip small` 0 命中；`.tmp\w007r62-mode-online.mjs` 线上 1440×900 / 1920×1080 连续 5 遍 × 10 项 = 50/50（`.tmp\w007r62-mode-online-5pass.log`），线上 `pwa/precache.js` 版本 `20261223-20`；截图 `.screenshots\w007r62-mode\online_live_config_*.png`。


## W-007 主持台 · 阿瓦隆配置页三栏定尺排满 + 替换高亮不串台 + BGM 音量真静音与播报页清小字（2026-12-23 23:05）

- **配置页排版**：`design-host-podium.html` 的 `.cfg-grid` 撑满 `#rolesBody`（`overflow:hidden` 不再内部滚动），三列 `0.92fr : clamp(280px,19.45vw,374px) : 1.08fr`、两行 `minmax(0,1fr)`、gap `clamp(8px,1.2vh,13px)`；标准版 4–10 人备选 / 展示 / 上场框尺寸逐档固定（1440×900 备选 388.1×194.9、上场 455.6×194.9；1920×1080 528.2×259.9 / 620.1×259.9）。固定版本为发牌 / 二选一预留 112px，无附加块时取消留白。卡片按行高撑满、头像与名字用容器查询单位适配，池 / 上场网格 `auto-fit` 最小列宽 `clamp(58px,4.7vw,92px)`。
- **展示牌入框**：`.pv-slot` 设 `container-type:size`、`.pvcard` 增 `--pvs` + `.pv-inner`，`fitPreviewCard()` 按实测宽高等比缩放（1440×900 1.4027、1920×1080 1.8906）；4–10 人选中角色卡牌完整落在框内。
- **两阵营独立框**：`.camp-block.good/.evil` 各自实线边框 + 背景渐变、独立成框，gap 10.8 / 12.95px；确认光 / 错误光沿用原 keyframes 改套到两个阵营框上，`.zone-stage.ok/.bad` 类名与底部提示行不变。
- **替换态**：`.slot.can-take` 改 2px 金边 + 外圈金描边呼吸，取消 `.dim`（不可替换保持原样）；点固定位或切换点选清 `S.slotEdit/S.slotMsg`，旧高亮与 `editing` 提示一并撤掉；点未点亮卡先撤替换态再走普通点选。
- **BGM**：`S.bgmCap` 即实际输出音量，0% 所有音轨立即 `volume=0` 并暂停（含人声在播 duck 支路），`input/change` 拖动实时落档；喇叭键与 0%/静音态联动，`S.bgmLastVol` 记录上次音量供再点恢复；播报 / 读秒页 `bgmBarHtml(true)` 去掉曲名与百分比小字，配置（准备）页保留音量条；切槽/离页旧轨归零暂停、`pick` 页不播 BGM。`pwaprecache.js` 版本 `20261223-20` → `20261223-21`。
- **验证**：本地/线上两档 1440×900 / 1920×1080 各连续 5 遍 × 24 项 = 240/240（`.tmpw007r62-verify.mjs`，日志 `.tmpw007r62-verify-5pass.log` / `w007r62-online-5pass.log`）；`w007-flow-reconcile.js` 345/345；线上页面 177,066 B 与 git blob 一致；截图 `.screenshotsw007r62_config_*`（标准版 4–10 人 × 两档 + 固定版 10 人）、`w007r62_preview_*`、`w007r62_stage_*`。
- **留痕**：验收 ZY-110、项目坑 PIT-0111/PIT-0112、总坑 P-463/P-464、总验收 Z-051、偏好 U-264、`design-host-podium.md` / `widget-host-podium.md` 2026-12-23 23:05 节；commit `be748e3` 已推 `main`。

## 桌游总 LOGO 换 ui\logo1.png（2026-12-23 23:33）

- **任务**：用户定「以后桌游项目的总标识统一用 `F:\ai\zhuoyou\ui\logo1.png`」：① 启动页 `design\design-shell.html` 顶栏「桌游小工具」标题旁 LOGO 换成 `logo1.png`，位置尺寸与原 `.sun-mark` 一致（桌面 52×52、手机 44×44、`contain` 等比不变形）；② iPad 添加到主屏图标同步换新：`manifest.json` 三档图标（192 / 512 / maskable 512）与 `pwa\icons\apple-touch-icon-180.png` 全由 `logo1.png` 生成，maskable 按 0.70 比例居中留安全边距不被裁圆角；③ `pwa\precache.js` 版本 `20261223-21` → `20261223-22`，清单新增 `ui/logo1.png`（防断网启动页丢 LOGO，同 ZY-081 防护）。
- **改动**：`design\design-shell.html` L93 `.sun-mark` 背景 `../ui/sliced/1ui/1ui_33_target_blue.png` → `../ui/logo1.png`；`.tmp\gen-pwa-icons.py` 源图改 `ui\logo1.png` 重生成 `pwa\icons\` 四张（暖纸底 `#997f6c`，常规 0.78、maskable 0.70，输出不透明 RGB）；`manifest.json` 图标路径未变（指向同四张文件，无需改文本）；`ui\logo1.png` 新增入库；`node .tmp\gen-precache.mjs 20261223-22` 重生成 `pwa\precache.js`（338 条 / 53.80 MB）。
- **验证**：`.tmp\logo-verify.mjs` 16/16：1440×900 与 1920×1080 启动页 LOGO 指向 `../ui/logo1.png`、原图 799×809 加载成功、`contain` 52×52（比例差 1.24%）、标题同行不溢出、控制台 0 报错；本地 manifest 三档图标 + apple-touch-icon + logo1 + precache 均 200。截图 `F:\ai\zhuoyou\.screenshots\logo-20261223\shell-1440x900.png`、`shell-1920x1080.png`。离线包 `.tmp\pwa-verify.mjs 5` 连续 5 遍 × 115 项全过（`.tmp\pwa-verify-logo-5pass.log`，206s）。
- **上线回查**：commit `bae2425` 已推 `main`；线上 `design/design-shell.html`、`manifest.json`、`ui/logo1.png`、`pwa/precache.js` 与四张图标均 200 且与推送内容一致（线上 `design/design-shell.html` 9,228 B = git blob，含 `background:url("../ui/logo1.png") center/contain no-repeat;`）；线上 `pwa/precache.js` 版本 `20261223-22` 且含 `'ui/logo1.png'`。


## W-007 主持台 · 可替换绿光精确到具体上场卡 + 默认口吻恢复原话（2026-12-24 00:07）

- **可替换提示**：删除 `.zone-stage.ok .camp-block` 整块绿光；新增 `.slot.replace-target`（与正义方边框同色 `rgba(79,154,142)`，2.5px 边 + 呼吸外光）；上场位带唯一 `data-replace-key`，点中某张上场卡只亮该卡；预览备选角色只亮将替换的那张；拖拽悬停哪张只亮哪张并精确落到该卡（`S.slotPlace`）；固定位 / 已替换位 / 空位不发光且拒绝落位；可选角色选完或替换名额用满后所有绿光清零；固定配置版本全部按固定位渲染。
- **默认口吻文案恢复**：按文档中用户原话恢复 `renderSteps()` 的 `<small>` 与样式——三颗按钮为「新手 全程教学模式 / 普通 只有第 1 段教学 / 老手 无教学全程播报模式」（原话见 `design-host-podium.md` L113、`WIKI.md` L3189、`交接文档.md` L74、`验收条件.md` L679 ZY-059），两套皮肤同步、一行排齐、切换逻辑不变。
- **验证**：`.tmp\w007r63-verify.mjs` 两档连续 5 遍 × 45 项 = 450/450（本地 `.tmp\w007r63-verify-5pass.log`、线上 `.tmp\w007r63-online-5pass.log`）；`w007-flow-reconcile.js` 345/345；线上页面 183,568 B 与 git blob 一致、`pwa/precache.js` 版本 `20261223-23`；截图 `.screenshots\w007r63_{standard,recommended,directors-cut}_{4..10}_{1440x900,1920x1080}.png`、`w007r63_standard_{5,6,10}_full_*`、`w007r63_xiaw_mode_*`。
- **留痕**：验收 ZY-111（更正 ZY-109 第①条）、项目坑 PIT-0113/PIT-0114、总坑 P-465/P-466、总验收 Z-052、偏好 U-265、`design-host-podium.md` / `widget-host-podium.md` 同步；commit `daf637f`。


## W-007 主持台 · 阿瓦隆身份阶段停留按人数加长 + 瞎掰王口头解释版完整一局（2026-12-24 00:59）

- **阿瓦隆身份阶段停留**：T01 看身份牌 + T02–T11 身份确认，自动停留只在最后一句（含规则提醒）音频 `ended` 后由 `finishSegment` 开始计；原 1.5s+2s=3.5s 基础，人数每多 1 人 +0.5s：4 人 3.5 / 5 人 4.0 / 6 人 4.5 / 7 人 5.0 / 8 人 5.5 / 9 人 6.0 / 10 人 6.5 秒；非身份段仍 ended+1.5s。`host-podium-flow-spec.md`、`data/host-podium-flow-spec.js`、`flow-hosting-script.md`、`verify-flow-reconcile.js`、`host-podium-flow-reconcile.md` 同步（659/659）。
- **瞎掰王口头解释版**：页面只用现有称呼（大聪明 / 老实人 / 瞎掰人 / 质疑牌）；人数档 3–10，10 人标超出支持并明确提示不可开局；总局数＝人数×每人当大聪明次数（3–4 人×3、5–7 人×2、8–9 人×1：9/12/10/12/14/8/9）；每局走身份抽查→选难度 1/2/3→看题→仅老实人看答案（倒计时显示答案，X02E 盖住）→轮流解释→指认老实人 + 最多 1 张质疑牌→公开身份/答案计分（开局每人 3 分；猜中老实人双方 +N；指到瞎掰人该瞎掰人 +N；质疑牌对瞎掰人 大聪明+1/对方-1；给错老实人 大聪明-3）→主问者传左手边、清单轮口吻、重抽身份、换新题；打满进最终结算（总分排名、赢家、每局得分记录、重开一局）；修复顶栏第 N 轮读错字段、换局残留、`xiaRoundMode` 笔误。
- **验证**：`.tmp\w007r64-hold-verify.mjs` 两档单遍 34/34（真实播放证播完才起算、满时长才切段）；`.tmp\w007r65-xbw-verify.mjs` 两档单遍 36/36（5 人 10 轮从第 1 轮真打到最终结算，逐轮计分/换人/顶栏/重开/10 人提示/重进清态全核，0 报错）；未重复跑 5 遍。
- **截图**：`.screenshots\w007r64_T01_hold_count10_{1440x900,1920x1080}.png`、`w007r65_xbw_round1_result_*`、`w007r65_xbw_round5_result_*`、`w007r65_xbw_final_settle_*`、`w007r65_xbw_count10_warn_*`。
- **留痕**：验收 ZY-112 / ZY-113、项目坑 PIT-0115 / PIT-0116、总坑 P-467 / P-468、总验收 Z-053 / Z-054、偏好 U-266 / U-267、`design-host-podium.md` / `widget-host-podium.md` 同步；`pwa/precache.js` `20261224-01`。

## 交接文档按 U-217 重写（2026-12-24 01:16，文档轮）

- 只改 F:\ai\zhuoyou\交接文档.md：213 行 / 31,837 字节 → 223 行 / 38,071 字节（SHA256 C3E4DEF6F74D3E5BE43E448B5DA7AC880B3CF419A5A6D18F19762646020639D3）；工程代码未动；删掉误建的 F:\ai\zhuoyou\交接_zhuoyou_20261224.md。
- 结构：工具定位 → 给下个 AI 的一句话 → 一段话（整段散文）→ 用户要求与偏好（绝对准则 0–11 与偏好 U 编号原样摘录）→ 一至十节（工程是什么 / 当前版本与线上部署 / 启动页 + 9 个工具 / 这一棒做了什么 / 没做完与已知遗留 / 待办 / 关键文件 / 必须遵守的规则 / 关键坑 / 推荐开工顺序）。
- 实测：HEAD = origin/main = 2f9a950；线上与本机 pwa\precache.js 均 20261224-01；对账 659/659；线上 widgets\w-009-manual\data\manuals-data.js 88,023 字节为旧版，本机工作区版 683 行 / 143,096 字节（相对 HEAD +413/−390）未提交未推送，含《忍者之夜》《星杯传说》《超级兔女郎公司》改名；.tmp\w009r5-verify-single.log 单遍 47/49（两项收尾断言失败）。
- 留痕：F:\ai\rule\WIKI.md 2026-12-24 01:16 条、F:\ai\rule\读取日志.log。


## 交接改造（2026-12-24 02:56，文档轮，不动工程代码）

- 按 `F:\ai\rule\交接模板.md` 重写 `F:\ai\zhuoyou\交接文档.md`：223 行 / 38,071 字节 → 134 行 / 12,844 字节，10 节固定格式（30 秒接手卡 / 事实快照 / 必读顺序 / 项目地图 / 当前状态 / 红线 / 待拍板 / 已知坑 Top5 / 下一步 / 自检），`python F:\ai\rule\tools\handoff_check.py F:\ai\zhuoyou\交接文档.md` 实测 PASS（章节 10/10，绝对路径 30/30）。
- 归档（只移不删，清单见 `F:\ai\zhuoyou\_archive\README.md`）：旧 `交接_总_20261221.md` 与 W-005 旧交接 v1~v6 移 `F:\ai\zhuoyou\_archive\handoff_20261224\`；根目录 27 个备份 JSON（约 40MB）、临时脚本 `_tmp_r27.js` / `_tmp_r27.out.json`、未引用图片（6 张色块 PNG 与 jimeng 背景 PNG）移 `F:\ai\zhuoyou\_archive\root_backups_20261224\`；项目根文件 38 → 17。移前扫过代码 / 页面 / 文档，运行期引用 0。
- 新坑 PIT-0118（根目录备份与旧交接并存，下一棒易读到过时结论）；总坑 P-478、总验收 Z-059。
- 边界：工程代码一行未动；未提交 / 未推送任何改动；W-009 工作区未提交重写保持原样。

## 五款桌游官方规则查证（2026-12-24 03:26，只写结论文件，不动 manuals-data.js）

- 新增 `F:\ai\zhuoyou\五款桌游官方规则查证_20261224.md`：逐款查 瞎掰王、达芬奇密码、超级兔女郎公司、恶魔轮盘、骗子酒馆 有无官方规则 / 说明书原文；每条带链接、来源类型、语种、页数或像素/时长、实测时间（03:13–03:26）。
- 结论：达芬奇密码有官方原文（Winning Moves 德国官网德语 PDF 6 页 757,545 B + 美国官网英文 Coda Rules 页）；瞎掰王、超级兔女郎公司无电子规则、仅盒内说明书；恶魔轮盘、骗子酒馆是 Steam 电子游戏、无规则书（骗子酒馆 Steam「手册」链接是宣传图，官方「快速参考」是 Liar's Dice 教程图 1125×900）。
- 定位：`F:\ai\zhuoyou\widgets\w-009-manual\data\manuals-data.js` 一字未改；结论文件第四节只列来源更新建议，等用户拍板再改。
- 留痕：总坑 P-479、总验收 Z-060、总 WIKI 2026-12-24 03:26 条、总偏好 2026-12-24 03:26 条。


## W-002 随机起始玩家 v4.0 · 准备/倒数/开始大字提示 + 4 秒准备 + 三档提示音（2026-12-24 17:20）

- **问题**：用户试玩反馈——下面那个「开始准备」字太小；准备时间太短，那个字刚出现就没了；没有任何音效提醒，字也不明显；「心中默数到几」这行字一读完就忽然开始，不知道什么时候开始。
- **改动**：`design-start-player.html`：准备/倒数/开始共用同一固定高度提示槽位（`clamp(112px,20vh,220px)`，1440×900 = 180px / 1920×1080 = 216px），不顶动主行；`PREPARE_MS` 1200 → **4000**（13 字按慢速 3.3–4.2 字/秒约 3.1–3.9s + 反应余量），新增 `COUNT_STEP_MS = 800` 倒数 3→2→1，`GO_MS` 900 不变；`prepare` / `countdown` / `go` 三阶段大字字号 `clamp(54px,9.2vh,100px)` / `clamp(80px,14.5vh,156px)` / `clamp(68px,11.5vh,124px)`（1440×900 实测 82.8 / 130.5 / 103.5px；1920×1080 实测 99.4 / 156 / 124px），主文案默数指令态放大到 `clamp(28px,4.2vh,44px)`（37.8 / 44px）；换字播放 0.32s `cuePop`（只动 transform/opacity）；新增提示音 `pick.wav`（进入准备）/ `click.wav`（倒数每拍）/ `confirm.wav`（开始，与 `holdStartAt` 同一刻），全部复用 `widgets/w-007-host-podium/assets/sfx/` 现有素材，不新建音频文件；音量按阿瓦隆点击基准（click 峰值 0.454 / 活跃 RMS 0.038 / 最大 50ms 0.096）折算 `SFX_VOL = {pick:0.47, click:1, confirm:0.55}`，折算后峰值均≈0.45；准备或倒数中松手清 `countTimer` / 退回 waiting / 不响 confirm；调试台加「倒数」冻结态与 `#state=countdown`；`window.__w002Sfx` 记录触发与 `playingAt` 供实测。
- **实测**：1440×900 与 1920×1080 各走完整一轮 + 倒数中止测试，`.tmp\w002v4-audit.mjs` **137/137 PASS**、0 控制台错误 0 资源 404（`.tmp\w002v4-audit-result.txt`）：准备停留 4007.7 / 4011.6ms，倒数每拍 812.3–815.5 / 805.8–816.7ms，1→开始 815.5 / 816.7ms，开始→默数 907.0 / 904.7ms；三阶段主文案 rect 差 0、槽位布局高宽及 top/left 差 0；`holdStartAt` 与 confirm 触发差 1.6 / 2.5ms、与「开始」DOM 出现差 2.6 / 3.6ms，音频 `playing` 落点距触发 1.3–5.7ms；`file://` 直开 `.tmp\w002v4-file-probe.mjs` 全流程 PASS（5 个提示音全部响、currentTime > 0）；移动端 390×844 / 820×1180 四态无溢出。截图 `F:\ai\zhuoyou\.screenshots\w002v4_{1440x900,1920x1080}_flow_*`、`w002v4_{390x844,820x1180}_demo_*`。
- **未做 / 待整合**：按父会话要求本轮未 commit、未 push、未改 `pwa\precache.js`（复用的三个 wav 已在现有预缓存清单内，无需新增清单项；统一发版时按 U-257 升 `ZHUOYOU_VERSION` 并重生成）；未在真实 iPad 触控上听测。
- **留痕**：验收 `F:\ai\zhuoyou\验收条件.md` ZY-115、项目坑 `F:\ai\zhuoyou\wiki_桌游\pitfalls.md` PIT-0119、总坑 `F:\ai\rule\踩坑归档.md` P-481、偏好 `F:\ai\rule\偏好.md` U-270、总 WIKI 2026-12-24 17:20 条；`design-start-player.md` / `widget-start-player.md` 同步 v4.0。

## 全站音效响度统一到阿瓦隆 click.wav 基准（2026-12-24 17:35）

- **基准**：`F:\ai\zhuoyou\widgets\w-007-host-podium\assets\sfx\click.wav` 实测（Chrome decodeAudioData 单声道混音同口径）：峰值 0.4532（-6.9 dBFS）/ 最大 50ms RMS 0.0957（-20.4 dBFS）/ 活跃 RMS 0.0424（-27.4 dBFS，|x|>0.001）；以最大 50ms RMS 为主基准、峰值为上限参照（±3 dB、削波 0）。
- **改前实测（逐个音效）**：
  - W-001 合成音（WebAudio，无 master）：tick 峰值 0.0380 / 最大50ms 0.0110；start 0.1896 / 0.0547；zero 0.2124 / 0.1040（已同档）。
  - W-002 合成琶音 chime 0.2047 / 0.0889（已同档）；三档 wav 复用阿瓦隆 click/pick/confirm，volume 1 / 0.47 / 0.55（峰值折算均≈0.45，已同档）。
  - W-004 合成音：加分 0.0480 / 0.0112；减分 0.0493 / 0.0113；到18分 0.0450 / 0.0138；球+ 0.0274 / 0.0060；球- 0.0260 / 0.0056。
  - W-005（new Audio，源页与 index.html 同步）：click 0.1081 / 0.0140（volume 0.62）；pai 0.1802 / 0.0177（0.5）；roll 0.2181 / 0.0461（0.62）；wheelStart 0.1277 / 0.0364（0.5）；wheelTick 0.0977 / 0.0360（0.38）；wheelStop 0.0573 / 0.0141（1）；rank234 0.3016→0.3619 / 0.0595→0.0714（0.5/0.55/0.6）；rank1 0.2920 / 0.0686（0.75）。
  - W-006 合成音：同 W-004 加分/减分/到分（0.048 / 0.0493 / 0.045 峰值）。
  - W-007 基准 4 个 wav：click 0.4532 / 0.0957、pick 0.9646 / 0.2191、confirm 0.8240 / 0.2261、cancel 0.5366 / 0.0940；瞎掰王合成短音 0.4107 / 0.1038、confirm 0.7747 / 0.2113（2026-12-23 已对齐，未动）。
  - W-008 合成音（master 0.55）：tick 0.0685 / 0.0157；chime 0.1549 / 0.0566。
  - W-009 无音效（仅讲解 TTS 音量条默认 1，非音效）。
- **改动（逐条增益，未改 master、未改音频文件）**：
  - W-001：tick 0.04→0.35；start 0.15→0.26；zero 0.15/0.17 原值已同档未动。
  - W-004：加分 0.05/0.032→0.43/0.27；减分 0.05/0.032→0.42/0.27；到18分 0.045/0.04/0.034→0.36/0.32/0.27；球 0.028/0.026→0.45/0.44。
  - W-005：playSfx 默认 0.62→1；wheelStart .5→1；wheelTick .38→1；roll .62→1；pai 两处 .5→1；wheelStop 1 保持；结算 rank234 0.5/0.55/0.6→0.72/0.76/0.8、rank1 0.75→1。
  - W-006：同 W-004 加分/减分/到分（0.43/0.27、0.42/0.27、0.36/0.32/0.27）。
  - W-008：tick 0.13→0.78；chime 0.26→0.44；master 0.55 保持不动。
- **改后实测**：W-001 tick 峰值 0.3282 / 最大50ms 0.0827、start 0.3284 / 0.0916、zero 0.2124 / 0.1040；W-002 chime 0.2047 / 0.0889；W-004/W-006 加分 0.4127 / 0.0892、减分 0.4139 / 0.0884、到分 0.3599 / 0.0998、球+ 0.4405 / 0.0897、球- 0.4399 / 0.0879；W-005 click 0.1744 / 0.0226（volume 1 上限）、pai 0.3604 / 0.0353、roll 0.3517 / 0.0744、wheelStart 0.2554 / 0.0728、wheelTick 0.2571 / 0.0948、wheelStop 0.0573 / 0.0141（volume 1 上限）、rank234 0.4343/0.4584/0.4826 / 0.0857/0.0905/0.0952、rank1 0.3894 / 0.0914；W-008 tick 0.4071 / 0.0845、chime 0.2578 / 0.0933；全部削波样本 0。
- **源文件上限缺口（不换文件、不改母带，报待拍板）**：W-005 click（btn_click.mp3，volume 1 时峰值 0.1744 / 最大50ms 0.0226，最大50ms 仍低基准 12.5 dB）、pai（click_pai.mp3，0.3604 / 0.0353，低 8.7 dB）、wheelStop（2408qyzz_win_small.mp3，0.0573 / 0.0141，低 16.6 dB）；wheelStart 低 2.4 dB、roll 低 2.2 dB 属可接受档。
- **并发边界**：W-003 掷骰音效正被另一会话改为播 `ui\dice_roll_card_game.wav`（mtime 2026-12-24 17:26，本会话未触碰）；该 wav 实测峰值 0.9656 / 最大50ms 0.3835，峰值比基准高 6.6 dB、最大 50ms RMS 比基准高 12.1 dB，需该会话或统一发版前复核。
- **验证**：`.tmp\zhuoyou-sfx-measure.mjs`（改前/改后：`.tmp\zhuoyou-sfx-before.json`、`zhuoyou-sfx-after.json`）；`.tmp\zhuoyou-sfx-verify.mjs` 源码断言 + 真实页面运行时增益/音量记录 **33/33 PASS**（`.tmp\zhuoyou-sfx-verify.log`、`zhuoyou-sfx-verify.json`）。
- **边界**：未 commit、未 push、未改 `pwa\precache.js`（多会话并行改同一仓库，等统一发版）。
- **留痕**：`F:\ai\rule\WIKI.md` 2026-12-24 17:35 条、`F:\ai\rule\偏好.md` U-271、`F:\ai\rule\踩坑归档.md` P-482、`F:\ai\rule\总验收条件.md` Z-061、`F:\ai\zhuoyou\验收条件.md` ZY-116、`F:\ai\zhuoyou\wiki_桌游\pitfalls.md` PIT-0120。



## 2026-12-24 17:49 W-007 主持台返工：音量双拉杆 GainNode 真比例 / 版本改「官方推荐」/ 口吻行基线 / 可替换常亮弱光

- **触发**：用户四条返工：① 两游戏音量拉杆 1–99 档听不出变化，要 BGM 与音效各自拉杆按比例生效并实测 0/25/50/75/100 五档增益；② 版本按钮「官方推荐可选角色包」改显示名「官方推荐」；③ 默认口吻行校回与上方版本/人数行同一基线、按钮内主字与说明小字同基线、两皮肤一致、文案一字不改；④ 上场区可替换卡加更弱更慢的常亮呼吸光，名额/可选角色用尽自动消失，固定位/已替换位/空位不发光。
- **音量**：根因是 iPad/iOS Safari 忽略 `HTMLAudioElement.volume`，旧实现只靠 `el.volume`，只有 0 档（暂停音轨）静音。改为 `bgmGain` / `sfxGain` 两条 Web Audio GainNode 总线，BGM 音轨与阿瓦隆 wav / 瞎掰王合成音分别接入，已接总线元素 `volume=1`；两拉杆独立写 `S.bgmCap` / `S.sfxVol`，喇叭键只静音音乐。实测（两游戏 × 两档视口）增益 0/0.25/0.5/0.75/1，440Hz 测试音 RMS ≈0/0.0885/0.177/0.265/0.354；模拟 iPad 忽略 `el.volume` 仍成比例；瞎掰王合成音峰值 100→0.40941 / 50→0.20471 / 25→0.10235 / 0→0。
- **改名**：`host-podium-data.js` recommended 的 `name` 改「官方推荐」，其余不动。
- **基线**：`.step{align-items:baseline}` + `.step .chip` inline-block 行高（xbw 20px）；阿瓦隆行内基线偏移 22px、瞎掰王 23px，主字与小字差 0px；瞎掰王人数 ≥1360 单行（1440 最右 703.8 ≤ 712.6）。
- **弱光**：`.slot.replace-avail` 3.4s/1.5px 弱边弱光 vs `.replace-target` 1.35s/2.5px 强光；5 人标准初始 3 弱光 → 替换 1 剩 2 弱光 → 备选 0 时 0 光；21 档组合全过，标准版全档位边换边校验、备选耗尽清零。
- **验证**：`.tmp/w007r66-audio-verify.mjs` 42/42、`.tmp/w007r66-ui-verify.mjs` 44/44、`.tmp/w007r66-sfx-real.mjs`、旧 `.tmp/w007r63-verify.mjs` 90/90、`verify-flow-reconcile.js` 659/659；截图 `.screenshots/w007r66_final_*.png`；项目坑 PIT-0121/PIT-0122、总坑 P-483/P-484、总验收 Z-062、偏好 U-272。
- **边界**：未 commit、未 push、未改 `pwa/precache.js`（等统一发版）；未动其它工具音效（并发会话在做全站音效音量统一）。


## W-003 掷骰子 v2.4 · 音效换 wav 对齐落定 1796.5ms + D6 骰面贴图与缺图兜底（2026-12-24 2026-12-24 17:56）

- **需求**：用户要求——① 投骰音效换成 `F:\ai\zhuoyou\ui\dice_roll_card_game.wav`；② 先实测 wav 实际时长，把滚动动画与落定时机对齐音效结束点（滚完即开奖，不许音效完还在转或骰停后还剩一大截声）；③ D6 骰面接用户 1～6 贴图、缺图保留默认样式兜底不变白块；④ 骰面清晰不变形、按原图等比缩放；⑤ 只改本工具相关文件，不 commit / push / 改 `pwa\precache.js`，不动其它工具音效。
- **实测 wav**：`ffprobe` + RIFF = **1.796508 s / 1796.5 ms**（79226 采样 @44100Hz 16bit 立体声，data 316,904 B）；峰值 -0.3 dBFS / 平均 -22.1 dB；末尾静音 57.6 ms（可闻声止于 1738.9 ms）。
- **改动 `design-dice-roller.html`**：
  - 音效：删除旧 Web Audio 合成（12 下嗒声 + 落点两声）与 `ensureAudio`，改 `new Audio(ui/dice_roll_card_game.wav)`；`ensureRollAudio()` 在点击手势建 AudioContext + MediaElementSource → `GainNode(0.25)` → destination（点击前 contexts=0；规避 iPad/Safari 忽略 `el.volume`，见 Z-062）；无 WebAudio 才退回 `el.volume=0.25`。
  - 时长：`speed = wav时长 - 0.6s 落定过渡 = 1.1965s`，配置总时长 1796.5 ms = wav 实测（差 0.008 ms）；`loadedmetadata` 仅当与实测值差 >20ms 才跟随（换文件自适应，不被 Chrome 偶发偏小估算带偏）；wav 未改。
  - 贴图：实际切图输出在 `F:\ai\zhuoyou\ui\骰子\1.png～6.png`（320×316，不透明整张牌面）；`FACE_TEXTURE_BASES = ['../../ui/骰子/', '../../ui/']` 逐候选「六张全 load 成功」才启用（all-or-nothing），成功后在 board 写 `--face-tex-1..6` + `has-face-tex`；CSS 只作用于 `.d6 .die-face .face-bg`（container 即 240×240 盒，`background-size:contain` 等比装入 240×237、无拉伸），隐藏默认多边形/数字；D4～D20 其它面数保持默认；任一缺图/坏图整体回退默认 `.theme-solid` SVG+深棕数字，不变白块。
- **实测**：
  - 时间（1440×900 无头 Chrome，MutationObserver `.is-rolling` + `.dice-result` transitionend + 媒体事件）：改前配置 1700 ms / 实测单颗 1733.2、8 人单击 1728.9、8 人双击 1725.4 ms；改后配置 1796.5 ms / 实测单颗 1813.9 / 1814.1、8 人双击 1840.7 ms；音频 playing→ended 1795.0 / 1797.1 / 1797.0 ms；`ended` 相对 DOM 落定事件 −19.7 / −17.3 / −44.1 ms（一帧级；总时长 +96.5ms / +5.7%）。
  - 响度（同 U-271 口径 48k 单声道混音）：wav 原电平峰值 0.9661 / 最大50ms 0.3858；GainNode 0.25 后峰值 0.2415 / 最大50ms **0.0965（-20.3 dBFS）** / 活跃 RMS 0.0333 / 削波 0；基准 click.wav 峰值 0.4532 / 最大50ms 0.0957（差 +0.1 dB，≤±3 dB）。
  - 验收：`.tmp\w003-wav-face-verify.mjs` **75/75 PASS**（.tmp\w003-wav-face-verify.log）：单颗 6 次（贴图映射/点数、单次 wav、ended、gain 0.25、0 报错 0 404）、1920 单颗、8 人双击多次（8 颗朝向全匹配）、两档 × 1～8 人 × D4～D20 布局 16 组、D20 默认、缺 `3.png` / 全缺兜底 / 解除恢复（阻断 URL + bypass SW + 禁缓存）。截图 `.screenshots\w003-wav-face\01～10*.png`。
- **边界 / 待整合**：只改 `design-dice-roller.html`（同文件另有并发会话的右上设置按钮圆形样式，原样保留未覆盖）与本工具文档/项目留痕；未 commit、未 push、未改 `pwa\precache.js`；统一发版前需把新 wav 与 6 张骰面图加入 PWA 预缓存清单并按 U-257 升版本号；旧 ZY-084③ / ZY-108④「不引外部音频 / 合成音」口径由 ZY-118 取代（旧条保留）。
- **留痕**：`F:\ai\zhuoyou\验收条件.md` ZY-118、`F:\ai\zhuoyou\wiki_桌游\pitfalls.md` PIT-0123 / PIT-0124、`F:\ai\rule\踩坑归档.md` P-485 / P-486、`F:\ai\rule\偏好.md` U-273、`F:\ai\rule\WIKI.md` 2026-12-24 17:57 条、`F:\ai\rule\总验收条件.md` Z-063、`widget-dice-roller.md` / `design-dice-roller.md` v2.4。

## W-007 主持台 BGM 默认音量降到 60%（2026-12-24 17:58）

- **需求**：主持台 BGM 音量整体再降 10%，默认值 60%；打开主持台 BGM 默认按 60% 播放，拉杆刻度仍 0～100（显示 60），音效那路不受影响，只改这一处。
- **改动**：`F:\ai\zhuoyou\widgets\w-007-host-podium\design-host-podium.html` 4 处默认 0.7→0.6：`S.bgmCap/bgmLastVol` 初值（L1048）、`bgmShownVol()` 兜底（L2668）、喇叭键恢复兜底（L3464）、`bgmAuto` 复位（L3476）。未改布局/文案/其它逻辑/数据/音频；`pwa\precache.js` 未动。
- **实测**：`.tmp\w007r68-bgm60-verify.mjs` 24/24 PASS（`.tmp\w007r68-bgm60.log` / `w007r68-bgm60-result.json`，阿瓦隆 + 瞎掰王 × 1440×900 / 1920×1080）：默认拉杆 value=60 / --p=60 / 显示 60%，`bgmGain.gain=0.6`；440Hz 测试音经真实总线 RMS 0.21153–0.21301（理论 0.21213）；音效 100% / `sfxGain=1` / RMS 0.35254–0.35502；静音 → bgmGain 0、sfxGain 1，恢复回 0.6 / 显示 60%；真实曲目经总线 RMS 参考：阿瓦隆 max 0.081–0.082 / avg 0.057–0.058，瞎掰王 max 0.095–0.105；0 报错 0 404。`verify-flow-reconcile.js` 659/659。
- **截图**：`F:\ai\zhuoyou\.screenshots\w007r68_default_bgm60_quest_1440x900.png`、`w007r68_default_bgm60_quest_1920x1080.png`、`w007r68_default_bgm60_xiabaiwang_1440x900.png`、`w007r68_default_bgm60_xiabaiwang_1920x1080.png`。
- **留痕**：`F:\ai\rule\WIKI.md`、`F:\ai\rule\偏好.md` U-274、`F:\ai\rule\踩坑归档.md` P-487、`F:\ai\rule\总验收条件.md` Z-064、`F:\ai\zhuoyou\验收条件.md` ZY-119、`F:\ai\zhuoyou\wiki_桌游\pitfalls.md` PIT-0125。
- **边界**：未 commit、未 push、未改 `pwa\precache.js`（等统一发版）。


## W-009 说明书 v4.0 · 简要说明整段+三阶段 / 详细规则核对 / 官方说明书图 / 教学视频（2026-12-24 17:58）

- **简要说明重做**：21 款由九段改「1 段介绍（背景/角色/目标/达成方法/细节合成一整段，无小标题、无换行）+ 基础流程三段（设置开始 → 游戏中 → 结算流程）」；`template.brief` 新增，旧 localStorage 九段自动迁移；讲解员只念 brief、intro 无标题前缀、状态 N/4、四段可点续讲。
- **详细规则核对**：9 个原小标题不变；按官方 PDF/官方页核对补齐：卡卡颂最年轻先手 + 新版修道院长/河流；达芬奇密码按 Winning Moves 德语 PDF 核对张数/dash/官方 Punktspiel 计分/礼仪/无平局；瞎掰王配件 300 卡+25 指示物+1 说明书；超级兔女郎公司官方 77 卡与二手 78 卡不一致标未核；恶魔轮盘补官方 FAQ；骗子酒馆补官方 Liar's Dice 快速参考口径；16 款可查全 0 处未记录，5 款残缺（瞎掰王/星杯传说/超级兔女郎公司/恶魔轮盘/骗子酒馆）照实标未记录。
- **官方说明书图片**：14 款 191 页（quest 12 / splendor-pokemon 3 张官方照片 / carcassonne 6 / azul 6 / lasvegas 6 / riichi 46 / atonement 12 / burgundy 12 / loveletter 16 / davinci 6 / niutou 28 / ninja 4 / crown 32 / flip7 2），PDF 用 PyMuPDF 逐页转 JPEG 放 `official\<id>\pNN.jpg`；7 款无官方图按钮显示「官方说明书：未记录」；查看器可打开/上一页/下一页/关闭，Esc/遮罩可关，file:// 可看。
- **教学视频**：21 款共 41 条 B 站链接（赎罪之旅 1 条，其余各 2），S-016 Agent-Reach search + read 核验标题/UP/时长；超级兔女郎公司只有试玩视频已如实放试玩；链接新窗口跳转，页面只显示标题不露 URL。
- **保留未提交重写**：三款官方改名保留（星杯传说 / 忍者之夜 / 超级兔女郎公司）。
- **验证**：本地 `.tmp\w009r4-verify.mjs` 两档 + file:// **63/63 PASS**（`.tmp\w009r6\verify-final.log`；L194 空断言改为采集正文、L254 段数断言改为按 end 段实际 chunk 数；注入 2 处错误反向 55/63 报红后恢复）；`pwa\precache.js` 升到 `20261224-03`（529 文件 / 88,119,845 B / 84.04 MB，含 191 张官方图）；线上 `.tmp\w009r6\online-verify.mjs` 两档 **16/16 PASS**（`.tmp\w009r6\online-verify-final.log`，数据 164,570 B，官方图 200）；截图 `.screenshots\w009r5_online_{1440x900,1920x1080}_{pick,brief,viewer,full}.png`。
- **并发边界**：本会话只动 W-009 与对应文档/预缓存；未碰并发会话的 W-001/W-002/W-003/design-shell/ui/logo3.png/ui/dice_roll_card_game.wav；因并发未跟踪素材使 gen-precache 报 untracked，改在干净 worktree 用同脚本生成 precache 后回填并清理 worktree。
- **留痕**：验收 ZY-120、项目坑 PIT-0126、总坑 P-488、总验收 Z-065、偏好 U-275；commit `aa20273` + `a1c2420` 已推 main。


## 2026-12-24 18:18 W-007 主持台：音量条只留一条 BGM，音效回固定基准

- **触发**：用户令「不要音效音量拉杆，只要 BGM 一条」「音效恢复到固定基准，不再给用户可调入口——就是当前对齐阿瓦隆 click.wav 的那一档，输出响度保持现在的实测值」。
- **改动**：`widgets\w-007-host-podium\design-host-podium.html` 删 `#sfxVol` / `#sfxVolNum` 与「音效」文案、`S.sfxVol`、`sfxShownVol()`、`syncSfxVolume()`、`onBgmVolInput` sfx 分支、`syncBgmUI` sfx 同步、`audioGraph.sfxGain`；`bgmBarHtml()` 只出「音乐」一条拉杆（默认 60%）+ 喇叭键；BGM 仍走 `bgmGain`；音效（阿瓦隆 wav 池 / 瞎掰王合成音）固定基准直连 `destination`（增益 1，合成 0.45 / 0.8 不变）。
- **实测**：`.tmp\w007r69-sfx-fixed-verify.mjs` 18/18（两游戏 × 1440×900 / 1920×1080）：拉杆只剩 1 条 value=60 / 显示 60% / `bgmGain=0.6`，无 sfx DOM/状态；音效改前 → 改后峰值与最大 50ms RMS 一致（click.wav 0.4524–0.45286 / 0.09574；瞎掰王短音 0.40941 / 0.10396–0.10405；confirm 0.78463 / 0.21175）；`.tmp\w007r69-slider-check.mjs` 8/8（拖 35% → bgmGain 0.35、静音 0 → 恢复 35%）；对账 659/659；0 报错 0 404。
- **截图**：`.screenshots\w007r69_single_bgm_{quest,xiabaiwang}_{1440x900,1920x1080}.png`。
- **留痕**：验收 ZY-121、项目坑 PIT-0127、总坑 P-489、总验收 Z-066、偏好 U-276；未 commit / 未 push / 未改 `pwa\precache.js`。


## 2026-12-24 18:38 桌游统一发版收口（commit `c2cf848` · precache `20261224-04`，535 文件 / 84.95 MB）

- **提交与预缓存**：`c2cf848`（`c2cf848606a99697fc850aaff9f98961101b0036`，2026-12-24 18:38:59 +0800，已推 `main`）；`pwa/precache.js` `ZHUOYOU_VERSION` `20261224-03` → `20261224-04`，清单 535 条 / 84.95 MB（提交说明口径；按清单逐文件实测 89,103,835 B）。清单新增 `ui/logo3.png`、`ui/dice_roll_card_game.wav`、`ui/骰子/1.png～6.png`，移除 `ui/logo1.png`、`ui/sliced/2ui/2ui_08_icon_gear_orange.png`。
- **总标识与四档图标**：启动页 `design\design-shell.html` 顶栏 `.sun-mark` 背景 `../ui/logo1.png` → `../ui/logo3.png`（`ui\logo3.png` 735,511 B，52×52 位置尺寸不变）；`pwa\icons\` 四张（`apple-touch-icon-180.png` 41,624 B、`icon-192.png` 46,794 B、`icon-512.png` 226,230 B、`icon-maskable-512.png` 192,006 B）由 logo3 重生成；`manifest.json` 三档图标路径未变。
- **W-001 回合倒计时（去闪字 + 删大字号 + 圆形设置键）**：删「大字号」设置（`#swBigfont` / `cfg.bigFont` / `.table.big` / `?font=big` 及移动端规则）；数字改固定图层——4 位数字（各 10 张）+ 冒号共 11 张切图预先 `decode()`，每位一组 `.dg-slot` / `.dg-layer` 按旧版位置尺寸叠放，换数只切 `.dg-layer.on`、`dgKey` 去重，只写 `clockTextNode.nodeValue`；设置键弃用 `2ui_08_icon_gear_orange.png`，改深色半透明圆形 + 暖白描边 + 暖白图标；音效 tick 0.04→0.35、start 0.15→0.26（归零音未动）。`design-turn-timer.md` / `widget-turn-timer.md` 同步（辅助项只剩防锁屏 / 归零提示音，功能表「大字号」改「跳字不闪」）。
- **W-002 随机起始玩家 v4.0**：准备 1200ms → 4000ms，新增倒数 3/2/1（每拍 800ms），开始 900ms；准备/倒数/开始共用固定高度槽位 `clamp(112px,20vh,220px)`，大字 1440×900 实测 82.8 / 130.5 / 103.5px、1920×1080 99.4 / 156 / 124px，主文案默数态 37.8 / 44px；提示音复用 W-007 阿瓦隆 `pick.wav` / `click.wav` / `confirm.wav`（volume 0.47 / 1.00 / 0.55，峰值≈0.45）；`holdStartAt`、`confirm` 与「开始」DOM 同刻（差 1.6–3.6ms），准备/倒数中松手清定时器退回 waiting；右上角人数键改圆形 46×46。`.tmp\w002v4-audit.mjs` 137/137、`file://` 探针 PASS；截图 `.screenshots\w002v4_*`。
- **W-003 掷骰子 v2.4**：音效换 `ui\dice_roll_card_game.wav`（实测 1.796508 s / 1796.5 ms，79226 采样 @44100Hz），滚动 `speed=1.1965s` + 落定 0.6s = 1796.5ms 对齐音效结束，音频 `ended` 与 DOM 落定差 −17.3～−44.1ms（一帧级）；输出走 GainNode 0.25（`el.volume=1`，最大 50ms RMS 0.0965 vs click 基准 0.0957，差 +0.1 dB）；D6 骰面接 `ui\骰子\1.png～6.png`（320×316，六张全成功才启用，缺一张整体回退默认 SVG+数字，D4～D20 不变）；设置键改圆形。`.tmp\w003-wav-face-verify.mjs` 75/75；截图 `.screenshots\w003-wav-face\*`。
- **W-004 / W-005 / W-006 / W-008 音效对齐阿瓦隆基准**：基准 `widgets\w-007-host-podium\assets\sfx\click.wav`（峰值 0.4532 / 最大 50ms RMS 0.0957）；只改自身增益、不改 master / 音频文件：W-004、W-006 加分 0.43/0.27、减分 0.42/0.27、到分 0.36/0.32/0.27、球 ±0.45/0.44；W-005 `playSfx` 默认 0.62→1、wheelStart / wheelTick / roll / pai → 1、rank234 0.72/0.76/0.8、rank1 1（源页与 `index.html` 同步；click / pai / wheelStop 源文件上限缺口保留）；W-008 tick 0.13→0.78、chime 0.26→0.44（master 0.55 不动）；W-001 同上。改后实测最大 50ms RMS 0.0827–0.104、削波 0；`.tmp\zhuoyou-sfx-verify.mjs` 33/33。W-004 / W-006 设置键改圆形。
- **W-007 主持台**：音量条只留一条 BGM 拉杆 `#bgmVol`（默认 60%，`bgmCap` / `bgmGain=0.6`），删 `#sfxVol` 等音效音量入口、音效回固定基准直连（改前/改后峰值与最大 50ms RMS 一致）；BGM 与（此前的）音效实际增益走 Web Audio GainNode（修 iPad 忽略 `el.volume`）；版本第二颗显示名「官方推荐」（`data\host-podium-data.js` recommended `name`，绑定与配比不动）；默认口吻行三行基线对齐、主字与说明小字差 0px、文案未改；可替换卡常亮弱光（3.4s / 1.5px）与选中强光区分、用尽清零。`verify-flow-reconcile.js` 659/659；截图 `.screenshots\w007r66_*` / `w007r68_*` / `w007r69_*`。
- **圆形人数与设置按钮**：W-002 右上角人数键（46×46）、W-001 / W-003 / W-004 / W-006 右上角设置键统一圆形（深色半透明 `rgba(16,19,24,.74)` + 1.5px 暖白描边 `rgba(255,244,226,.30)` + 暖白图标）。
- **留痕**：`F:\ai\zhuoyou\验收条件.md` ZY-122、`F:\ai\zhuoyou\wiki_桌游\pitfalls.md` PIT-0128 / PIT-0129、`F:\ai\rule\踩坑归档.md` P-490 / P-491、`F:\ai\rule\总验收条件.md` Z-067、`F:\ai\rule\偏好.md` U-277 / U-278、`F:\ai\rule\WIKI.md` 2026-12-24 18:38 条。


## 2026-12-24 20:09 W-006 计分器：卡卡颂加一排快捷加分按钮（+1 / +2 / +3 / +9）

- **触发**：用户令只改计分器（W-006）里的卡卡颂，照花砖物语（W-004 那套）在计分区下方加一排常用快捷加分按钮，点了直接给对应玩家加总分；按钮 3～5 个；拉斯维加斯先别动；不 commit、不 push、不改 `pwa\precache.js`。
- **分档依据**：卡卡颂基础版官方计分（与 `widget-score-counter.md` 第七节 v1.2 旧积分项表同源）——完成道路每块板块 1 分 → `+1`；完成城市每块板块 2 分、每个盾徽再 2 分 → `+2`；农田每个相邻完成城市 3 分 → `+3`；完成修道院 1 座 9 分 → `+9`。
- **改动**（只改 `widgets\w-006-score-counter\design-score-counter.html`）：`GAMES.carcassonne` 增 `quick` 4 档与 `rules` 4 行分档说明；`renderQuickRow(index)` 按当前游戏 `quick` 重建每张卡的快捷行（原写死 `GAMES.azul.quick`），`setGame()` 在量卡高前先重建；CSS 加 `.table[data-game="carcassonne"] .quick-row` 复用花砖 `.quick-row` / `.quick-btn` 同套样式（4 列网格、`≤700px` 仍竖排）；点击 `playScoreSound(1)` + `setScore(index, players[index].score + pts)`。
- **实测**：`.tmp\w006-carc-quick-audit.mjs` 1440×900 与 1920×1080 各 71/71（合计 142/142，`.tmp\w006-carc-quick-audit.log`），另 844×390 / 390×844 各 71/71（`.tmp\w006-carc-quick-audit-narrow.log`）。按钮 72.8×52.69（两档桌面一致），圆角 / 描边 / 渐变底 / 文字色 / 字号 / 字重与花砖逐项相等；单击 0→1→3→6→15，连点 `+2`×10→35、`+9`×5→80，换人后玩家 2=3、玩家 4=10、玩家 1 仍 80；清空后 `+9`=9、9995+9 封顶 9999、阈值 15 快捷 +3 触发高亮、步长 100 时快捷 +1 仍加 1；切拉斯维加斯快捷行隐藏且步长 +10000 点 + 显示 1、切不选游戏隐藏、切回卡卡颂恢复 4 键；6 人卡卡颂无重叠无出桌；控制台 0 报错。
- **截图**：`.screenshots\w006-carcassonne-quick\{1440,1920}-carcassonne-{scored,6p,settings}.png`、`{1440,1920}-azul-compare.png`、`{1440,1920}-{lasvegas,none}-regress.png`、`{844,390}-*.png`。
- **留痕**：验收 ZY-123、项目坑 PIT-0130、总坑 P-492、总验收 Z-068、`design-score-counter.md` 十三、`widget-score-counter.md` 十四；未 commit / 未 push / 未改 `pwa\precache.js`。


## 2026-12-24 20:16 W-003 掷骰子：音效按感知响度 0.25 → 0.6 + -1 dBFS 安全限幅（未提交、未改 precache）

- **触发**：用户令「把掷骰子的音效再往上推，用户说还是太小」「我不是说了按那个音量标准来吗，你是认为他音量到了 1 就不能再往上加了是吧」；按 EBU R128 / A 计权对比主持台 click.wav 重定增益，给改前改后峰值 / 最大 50ms RMS / 短时 LUFS。
- **实测差异**：click.wav（gain 1）峰值 0.4532 / 最大 50ms RMS 0.0957 / A 计权最大 50ms -23.89 dBFS / A 计权活跃 -29.87 dBA / R128 积分 -25.4 LUFS；骰子 wav ×0.25 时最大 50ms RMS 0.0965（+0.1 dB）但 A 计权最大 50ms -27.96 dBFS（-4.07 dB）、A 计权活跃 -36.37 dBA（-6.50 dB）、R128 积分 -32.8 LUFS（-7.4 LU）；骰子 66.6% 能量 <150Hz，click 仅 2.5%。
- **改动**：只改 `F:\ai\zhuoyou\widgets\w-003-dice-roller\design-dice-roller.html`：`ROLL_SOUND_VOLUME` 0.25 → 0.6；`ensureRollAudio()` 链路 GainNode(0.6) → DynamicsCompressor（threshold -1 dBFS / knee 0 / ratio 20 / attack 0.003 / release 0.1）→ destination；snapshot 增 `limiter`；未改 wav / 动画时长 / 骰面。
- **实测**：`.tmp\w003-vol-boost-verify.mjs`（`.tmp\w003-vol-boost-verify.json`）：改后峰值 0.5797（-4.74 dBFS）、最大 50ms RMS 0.2315（-12.71 dBFS）、削波 0；A 计权最大 50ms -20.42 dBFS（比 click 高 3.5 dB）、A 计权活跃 -28.77 dBA（高 1.1 dB）、R128 积分 -25.2 LUFS（高 0.2 LU）；snapshot gain 0.6 / limiter threshold -1 / ratio 20 / reduction 0 / speed 1.1965 / total 1.7965。`.tmp\w003-wav-face-verify.mjs`（增益断言改 0.6）71/71 PASS（`.tmp\w003-vol-boost-face-verify.log`）。
- **留痕**：`F:\ai\zhuoyou\验收条件.md` ZY-124、`F:\ai\zhuoyou\wiki_桌游\pitfalls.md` PIT-0131、`F:\ai\rule\踩坑归档.md` P-493、`F:\ai\rule\总验收条件.md` Z-069、`F:\ai\rule\偏好.md` U-279、`F:\ai\rule\WIKI.md` 2026-12-24 20:16 条；未 commit / 未 push / 未改 `pwa\precache.js`。


## W-009 说明书：印加宝藏官方说明书补 8 页用户实拍图（2026-12-24 20:23）

- **来源**：`F:\ai\zhuoyou\widgets\w-009-manual\shuoming\yinjiabaozang\1.jpg～8.jpg`（8 张实拍，1.44–2.19 MB/张，竖拍 1387×2760～1802×3616，页序 1～8 与页脚页码一致，用户提供）。
- **压缩基准**：`official\davinci\`（1080×1080，73,137–136,292 B，中位 101,862 B）；按长边 1080 px 等比缩放 + JPEG 质量 88 + optimize → `official\inca\p01.jpg～p08.jpg`，尺寸 538×1080 / 520×1080 / 527×1080 / 531×1080 / 528×1080 / 532×1080 / 543×1080 / 527×1080，字节 133,549 / 103,232 / 120,247 / 90,117 / 111,305 / 96,283 / 112,244 / 90,317 B（合计 857,294 B），落在基准同档。
- **改动**：`data\manuals-data.js` 头注释第 15 条写明来源为用户提供实拍图与压缩基准；`inca.official.images` `[]` → 8 条 `../official/inca/p01.jpg～p08.jpg`；查看器 HTML / JS / CSS 未改；`official\niutou\` 与 `shuoming\niutouwang\` 未动；未 commit、未 push、未改 `pwa\precache.js`。
- **实测**：`.tmp\w009-inca-verify.mjs` 1440×900 / 1920×1080 / 390×844 三档各 30 项，共 **90/90 PASS**（`.tmp\w009-inca-verify.log`）：按钮「官方说明书 · 共 8 页」可点；逐页翻 1→8 页码 `N / 8`、图片路径、真实像素、alt、上下页禁用态正确；第 8 页回翻 7 / 8 再翻回 8 / 8；Esc 可关；0 页面异常 0 控制台错误 0 资源失败；三档页面 / 浮层 / 图片均不溢出（390×844 浮层 342×780、页图 100×205 px 在框内，三栏排版下偏小，未改布局）。
- **截图**：`F:\ai\zhuoyou\.screenshots\w009_inca_1440x900_viewer_p{01,04,08}.png`、`w009_inca_1920x1080_viewer_p{01,04,08}.png`、`w009_inca_390x844_viewer_p{01,04,08}.png`。
- **留痕**：`F:\ai\zhuoyou\widgets\w-009-manual\widget-manual.md` 十四（14.3 / 14.6）、`F:\ai\zhuoyou\验收条件.md` ZY-125、`F:\ai\zhuoyou\wiki_桌游\pitfalls.md` PIT-0132、`F:\ai\rule\踩坑归档.md` P-494、`F:\ai\rule\总验收条件.md` Z-070、`F:\ai\rule\偏好.md` 2026-12-24 20:23 条、`F:\ai\rule\WIKI.md` 2026-12-24 20:23 条。


## 2026-12-24 20:23 W-008 转指针 v3.2：视觉质感返工（去塑料感，未提交未推送）

- **触发**：用户原话「现在看着太塑料了，中间两个主要元素不要改，可以改它的大小，改它的阴影、描边乱七八糟可以改，但是贴图素材不要改」；并点名用 S-009 UI-UX Pro Max（S-010 辅助）。
- **边界**：表盘 `ui\sliced\yuan\yuan_05_circle_refresh_mint.png` 与指针 `ui\sliced\指针.png` 素材未换未重绘；显示尺寸未动（盘径 72.2%、指针 / 盘径 69.6%）；玩法逻辑、指针结果计算、音效、`pwa\precache.js` 未动；不 commit、不 push；只改 `widgets\w-008-pointer-spinner\design-pointer-spinner.html` 的 `<style>`（+85 / −5 行）与两份 W-008 文档。
- **改动**：① 背景保留 `背景2.png` + `blur(15px)` + 30% 压暗，追加 `saturate(.78) sepia(.24) brightness(.98)` + SVG 噪点纸纹层（`body::before`）+ `inset` 暗角（`body::after`），`radial-gradient` / `repeating-linear-gradient` 0 处、`<svg>` 标签 0 个；② `.dial::before` 深褐托底圆座（`inset:-4.4%`、`#3a2a1e`、1px 金圈 `rgba(242,213,124,.48)`、8 层 `box-shadow`）+ `.plate` 双层 `drop-shadow` + `.dial::after` 盘面内沿；③ 指针描边改随档位 `--needle-edge:clamp(1.2px,calc(var(--box)*.0018),1.9px)`（390 档 1.2 / 1440 档 1.62 / 1920 档 1.9px）、色 `#f7f0e2`，描边后叠 2 层落影，过渡仍是 `4.4s cubic-bezier(.13,.72,.04,1)`；④ `.stage:hover` 金圈提亮、`:active .dial` 轻缩 `.992`、`:focus-visible` 金色焦点环；⑤ `.corner` 返回键按 ZY-045 保持整颗切图无滤镜无阴影无底板。
- **实测**：`.tmp\w008f-verify.mjs`（无头 Chrome + CDP，全 `file://`）**40/40 PASS**：两档桌面表盘 / 指针 649.8 / 452.3、779.8 / 542.7 与改前一致；390×844 / 844×390 为 281.6 / 196.0；托底圆座 707.0 / 848.4 / 306.4px 全部在视口内；可见元素 8 个不变、文字空、按钮 0、`scrollW/H` = 视口、`pageerror` 0；顺时针 240ms 采样 7 区间全为正增量；`ticks` 31 / 35、`chime=1`、峰值 0.4117 / 0.4124；悬停金边 `rgba(242,213,124,0.66)`、Tab 聚焦有金色焦点环；整图平均 L* 37.85→34.84 / 37.63→35.22，亮部（L*≥90）1.202%→1.197% / 1.049%→1.044%。
- **截图**：`.screenshots\w008f_before_{1440x900,1920x1080}_idle.png`、`w008f_{1440x900,1920x1080}_{idle,hover,focus,mid,done}.png`、`w008f_{390x844,844x390}_idle.png`、并排对比 `w008f_compare_1440x900.png` / `w008f_compare_1920x1080.png`。
- **留痕**：`F:\ai\zhuoyou\widgets\w-008-pointer-spinner\design-pointer-spinner.md`（v3.2）、`widget-pointer-spinner.md` 六、`F:\ai\rule\WIKI.md` 2026-12-24 20:23 条、`F:\ai\rule\偏好.md` 2026-12-24 20:23 条、`F:\ai\rule\踩坑归档.md` 2026-12-24 20:23 条（本轮无新增坑、无新增验收条目）；未 commit / 未 push / 未改 `pwa\precache.js`。

## W-007 主持台 · 瞎掰王改纯主持流程（2026-12-24 20:32，未提交未推送）

- **触发**：用户原话「瞎掰王这个主持台完全大错特错，他现在直接把身份让我在网页上看，可我是线下桌游，我不可能在网页上看完再去线下对身份；我只需要他像阿瓦隆那样，给我个流程，当个主持人就行了。」只改瞎掰王、阿瓦隆一点不碰、不 commit / 不 push / 不改 `pwa\precache.js`。
- **改动**（`F:\ai\zhuoyou\widgets\w-007-host-podium\design-host-podium.html` + `data\host-podium-data.js`）：删瞎掰王逐个点开身份/盖回、倒计时页正确答案、本局结算身份/答案列表与随机角色/题卡状态；身份确认/看答案/翻回题卡改 `hostAct` 主持提示（「请把身份牌发下，各自私下查看后扣好」「请把答案给老实人看一眼，看完收回」「请让老实人把题卡翻回正面放回桌上，确认答案已盖住」）；X02 播完点下一步才计时、X02E 改手动；指认/质疑牌改主持核对实体身份牌后点选报入（猜中老实人 大聪明+老实人各 +N；指到瞎掰人 该人 +N；质疑牌给瞎掰人 大聪明+1/该人-1；给老实人 大聪明-3；不用 0）；保留总局数（3→9/4→12/5→10/6→12/7→14/8→8/9→9）、10 人提示、难度 1/2/3、计时 10/20/30（剩 5 秒读秒）、轮流解释与追问、换人换题、最终结算与重开清态。
- **改前→改后步骤对照**：改前 身份逐个点开查看→盖回并全部确认后才解锁 / 看题（数字题面+提示）→ X02 播完自动倒计时且倒计时页显示唯一正确答案 / 本局结算公开全员身份与答案；改后 身份只出提示「请把身份牌发下，各自私下查看后扣好」→ 点按钮选难度 → 题卡提示换新题卡并按难度给类别提示（不显示题面/答案）→ X02 出「请把答案给老实人看一眼，看完收回」→ 点下一步计时（只显示秒与提示）→ X02E 提醒翻回题卡（手动）→ X03 发言顺序+追问 → 指认/质疑牌主持核对实体身份牌报入 → 本局结算只出分数与「主持口头公布答案」提示 → 换人换题 → 最终结算。
- **定档/对账同步**：`.tmp\w007-gen-flowspec.js` 加瞎掰王定档 → `host-podium-flow-spec.md` / `data\host-podium-flow-spec.js`（v2026-12-24-v2 第八节）；`.tmp\w007-flowdoc.mjs` 重生成 `flow-hosting-script.md`；`verify-flow-reconcile.js` 增 56 条瞎掰王对账 → `host-podium-flow-reconcile.md` **715/715**（原 659 + 56，未记录 5 条不变）。
- **实测**：`.tmp\w007r70-xbw-host-verify.mjs` 两档 1440×900 / 1920×1080 **56/56 PASS**（`.tmp\w007r70-xbw-host-verify.log`；5 人 10 轮逐轮计分/换人/提示/无答案上屏/一屏不滚动/0 报错）；截图 28 张 `F:\ai\zhuoyou\.screenshots\w007r70_xbw_host_*_{1440x900,1920x1080}.png`；阿瓦隆流程/页面区块未改。
- **留痕**：`F:\ai\zhuoyou\验收条件.md` ZY-126、项目坑 PIT-0133、总坑 P-495、总验收 Z-071、偏好 U-280、`design-host-podium.md` / `widget-host-podium.md` 同步；未 commit / 未 push / 未改 `pwa\precache.js`。

## W-009 说明书 · 顶栏与官方说明书查看器按钮换整站皮肤（2026-12-24 20:37，未提交未推送）

- **触发**：用户原话「还有那个官方说明书的界面，里面那些按钮怎么又他妈用的是原本的那个 UI，丑的要死那个 UI，上面那个叉什么上页下页关闭都用的那个」。
- **范围**：只改点名 5 个按钮——顶栏右侧「新增游戏」`#btnNewGame`；查看器右上角关闭叉 `#viewerClose`、上一页 `#viewerPrev`、下一页 `#viewerNext`、底部关闭 `#viewerCloseBtn`。不改文案 / 图片 / 数据文件 / 查看器翻页逻辑；未点名的页签、资料按钮、讲解员按钮、新增游戏浮层按钮与叉保持旧浅色（同类排查已记入 PIT-0134，待用户点名）。
- **改动**（`F:\ai\zhuoyou\widgets\w-009-manual\design-manual.html` 只改 `<style>`，新增 L411–L454）：深褐渐变底 `linear-gradient(180deg,#3a2a1e 0%,#291d17 100%)` + 金色细边 `rgba(242,213,124,.52)` + 金色字 `#f2d57c` + 内高光 / 内暗边 / 落影；悬停金边提亮 `rgba(242,213,124,.88)` + 金色柔光 + 上移 1px；按下 `scale(.97)`；`:focus-visible` 2px 金色焦点环；`:disabled` `opacity .42` 虚线边、无阴影；关闭叉 32×32 不变改圆形（参照其它工具右上角圆键）。
- **实测**：`.tmp\w009-inca-verify.mjs` 1440×900 / 1920×1080 / 390×844 三档 **90/90 PASS**（`.tmp\w009-inca-verify-afterbtn.log`）；`.tmp\w009btn-shot.mjs` 两档采集改后计算样式与悬停态（`.tmp\w009btn-shot.out.txt`）：`#btnNewGame` 86.8×38、`#viewerClose` 32×32 / 半径 50%、`#viewerPrev` 64×32 禁用 `opacity .42`、`#viewerCloseBtn` 68.4×40，`#editorClose` 仍为旧样式 `rgb(244,236,221)`（未越界），`#btnNewGame` 在说明书页仍 `display:none`，翻到第 2 页 `2 / 12` 上下页均可用。`.tmp\w009r4-verify.mjs` 59/63：4 条 FAIL 全为脚本写死「官方图 14 款 / inca 未记录」的过期数据断言（inca 20:23 已补 8 页），与按钮外观无关；其余 59 项（含查看器打开 / 翻页 / 关闭、切图加载、0 报错、`file://`）全过。
- **截图**：`.screenshots\w009btn_{1440x900,1920x1080}_pick.png`、`_pick_hover.png`、`_brief.png`、`_viewer_p01.png`、`_viewer_p02_hover_{next,close,x}.png` 与局部裁切 `w009btn_{1440x900,1920x1080}_crop_{x,prev,next,close,newgame,newgame_hover}.png`。
- **留痕**：`F:\ai\zhuoyou\验收条件.md` ZY-127、项目坑 PIT-0134、总坑 P-496、总验收 Z-072、`widget-manual.md` 14.7、`F:\ai\rule\偏好.md` 2026-12-24 20:37 条、`F:\ai\rule\WIKI.md` 2026-12-24 20:37 条；未 commit / 未 push / 未改 `pwa\precache.js`。

## 2026-12-24 20:47 W-006 计分器：拉斯维加斯按实际分数显示 + 上限 99999（未提交未推送）

- **触发**：用户原话「现在的积分方式很他妈蠢，我当时给他说的是把步长改成1万，他现在认为是一分就是1万，后面没有个0，上面积分就是1，很他妈蠢；然后现在这个计分器，我发现他的上限是9999，记不了1万分」。只改拉斯维加斯显示口径与上限；卡卡颂 / 花砖物语分档、快捷按钮、上限都不动；只改本地，不 commit / 不 push / 不改 `pwa\precache.js`。
- **改前→改后数字**（`.tmp\w006-vegas-score-audit.mjs`，1440×900 与 1920×1080 各 52/52、合计 104/104）：步长 `+10000`（10000 胶囊选中）两档一致；点一次 `+` 改前显示 `1` → 改后显示 `10000`；直接填 `99999` 改前只收成 `9999` → 改后完整显示 `99999`；`99999` 再点 `+` 封顶仍 `99999`，点 `−` 得 `89999`；输入框 / 阈值 `maxLength` 改前 4 → 拉斯维加斯改后 5；阈值 `10000` 点 `+` 到 `10000` 触发到分高亮。
- **改动**（只改 `F:\ai\zhuoyou\widgets\w-006-score-counter\design-score-counter.html`）：`GAMES.lasvegas` 去掉 `unit:10000`，`unitOf()` 恒为 1，`scoreText()` / `textToScore()` 不再 ×/÷10000；新增 `VEGAS_MAX_SCORE = 99999`，`maxScore()` 拉斯维加斯返回 99999、其它仍 `MAX_SCORE = 9999`；新增 `maxDigits()`（拉斯维加斯 5 位、其它 4 位），`setGame()` 同步切 `score.maxLength` / `#thresholdInput.maxLength` 并在超限时钳回 9999，进入拉斯维加斯不再按整万取整；`setThreshold()` 上限改 `maxScore()`；规则折叠文案同步改成「按实际分数计分…1 万显示 10000」。
- **回归**：花砖 `+2 / +7 / +10` 点三键得 19、`−` 回 18、填 `99999` 只收 `9999` 且 `+2` 封顶 `9999`、离开拉斯维加斯步长恢复 `+1`；卡卡颂 `+1 / +2 / +3 / +9` 四键各点一次得 15、填 `99999` 只收 `9999`、步长选 `100` 仍显示 `+9` 且点 `+` 只加 9；两档 4 人布局无溢出 / 无重叠 / 不压控件 / 卡内元素不出卡，五位分数 `scrollWidth == clientWidth`（197px），控制台 0 报错。
- **截图**：`.screenshots\w006-vegas-score-fix\{1440,1920}-vegas-10000-and-99999.png`（分数 `10000 / 20000 / 99999 / 0`）、`{1440,1920}-vegas-threshold-10000.png`、`{1440,1920}-azul-regress.png`、`{1440,1920}-carcassonne-regress.png`。
- **留痕**：`F:\ai\zhuoyou\验收条件.md` ZY-128、`F:\ai\zhuoyou\wiki_桌游\pitfalls.md` PIT-0135、`F:\ai\rule\踩坑归档.md` P-498、`F:\ai\rule\总验收条件.md` Z-074、`F:\ai\rule\偏好.md` U-281、`design-score-counter.md` 十四、`widget-score-counter.md` 十五、`F:\ai\rule\WIKI.md` 2026-12-24 20:47 条；未 commit / 未 push / 未改 `pwa\precache.js`。


## 2026-12-24 20:56 W-005 日麻牌局助手：三个偏轻音效加 WebAudio 增益链（未提交未推送）

- **触发**：用户令「在 F:\ai\zhuoyou 项目里补日麻牌局助手（W-005）三个偏轻的音效」，要求不替换、不重制音频文件，给 click（btn_click.mp3）/ pai（click_pai.mp3）/ wheelStop（2408qyzz_win_small.mp3）加 WebAudio 增益链（GainNode，可超过体积 1，后级带限幅防削波），补到与主持台 click.wav 基准 ±3 dB 内；其它音效不动；`design-riichi-score.html` 与 `index.html` 两处同步改；只改本地不 commit / 不 push / 不动 `pwa\precache.js`；回报改前改后峰值与最大 50ms RMS 并截图核对。
- **基准复测**：`F:\ai\zhuoyou\widgets\w-007-host-podium\assets\sfx\click.wav` 峰值 0.4532（-6.87 dBFS）/ 最大 50ms RMS 0.0957（-20.38 dBFS），与上一轮一致。
- **改动**（`F:\ai\zhuoyou\widgets\w-005-riichi-score\design-riichi-score.html` L1379–L1444、`F:\ai\zhuoyou\widgets\w-005-riichi-score\index.html` L1399–L1464 两处同步）：新增 `SFX_BOOST = { click: 4.23, pai: 2.71, wheelStop: 6.79 }` 与 `getSfxChain(url)`；仅这三个音效走 `Audio → MediaElementSource → GainNode(boost×volume) → WaveShaper 软限幅 → destination`，限幅曲线 |x|≤0.95 完全直通、超过后 tanh 压向 0.9881（峰值不越 1、不削波），播完断开 source / gain；无 WebAudio 或 `file://` 下非 `data:` 音频（MediaElementSource 会被同源策略污染成静音）退回原 `element.volume`（上限 1）；其它音效仍按原路径播放。
- **改前 → 改后实测**（Chrome 48kHz 同口径，真实页面 ScriptProcessor 采样级抓最终输出，两页一致）：click 峰值 0.1744 → 0.7362、最大 50ms RMS 0.0226 → 0.0956（-0.01 dB）；pai 峰值 0.3604 → 0.8469（分声道峰值 0.9881 由限幅压住）、最大 50ms RMS 0.0353 → 0.0945（-0.11 dB，分声道 0.0999 / 0.1031）；wheelStop 峰值 0.0573 → 0.3889、最大 50ms RMS 0.0141 → 0.0957（-0.01 dB）；全部削波样本 0，与基准差均在 ±3 dB 内；离线热测试（增益 ×4）峰值封顶 0.9881、0 削波。
- **其它音效不动**：`playSfx('wheelTick')` / `playSfx('rank234', 0.5)` 前后 `createMediaElementSource` 与 `createGain` 计数不变（均 3），元素 volume 分别为 1 / 0.5，未走增益链。
- **file:// 复核**：`index.html`（data: URI）三个音效 `file://` 下同样实测 0.7362 / 0.8469 / 0.3889；`design-riichi-score.html` `file://` 退回原生 Audio，click 正常播完（ended true、currentTime 0.18 = duration、无报错、不建 AudioContext）。
- **验证 / 截图**：`.tmp\w005-audio-gain-verify.mjs`（`.tmp\w005-audio-gain-verify.json`）、`.tmp\w005-audio-file-mode.mjs`、`.tmp\w005-audio-file-play-probe.mjs`、`.tmp\w005-audio-verify-impl.mjs`；两页真实截图 `.tmp\w005-audio-design.png`、`.tmp\w005-audio-index.png`；运行期 0 报错。
- **留痕**：`F:\ai\zhuoyou\验收条件.md` ZY-129、`F:\ai\zhuoyou\wiki_桌游\pitfalls.md` PIT-0136、`F:\ai\rule\踩坑归档.md` P-499、`F:\ai\rule\总验收条件.md` Z-075、`F:\ai\rule\偏好.md` U-282、`F:\ai\rule\WIKI.md` 2026-12-24 20:56 条、`F:\ai\zhuoyou\widgets\w-005-riichi-score\widget-riichi-score.md`；未 commit / 未 push / 未改 `pwa\precache.js`。


## 2026-12-24 21:01 W-006 计分器：三款游戏上限统一 999999（未提交未推送）

- **触发**：用户要求把计分器三款游戏（拉斯维加斯 / 花砖物语 / 卡卡颂）上限统一改成 999999，输入框位数、maxLength、阈值高亮等相关逻辑一并放宽；步长、快捷加分按钮分档、布局不动；只改本地，不 commit / 不 push / 不改 `pwa\precache.js`。
- **改动**（`F:\ai\zhuoyou\widgets\w-006-score-counter\design-score-counter.html`）：`MAX_SCORE` 9999 → 999999（L564），删除 `VEGAS_MAX_SCORE = 99999`，`maxScore()`（L897–L898）三游戏统一返回 `MAX_SCORE`；`maxDigits()`（L900–L902）= `String(MAX_SCORE).length` = 6；`score.maxLength`（L761）、`#thresholdInput maxlength="6"`（L532）、`setGame()` 同步（L1253–L1258）、输入 / 阈值过滤（L797 / L1327）、`setThreshold()` 上限（L1288）统一放开到 999999 / 6 位；步长（`MAX_STEP = 99999`、`customStep maxlength="5"`）未动。
- **改前→改后实测**（`.tmp\w006-score-unify-audit.mjs`，两档各 41/41、合计 82/82，`.tmp\w006-score-unify-{before,after}.json`）：花砖 / 卡卡颂 maxLength 4 → 6，填 999999 改前只收 9999 → 改后完整收 999999，再点 + 改前 9999 → 改后封顶 999999，点 − 改前 9998 → 改后 999998；拉斯维加斯 maxLength 5 → 6，填 999999 改前只收 99999 → 改后完整收 999999，再点 + 封顶 999999，点 − 改前 89999 → 改后 989999（步长 10000）；阈值填 999999 改前截成 9999 / 99999 → 改后完整 999999，座位卡 999999 触发到分高亮。
- **回归**：步长口径（花砖 / 卡卡颂 +1、拉斯维加斯 +10000 且 10000 胶囊选中、卡卡颂个位数封顶 9）、快捷按钮分档（花砖 +2/+7/+10、卡卡颂 +1/+2/+3/+9、拉斯维加斯无快捷行）、两档 4 人布局无溢出 / 无重叠 / 不压角落按钮 / 卡内元素不出卡、六位分数 `scrollWidth == clientWidth`（197/197）、清空回 0、控制台 0 报错全过。
- **截图**：`F:\ai\zhuoyou\.screenshots\w006-score-unify\{before,after}\{1440,1920}-{azul,carcassonne,lasvegas}-{1-filled,2-after-plus,3-after-minus,4-all-max,5-threshold-max}.png`。
- **留痕**：`F:\ai\zhuoyou\验收条件.md` ZY-130、项目坑 PIT-0137、总坑 P-500、总验收 Z-076、偏好 U-283、`F:\ai\zhuoyou\widgets\w-006-score-counter\design-score-counter.md` 十五、`F:\ai\zhuoyou\widgets\w-006-score-counter\widget-score-counter.md` 十六、`F:\ai\rule\WIKI.md` 2026-12-24 21:01 条；未 commit / 未 push / 未改 `pwa\precache.js`。




## 2026-12-24 22:38 瞎掰王改纯主持流程单独上线（commit 9eaec3b · 线上 56/56 实测）

- **触发**：用户令只把「瞎掰王改纯主持人流程」这一项单独 commit 到 main 并 push，其余 9 项本地改动一律不许动；严禁 `git add -A` / `git add .`（同仓另一路在 `ui\baokemeng` 产出新文件，一律不进本次提交）；线上只认 https://cbw-sky.github.io/zhuoyou/ 。
- **拆分与提交**：只 stage 瞎掰王项 9 个文件（`widgets\w-007-host-podium\` 的 `design-host-podium.html`、`data\host-podium-data.js`、`data\host-podium-flow-spec.js`、`verify-flow-reconcile.js` 与 5 份 md）；`design-host-podium.html` 的 16 个 hunk 中第 1 项「iPad 竖屏口吻对齐」那个（`@@ -953,8 +939,10 @@`，`.step{align-items:baseline}`）已剔除，用 `git apply --cached` 只进索引。`F:\ai\zhuoyou\wiki_桌游\README.md`、`pitfalls.md`、`验收条件.md` 混写 10 项记录，不进提交。commit `9eaec3b8d5bba34e9f55956eb0b51103bde37738`（2026-12-24 22:38:28 +0800），9 files changed, 903 insertions(+), 193 deletions(-)，已 push `115641f..9eaec3b`。
- **残余核对**：提交后 `git status --porcelain` 仍余 18 个已跟踪文件改动 = 另外 9 项 + `design-host-podium.html` 仅剩 iPad 窄屏 CSS（+4/−2）；未跟踪素材与 `.tmp` 未 add；`pwa\precache.js` 未动（仍 `20261224-04` / 26,824 B，依据偏好 U-277）。
- **对账**：`node F:\ai\zhuoyou\widgets\w-007-host-podium\verify-flow-reconcile.js` 715/715（未记录 5）。
- **线上回查**：Pages 22:39:37 更新；线上 `widgets/w-007-host-podium/design-host-podium.html` 217,500 B = 提交 blob，`xiaHostAct` 6 处、`xia-answer` 0 处；线上 `data/host-podium-data.js` 42,222 B、`data/host-podium-flow-spec.js` 95,974 B（`2026-12-24-v2`）与 blob 一致；线上 `pwa/precache.js` 26,824 B / `20261224-04`。
- **线上实测**：`.tmp\w007r71-xbw-host-online.mjs`（复制 r70 改线上 URL，无头 Chrome `--mute-audio`）线上两档 1440×900 / 1920×1080 各 28 项，合计 **56/56 PASS**、0 报错 0 资源失败、每步一屏不滚动；截图 28 张 `F:\ai\zhuoyou\.screenshots\w007r71_xbw_online_{01_config … 14_count10_warn}_{1440x900,1920x1080}.png`。抽看 `03_identity_prompt_1440x900.png`（只出「请把身份牌发下，各自私下查看后扣好」，无逐个查看/盖回入口）与 `07_countdown_1440x900.png`（只有 20 秒与主持提示，无正确答案）。
- **留痕**：`F:\ai\zhuoyou\验收条件.md` ZY-131、`F:\ai\rule\总验收条件.md` Z-077、`F:\ai\rule\偏好.md` U-284、`F:\ai\rule\踩坑归档.md` P-504、`F:\ai\rule\WIKI.md` 2026-12-24 22:38 条、`F:\ai\rule\跨项目总交接.md`。未获用户「验收通过」，不得写验收通过。


## 2026-12-24 23:07 image-to-code 真实场景试跑：骰子手机端截图 → 750px HTML/CSS（未改站点文件 / 未 commit / 未 push）

- 任务：按需候选 `yuzhworkhard-wq/image-to-code`（MIT，提交 `886c882a05b3c44b27e1ac277d740eb3dc0b1a5b`，已登记 S-026）装好后的真实试跑；源 `F:\ai\zhuoyou\assets\dice-roller\ui-phone-1.png`（780×1688，只读未改）。
- 产物（全在 `.tmp\image-to-code_20261224\`，未进站点）：`index.html` 4,174 B（750×1623 基准 + fit wrapper）、`layers.manifest.json` 3,884 B、`assets\icons\icon-back.png` 96×132 / `icon-settings.png` 174×174（3x 透明）、`qa\render-750/375/390.png`、`qa\compare-750.json`、`qa\audit.json`、`qa\viewport-metrics.json`、`qa\bbox-preview.png`、`qa\icon-alpha-preview.png`、`README_还原报告.md`。
- 实测：CDP 精确视口 750（scale=1、scrollWidth=750）叠图 `same_size=true`、`mae=1.785`、`rmse=5.4145`、`changed_pixel_ratio=0.039771`，数字 1 墨迹 bbox 344–391 × 804–916 完全一致；375 视口（scale=0.5、scrollWidth=375）与 390 视口（scale=0.52、scrollWidth=390）无横向滚动；图标透明审计 exit 0（alpha、corner_alpha_max=0、不贴边、尺寸符）。
- 限制：数字字体用 Arial Bold 156px 近似；背景渐变与按钮投影为采样拟合；仅还原静态界面，未绑定交互；未导出 Figma。
- 边界：未改 zhuoyou 站点文件、未改 `F:\ai\zhuoyou\ui\baokemeng`、未改 `pwa\precache.js`、未 commit / 未 push；助手自检不等于用户验收。

## 2026-12-24 23:20 W-007 主持台：瞎掰王难度 / 指认 / 质疑牌改纯指令文案（试点后已上线，见下一条）

- **触发**：用户原话（上级会话转达）「页面让主持人/玩家在网页里点选本该线下完成的动作……① 大聪明指认了一位玩家（必选）的一排 P2–P6 圆形按钮……③ 质疑牌给谁（可不给）的 不给质疑牌 / P2…P6 按钮，另外『本轮难度 3』那里的选难度控件同理……网页只负责念出『请让大聪明指认一位玩家』『请把质疑牌交给某位玩家』这种指令，不记录人选、不让人在软件里点。」只改瞎掰王，阿瓦隆不动。
- **改动**（`F:\ai\zhuoyou\widgets\w-007-host-podium\design-host-podium.html`）：三张难度卡由 `button[data-xia-diff]` 改静态 `div.xia-diff`，提示改「请口头宣布本局难度」+ 新推进按钮 `#xiaToQuestion`；题卡页删「本轮难度 N」改列三档提示口径；指认 / 质疑牌面板删 `[data-xia-accuse*]` / `[data-xia-doubt*]` / `xiaSeatChips` / `#xiaAccuseConfirm` / `.xia-seat` / `.xia-cards` / `.xia-scores` / `.xia-sc` / `.xia-rank` / `.xia-rk` / `.xia-hist` / `.xia-winner` 与状态 `xiaDifficulty/xiaAccuse/xiaDoubt/xiaScores/xiaHistory/xiaRoundDelta`、函数 `xiaSettleRound/xiaScoresHtml/xiaSeats`，改纯指令文案「① 请让大聪明指认一位玩家（必选）」「② 请把质疑牌交给某位玩家（可不给）」+ 两段核对说明 + `#xiaAccuseDone`；本局结算只出五条计分口径（页面不记分）；最终结算保留「共打满 10 / 10 轮（5 人，每人当大聪明 2 次；开局每人 3 分）。」+「重开一局（清空轮次）」；控制台去分数区、副标题同步。X01/X02/X02E/X03、总局数、10 人提示、倒计时、口吻、BGM/音效未动。
- **定档 / 对账**：`.tmp\w007-gen-flowspec.js` / `host-podium-flow-spec.md` / `data\host-podium-flow-spec.js` / `flow-hosting-script.md` 同步；`verify-flow-reconcile.js` 瞎掰王主持流程 20 条按新交互重写（总数仍 715），`host-podium-flow-reconcile.md` **715/715**（未记录 5）。
- **实测**：`.tmp\w007r72-xbw-host.mjs` 本地两档 1440×900 / 1920×1080 **52/52 PASS**（`.tmp\w007r72_xbw_local-result.json`）：全程 0 个 `[data-xia-diff]` / `button.xia-diff` / `[data-xia-accuse]` / `[data-xia-doubt]` / `.xia-seat` / `.xia-cards`，`#stage button` 无 P2–P6 文本，`S` 无难度 / 指认 / 质疑牌 / 分数 / 历史字段，全程无答案上屏、一屏不滚动、0 报错；截图 28 张 `.screenshots\w007r72_xbw_local_*_{1440x900,1920x1080}.png`。
- **留痕**：`F:\ai\zhuoyou\验收条件.md` ZY-132、项目坑 PIT-0138、总坑 P-508、总验收 Z-079、偏好 U-285、`design-host-podium.md` / `widget-host-podium.md` 同步。

## 2026-12-24 23:22 瞎掰王难度/指认/质疑牌纯指令文案单独上线（commit d50ed40 · 线上两档 52/52 实测）

- **触发**：用户令（上级会话转达）把「瞎掰王难度 / 指认 / 质疑牌只念指令、不记录人选」改完 commit 到 main 并 push，Pages 更新后线上两档直连实测、截图留证；只 stage 本次改动文件，严禁 `git add -A` / `git add .`，未跟踪 `ui\baokemeng` 一律不进提交；对账脚本如对不上要如实说明哪几条失效、为什么。
- **提交**：只 stage 9 个 `widgets\w-007-host-podium\` 文件（`design-host-podium.html`、`data\host-podium-data.js`、`data\host-podium-flow-spec.js`、`verify-flow-reconcile.js`、`host-podium-flow-spec.md`、`host-podium-flow-reconcile.md`、`flow-hosting-script.md`、`design-host-podium.md`、`widget-host-podium.md`）；`design-host-podium.html` 既有 iPad 基线 hunk（`align-items:baseline` +4/−2）用 `.tmp\w007r72-stage-split.py` 拆出、`git apply --cached` 只进本次 12 个 hunk；commit `d50ed40a8db5f9c343b3fcc9225a8be8c2106c41`（2026-12-24 23:20:56 +0800），9 files changed, +131 −255，已 push（`94bdcab..d50ed40`，远端当时已含另一路 W-005 提交 `94bdcab`）。
- **残余**：提交后 `design-host-podium.html` 工作区仍余 iPad 基线 hunk（+4/−2）；`wiki_桌游/*`、`验收条件.md` 混写多任务不进提交；未跟踪 `ui\baokemeng` 未 add；`pwa\precache.js` 未动（26,824 B / `20261224-04`，按 U-277 / U-284）。
- **线上回查**：Pages 23:22:12 更新（Last-Modified 15:22:12 GMT）；线上 `widgets/w-007-host-podium/design-host-podium.html` 208,082 B、SHA256 前 12 `1a98658874af` = 提交 blob；`data/host-podium-data.js` 42,284 B / `82fcd26084eb`；`data/host-podium-flow-spec.js` 96,202 B / `09c1dbe23207`；`host-podium-flow-spec.md` 53,714 B / `368c85777be3`，均与 blob 逐字节一致；线上 `xiaToQuestion` 2 处、`xiaAccuseDone` 2 处、`data-xia-diff` 0 处。
- **线上实测**：`.tmp\w007r72-xbw-host.mjs online`（无头 Chrome `--mute-audio` 直连线上 URL）两档 1440×900 / 1920×1080 各 26 项、合计 **52/52 PASS**、0 脚本报错 / 0 控制台错误 / 0 请求失败、每步一屏不滚动（`.tmp\w007r73_xbw_online-result.json`）；10 轮全程无 `[data-xia-diff]` / `button.xia-diff` / `[data-xia-accuse]` / `[data-xia-doubt]` / `.xia-seat` / `.xia-cards`、`#stage button` 无 P2–P6 文本、无答案上屏；截图 28 张 `F:\ai\zhuoyou\.screenshots\w007r73_xbw_online_{01_config … 14_count10_warn}_{1440x900,1920x1080}.png`。
- **对账**：`verify-flow-reconcile.js` 第三遍 715/715（未记录 5）；前两遍各 1 条阿瓦隆音频计时类断言偶发不过（T26 / T32，均阿瓦隆、与本次改动无关，第三遍全过）；本次改动前旧断言（点选 `[data-xia-diff]` / `[data-xia-accuse]` / `#xiaAccuseConfirm` 与逐轮计分 / 排名断言）已按新交互重写成 20 条并被新页面验证，未拿旧断言充数。
- **留痕**：`F:\ai\zhuoyou\验收条件.md` ZY-132、`F:\ai\rule\总验收条件.md` Z-079、`F:\ai\rule\偏好.md` U-285、`F:\ai\rule\踩坑归档.md` P-508、`F:\ai\rule\WIKI.md` 2026-12-24 23:20 条、`F:\ai\zhuoyou\wiki_桌游\pitfalls.md` PIT-0138。未获用户「验收通过」，不得写验收通过。


## W-004 宝可梦页 · 接上宝可梦 UI 切图与项目现有音效（2026-12-24 23:33 · commit 6188def · 线上 36/36 实测）

- **触发**：用户令「宝可梦模块把界面接上切好的 UI 素材，并把该有的音效接进去；素材优先用 `F:\ai\zhuoyou\ui\baokemeng` 下的图，那里缺的块从 `F:\ai\image editing\out\宝可梦UI图集切图_20261224\` 补齐并写清补了哪几块；音效用项目里已有的几个音效文件按现有交互挂上，不许凭空生成、不许去网上下、不许改音频本身，找不到就停下来报；页面既有文案、锚点、行高、尺寸、配色不许动；切图按原像素 1:1 使用，不许缩放，透明底保留；不切进边框的块不许裁；先本地无头浏览器截图自测，再 commit main、push、Pages 更新后线上直连实测并截图」。
- **改动**（`F:\ai\zhuoyou\widgets\w-004-splendor-pokemon\design-splendor-pokemon.html`）：① 桌面底图 `body::before` 改 `ui/baokemeng/桌布.png`（`center/100% 100%` 不裁桌布边框，暗色遮罩与配色不动）；② 积分 `− / +` `.score-step` 改切图 `图集3_image2/10_红色圆形减号.png` / `11_绿色圆形加号.png`（`center/contain`，尺寸 / 字号 / 行高 / `aria-label` / 文本 `−` `+` 保留，文本 `color:transparent`）；③ 设定面板 `.num-style` 外框用 `图集1_image` 九宫格面板 8 片（角 23/25/29/31、边 24/30/26/28，`::before` `inset:-26px -26px -30px -30px` 画在面板外侧，角块 40×40 原像素、边块延展、`pointer-events:none`，面板 276px / 四行 / 内边距不变、不压控件）；④ 音效删掉 Web Audio 振荡器合成，改 `new Audio()` 懒加载项目现有三个 wav：`精灵球加.wav`（积分 + / 单击球）、`精灵球减.wav`（积分 − / 双击球）、`分数达标.wav`（首次到 18 分，第 2 次不重播）；`silenceAudio()` 改 `pause()+currentTime=0`，仍挂 `pagehide / beforeunload / blur / freeze / visibilitychange` 并清球防抖。
- **边界**：五色球保留原 `assets/splendor-pokemon/ball-*.png`（切图 5 球是 红白/蓝/绿/紫/黄，与规则书五色红/蓝/黑/粉/黄不符，按配色不许动不替换）；面板九宫格未引用的中心片（27，全透明）与双色方框（21/22）、虚线弧（图集5 04）、5 颗球切块未引用，**本次未从 out 补任何块**（用到的 10 片切图在 `ui\baokemeng\宝可梦UI图集切图_20261224\` 副本中齐全）；未改文案 / 锚点 / 行高 / 尺寸 / 配色，未改其它工具，未动 `pwa\precache.js`（仍 `20261224-04`，U-277）。
- **提交 / 线上**：只 stage 页面 + 14 个引用素材共 15 个文件（未用 `git add -A` / `add .`），commit `6188def`（`6188def5107d8346ef8754f30d7fc3fb6ed476b4`，2026-12-24 23:33:51 +0800，15 files +69/−66）已 push `d50ed40..6188def`；`F:\ai\zhuoyou\.tmp\w004-pages-poll.py` 23:35:32 轮询 15 个文件全部 200 且字节 = 提交 blob（页面 57,893 B、桌布 1,734,600 B、精灵球加 16,800 B、精灵球减 17,684 B、分数达标 33,552 B、减号 44,930 B、加号 47,978 B、8 片面板块 2,693 / 14,553 / 2,837 / 18,508 / 15,621 / 3,024 / 15,315 / 2,849 B）。
- **实测**：本地 `.tmp\w004-ui-audio-verify.mjs` 两档 1440×900 / 1920×1080 各 20 项 **40/40 PASS**（`.tmp\w004-ui-audio-verify.json`）；`file://` 直开 `.tmp\w004-file-probe.mjs`（5 球 naturalWidth 320、桌布底图、4 张卡、点 `−` 播 `精灵球减.wav`）；线上 `.tmp\w004-ui-online.mjs` 两档各 18 项 **36/36 PASS**（`.tmp\w004-ui-online.json`），0 控制台报错 / 0 资源失败 / 无溢出；三组 wav 未改原文件（精灵球加 95ms/峰值 0.5、精灵球减 100ms/0.5、分数达标 190ms/0.7）；截图 `.screenshots\w004-ui-r4\`、`.screenshots\w004-ui-final\18_*`、`.screenshots\w004-ui-online\{main,panel,18}_{1440x900,1920x1080}.png`。
- **留痕**：`F:\ai\zhuoyou\验收条件.md` ZY-133、`F:\ai\zhuoyou\wiki_桌游\pitfalls.md` PIT-0139、`F:\ai\zhuoyou\widgets\w-004-splendor-pokemon\widget-splendor-pokemon.md` v1.5、`design-splendor-pokemon.md` 十五、`F:\ai\rule\踩坑归档.md` P-509、`F:\ai\rule\总验收条件.md` Z-080、`F:\ai\rule\偏好.md` U-286、`F:\ai\rule\WIKI.md` 2026-12-24 23:33 条、`F:\ai\rule\跨项目总交接.md` 维护记录。未获用户「验收通过」，只写助手自检。

## 2026-12-24 23:40 W-006 计分器：换启动页通用 UI + 修「点快了全部重置 / 按顺序排序」根因 + 锁定态 + 本机存档（commit a28e703，线上 214/214）

- **触发**：用户截图显示计分器出问题（卡片斜着散在四角、数值大面积回 0，只有玩家 2 = 240000 / 玩家 6 = 13），描述「点快了或不知道点到什么之后，所有计分卡按顺序排序、全部重置」；两件事一起做：① 界面换成启动页同一套通用 UI（复用样式 / 组件，不另起配色和尺寸体系；锚点、现有文案口径、计分规则不动）；② 查清根因再修，并加锁定态保护（锁定后加减分与拖动都不响应，必须真拦截）。
- **根因（旧版 `1b6a76c` 行号）**：① 零持久化——旧版全文无 `localStorage`，分数 / 人数 / 座位都在内存（L590、L1364–1369），任何重载（误触返回启动页再进、刷新、PWA 被系统重载）都回 4 人全 0 默认座位；实测连点 40 次 / 随机 40 点 / 双击 / 轻拖，`loadId` 不变、同会话内没有任何 reset/sort 函数，所以「全部重置」来自重载。② `normalizeSeats()`（L975–1003）在 `setPlayerCount`（L1212）与 `setGame`（L1246）时把不在默认点的玩家强制拉回默认座位，即「按顺序排序」；且 L978 `GAME_SEATS[7|8] || GAME_SEATS[8]` 均 undefined，L984 抛 `Uncaught TypeError: Cannot read properties of undefined (reading 'indexOf')`（`.tmp\w006-repro-hammer.out.json` s7 复现），`setGame` 后半段不执行、页面卡在半切换。③ 整卡可拖（L814 / L1134）、`pointerdown` 立刻 `moveSeat`（L1155）、4px 即判 moved（L1166）、190px 内吸附换座（L575 / L1190）、`onUp` 只用 rAF 兜底（L1193）——实测双击卡片名行会停在非吸附坐标 10.1128%。④ 无锁定 / 编辑态，加减键、快捷按钮、直接输入、设定面板（人数 / 游戏会重排）全裸露可误触，输入框清空即归 0（L799–802）。
- **改法（对应根因）**：① `STORE_KEY = "zhuoyou.w006.score.v1"` localStorage 保存分数 8 人 / 人数 / 步长 / stepBeforeVegas / 阈值 / 游戏 / seatOf / seatOfGame / 锁定态，每次变更 + `pagehide` + `visibilitychange(hidden)` 写盘，启动校验恢复、恢复时不播到分提示音。② 拆 `repairSeats()`（只补缺不重排，切游戏 / 读档用）与 `normalizeSeatsForCount()`（仅改人数时按新人数默认表收口，7↔8 不重排）；`usesGameRing()` = 有游戏且人数 ≤ 6，7/8 人选游戏继续走 12 点环、不触碰 `GAME_SEATS[7/8]`、不重排、不新增锚点。③ `onDown` 不挪卡，移动 >10px（`DRAG_START`）才进入拖动；`onUp` 未拖动 / 未吸附时同步 `layoutCards()` 写回吸附点（去掉 rAF 兜底）；锁定态 `onDown` / `placeSeat` 直接 return。④ 顶栏新增 `#lockBtn`（「锁定」/「已锁定」，`aria-pressed`），`applyLockStateUI()` 把 +− / 快捷按钮、人数 / 步长 / 自定义 / 阈值 / 游戏控件全部 `disabled`、分数输入 `readOnly`，并在 `setScore`、输入 / 失焦、快捷点击、`setPlayerCount`、`setGame`、`setStep`、`setThreshold`、`onDown`、`placeSeat`、各设定监听里真判 `locked` 直接 return；锁定态持久化、右上控件不淡出。
- **换 UI**：启动页同一套通用 UI 切图与令牌——`背景1.png` 模糊 + 30% 压暗、`边框1.png` 主框 96/30px、logo `icon/计分器.png`、返回 `常用/btn_03_arrow_left_green.png`、桌面框 `1ui_12_frame_blue.png`、座位卡 / 设定面板框 `1ui_13_frame_yellow.png`、标题星标 `1ui_21_star_pink.png`、加减 `常用/btn_05_plus_red.png` / `btn_06_minus_blue.png`、暖纸 `.btn` 与 `#8a6a52` 选中态；12/6 点锚点、文案口径、三款游戏计分规则 / 分档 / 上限 999999 / 步长阈值全不动。卡片宽随新框体收成 `min(440px,30vw,calc(50vh - 130px))`，7/8 人游戏模式不放大卡片，`edgeInset()` 按实测卡高内缩。
- **本地实测**：`.tmp\w006-unified-audit.mjs`（CDP 无头 Chrome 真鼠标事件）两档 1440×900 / 1920×1080 各 107 项、合计 **214/214 PASS**、0 控制台报错 / 0 4xx/5xx / 0 加载失败（`.tmp\w006-unified-audit.out.json`）；四类必测全过：快速连点（+ 40 次 = 40、其他 0、坐标旋转不变；快速点卡片名行 12 下不变；`loadId` 未变）、误触排序（4→8 / 7→8 座位映射一致；8 人选卡卡颂 0 异常、座位顺序不变、无重叠；4→8 回同一套无重叠默认座位）、锁定态（点 +/−/快捷/键入 999/拖到别人座位/点人数 2 全不生效，刷新仍锁定，解锁后 3→4 恢复）、刷新保留（8 人、玩家 2=240000 / 玩家 6=13 / 玩家 1=7、换座座位与旋转、阈值 100、到分高亮全恢复）；回归卡卡颂 4 键 = 15、花砖 +2/+7/+10、拉斯 +10000 显示 10000、6 人卡卡颂无重叠、阈值 18 高亮。另 `.tmp\w006-narrow-probe.mjs` 844×390 与 390×844 的 4 人 / 8 人 / 4 人卡卡颂无出界无重叠无卡内溢出。截图 `F:\ai\zhuoyou\.screenshots\w006-unified-ui-fix\`（26 张）。
- **提交 / 线上**：只 stage `widgets\w-006-score-counter\` 3 个文件，commit `a28e703`（`6188def..a28e703`，3 files changed, +670 −360），已 push main；`pwa\precache.js` 与 `ZHUOYOU_VERSION`（`20261224-04`）未动。Pages 于 2026-12-24 23:40:34（Last-Modified 15:40:34 GMT）更新，线上 `design-score-counter.html` 64,049 B、SHA256 `1C04F457F72F699D326F020EEA25AE248819E2D134535ED494FD9376D9557CD0` = 本地 / 提交 blob；线上直连实测 `.tmp\w006-unified-online.mjs` 两档各 107 项、合计 **214/214 PASS**、0 报错 0 4xx/5xx（`.tmp\w006-unified-online.out.json`），截图 20 张 `F:\ai\zhuoyou\.screenshots\w006-unified-ui-fix-online\`。未获用户「验收通过」，不得写验收通过。
- **留痕**：`F:\ai\zhuoyou\widgets\w-006-score-counter\design-score-counter.md` 十六、`widget-score-counter.md` 十七、`F:\ai\zhuoyou\验收条件.md` ZY-134、`wiki_桌游\pitfalls.md` PIT-0140、`F:\ai\rule\踩坑归档.md` P-510、`F:\ai\rule\总验收条件.md` Z-081、`F:\ai\rule\偏好.md` U-287、`F:\ai\rule\WIKI.md` 2026-12-24 23:40 条；未动 `pwa\precache.js`、其它工具、启动页。

## W-004 宝可梦页 · 按用户三点改：同色圆底加减键 + 玩家卡补九宫格边框 + 无背景数字切图（2026-12-25 00:02 · commit 7e4bc8d · 线上 56/56 实测）

- 用户三点令：① 加减号改纯色圆底 + 单独 +/− 符号，同一玩家同一种颜色、不许一红一绿；② 把玩家卡和面板的边框一起套上切图边框，并说明之前哪些位置没套、原因是什么；③ 页面数字换无背景那套数字切图；球不动。边界：文案 / 锚点 / 行高 / 配色不动、切图原样引用、只 stage 引用文件、precache 与版本号不动。
- 落地：加减键底图 `图集4_image3/05_红色圆形/06_蓝色圆形/08_绿色圆形/07_黄色圆形`（按 `data-pid` 红/蓝/绿/黄）+ 上层 `10_米白减号 / 09_米白加号`；玩家卡 `.seat-card::before` 补 `图集1_image` 面板九宫格 8 片（角块 15px、带宽 11.25px 进 18.1/12.1px 内边距带，面板保持 40px 外扩）；数字统一 `图集1_image/36~45_数字0~9.png` 无背景切图（分数 `.score-digits`、球面 `.ball-num`、人数 `::after`、页码 `::after`，原文本与输入/aria 保留）；五色球与三音效未动。
- 提交 / 线上：commit `7e4bc8dfff5d5c8ee80b55e97b112478226c51f4`（17 文件 +118/−16）push main `70e0282..7e4bc8d`；Pages 00:04:02 更新，17 文件字节全部 = blob（页面 64,423 B / `C9E4C92B8401`）；`pwa\precache.js` 仍 `20261224-04`。
- 实测：本地 / 线上 `.tmp\w004-ui-r5-verify.mjs` 各 **56/56 PASS**，0 报错 0 404；截图 `.screenshots\w004-ui-r5\` / `w004-ui-r5-online\` 各 8 张；未获「验收通过」只写助手自检。
- 留痕：本条、`pitfalls.md` PIT-0141、`F:\ai\zhuoyou\验收条件.md` ZY-135、`F:\ai\zhuoyou\widgets\w-004-splendor-pokemon\widget-splendor-pokemon.md` v1.6、`design-splendor-pokemon.md` 十六。

## 2026-12-25 00:34 W-006 计分器界面回退原版 + 背景换 `ui/计分器背景.png`（commit a4f1898，线上 328/328）

- **触发**：用户令上一轮只让换 UI，结果把启动页整套壳（顶部 logo `icon/计分器.png`、返回键图片 `常用/btn_03_arrow_left_green.png`、蓝 / 黄九宫格框 `1ui_12_frame_blue.png` / `1ui_13_frame_yellow.png`、星标 `1ui_21_star_pink.png`、暖纸 `.btn`、红蓝加减切图）搬进计分器，原版都没有；要求以替换前原版 `1b6a76c` 为准恢复界面元素与布局（原版有什么留什么、原版没有的一个都不加），背景换 `F:\ai\zhuoyou\ui\计分器背景.png`（621,276 B，2026-12-25 00:06），保留上一轮修 bug 逻辑（本机存档与刷新恢复、拖动 10px 阈值与抬手吸附、座位只补缺不重排、7/8 人切游戏崩溃修复、锁定键真拦截且刷新仍锁），锁定键保留但做不抢眼，计分规则 / 步长 / 阈值 / 999999 上限 / 文案一字不动。
- **改动**（`widgets\w-006-score-counter\design-score-counter.html` 工作区 63,395 B（CRLF）/ 提交 blob 61,782 B（LF）/ 1,613 行、`design-score-counter.md` 十七、`widget-score-counter.md` 十八、新增 `ui\计分器背景.png`）：CSS / DOM 整份回到 `1b6a76c`（`.table` 深蓝大桌、毛玻璃座位卡、SVG 返回键、圆形设定键、深色设定浮层、CSS 加减键、原版尺寸 / 旋转 / 文案）；`body` 只留 `#0a0d24` 底色 + `url("../../ui/计分器背景.png") center center / cover no-repeat`，删除上一版 `背景1.png` / `边框1.png` / `1ui_12` / `1ui_13` / `1ui_21` / logo / 绿色返回图 / 红蓝加减切图 / 暖纸按钮；`#lockBtn` 改为 `.corner-top-right` 内设定键正下方的圆形图标键（该容器改 `flex-direction:column`，横向占位仍 44px，不压 8 人右列上卡），未锁定 `opacity:.72`、锁定态金色点亮 + `aria-pressed` + 不随闲置淡出。JS 保留 v1.6 修复：`STORE_KEY="zhuoyou.w006.score.v1"` 本机存档与刷新恢复、`DRAG_START=10` 拖动阈值与抬手吸附、`repairSeats()` / `normalizeSeatsForCount()` / `usesGameRing()`、7/8 人切游戏走 12 点环、锁定真拦截（`disabled` / `readOnly` + 处理函数判 `locked` return）；另保留 7/8 人游戏模式卡片宽度两条 CSS 与 `data-count`。
- **实测**：`.tmp\w006-revert-audit.mjs`（CDP 无头 Chrome 真鼠标事件）本地两档 1440×900 / 1920×1080 各 164 项 **328/328 PASS**（`.tmp\w006-revert-audit.out.json` / `.log`），线上直连两档各 164 项 **328/328 PASS**（`.tmp\w006-revert-online.out.json` / `.log`），0 控制台报错 / 0 4xx/5xx / 0 加载失败。覆盖：原版界面回归（无 logo / topbar / `.app` / `<img>` / 任何 `border-image`；右上只「设定 + 锁定」两个圆形键，锁定键无文字；左上仍 SVG 返回键；背景为 `ui/计分器背景.png` 且 `Image()` 可加载；设定面板文案 / placeholder / 步长胶囊 / 游戏胶囊 / 人数档位与原版逐字一致）；刷新保留（8 人、玩家 2=240000 / 玩家 6=13 / 玩家 1=7、换座座位与旋转、阈值 100、到分高亮全恢复）；锁定拦截（加减 / 快捷 / 键入 999 / 拖动 / 设定人数键全不生效，刷新仍锁定 + 分数 3 + 游戏卡卡颂 + 快捷行 4 键，解锁后 +1 恢复 3→4）；快速连点（+40 = 40、其他 0、坐标旋转不变、快速点卡片名 12 下不变、未重载）；误触排序（4→8 / 7→8 不重排；8 人 / 7 人分别切卡卡颂 / 花砖 / 拉斯维加斯 / 不选游戏全程 0 异常、座位顺序不变、无重叠）；拖动 10px 阈值（6px 抖动不挪卡、双击回吸附点）；回归三款游戏分档 / 步长 +10000 / 6 人卡卡颂 / 阈值 18 高亮；两档布局无出界、无重叠、卡不压角落控件、卡内不溢出。
- **提交 / 线上**：只 stage 4 个自己的文件（html + 2 个 md + `ui\计分器背景.png`），commit `a4f18982bd6fd6e0454459b7d74e76c550771552`（父 `e49f8e2`，2026-12-25 00:24:58 +0800，4 files changed, +340 −359）push main；`pwa\precache.js` 26,824 B / `20261224-04` 与 `ZHUOYOU_VERSION` 未动。Pages 00:25:52 更新（Last-Modified Thu, 24 Dec 2026 16:25:52 GMT）：线上 html 61,782 B / SHA256 `96FFDB44FCA006C07F82BDDDDC325D3F75B71C9EA986AAF2FDB8EF5B6B39488F` = 提交 blob；线上 `ui/计分器背景.png` 621,276 B / SHA256 `8A015393613C911127E3A18255FC59E139EF6A4C9CA751A2D06C5BD6B3FC1544` = 本地原图。
- **截图 / 对照**：本地 `.screenshots\w006-revert-ui\` 29 张（两档 13×2 + 原版 `orig-1b6a76c` 2 张 + 三版对照 1 张）；线上 `.screenshots\w006-revert-ui-online\` 26 张（两档 13×2）；三版对照图 `F:\ai\zhuoyou\.screenshots\w006-revert-ui\compare-orig-prev-revert-1440x900.png`（左原版 1b6a76c / 中上一版 a28e703 / 右回退后线上 a4f1898）。
- **留痕**：本条、`pitfalls.md` PIT-0142、`F:\ai\zhuoyou\验收条件.md` ZY-136、`F:\ai\rule\踩坑归档.md` P-512、`F:\ai\rule\总验收条件.md` Z-083、`F:\ai\rule\偏好.md` U-289、`F:\ai\rule\WIKI.md` 2026-12-25 00:34 条；未获用户「验收通过」，不得写验收通过。

## 2026-12-25 00:33 W-004 宝可梦页两处修：底图铺根层去旧遮罩 + 球音与加减键音分开（commit fc5c6e0，线上 28/28）

- **触发**：用户令 ① 底图残留（积分板下方还能看见上一套底图透出来）：新桌布 `F:\ai\zhuoyou\ui\baokemeng\桌布.png` 铺到页面根层（`center/cover`），去掉旧底图所有引用，不许加遮罩糊住，检查 body / 主容器 / 卡片各层；② 音效映射错：点精灵球用 `精灵球加.wav`（单击）/ `精灵球减.wav`（双击），加减分按钮恢复原本音效、不能再用这两个球音；不改音频文件本体只改引用。
- **落地**：删 `body::before` / `body::after`；`body{background:#070a1a url("../../ui/baokemeng/桌布.png") center/cover no-repeat}`；`SFX_FILES` 改 `ballPlus/ballMinus/reached`，`playBallSound` 走球 wav、`playScoreSound` 恢复 `playTone` 双音（760→1020 / 540→400 triangle）、`playReachedSound` 仍 `分数达标.wav`、`silenceAudio` 同时停 wav 与振荡器并关 AudioContext。`.table` / `.seat-card` 未动（仍仅半透明渐变）。
- **提交 / 线上**：只 stage 该 html 1 文件，commit `fc5c6e0d73f517266c902877e0303adc2c4aa17f`（父 `a4f1898`，1 file +61/−17）push main `a4f1898..fc5c6e0`；页面 66,041 B / blob `e78886b38d4ac7f25cd8bff6b2a713f41aa27e8b` / SHA256 `2D20C6905E934102A9FC88ABDAC4B189FED5FD68F2E89DD146F308B68D05F16E`；Pages 00:36:49 已更新且线上下载哈希与本地一致；`pwa\precache.js` 仍 `20261224-04` 未动。
- **实测**：`.tmp\w004-r6-verify.mjs` 本地 / 线上两档各 **28/28 PASS**（`.tmp\w004-r6-local.json` / `w004-r6-online.json`）；截图 `.screenshots\w004-r6\` / `w004-r6-online\` 各 10 张；未获用户确认只写助手自检。
- **留痕**：本条、`pitfalls.md` PIT-0143、`F:\ai\zhuoyou\验收条件.md` ZY-137、`widget-splendor-pokemon.md` v1.7、`design-splendor-pokemon.md` 十七。

## 2026-12-25 01:02 W-006 计分器视觉重做：8 人八色同色系卡片 + #212121 中性石墨外壳（commit cea0929，线上 370/370）

- **触发**：用户令按 S-010 design-taste-frontend 与 S-011 impeccable 给方向重做 W-006 视觉：每玩家记分卡背景换各自对应色、边框同色系，默认 4 人四色、5～8 号补四色且不与 1～4 撞色；外框与整体 UI 一起改、跟 `ui\计分器背景.png` 协调；不许新增元素（结构同回退版 a4f1898）；锁定键保留（圆形图标键、真拦截）；文案 / 计分规则 / 步长 / 阈值 / 999999 / 人数档位 / 8 人布局锚点不动；只 stage 本文件与必要文档，`pwa\precache.js` 与 `ZHUOYOU_VERSION` 不动。
- **skill 与配色依据**：S-010 design-taste-frontend（Taste Skill 2.6）给方向——颜色取自材料 / 光（底图 1586×884 采样：均值 `#292929`、中心 `#212121`、主色 `#212121`）、避开预设紫与霓虹、去掉装饰性发光与卡片左竖条、单色图标；S-011 impeccable（`colorize` + `craft-floor`）给方法——暗色表面显式层级、OKLCH 组织 8 色、正文 ≥4.5:1 / 控件 ≥3:1、禁卡片左竖条（`::after`）、去装饰性毛玻璃、状态需非颜色线索。两者合流：外壳改中性石墨 `#212121` + 金色单强调 `#f3cf7a`；玩家 8 色 OKLCH 色相 20.7° / 254.5° / 151.9° / 97.2° / 304.5° / 340.1° / 199.7° / 55.9°（最小间隔 35.1°），每色卡底渐变 `bg1→bg2`、边框 `line`、名字圆点 `c` 同色系。`impeccable context` 引擎首次运行卡在下载（`C:\Users\52586\.impeccable\bin\0.1.55\impeccable.exe` 0 B），按该 skill 回退口径改读项目文档与 `reference/craft-floor.md` / `colorize.md` / `mode-operate.md`。另用 S-003 Ponytail（只改样式与 `PLAYER_COLORS`，不动 JS 逻辑 / DOM）、S-001 i-have-adhd（回复结构）、S-006 Humanizer（去 AI 腔）。
- **改动**（`widgets\w-006-score-counter\design-score-counter.html`、`design-score-counter.md` 二 / 十八、`widget-score-counter.md` 十九）：`PLAYER_COLORS` 8 项新增 `bg1` / `bg2`，`buildCards()` 写 `--pc-bg1` / `--pc-bg2`；`.seat-card` 改彩色同色系渐变 + 同色系 2px 边框，删 `::after` 左条与 `backdrop-filter`；`body` 底 `#0a0d24 → #212121`（`theme-color` 同步）、`.table` 石墨半透明中性细边、`.corner-btn` / `.tool-btn` / `.setting` / `.score-step` / `.quick-btn` / `.snap` / `.ghost` 同步石墨 + 金；到分 `.reached` 改金边金底 + 轻金环呼吸；新增 `:focus-visible` 焦点环。八色：1 朱红 `#803638→#621b20` 边 `#f49190` 名 `#ffb1af`；2 湖蓝 `#305889→#163d6d` 边 `#7cb4fc` 名 `#9cdbff`；3 松绿 `#21693b→#004e22` 边 `#7fcc94` 名 `#9aecb0`；4 琥珀 `#5c4e00→#433400` 边 `#cbb957` 名 `#e8d25b`；5 鸢尾 `#634088→#49256b` 边 `#c39dee` 名 `#dabcff`；6 洋红 `#82366c→#641a51` 边 `#eb98cf` 名 `#ffb0f5`；7 青碧 `#056367→#00484d` 边 `#5dcbd1` 名 `#80ecf1`；8 橘橙 `#8b4d19→#6d3200` 边 `#f9a96f` 名 `#ffcf91`。
- **实测**：`.tmp\w006-color-audit.mjs`（CDP 无头 Chrome 真鼠标事件）本地两档 1440×900 / 1920×1080 各 195 项 **390/390 PASS**（`.tmp\w006-color-audit.out.json`），线上两档各 185 项 **370/370 PASS**（`.tmp\w006-color-online.out.json`），0 控制台报错 / 0 4xx/5xx / 0 加载失败。覆盖：相对回退版基线 `w006-base-a4f1898.html` 的元素总数 206 / 标签计数 / 全部 id / 全页文案 aria title placeholder / 设定面板文案 / 4 人与 8 人表、角键、卡片 rect 与 `--card-w` 逐项一致；8 色区分度（卡底 OKLab ΔE 最小 7.52、深端 7.42、5～8 与 1～4 交叉最小 7.70、名字 ΔE 最小 5.94）、对比度（墨色 ≥5.96、名字 ≥4.60、边框 ≥3.40）、无左竖条伪元素；快速连点 +40、刷新保留、锁定真拦截（加减 / 快捷键 / 键入 / 拖动 / 设定面板全不生效，刷新仍锁）、7/8 人切四档游戏 0 异常且不重排、拖动 10px 阈值、三款游戏口径回归、阈值 18 高亮、两档无重叠无出界。
- **提交 / 线上**：只 stage 3 个 w-006 文件（html + 两份 md），commit `cea0929b3c2f4cdc8ff18190e4ba1b6c5ad764f7`（父 `fc5c6e0`，3 files +130 −120），经本机代理 `127.0.0.1:7890` `git push origin main` 成功（`fc5c6e0..cea0929`）；Pages 00:59:46 首次更新（Last-Modified Thu, 24 Dec 2026 16:59:46 GMT；随后同仓其它会话推 3a8d90f / 1c81f59 触发二次部署，01:02:45 复测 Last-Modified 17:02:45 GMT，w-006 文件哈希不变）：线上 html 61,791 B / SHA256 `03267B2C60D137F13017AF9A7EEC28E78BF2473D6E924464CE774CA6290E781A` = 提交 blob `a44cfecaaa4bb5e777dccdc2c6eeaf1d1cdd7b68`；本地工作区 CRLF 63,397 B / SHA256 `0D98C6AABF71819473EBAB979F44A6C9C97501CA355B8562C583DB69C6CB224B`（换行差异，以提交 blob 为准）；`pwa\precache.js` 与 `ZHUOYOU_VERSION` 未动。
- **截图 / 对照**：`F:\ai\zhuoyou\.screenshots\w006-color-redo\`（本地两档 13×2 + `compare-4p-8p-colors.png`）、`F:\ai\zhuoyou\.screenshots\w006-color-redo-online\`（线上两档 13×2 + `compare-4p-8p-colors.png`）。
- **留痕**：本条、`pitfalls.md` PIT-0144、`F:\ai\zhuoyou\验收条件.md` ZY-138、`F:\ai\rule\踩坑归档.md` P-514、`F:\ai\rule\总验收条件.md` Z-085、`F:\ai\rule\偏好.md` U-291、`F:\ai\rule\WIKI.md` 2026-12-25 01:02 条；未获用户「验收通过」，不得写验收通过。

## 2026-12-25 00:59 W-004 宝可梦页视觉重做：bg.png 四色切图卡底 + 同色边框/方形加减键 + 装饰小件 + 去叠加框与毛玻璃 + 精灵球 saturate(0.9)（commit 3a8d90f，线上 38/38）

- **触发**：用户令六件事一起做——切 `ui\baokemeng\ui\bg.png`（698,051 B，2026-12-25 00:26，SHA256 `CAB5CCEBCFA8EFF5F448D94DF51298AD850B676F43ED98A47B64E2D177907E89`）红/蓝/黄/绿四色方块做玩家卡背景；玩家卡边框换对应颜色那套、卡底与边框同色系、跟加减键玩家色一致；加减键换 `图集3_image2` 方块底、底色跟玩家走、圆底不再用；用 `宝可梦UI图集切图_20261224` 装饰小件点缀桌面不堆满不挡控件；去掉 `.table` 半透明圆角叠加框直接露桌布，`.table` 与 `.seat-card` 的半透明渐变和 `backdrop-filter` 一并换切图边框方案；精灵球显示 `filter: saturate(0.9)` 不改 PNG。不许动文案 / 锚点 / 人数档位 / 计分规则 / 18 分口径 / 加减键尺寸与 aria-label / 球显示尺寸与位置，不新增按钮或 logo；只 stage 本次引用文件、禁 `git add -A`、`precache` 与 `ZHUOYOU_VERSION` 不动。
- **skill 与配色依据**：S-010 design-taste-frontend（Taste Skill 2.6）定方向——颜色取自材料（桌布中心采样 `#39515d`，bg.png 四色方块中心 红 `#b95e53` / 蓝 `#618da6` / 绿 `#82b7ad` / 黄 `#b98740`），像素风一套语言、装饰克制；S-011 impeccable（Operate + `reference/craft-floor.md`）定方法——去装饰毛玻璃与卡片左竖条、大字号 ≥3:1 校验（奶油字在绿底 2.10:1 / 黄底 2.96:1 不达标，改墨色 `#241a14`：红 3.88 / 蓝 4.76 / 绿 7.56 / 黄 5.36），保留 hover / active / dragging / 18 分状态；S-003 Ponytail 只改 CSS 与 6 张装饰 `<img>`、JS 逻辑与 DOM 结构未动；S-001 i-have-adhd 组织回复、S-006 Humanizer 去 AI 腔。`impeccable context` 引擎下载被网络重置未跑，按 skill 回退口径改读项目 `design-splendor-pokemon.md` 与 `reference/craft-floor.md`。
- **改动**（`widgets\w-004-splendor-pokemon\design-splendor-pokemon.html`、`design-splendor-pokemon.md` 十八、`widget-splendor-pokemon.md` v1.8）：新切图 `ui\baokemeng\宝可梦UI图集切图_20261225\bg_{红色,蓝色,绿色,黄色}卡片底.png`（bg.png 原像素 1:1，源图 SHA256 前后一致）；`.seat-card::after` 用 `border-image: var(--pc-bg) 38 fill / 20px / 0 stretch`，`.seat-card::before` 用 `图集4_image3` 同色方框（红12/蓝14/黄16/绿18）`30 / 14px`；`.score-step` 底图换 `图集3_image2` 同色方形按钮_A（红02/蓝01/绿03/黄04）+ `图集4_image3` 米白符号，删圆形规则；`.desk-deco` 六件装饰（图集5_1 05/19/22 + 图集6_2 16/10/13）只落四角；`.table` 删圆角/渐变/描边/阴影/`backdrop-filter`；18 分高亮改金环 + 外发光 + 边框提亮；`.ball-art img` filter 追加 `saturate(0.9)`。
- **实测**：`.tmp\w004-visual-verify.mjs` 本地两档 **40/40 PASS**（`.tmp\w004-visual-local.json`）、线上直连两档 **38/38 PASS**（`.tmp\w004-visual-online.json`）；覆盖叠加框/玻璃层移除、四色卡底与同色边框/方形按钮、21 项图片加载、装饰不压控件、20 张球图 filter 含 `saturate(0.9)`、与 fc5c6e0 基线相对几何 296 项 0 偏差、4 人布局无重叠无出界、单击球 / 双击球 / 加分 / 减分 / 18 分提示与不重播 / 面板开关 / 2·3·4 档位、文案锚点 aria 未动、0 报错 0 404；截图 `.screenshots\w004-visual\` / `w004-visual-online\` 各 8 张（整体 + 积分板 2x 特写 + 面板 + 18 分，两档）。
- **提交 / 线上**：只 stage 页面 + 18 张引用切图/装饰共 19 文件（禁 `git add -A`，`precache` / 版本号 / 文档未入提交），commit `3a8d90f5f043ba9fe8579e5a5894a26efbdf419c`（父 `cea0929`，19 files +81/−77，2026-12-25 00:59:02 +0800）；origin/main = 3a8d90f；`.tmp\w004-visual-pages-poll.py` 01:00:50 轮询 19 文件 200 且 SHA256 = 本地/提交（页面 66,729 B / SHA256 `39A4B554E38AB28A441F9B5C647CD7144D77467DDEC90A737D784E197BDFC86B`）。
- **留痕**：本条、`pitfalls.md` PIT-0145、`F:\ai\zhuoyou\验收条件.md` ZY-139、`F:\ai\rule\踩坑归档.md` P-515、`F:\ai\rule\总验收条件.md` Z-086、`F:\ai\rule\偏好.md` U-292、`F:\ai\rule\WIKI.md` 2026-12-25 01:05 条；未获用户「验收通过」，不得写验收通过。


## 2026-12-25 01:02 桌游启动页工作区换 `ui\启动页工作区背景.png`（砖墙）+ 9 张工具卡改图标同色系半透明单色底（commit 1c81f59，线上 32/32）

- **触发**（跨会话任务）：zhuoyou 启动页（桌游小工具首页）改造：① 白色工作区换成 `F:\ai\zhuoyou\ui\启动页工作区背景.png`（1,786,860 B，2026-12-25 00:46），只换白色区域、外面黄黑斜纹边框原样保留一个字不动；② 9 张工具卡去掉白底改半透明底，每张底色跟该工具图标同色系，观感参照宝可梦页半透明卡；③ 渐变最多两个颜色且全站统一——9 张要么全单色、要么全渐变，不许混；不许动卡片尺寸与位置、图标本身、工具名称文字、数量与顺序、外框图案；只 stage 页面与新引用图片，`pwa\precache.js` 与 `ZHUOYOU_VERSION` 不动；两档 1440×900 / 1920×1080 实测 + 线上直连实测截图。
- **skill 与配色依据**：S-010 design-taste-frontend（Taste Skill 2.6）定方向——颜色取自材料（底图 1331×878 采样：暗砖 `rgb(34,34,36)`、白砖缝最亮 `rgb(255,254,254)`、左下青绿泼点、右下橙泼点；主色取自底图暗砖），避开预设紫与霓虹、单一强调；S-011 impeccable（`reference/craft-floor.md`）定方法——正文对比度 ≥4.5:1、不用装饰性毛玻璃/发光、状态靠明暗不靠滤镜；S-003 Ponytail 限定最小改动面（只动 `design-shell.html` 的 CSS 若干区块 + 9 行 nth-child 底色，不动 DOM / JS / 其它文件）；S-001 i-have-adhd 管回复结构；S-006 Humanizer 去 AI 腔。`impeccable context` 引擎本机二进制 0 B 未运行，按该 skill 回退口径直接读项目文件与 `craft-floor.md`。
- **配色表（9 张全单色、无渐变、alpha 统一 .88）**：1 回合倒计时 蓝 `rgba(45,91,122,.88)`（图标主色 `#468CBD` hue 205° → 底色 205°）；2 随机起始玩家 红 `rgba(178,36,41,.88)`（`#BF272C` 358°）；3 掷骰子 琥珀 `rgba(107,82,20,.88)`（`#E4AE2A` 43°）；4 璀璨宝石宝可梦 青绿 `rgba(36,94,86,.88)`（`#41AB9C` 172°）；5 日麻牌局助手 绿 `rgba(60,94,53,.88)`（`#639B57` 109°）；6 计分器 紫 `rgba(102,73,133,.88)`（`#735396` 269°）；7 主持台 橙褐 `rgba(133,71,35,.88)`（`#C06732` 22°）；8 转指针 薄荷 `rgba(58,94,79,.88)`（`#7DCBAB` 155°）；9 说明书 蓝青 `rgba(21,93,135,.88)`（`#1D83BE` 202°）。底色色相与图标主色色相差 ≤ 2°；对纯白最坏情况（砖墙白缝）文字 `#FFF6E8` 理论对比度 ≥5.0，实际渲染最低 5.19。
- **改动**（`F:\ai\zhuoyou\design\design-shell.html` 工作区 11,022 B / 272 行，提交 blob 10,771 B / SHA256 `BAE4BDF055BE247A5775EA03A74E4F9D30F439C44A2064822BB561A4A078BF0A`；新增 `F:\ai\zhuoyou\ui\启动页工作区背景.png` 1,786,860 B / SHA256 `B04F5F64A62EF6E0C17DA8C421DBACCFB147CE06FE5367D34900D9D07CA8E528`）：
  1. `.app`：`background:#14161b url("../ui/启动页工作区背景.png") center/cover no-repeat; background-clip:padding-box`（只铺工作区 padding box，不渗到边框带）；`border` / `border-image` 原样未动。
  2. `.entry`：`background:#FFFFFF → transparent`，加 9 条 `.entry:nth-child(n)` 单色半透明底（上表）；`border-image` 黄框、`min-height:186px`、`padding:14px`、`gap:14px`、图标 68×68、名称字号/粗细未动。
  3. 文字：`.tpl` / `.hub-head span` / `.e-name` 由深墨 `#231E18` / `#2A2118` 改米白 `#FFF6E8` + `text-shadow:0 1px 2px rgba(0,0,0,.55)`；`.topbar` 底部分隔线 `#E9E1D3 → rgba(255,246,232,.18)`。
  4. 顶栏标题与「全部小工具」各加深色半透明标牌 `background:rgba(14,16,20,.72)`，`padding` 与负 `margin` 等量（4/10 与 3/9），外框占位不变、卡片位置逐像素未动。
- **实测**：`.tmp\zy-shell-verify.mjs`（CDP 无头 Chrome 真鼠标事件）本地两档 1440×900 / 1920×1080 各 16 项 **32/32 PASS**（`.tmp\zy-shell-verify-local.json`），线上直连两档 **32/32 PASS**（`.tmp\zy-shell-verify-online.json`），0 控制台报错 / 0 资源失败；覆盖底图 `启动页工作区背景.png` + `cover` + `padding-box`、外框 `边框1.png 96/30px` 未动、9 张卡名称/顺序/href/图标/尺寸位置与改前逐像素一致、9 张全单色半透明（`background-image:none`、alpha 全 0.88）、色相与图标同色系、9 张全可点（逐张真点中心跳到各自页）、两档无溢出无重叠。文字对比度 `.tmp\zy-shell-contrast-check.py`（隐藏文字后同位置像素 vs 文字色 `#FFF6E8`）两档一致：标题最低 8.54、小标题最低 7.87、9 张卡名最低 5.19（计分器）～最高 6.24（掷骰子）；hover 态卡 6 最低 5.06、卡 1 最低 5.18（`.tmp\zy-shell-hover.json`）。外框带改前改后逐像素 diff `.tmp\zy-shell-framediff.py` / `framediff2.py`：边框带 97,340 像素中 5,057 处有差，全部落在边框图透明外角（离内缘 28–30px）与内缘 1–2px 半透明像素，黄黑斜纹 0 差异；外框外 40px 环 0 差异。
- **提交 / 线上**：只 stage 2 个文件（`design/design-shell.html` + `ui/启动页工作区背景.png`，禁 `git add -A`），commit `1c81f59be75f5e92c5e537089eae623c989bac15`（父 `3a8d90f`，2026-12-25 01:01:37 +0800，2 files +25 −7），经代理 `127.0.0.1:7890` push main `3a8d90f..1c81f59`；Pages 01:02:54 轮询两文件 200 且 SHA256 = 提交 blob（html 10,771 B / `BAE4BDF055BE…`，图 1,786,860 B / `B04F5F64A62E…`）；`pwa\precache.js` 与 `ZHUOYOU_VERSION` 未动。截图 `.screenshots\zy-shell-verify\` 与 `zy-shell-verify-online\`（整页 `full_{1440x900,1920x1080}.png`、特写 `cards_row1/row2/card1/topbar_*`、隐藏文字底图 `bgonly_*`）、改前对照 `.screenshots\zy-shell-before-local\`。
- **留痕**：本条、`pitfalls.md` PIT-0146 / PIT-0147、`F:\ai\zhuoyou\验收条件.md` ZY-140、`F:\ai\rule\踩坑归档.md` P-516 / P-517、`F:\ai\rule\总验收条件.md` Z-087、`F:\ai\rule\偏好.md` U-293、`F:\ai\rule\WIKI.md` 2026-12-25 01:09 条、`F:\ai\rule\Skill登记表.md` 六。未获用户「验收通过」，只写助手自检。


## 2026-12-25 01:19 W-004 宝可梦页球图成像参数三条：去 blur + 常态 brightness(1.04) + 悬停改叠加 +8.16%（commit 49c1442，线上 27/27）

- **改动**（`F:\ai\zhuoyou\widgets\w-004-splendor-pokemon\design-splendor-pokemon.html`，改前 66,729 B / SHA256 `39A4B554E38AB28A441F9B5C647CD7144D77467DDEC90A737D784E197BDFC86B` → 改后 66,714 B / SHA256 `F35937E1FE78D99038FF68F34EC4FC37CF597ACC38AFBE801EDB62747AB69471`，1 file +4 −4）：
  1. `.ball-art img` filter 最前加 `brightness(1.04)`（常态 +4%，在 `var(--ball-img-filter)` 与 `saturate(0.9)` 之前，drop-shadow 不受亮度影响）。
  2. `.ball-art:hover{filter:brightness(1.08)}` → `brightness(1.04)`（悬停 × 常态 = 1.0816，约 +8.16%）。
  3. `numStyle.imgBlur: 1.5 → 0`；`initNumStyle()` 读档 `numOr(saved.imgBlur, 1.5, 0, 6)` → `numStyle.imgBlur = 0`（旧存档也带不回 blur）。
- **实测**：`.tmp\w004-ballimg-verify.mjs`（CDP 无头 Chrome 真鼠标悬停）本地两档 1440×900 / 1920×1080 **33/33 PASS**（`.tmp\w004-ballimg-local.json`），线上直连两档 **27/27 PASS**（`.tmp\w004-ballimg-online.json`），0 控制台报错 / 0 异常 / 0 失败请求；断言含 20 张球图计算 filter 无 `blur(`、常态含 `brightness(1.04)` + `saturate(0.9)` + `drop-shadow(rgb(86, 96, 112) 0px 4px 9px)`、与 `git show HEAD:` 基线「只多 brightness(1.04) 与少 blur(1.5px)」逐字一致、`opacity 0.74` / `mix-blend-mode overlay` 未变、球图与 `.ball-art` 显示矩形与改前 0 偏差、悬停 `.ball-art` 计算 filter = `brightness(1.04)`、移开回 `none`。
- **提交 / 线上**：只 stage 1 个文件（`design-splendor-pokemon.html`，禁 `git add -A`；他人未提交的 W-004 两份 md、W-006、启动页、wiki、验收条件未入提交），commit `49c1442d5ff0c691adfc96c1c7067bb2c6036066`（父 `1c81f59`，2026-12-25 01:11:09 +0800，1 file +4 −4）；`git push origin main` 第 2 次成功 `1c81f59..49c1442`；`.tmp\w004-ballimg-pages-poll.py` 01:18:46 ALL MATCH（200，66,714 B / SHA256 `F35937E1FE78D990…`）；线上直连实测并截图 `.screenshots\w004-ballimg-online\`（`default_{1440x900,1920x1080}.png`、`hover_*`、`default_card_*`、`hover_card_*`），本地 `.screenshots\w004-ballimg\`。`pwa\precache.js` 与 `ZHUOYOU_VERSION` 未动。
- **留痕**：本条、`design-splendor-pokemon.md` 十九、`widget-splendor-pokemon.md`、`F:\ai\zhuoyou\验收条件.md` ZY-141、`pitfalls.md` PIT-0148、`F:\ai\rule\踩坑归档.md` P-518、`F:\ai\rule\总验收条件.md` Z-088、`F:\ai\rule\偏好.md` 2026-12-25 01:19 条、`F:\ai\rule\WIKI.md` 2026-12-25 01:19 条。未获用户「验收通过」，只写助手自检。

## 2026-12-25 01:27 启动页九张工具卡底再透 10%（alpha .88→.79）+ 双色半透明渐变（起点各自图标主色、终点九张统一全站墨色 #291d17）（commit 5d49c1b，线上 36/36）

- **改动**（`F:\ai\zhuoyou\design\design-shell.html`，改前 1c81f59 blob 10,771 B / SHA256 `BAE4BDF055BE247A5775EA03A74E4F9D30F439C44A2064822BB561A4A078BF0A` → 改后工作区 11,474 B / 272 行 / SHA256 `F3058E8E9013D929FDBF9B49F7554E76874373B2435D1E2D359921CC34D854C2`、提交 blob 11,223 B / SHA256 `69AF5F161850540E0AB3917471265A32FA1707D1DDAA271107F8E9B7D8811163`，1 file +10 −10）：
  1. 9 条 `.entry:nth-child(n)` 底色由单色 `rgba(C,.88)` 改为双色渐变 `linear-gradient(180deg,rgba(C,.79),rgba(41,29,23,.79))`（最多两色；起点 RGB 不变，仍为各自图标主色；终点九张统一 `rgba(41,29,23,.79)` = 全站墨色 `#291d17`，即 `:root --ink`；两停点 alpha 统一 0.79，比 .88 再透 10%）。
  2. 渐变方向 180deg（上端各自图标色 → 下端深墨色），卡名落在下端深色端；其余 CSS / DOM / 文案 / 图标 / 外框 / 顶栏标牌一字未动。
- **配色依据**：S-010 design-taste-frontend——颜色取自材料与全站既有色，不另造第二套色、不加第三色、避开预设紫与霓虹；S-011 impeccable（`reference/craft-floor.md`）——正文对比度 ≥4.5:1、卡名压在深色端保最坏情况、零装饰发光 / 毛玻璃；`impeccable context` 本机引擎命令超时未返回，按回退口径直接读项目文件与 `craft-floor.md`。终点色选 `#291d17` 即 U-232 中明度暖纸基线的 `--ink` 主文字色，一个颜色贯穿全站。
- **实测**：`.tmp\zy-shell2-verify.mjs`（CDP 无头 Chrome 真鼠标点击）本地两档 1440×900 / 1920×1080 **36/36 PASS**（`.tmp\zy-shell2-verify-local.json`），线上直连两档 **36/36 PASS**（`.tmp\zy-shell2-verify-online.json`），0 控制台报错 / 0 资源失败；断言含 9 张卡 `background-image` 全为双色 `linear-gradient`（恰好两个颜色、无第三色）、起点 RGB 逐张 = 改前图标主色、终点九张完全相同 = `rgba(41, 29, 23, 0.79)`、两停点 alpha 全 0.79、卡片位置尺寸 / 名称字形矩形 / 图标矩形与 1c81f59 基线 geo 逐项 <0.05px、9 张真点中心全部跳转到各自页面、两档无溢出无重叠。对比度 `.tmp\zy-shell2-contrast.py`（隐藏文字后同位置像素 vs `#FFF6E8`）本地 / 线上、两档一致：9 张卡名逐张最低 **6.62**（计分器）～最高 **9.37**（掷骰子），标题最低 8.54、小标题最低 7.87；hover 态卡 6 最低 6.64、卡 1 最低 7.24、卡 8 最低 7.04（`.tmp\zy-shell2-hover.json`）。白砖缝纯白 `#ffffff` 最坏情况理论核算 `.tmp\zy-shell2-theory.py`：卡名矩形顶端（start 权重最大 t=0.690）最低 6.30（转指针）～6.55（随机起始玩家），全部 ≥4.5。改前 / 改后整页截图逐像素 diff `.tmp\zy-shell2-diff.py`：两档在 9 张卡矩形之外 **0 差异**（外框黄黑斜纹、顶栏两块标牌、底图、页面四周全部逐像素一致），差异只落在卡内区（9 张卡底变化）与卡边框图半透明处透出的卡底。
- **提交 / 线上**：只 stage 1 个文件（`design/design-shell.html`，禁 `git add -A`；他人未提交改动未入提交），commit `5d49c1b43a407e048c02008f4f484c8a68639cb0`（父 `49c1442`，2026-12-25 01:23:45 +0800，1 file +10 −10），经代理 `127.0.0.1:7890` push main `49c1442..5d49c1b`；`.tmp\zy-shell2-pages-poll.py` 01:24:48 ALL_UPDATED（200，11,223 B / SHA256 `69AF5F161850540E0AB3917471265A32FA1707D1DDAA271107F8E9B7D8811163` = 提交 blob），01:27:03 curl 直连复核 200 / 11,223 B / 同哈希；线上直连实测并截图 `.screenshots\zy-shell2-verify-online\`（整页 `full_{1440x900,1920x1080}.png`、第一排特写 `cards_row1_*`、第二排 `cards_row2_*`、`card1_*`、`topbar_*`、隐藏文字底图 `bgonly_*`），本地同组在 `.screenshots\zy-shell2-verify\`。`pwa\precache.js` 与 `ZHUOYOU_VERSION` 未动。
- **留痕**：本条、`design-shell.md` 七、`F:\ai\zhuoyou\验收条件.md` ZY-142、`pitfalls.md` PIT-0149、`F:\ai\rule\踩坑归档.md` P-519、`F:\ai\rule\总验收条件.md` Z-089、`F:\ai\rule\偏好.md` U-294、`F:\ai\rule\WIKI.md` 2026-12-25 01:27 条、`F:\ai\rule\Skill登记表.md` 六。未获用户「验收通过」，只写助手自检。

## 2026-12-25 01:53 W-009 说明书详情区「官方说明书」入口按钮换顶栏/查看器同一套深褐金皮肤（commit acccf9c，线上 34/34）

- **改动**（`F:\ai\zhuoyou\widgets\w-009-manual\design-manual.html`，改前 61,341 B / SHA256 `251D0C958CAECA65CAACFD5DE5F05EE48EAA19BA01AC940761D82D452118B8F7` → 改后 61,521 B / 1,489 行 / SHA256 `44CD39BEF074B7307793F54781A8F38AD437617C785DAADA41EC1280CBB4826C`，1 file +7 −2）：只在既有皮肤块 L411–L456 的常态 / 悬停 / 按下 / 焦点 / 禁用五组选择器各加 `.refs .refbtn`（禁用与查看器 `.btn:disabled` 同口径 `.42 / not-allowed / dashed / 无阴影`），注释同步补「详情区『官方说明书』入口」；DOM / 文案 / 图标 / JS / 数据 / 其它样式未动，未新增图片素材。
- **实测**：`.tmp\w009-refbtn-verify.mjs` 改前 / 改后 / 线上三跑（CDP 无头 Chrome 真鼠标，1440×900 / 1920×1080），`.tmp\w009-refbtn-compare.mjs` 本地 **34/34 PASS**（`.tmp\w009-refbtn-compare-local.log`）、线上 **34/34 PASS**（`.tmp\w009-refbtn-compare-online.log`）：可用态 109.5×32 位置 (126,285)/(366,332.42)、禁用态 157.91×32、图标 17×17、资料行与标签矩形、字体 / 内边距 / 圆角 / 间距与改前 0 偏差；文案 / title / 禁用态一致；真点开查看器 1/12 → 2/12、Esc 关闭、禁用态不触发与改前一致；计算皮肤与 `#btnNewGame` 常态 / 悬停逐字相同，焦点 2px 金环；0 404 / 0 失败 / 0 报错 / 0 破图、无溢出；整页截图 diff `.tmp\w009-refbtn-diff.py` 两档差异只在按钮外扩 28px 内（4,736 / 4,729 像素，框外 0）。
- **提交 / 线上**：只 stage `design-manual.html` 1 个文件（禁 `git add -A`；他人未提交改动未入提交），commit `acccf9cc9d7d9c935ab5fb67f68976b2394acc8f`（父 `4163c3d`，2026-12-25 01:50:27 +0800，1 file +7 −2），经代理 `127.0.0.1:7890` push main `4163c3d..acccf9c`；`.tmp\w009-refbtn-pages-poll.py` 01:51:32 ALL_UPDATED（200，61,521 B / SHA256 `44CD39BEF074B7307793F54781A8F38AD437617C785DAADA41EC1280CBB4826C` = 提交 blob）；线上直连实测并截图 `.screenshots\w009-refbtn-online\`，本地 `.screenshots\w009-refbtn-before\` / `w009-refbtn-after\`。`pwa\precache.js` 仍 `self.ZHUOYOU_VERSION = '20261224-04'`，未动。
- **留痕**：本条、`widget-manual.md` 14.8、`F:\ai\zhuoyou\验收条件.md` ZY-143、`pitfalls.md` PIT-0150、`F:\ai\rule\踩坑归档.md` P-520、`F:\ai\rule\总验收条件.md` Z-090、`F:\ai\rule\偏好.md` 2026-12-25 01:53 条、`F:\ai\rule\WIKI.md` 2026-12-25 01:53 条、`F:\ai\rule\Skill登记表.md` 六。未获用户「验收通过」，只写助手自检。

## 2026-12-25 01:58 W-006 计分器换 1ui_12_frame_blue.png 九宫格边框 + 全页直角 + 卡底玩家色半透明（commit 4163c3d，线上 114/114 + 56/56）

- **改动**（`F:\ai\zhuoyou\widgets\w-006-score-counter\design-score-counter.html`，改前 blob 61,791 B / 改后提交 blob 61,191 B / SHA256 `8507EF9D1C33EB27D9722ABB5DBA4816ADB037AD753DDE9F70C3748DA5938122`，1 file +84 −83）：
  1. 九宫格边框：源图 `ui\sliced\1ui\1ui_12_frame_blue.png` 380×241，实测内窗 x38..340 / y42..197、外框厚 35~37px → `slice 43`（四边同值、四角 43×43 等比不拉伸、边条 stretch）；`.seat-card::before` 挂 `43 / var(--frame-w) / 0 stretch`（`--frame-w = 0.032×卡宽`），`.setting` 12px，`.corner-btn` 8px（≤900 7px、≤640 6px），同一套。
  2. 全页直角：`.table` / `.seat-card` / `.setting` / `.corner-btn` / `.tool-btn` / `.score-step` / `.quick-btn` / 面板内控件圆角全 0；`.table` 1px 边框改 `1px solid transparent` 占位（锚点 0 偏差）；全页无 clip-path；仅 p-dot / snap / ghost 圆点保留 50%。
  3. 卡底半透明：8 色深色 `rgba` 按正文对比度 10:1 逐色解出 alpha .55~.71；名字 = 原名字色提亮 20% 白；到分高亮改金层 .14 + 金环 + 框提亮。
- **实测**：本地两档 **126/126 PASS**、线上直连两档 **114/114 PASS**（`.tmp\w006-frame\audit.out.json` / `audit-online.out.json`）；对比度与角块比对 `.tmp\w006-frame\postcheck.py` 本地 / 线上各 **56/56 PASS**：名字中位底最低 7.04 / 最亮底像素 5.95，正文最低 9.43 / 8.09，面板标题 12.4 / 正文 9.59；原生 1:1 四角块 100% 逐像素一致；DOM 170 元素 / 文案 / 4 人与 8 人锚点与 cea0929 逐项一致；锁定 / 刷新 / 点击 / 8 人布局全过。
- **提交 / 线上**：只 stage 1 个文件，commit `4163c3d7aa290d2bc53a663b6dd6522b9c2df1e9`（2026-12-25 01:46:07 +0800），push `5d49c1b..4163c3d`；`.tmp\w006-frame\blob_check.py` 实测线上 200 / 61,191 B / SHA256 = 提交 blob；线上直连截图 `.screenshots\w006-frame-redo-online\`。`precache` 与 `ZHUOYOU_VERSION` 未动。
- **留痕**：本条、`design-score-counter.md` 十九、`widget-score-counter.md` v1.8、`F:\ai\zhuoyou\验收条件.md` ZY-144、`pitfalls.md` PIT-0151、`F:\ai\rule\踩坑归档.md` P-521、`F:\ai\rule\总验收条件.md` Z-091、`F:\ai\rule\偏好.md` 2026-12-25 01:58 条、`F:\ai\rule\WIKI.md` 同条。未获用户「验收通过」，只写助手自检。

## 2026-12-25 02:04 W-004 宝可梦页三处修：加减键符号居中 + 悬停去圆角叠加框 + 玩家名/设定面板配色（commit 9aefe1b，本地 77/77 + 线上 69/69）

- **改动**（`F:\ai\zhuoyou\widgets\w-004-splendor-pokemon\design-splendor-pokemon.html`，1 file +20 −17，67,463 B / SHA256 `318CF27F2EBDA227C5F78A37AA92F1015DA7FE06FBAE15FFB4A755B5400F3600`）：
  1. 加减键：`.score-step` 背景长属性化并补 `background-color:transparent`；四色按 `alpha≥250` 主体包围盒加 `--sym-dx/--sym-dy` 把米白符号墨迹中心对齐按钮主体中心（改前偏右约 0.9px / 偏下 2.0~2.4px；改后实测 1440 最大 0.25/0.417px、1920 最大 0.667/0.833px）。
  2. 悬停：`.seat-card` `border-radius:0`、删 hover `box-shadow`；卡与 `::before`/`::after` 悬停前后 computed 无圆角/无叠加背景；按钮 `brightness(1.08)` 与球 `brightness(1.04)` 悬停保留。
  3. 名字与面板：`.p-name` 按 `data-pid` 取卡底同色相深色墨 `#0c0101/#0d181e/#142e29/#1e1406`（实心字形最低对比 4.63/4.92/6.42/5.63，OKLCH 色相差 3.6/5.2/1.3/1.2°）；卡底九宫格 slice 38→42 去名字区暗边；`.num-style` 直角实色 `#282f48`（取自九宫格边框深蓝描边）、1px 同色占位边、删毛玻璃，面板 rect 与改前一致，内文对比 5.63~9.40。
- **实测**：本地两档 **77/77 PASS**、线上直连两档 **69/69 PASS**（`.tmp\w004-r9-local.json` / `w004-r9-online.json`）；文案/锚点/球图/桌布/卡与面板几何与 HEAD 基线一致；2/3/4 人（本页上限 4 人，无 8 人档）无重叠无出界；计分与 18 分高亮正常；0 报错。截图 `.screenshots\w004-r9\` 与 `w004-r9-online\`。
- **提交 / 线上**：只 stage 页面 1 文件，commit `9aefe1b0e91016cf0644dfd693c9592e0273cd2b`（父 `bf940b9`，2026-12-25 02:04:06 +0800），push `bf940b9..9aefe1b`；`.tmp\w004-r9-pages-poll.py` 02:05:12 实测线上 67,463 B / SHA256 = 提交 blob；线上直连实测并截图。`precache` 与 `ZHUOYOU_VERSION` 未动。
- **留痕**：本条、`design-splendor-pokemon.md` 二十、`widget-splendor-pokemon.md` 同条、`F:\ai\zhuoyou\验收条件.md` ZY-145、`pitfalls.md` PIT-0152、`F:\ai\rule\踩坑归档.md` P-522、`F:\ai\rule\总验收条件.md` Z-092、`F:\ai\rule\偏好.md` 2026-12-25 02:05 条、`F:\ai\rule\WIKI.md` 同条。未获用户「验收通过」，只写助手自检。


## 2026-12-25 02:56 W-004 宝可梦页 .table 半透明底色层加回（commit 274b9d1，本地 105/105 + 线上 81/81）

- **改动**（`F:\ai\zhuoyou\widgets\w-004-splendor-pokemon\design-splendor-pokemon.html`，1 file +7 −0，67,882 B / SHA256 `F011EFA2AB82C0FF1818D5CFD6B581E05D56EC7E424E5B6EABF124D2151EDB0E`）：只在 `.table` 内加 `border-radius:0`、`background:rgba(19,41,54,.6)`、`box-shadow`（`0 34px 80px -32px rgba(3,15,22,.9), inset 0 0 0 1px rgba(169,186,197,.22), inset 0 1px 0 rgba(169,186,197,.08)`），描边 / 投影走 box-shadow 不占布局，无 `backdrop-filter` / `clip-path`；配色取自桌布底图 `ui\baokemeng\桌布.png` 中央区中位色 `#374e5c`（OKLCH 0.411 / 0.037 / 235.6°），同色相压深 ΔL=-0.14 得 `#132936`，单色贯穿。玩家卡与卡内文字 / 尺寸 / 位置 / 配色、桌布底图、锚点、文案、加减键、球图参数、设定面板配色一行未动。
- **实测**：`.tmp\w004-r10-verify.mjs` + `.tmp\w004-r10-pixels.py` 本地两档 **105/105 PASS**、线上直连两档 **81/81 PASS**：`.table` computed `rgba(19, 41, 54, 0.6)` / `background-image:none` / `border-radius:0px` / `clip-path:none` / `backdrop-filter:none` / `border-width:0px` / box-shadow 三项；`.table` rect 与 `9aefe1b` 0 偏差；玩家卡与卡内文字 / 加减键 / 球计算样式与几何与 `9aefe1b` 逐项一致；2/3/4 人无重叠无出界；玩家名实心字形最低对比 4.63 / 4.92 / 6.42 / 5.63（改前改后一致、字形像素数一致），中央标题实心字形实际渲染最低 7.17 / 7.16（改前 5.11 / 5.12）；12 个桌面点实测 = 0.6×面板色 + 0.4×改前像素（偏差 ≤1.2），左上角 3px 已是叠加色，跨点色差 0.4×改前；0 报错。截图 `.screenshots\w004-r10\` 与 `w004-r10-online\`（默认 / 四卡特写 / 悬停 / 设定面板，两档）。
- **提交 / 线上**：只 stage 页面 1 文件，commit `274b9d157e92a28d949d108ac0d535bac256af9a`（父 `9aefe1b`，2026-12-25 02:52:04 +0800，1 file +7 −0），经代理 `127.0.0.1:7890` push `9aefe1b..274b9d1`；`.tmp\w004-r10-pages-poll.py` 02:53:43 实测线上 67,882 B / SHA256 = 提交 blob；`precache` 仍 `20261224-04` / 26,824 B 未动。
- **留痕**：本条、`design-splendor-pokemon.md` 二十一、`widget-splendor-pokemon.md` 同条、`F:\ai\zhuoyou\验收条件.md` ZY-146、`pitfalls.md` PIT-0153、`F:\ai\rule\踩坑归档.md` P-523、`F:\ai\rule\总验收条件.md` Z-093、`F:\ai\rule\偏好.md` 2026-12-25 02:56 条、`F:\ai\rule\WIKI.md` 同条。未获用户「验收通过」，只写助手自检。


## 2026-12-25 03:27 W-009 官方说明书 13 款外文规则书汉化 + 压图（commit dd3385a、9fe6971，线上 211/211 200）

- **范围**：`atonement / azul / burgundy / carcassonne / crown / davinci / flip7 / lasvegas / loveletter / ninja / niutou / quest / riichi` 共 13 款 186 页外文官方说明书，用 `F:\ai\boardgame-translator` 的 `translate_pdf`（pdf2zh + DeepSeek 保排版）翻成中文并重新上传；`inca`（8 页）与 `splendor-pokemon`（3 页）原本已是中文实拍图，未动；未碰其它项目目录。
- **现有约定**：图放 `widgets/w-009-manual/official/<id>/pNN.jpg`，`data/manuals-data.js` 的 `official.images` 显式列路径；本次保持 `.jpg` 与既有路径（不换 webp/png，不动 `pwa/precache.js` / `ZHUOYOU_VERSION`，U-277）；仅 flip7 页数 2→12，同步更新 `official.images` 为 p01..p12。
- **翻译处理**：默认模式逐页审计后，对 DocLayout 误判 figure/table 的页面用 `_probe\manual_cn\translate_manual.py` 的 `blocks`（PyMuPDF 文本行按字号/列分组 + 面积大到小画框 + x1 内收 2.2pt + skip_map 保留 15 分装饰图）或 `relabel` 逐页混用：atonement/quest/niutou/loveletter/riichi 整本 blocks；carcassonne p4 用 blocks、其余默认；flip7 拆 12 页（p1 relabel、p2/p3 blocks+skip、p4-8 relabel、p9 blocks+skip、p10 跨页 blocks+skip、p11 默认、p12 封底默认）。
- **压图数字**：全部 JPEG（非 PNG），长边 900px / quality 64 optimize；crown 卡图密集再压一档 850px / quality 60。13 款：186→198 页，30,308,504 B → 15,307,585 B（50.5%）；全站 official：32,422,097 B → 17,421,178 B（53.7%，省 15,000,919 B）；209 个文件全 JPEG、0 PNG。逐本：atonement 33.2%、azul 61.8%、burgundy 37.6%、carcassonne 33.1%、crown 80.8%、davinci 66.4%、flip7 836.3%（2→12 页，单页 89.9KB）、lasvegas 32.8%、loveletter 41.3%、ninja 65.8%、niutou 53.2%、quest 36.9%、riichi 38.1%。
- **自测 / 线上**：本地浏览器 riichi 1/46→2/46 + 150% 缩放中文清晰、flip7 1/12→12/12 无破图；线上直连 riichi 1/46→2/46、flip7 1/12→10/12→12/12、crown 1/32→2/32 中文可读；线上 211 URL 全 200、198 图字节与本地逐一一致（首轮 quest/p10 瞬时 503，重试 200 字节一致）；截图 `F:\ai\boardgame-translator\screenshots\`（11 张）。commit `dd3385a`（199 files）与 `9fe6971`（crown 32 图）均只 stage 本次文件（临时 `GIT_INDEX_FILE`，禁 git add -A），push main；Pages 03:14:59 / 03:23:37 实测更新。
- **留痕**：本条、`验收条件.md` ZY-147、`wiki_桌游\pitfalls.md` PIT-0154、`widget-manual.md` 十四之九、`F:\ai\rule\WIKI.md` 03:27 条、`F:\ai\rule\踩坑归档.md` P-524、`F:\ai\rule\偏好.md` U-295、`F:\ai\rule\总验收条件.md` Z-094、`F:\ai\rule\Skill登记表.md` 六。未获用户「验收通过」，只写助手自检。

## 2026-12-25 03:46 PWA 第一版预缓存更新（commit f86a9c4 · precache 20261225-01，737 条 / 102.17 MB）

- **触发**：用户令做第一版 PWA 更新：`ZHUOYOU_VERSION` 换新版本号并按 `.tmp\gen-precache.mjs` 重生成清单，覆盖本轮新增/改过的资源（`ui\baokemeng\` 桌布与切图、`ui\计分器背景.png`、`ui\启动页工作区背景.png`、`assets\splendor-pokemon\ball-*.png`、`widgets\w-009-manual\official\` 官方图、`widgets\w-009-manual\shuoming\` 实拍图、改过的页面 HTML/JS/CSS）；清掉已删文件旧条目；实测清单条目/体积/0 404/SW 注册/断网关键页；只 stage pwa 相关与必要产物、禁 `git add -A`；不改页面样式与业务逻辑。
- **生成器改动**：`.tmp\gen-precache.mjs` 增 `files.add('ui/baokemeng/桌布.png')`、`addDir('ui/baokemeng/宝可梦UI图集切图_20261224', png 且排除 对照图_*)`、`addDir('ui/baokemeng/宝可梦UI图集切图_20261225', png)`、`addDir('widgets/w-009-manual/shuoming', jpg/png/webp)`；其余沿用原扫描逻辑（12 个页面 + 页面/JS 引用切图音频 + official 由 `manuals-data.js` 引用自动入列）。
- **版本与清单**：`pwa/precache.js` `ZHUOYOU_VERSION` `20261224-04` → `20261225-01`；清单 535 → 737 条（+202 / −0，0 条已删文件残留）；逐条实测 737/737 路径存在（本地 0 缺失、线上 0 404）。新增 202 条：`ui/baokemeng/` 桌布 1 + 两批图集切图 166 + 音效 3、`ui/启动页工作区背景.png` 1、`ui/计分器背景.png` 1、`official` 18（inca 8 + flip7 10）、`shuoming` 12；`assets/splendor-pokemon/ball-*.png` 6 条原已在清单内。`pwa/precache.js` 42,668 B / SHA256 `05840C400E1853BDE69D208D82D24D5FED0D2EDC11E64EA2AFEAF79C70CF8E96`。
- **体积**：清单 737 条按 git HEAD blob 合计 107,129,828 B（102.17 MB，与线上逐条实拉合计一致）；本地磁盘合计 107,139,860 B（差 10,032 B 为工作区 CRLF）；生成器口径（不含 precache.js 自身 42,668 B）107,097,192 B。
- **提交 / 入库**：只 stage `pwa/precache.js` + 122 张此前未入库的宝可梦图集切图 + 12 张 `shuoming` 实拍图（共 135 files），commit `f86a9c4922481dd96fbdde7821bde4019e3e057a`（父 `e4c8690`，2026-12-25 03:31:49 +0800，135 files changed +203 −1）；`对照图_*` 6 张与 `切图说明.txt`、PSD/QQ 截图/宝可梦球源图未入库未入清单；他人未提交的 `widgets/w-007-host-podium/design-host-podium.html`（mtime 2026-12-24 23:08:50）未入提交。经代理 `127.0.0.1:7890` push `e4c8690..f86a9c4`。
- **线上实测**：Pages 03:39:08 实测 `pwa/precache.js` 版本 `20261225-01`、SHA256 与本地一致；`.tmp\pwa-online-20261225-check.mjs` 逐条拉线上清单 737/737 200、0 404、合计 107,129,828 B（26.9 s）；`.tmp\pwa-online-20261225.mjs`（无头 Chrome + 代理，页面与 SW 目标同时置离线）**127/127 PASS**：SW 注册激活、controller=true、缓存名 `zhuoyou-pwa-20261225-01`、缓存 737 条、10 项关键新增资源全在缓存、断网探测 504、11 页 × 两档视口（1440×900 / 1920×1080）全部 `fromServiceWorker` 供页、0 报错、0 失败请求、0 破图；截图 33 张（联网态 11 + 断网态 22）在 `F:\ai\zhuoyou\.screenshots\pwa-online-offline-20261225\`。
- **留痕**：本条、`F:\ai\zhuoyou\验收条件.md` ZY-148、`F:\ai\zhuoyou\wiki_桌游\pitfalls.md` PIT-0155、`F:\ai\rule\踩坑归档.md` P-525、`F:\ai\rule\总验收条件.md` Z-095、`F:\ai\rule\WIKI.md` 2026-12-25 03:50 条、`F:\ai\rule\偏好.md` 2026-12-25 03:50 条。未获用户「验收通过」，只写助手自检。


## 2026-12-26 19:43 W-006 计分器：锁定键只锁卡片位置 + 拉斯维加斯快捷加分 +3万/+4万/+5万/+7万/+9万（commit 2f56b20，本地 230/230 + 线上 218/218）

- **触发**：跨会话任务（用户口径）：① 锁定按钮锁错对象——没让锁数字按钮，锁定后分数加减与快捷加分必须照常可用，只锁会挪位置或重排的东西（拖动座位、切人数、切游戏、步长 / 阈值这类设定）；② 拉斯维加斯也要有另外两个游戏下面那种快捷加分按钮，一排按 `+3万 / +4万 / +5万 / +7万 / +9万` 来做；其余三款游戏计分规则、上限 999999、既有文案、锚点、尺寸配色不动；改完 commit、push main、线上实测并截图，不带入别的会话未提交改动；按规矩真正加载并使用 S-010 design-taste-frontend 与 S-011 impeccable。
- **改动**（`F:\ai\zhuoyou\widgets\w-006-score-counter\design-score-counter.html`，1 file +24 −31；提交 blob 61,878 B / blob `227971d950c3796935cb6bf6a2f2903d8aea0ebf`；工作区 63,476 B / 1,487 行 / SHA256 `0C3D32F1038E237EF08E9CC4807346D16C979BE97B397DB4E4BB981338B85881`）：
  1. 锁定语义：`applyLockStateUI()` 去掉 `.score` 的 `readOnly` 与 `.score-step` / `.quick-btn` 的 `disabled`；`setScore()`、加减键、分数输入 / 失焦、快捷按钮点击去掉 `locked` 拦截；拖动（`onDown` / `onUp` / `placeSeat`）与设定（人数 / 游戏 / 步长 / 阈值）继续真拦截且控件 `disabled`。锁定键 `title` / `aria-label` 改「锁定卡片位置（加减分照常可用）」/「锁定卡片位置（防止拖动和重排）」。
  2. 拉斯维加斯快捷行：`GAMES.lasvegas.quick` 5 档 `pts 30000/40000/50000/70000/90000`、`label +3万/+4万/+5万/+7万/+9万`；`renderQuickRow()` 支持 `label`；桌面 5 列一排，`≤700px` 窄卡 3+2 两行（字号 / 高度按卡宽收口，不溢出）；规则文案、步长 10000、上限 999999、花砖 / 卡卡颂均未动。
- **实测**：`.tmp\w006-lock-vegas\audit.mjs` 本地 **230/230 PASS**（1440×900 102、1920×1080 102、844×390 13、390×844 13），线上直连 **218/218 PASS**（96/96、96/96、13/13、13/13），0 控制台报错 / 0 网络失败。覆盖：锁定后 +/−、直接输入、快捷加分照常；锁定后拖座位不动、人数 / 游戏 / 步长 / 阈值被拦、刷新仍锁定且分数保留；解锁后拖动与设定恢复；拉斯维加斯 5 键文案 / 点数 / 同一行 / 不溢出 / 连点 280000 / +− 10000 / 锁定态照常 / 999000+9万 封顶 999999 / 刷新保留 / 8 人布局；花砖 3 键与卡卡颂 4 键回归；初始 DOM 元素数 170、id、可见文案、placeholder 与改前一致，aria/title 仅锁定键 1 处按新口径更新。844×390 与既有花砖 / 卡卡颂同卡高（133px，右上角 7.3×13.8px 交叠为改前既有现象）；390×844 无交叠。
- **提交 / 线上**：只 stage `design-score-counter.html` 1 个文件，commit `2f56b20`（2026-12-26 19:36:13 +0800，父 `523364c`，1 file +24 −31），push `523364c..2f56b20`（代理 7890 不可达，改直连 push）；Pages 实测线上 61,878 B、blob `227971d950c3796935cb6bf6a2f2903d8aea0ebf` = 提交 blob；线上直连实测并截图。`pwa\precache.js` 与 `ZHUOYOU_VERSION` 未动（U-277）。
- **技能**：S-010 design-taste-frontend（加载并按其「范围克制 / 不新增装饰 / 真实文案 / 实屏尺寸核验」执行）；S-011 impeccable（`context` → 读 `reference/craft-floor.md` → 改后 `detect`；用于状态 / 对比度 / 窄屏 / 文案核验，detect 只报本页既有项）。
- **留痕**：本条、`design-score-counter.md` 二十、`widget-score-counter.md` 二十一、`F:\ai\zhuoyou\验收条件.md` ZY-149、`pitfalls.md` PIT-0156、`F:\ai\rule\踩坑归档.md` P-526、`F:\ai\rule\总验收条件.md` Z-096、`F:\ai\rule\偏好.md` 2026-12-26 19:43 条、`F:\ai\rule\WIKI.md` 同条。未获用户「验收通过」，只写助手自检。

## 2026-12-26 20:22 W-007 主持台瞎掰王：删 10 人档与选难度/题卡/身份确认页 + 主体环节自动推进（commit 40ba7e4，本地/线上各 56/56）

- **触发**：跨会话任务（用户原话）「① 停顿不对，需要人点击的地方太多了。只有在必要的时候才能让玩家去点击，其他时间尽量能不让玩家点击，就不要让玩家点击——也就是大部分环节自动往下走。② 那个「识人」的选项，直接删掉。③ 里面乱七八糟的，什么选难度啊那些，全删掉。注意：是让你删掉，不是把能按的变成不能按的（要真删 DOM 与相关脚本，不是 disable/置灰）。④ 网页不出题是硬要求，不许违反。」其他按项目规矩：只改点名项，锚点 / 尺寸 / 配色 / 既有文案不动；改完 commit、push main、线上实测并截图；真正加载并使用 S-010 design-taste-frontend 与 S-011 impeccable 并写明各自用在哪一步。用户说的「识人」按上下文为语音同音的「十人」＝人数行 10 人档（此前唯一带「超出支持」且不能开局的档位）。
- **改动**（`F:\ai\zhuoyou\widgets\w-007-host-podium\design-host-podium.html` 提交 blob 203,789 B（LF）/ 207,115 B（Windows 检出）/ 3,328 行；工作区含既有 iPad 基线 hunk 204,006 B / SHA256 `6D99218448E40E8D`；`data\host-podium-data.js` 42,413 B / SHA256 `BDC8A980B428F26C`）：
  1. 删 10 人档：`counts` 3–9、删 `overMaxHint`、删 `.xia-warn` 与 `xiaValidCount` 超限分支，人数行 8 颗 → 7 颗；
  2. 真删选难度 / 题卡 / 身份确认三页：`xiaPhase` 只余 `accuse / result / settle`，删 `xiaDiffHint`、`xiaToDifficulty / xiaToQuestion / xiaToAnswer` 与 `data-xia-to`、`.xia-diffs / .xia-diff` 样式；X01 面板补既有题卡说明「请换一张本轮之前没用过的新题卡…不要露出答案面。」一行；
  3. 自动推进：X01T/X01B `auto: 8`、X02T/X02B/X02E `auto: true`；X01 播完停 8 秒（可点跳过停顿）自动 X02 → 1.5 秒自动看答案计时 → 到 0 自动 X02E → 1.5 秒自动 X03 → 自动进指认页；每轮必要点击只剩「指认与质疑完成 → 本局结算」「本局结算 → 下一轮（或查看最终结算）」+ 最终「重开一局」；
  4. 网页不出题：全程无题面 / 答案 / 身份牌面上屏，状态里仍无难度 / 指认 / 质疑牌 / 分数字段；阿瓦隆区块、配色、锚点、既有文案（除被删页与 X01「下一段」提示改「老实人看答案」外）未动。
- **定档 / 对账**：`.tmp\w007-gen-flowspec.js`（v2026-12-26-v1）重生成 `host-podium-flow-spec.md` 与 `data\host-podium-flow-spec.js`（步骤 11→9）；`.tmp\w007-flowdoc.mjs` 重生成 `flow-hosting-script.md`；`verify-flow-reconcile.js` 瞎掰王段重写并重生成 `host-podium-flow-reconcile.md`：**718/718**（未记录 5 条不变）。
- **实测**：`.tmp\w007r74-xbw-host.mjs` 本地两档 **56/56 PASS**、线上直连两档 **56/56 PASS**（`.tmp\w007r74_xbw_local-result.json` / `w007r74_xbw_online-result.json`）；覆盖 3–9 人数与总局数、X01 8 秒自动 / X02 1.5 秒自动 / 倒计时到 0 自动 X02E / X02E 1.5 秒自动 X03 / X03 自动指认页、10 轮轮转、跳过停顿按钮、无难度页/无 P 点选/无分数 DOM/无答案上屏、每步一屏不滚动、0 报错 0 请求失败；截图 44 张 `F:\ai\zhuoyou\.screenshots\w007r74_xbw_{local,online}_{01_config … 11_settle}_{1440x900,1920x1080}.png`。
- **技能**：S-010 design-taste-frontend（Operate 工具页克制：不加新视觉元素、不改配色锚点文案；删后保留既有 `st-act / xia-panel / st-ctrl` 层级；1440×900 与 1920×1080 实屏核验不溢出）；S-011 impeccable（`reference/distill.md` 定「删步骤 / 删控件 / 删死代码」，`reference/craft-floor.md` 定「一屏一个主操作、状态与溢出核验」，删后无残留 DOM / 样式 / 脚本）。
- **提交 / 线上**：只 stage 7 个 w-007 文件；`design-host-podium.html` 既有未提交 iPad 基线 hunk（`align-items:baseline` +4/−2）用 `.tmp\w007r74-revert-hunk.js` 拆出、提交后原样还原工作区；commit `40ba7e4bcaf9ab934702525c90ca3dbf7f2a735e`（2026-12-26 19:42:03 +0800，7 files +169 −247），push `2f56b20..40ba7e4`（远端含另一会话 W-006 提交 `2f56b20`）；Pages 19:43:05 更新，线上三文件字节 / SHA256 前 16 与提交 blob 一致（HTML 203,789 B / `75A678DA2A58EEBE`、data 42,413 B / `BDC8A980B428F26C`、flow-spec.js 95,219 B / `7218CF195F98D742`）；`pwa\precache.js` 与 `ZHUOYOU_VERSION` 未动（U-277）；未跟踪 `ui\baokemeng` 等未入提交。
- **留痕**：本条、`F:\ai\zhuoyou\验收条件.md` ZY-150、`F:\ai\zhuoyou\wiki_桌游\pitfalls.md` PIT-0157 / PIT-0158、`F:\ai\rule\踩坑归档.md` P-527 / P-528、`F:\ai\rule\总验收条件.md` Z-097 / Z-098、`F:\ai\rule\偏好.md` U-296、`F:\ai\rule\WIKI.md` 2026-12-26 条、`design-host-podium.md` / `widget-host-podium.md` 同条。未获用户「验收通过」，只写助手自检。


## 2026-12-27 01:03 W-007 主持台配置页胶囊按钮文字居中（commit 3a88b9b，本地/线上三档 ≤0.25px）

- **触发**：跨会话任务（用户原话）「修 zhuoyou 主持台配置页按钮文字不居中的问题。这个按钮已经改过好几次还是偏，这次必须量出来再改，别再凭肉眼。」点名阿瓦隆配置页「版本」三颗（标准版 / 官方推荐 / 导演剪辑版）与「默认口吻」三颗（新手 全程教学模式 / 普通 只有第 1 段教学 / 老手 无教学全程播报模式），选中态「普通 只有第 1 段教学」尤其明显；要求先量 ink 盒中心 vs 按钮内容盒中心、根因不靠负 margin、只改点名处、三档 ≤0.5px + 截图、commit/push/线上复测。
- **改前实测**（canvas `actualBoundingBox*` + 零宽 inline-block 基线探针，三档一致）：dx=+0.14~+0.15px、dy=0.00px（5 颗）/ +0.50px（普通档）；行标签与主字基线差 0.00px、标签墨心比胶囊中心低 0.50px；外框 34.00px 同高、无伪元素/图标占位。
- **根因**：① `assets/ui/bar-small.png`（254×92，按 100%×100% 拉伸）源图 alpha 透明内窗 y=21.37–68.60（中心 45.0，比图心 46.0 高 1 源px），34px 高时内窗 y=7.90–25.35、中心 16.625px，比按钮中心 17px 高 0.375px；原 `padding` 上下 0 + `line-height:34px` 按整盒居中 → 相对内窗低 0.375px，普通档小字「只有第 1 段教学」含下伸笔画墨底再低 1px → 共 0.875px（小字距内窗下沿仅 0.46px），所以选中态最明显。② 横向 ink 中心本身在内容盒中心（+0.14px），不是横向 padding 问题。③ Chrome 行盒基线按整像素台阶落位（line-height 16.95→18.0px 跨台阶基线跳 1px）。
- **改法**（`design-host-podium.html` L438-445 / L935，+10 行）：`body[data-theme="avalon"] .step .chip{padding-top:8.375px;padding-bottom:9.125px;line-height:17.5px}`——内容盒按透明内窗做（中心 16.625、高 16.5），height 34px / 左右 padding 9px·12px / 锚点 / 配色 / 文案不动；≤640 加 32px 高换算（padding 7.4/8.1、line-height 16.45）；瞎掰王皮肤（对称 8px 九宫格）未动。
- **实测**：`.tmp\w007r75-chip-center.mjs` 本地 1024×768 / 1440×900 / 1920×1080 三档六颗按钮 dx=+0.14~+0.15、dy=−0.25（5 颗）/ +0.25（普通档，选中态），相对内窗中心 ±0.25px；390×844 −0.23/−0.26/+0.24；`verify-flow-reconcile.js` 718/718；0 报错 0 请求失败。线上直连同指标一致（`.tmp\w007r75_online_online-final-20261227.json`）。
- **技能**：S-010 design-taste-frontend（范围克制、不改配色锚点文案、按真实渲染尺寸核验）；S-011 impeccable（Operate 克制 + craft-floor：只动既有胶囊内部盒模型，三档实屏核验）；S-003 Ponytail（最小改动面）；S-001 / S-006。
- **提交 / 线上**：只 stage 本轮 2 处 CSS hunk（HEAD 原文 + 本改动生成 blob `d4ca8c91e6dcb468df9fa52aa8da19817250af54`，`git update-index --cacheinfo`；同文件他会话 119 行未提交改动与原 iPad 基线 hunk 未混入），commit `3a88b9b83a830c128a10a524577f85d16550be40`（2026-12-27 01:01:34 +0800，1 file +10），push `cdd8880..3a88b9b`；Pages 01:03:02 更新，线上 HTML 205,157 B / SHA256 `0CB7B29ACDC830A5C91FDCB95627FF1E047509188418F7CA0C03210EEEB0FCCC` = 提交 blob；`pwa\precache.js` 与 `ZHUOYOU_VERSION` 未动（U-277）。
- **截图**：`.screenshots\w007r75_localfix-20261227\`（本地 27 张：三档 × 默认态/官方推荐选中/老手选中/新手选中 + 行特写 2x + `compare_before_after_1440x900_3x.png`）、`.screenshots\w007r75_online-final-20261227\`（线上 27 张）。
- **留痕**：本条、`widgets\w-007-host-podium\design-host-podium.md` / `widget-host-podium.md`、`F:\ai\zhuoyou\wiki_桌游\pitfalls.md` PIT-0159、`F:\ai\zhuoyou\验收条件.md` ZY-151、`F:\ai\rule\WIKI.md` 2026-12-27 条、`F:\ai\rule\偏好.md` U-297、`F:\ai\rule\踩坑归档.md` P-529、`F:\ai\rule\总验收条件.md` Z-100、`F:\ai\rule\Skill登记表.md` 第六节。未获用户「验收通过」，只写助手自检。


## 2026-12-27 01:33 W-007 主持台：倒计时胶囊删「老实人看答案」小字 + 阿瓦隆胶囊文字横向对齐金框内窗（commit a6795e6，线上三档实测）

- **触发**：跨会话任务（用户原话）「删掉倒计时三颗按钮里的『老实人看答案』只留 10 秒/20 秒/30 秒，按钮尺寸、颜色、间距、位置都不许动」「『版本』『默认口吻』两行胶囊文字横向偏左，上次 3a88b9b 只修垂直方向，这次先在线上用真实浏览器量文字 ink 包围盒中心与 bar-small.png 金框可视内窗中心，横向纵向各算偏差，量完再定位根因，只改胶囊文字定位相关 CSS，按钮总尺寸、外观、位置不能变；改完 push 回线上量同一批数字并截图，改前/改后并排」。
- **一、倒计时小字**：`renderSteps()` 的 `cdChoices[d] + ' 秒<small>老实人看答案</small></button>'` 删掉 `<small>`（全仓 grep 只有这一处生成按钮文案）；给 `.step[data-step="cd"] .chip` 补 `min-width:135.9219px`（改前实测外框宽）锁死，线上三档 3 颗胶囊 135.9219×36.0000、x/y 坐标逐项不变（1024：601.563/742.484/601.563，y 180.7/180.7/221.7；1440：810.594/951.516/1092.438；1920：1051.797/1192.719/1333.641），1024 换行位置不变；瞎掰王人数/默认口吻行不受影响。
- **二、横向偏左改前实测**（`.tmp\w007r76-chip-measure.mjs`，线上真实 Chrome，三档数字一致）：版本行 标准版/官方推荐/导演剪辑版 ink−内窗 dx=−0.027/−0.061/−0.081、dy=−0.262/−0.267/−0.263；默认口吻行 新手/普通(选中)/老手 dx=−0.135/−0.163/−0.203、dy=−0.263/+0.235/−0.265。
- **根因**：`bar-small.png`（254×92 按 100%×100% 拉伸）alpha 内窗横向 10.27%–90.26%（左框比右框厚 1.3 源px），内窗中心在按钮宽 50.266% 处 → 比按钮中心右 0.266%×宽（版本行 +0.17~0.23、默认口吻行 +0.28~0.36px）；文字 ink 中心只比内容盒中心右 +0.145px，相抵后净偏左 0.03~0.20px（宽按钮更明显）。横向 padding 对称（12/12、9/9）、非 border-image。
- **改法**（`design-host-podium.html` L446-454，只加两条）：`body[data-theme="avalon"] .step[data-step="board"] .chip{padding-left:12.046875px;padding-right:11.953125px}`、`body[data-theme="avalon"] .step[data-step="mode"] .chip{padding-left:9.171875px;padding-right:8.828125px}`——左右和仍为 24/18、取 1/64px 网格，按钮外框宽度与 x 坐标逐项不变；`text-indent` 与 12.06/11.94 均实测会改按钮宽度，已弃用。
- **改后线上实测**：版本行 dx=+0.020/−0.014/−0.034；默认口吻行 dx=+0.037/+0.009/−0.031（全部 |dx|≤0.037px）；dy 未动；外框宽度 62.1094/74.8125/87.5000、105.6094/117.7344/134.7188 与 x 坐标三档逐项等于改前；人数行改前改后一致；0 报错。另：默认口吻行文字总宽 89.9px 略宽于内窗 84.5px（左右各溢 ~2.7px）属字号/胶囊宽度既定设计，本次未动。
- **提交 / 线上**：commit `a6795e61b69e38f613e20588998cada73c639a58`（2026-12-27 01:33:01 +0800，1 file +11 −2，blob `cbb649add6697a2ebc02b05d07d4d1b0caafe4b2`，只 stage 本轮 3 处 hunk，同文件他会话 WIP 未混入），push `4960de8..a6795e6`；Pages 01:33:58 更新，线上 HTML 206,401 B / SHA256 `CB116E0FCDB610E64EE17E32A8C638DFDCEF911A1E0BEB0804077059FC1BE776` = 提交 blob；`pwa\precache.js` 与 `ZHUOYOU_VERSION` 未动。
- **验证**：HEAD=cf64c91 干净 worktree 跑 `verify-flow-reconcile.js` 718/718（主工作区因他会话未提交 WIP 会 FAIL，与本次改动无关）。
- **截图**：`.screenshots\w007r76_before\` / `w007r76_after\`（阿瓦隆，三档各 15 张）、`w007r76_before_xiabaiwang\` / `w007r76_after_xiabaiwang\`（瞎掰王倒计时 3x）、并排 `w007r76_compare_board_1440x900_3x.png` / `w007r76_compare_mode_1440x900_3x.png` / `w007r76_compare_cd_1440x900_3x.png`。
- **留痕**：本条、`pitfalls.md` PIT-0160、`验收条件.md` ZY-152、`design-host-podium.md` / `widget-host-podium.md`、`F:\ai\rule\WIKI.md` 2026-12-27 条、`U-298`、`P-530`、`Z-101`。未获用户「验收通过」，只写助手自检。


## W-002 随机起始玩家 v5.1 · 人没齐不启动（满 8 根才进 1500ms 防误触缓冲）+「再来一局」按钮放大 20%（2026-12-27 01:46）

- **触发**：用户反馈（用户原话）「人没齐就开始了。现在的行为是手指没放够就自己启动随机。要改成：所有人按到位之后才开始，中间留 1～2 秒防误触缓冲，防的是手指刚放上去被误判」「页面上那颗按钮太小，按当前宽高等比放大 20%」；要求先查清 root cause 再改，真实浏览器验证、截图上线上复测，结论分清本地改了 / 已提交 / 线上实测过；除此两点不加功能、不换配色、不改文案、不动其它控件。
- **Root cause（拿计时判）**：v5.0 删掉人数目标后，`SETTLE_MS = 300` 的「最后一次手指变化后 300ms 无变化视为全员就位」计时兜底 + `enterBuffer` 只判 `fingers.size === 0` → 任何 n≥1 都在 1.8s 后自动随机；不是固定人数判、也不是抬指/多指抖动触发（抬指只会减一后重新计时）。`onPointerDown/onPointerUp` 均 `scheduleSettle()`（旧 L523/L543），`enterBuffer` 旧 L444-450。
- **改动**（`F:\ai\zhuoyou\widgets\w-002-start-player\design-start-player.html`，只动 `<style>` 里 `.fi-again` 与 `<script>` 流程/事件，注释与调试台说明同步）：
  - 删 `SETTLE_MS`、`scheduleSettle()`、`settleTimer`（及 `clearFlowTimers` 内清理）；`enterBuffer()` 改 `if(phase !== 'waiting' || fingers.size !== MAX_PLAYERS) return;`；`onPointerDown` 末尾 `if(fingers.size === MAX_PLAYERS) enterBuffer();`；`onPointerUp` 去 `scheduleSettle()`；`startSpin` 守卫改 `fingers.size !== MAX_PLAYERS` 退回 `waiting`；删 `BUFFER_CANCEL add` 死分支。
  - `.fi-again`（再来一局）：`height 46→55.2px`、`padding 0 28→33.6px`、`font-size 14→16.8px`、`letter-spacing .4→.48px`、`border-radius 14→16.8px`（宽高各 ×1.2；box-shadow、bottom 26px、配色、文案不动）。
  - 未加控件 / 未改文案 / 未换配色 / 未改音频 / 未动返回键、调试台、圆牌、光圈、赢家动画、提示音。
- **本地实测**（`.tmp\w002v5b-fullhouse-audit.mjs`，本地 1440×900 / 1920×1080 各 5 场景 + 390×844 / 820×1180）：**108/108 PASS、0 报错 0 404**（`.tmp\w002v5b-local-result.txt`）。1→7 根逐根计数正确、7 根停 4 秒仍 `waiting`（截图 `01_wait7`）；3 根按住 5 秒仍 `waiting`；抬 1 根 6 / 8 + 补回 7 / 8 均不启动；第 8 根落下立刻 `buffer`（`02_buffer8`），第 8 根→`spin` 实测 1514–1519ms（1～2s 档）；缓冲期抬指→`waiting` 7 / 8、2.2 秒仍不启动，补回第 8 根→`spin` 1509–1510ms；第 9 指被忽略、不生成圆牌、不打断缓冲；7 根抖动不误触发；揭晓唯一赢家 + 其余 7 人变暗（`04_reveal8`）；按钮改前实测 113.61×46px（`__probe_old.html` 真浏览器量）→ 改后 136.28×55.19px（宽 ×1.1995 / 高 ×1.1998，`05_reveal_button`）；手机 / 平板按钮同为 136.28×55.19px 且不出屏。
- **提交 / 线上**：commit `cf64c910fc0e0a69c7dac147bcac5cf1c65a7041`（2026-12-27 01:35 +0800，3 files +42 −42），push `a6795e6..cf64c91`；Pages 01:37:30 更新（线上源码 25038 B / SHA256 `af09524e784dc8599327101c7ef28021aa500117cc85f617624c8b29ef399ddc`）。
- **线上直连复测**：同脚本 `--online` 两档 + 手机/平板：**112/113 过、0 报错 0 404、assets 10/10**（`.tmp\w002v5b-online-result.txt`；两档第 8 根→spin 1505–1516ms、按钮 136.28×55.19px）；唯一未过「随机结果不是固定同一人 [2,2]」系单次抽样两档恰好同人，另用 `.tmp\w002v5b-random-check.mjs --online` 线上连续 8 轮满 8 根随机：赢家 4,1,8,3,7,7,8,5（6 个不同人）、每轮 ~3.47–3.59s 揭晓、0 报错（PASS）。线上截图 `.screenshots\w002v5b_online_{1440x900,1920x1080}_{00_idle,01_wait7,02_buffer8,03_spin8,04_reveal8,05_reveal_button}.png`、`w002v5b_online_{390x844,820x1180}_06_reveal.png`（底图已等加载完成，10/10 切图）。
- **已知取舍（待拍板）**：页面无人数量控件，`n / 8` 的 8 即到位人数 → 3～7 人局也要满 8 根才启动；若 3～7 人局要单独开局，需另恢复人数选择（超出本轮「不加功能 / 不动其它控件」，未加）。
- **留痕**：本条、`pitfalls.md` PIT-0161、`验收条件.md` ZY-153、`design-start-player.md` / `widget-start-player.md` v5.1、`F:\ai\rule\WIKI.md` 2026-12-27 01:46 条、`F:\ai\rule\偏好.md` U-299、`F:\ai\rule\踩坑归档.md` P-531、`F:\ai\rule\总验收条件.md` Z-102。


## W-002 随机起始玩家 v5.2 · 恢复 v3.1 人数控件（2–8 人，上限锁 8）+ 人齐按所选人数（选 5 人等第 5 根）+ 计数分母随所选人数（2026-12-27 02:07）

- **触发**：用户反馈（用户原话）「上一版把「满员」写死成满 8 根手指，3～7 人局根本开不了。用户明确说不许删人数控件——最多 8 人，不是必须 8 人。」要求：恢复 v5.0 之前那版人数选择控件（样式和交互照旧，不重做、不换配色）；上限锁 8 人；「人齐」按当前选中人数判（选 5 人等第 5 根，多出来的手指忽略、不打断缓冲，选 8 人还是满 8 根）；计数显示跟着所选人数；其余一切不动（不加功能、不改文案、不动「再来一局」按钮尺寸）；commit + push main + 线上实测 2/5/8 人各走一遍并截图。
- **根因**：v5.0 删掉人数菜单后，v5.1 把「上限 8 人」误当成「必须满 8 根」——`enterBuffer / startSpin / onPointerDown` 全拿 `MAX_PLAYERS(8)` 当人齐阈值，分母写死 ` / 8`，2–7 人局永远进不了缓冲。
- **改动**（`F:\ai\zhuoyou\widgets\w-002-start-player\design-start-player.html`，1 file +113 −20）：
  - 从 commit `91fe221`（v3.1）原样恢复右上角人数控件：`.count-ctl / .count-btn / .count-menu / .count-opt` 样式与 DOM、`buildCountOptions()`（2–8 共 7 项）、`setMenuOpen / setCount`、点外面 / Esc 收起、选完自动收起并 `resetGame()`；常量 `MIN_COUNT = 2 / MAX_COUNT = 8 / DEFAULT_COUNT = 3`、`MAX_PLAYERS = MAX_COUNT`（上限锁 8）。
  - `enterBuffer()` / `startSpin()` 判 `fingers.size === count`；`onPointerDown` 保留 `fingers.size >= MAX_PLAYERS` 并加 `fingers.size >= count` 直接忽略多余手指（不计数、不生成圆牌、不打断缓冲）；`renderCount()` 写 `#fiCountMax = ' / ' + count`（不再写死 8）、高亮当前选项并更新「N 人」按钮；`syncDebug` 的 FINGERS 分母与日志分母改 `count`。
  - 其余未动：可见文案、配色、`.fi-again`（仍 136.28×55.19px）、返回键、圆牌、光圈、赢家动画、四音提示音、调试台其余内容；头部注释与调试台状态机说明同步。
- **本地实测**（`.tmp\w002v5c-count-audit.mjs`，1440×900 / 1920×1080 各选 2 / 5 / 8 人走完整流程 + 5 人缓冲抬指取消 + 390×844 / 820×1180）：**252/252 PASS、0 报错 0 404**（`.tmp\w002v5c-local-result.txt`）。菜单 2–8 共 7 项、选完自动收起、按钮显示「2 人 / 5 人 / 8 人」；2 人只放 1 根 / 5 人只放 4 根 / 8 人只放 7 根各停 3.5 秒仍 `waiting`；第 2 / 5 / 8 根落下立刻 `buffer`，落指→`spin` 本地 1505–1516ms；多出来的手指（第 3 / 6 / 9 根）被忽略、无圆牌、不打断缓冲；5 人缓冲期抬指→`waiting 4 / 5`、2.2 秒仍不启动、补回→`spin` 1505–1516ms；揭晓唯一赢家、其余 T-1 人变暗，文案 `起始玩家 N 号` 在 1–T 内；按钮仍 136.28×55.19px；手机 / 平板 5 人同样通过。
- **提交 / 线上**：commit `1bdde8902ee01ca7e3e22745b0deff7ca1c5fc4d`（2026-12-27 02:02 +0800），push `9757a3a..1bdde89`；Pages 02:03:11 更新（线上 29225 B / SHA256 `970669468857fe8c3bcc0e520351d2701b1fda3097c255f49cf2923d4b713213` = 提交 blob）。
- **线上直连复测**：同脚本 `--online` 两档 + 手机/平板：**258/258 全过、0 报错 0 404、assets 10/10**（`.tmp\w002v5c-online-result.txt`；2 / 5 / 8 人落指→`spin` 1509–1517ms、5 人补回 1506–1507ms；赢家 2p:2 / 5p:4 / 8p:3 / 2p:1 / 5p:4 / 8p:1，4 个不同人）。线上截图 `.screenshots\w002v5c_online_{1440x900,1920x1080}_{00_idle,00_menu,2p_01_wait1,2p_02_buffer2,2p_03_spin2,2p_04_reveal2,5p_01_wait4,5p_02_buffer5,5p_03_spin5,5p_04_reveal5,8p_01_wait7,8p_02_buffer8,8p_03_spin8,8p_04_reveal8}.png`、`w002v5c_online_{390x844,820x1180}_5p_04_reveal5.png`（底图 / 切图已等加载完成）。
- **留痕**：本条、`pitfalls.md` PIT-0162、`验收条件.md` ZY-154、`design-start-player.md` / `widget-start-player.md` v5.2、`F:\ai\rule\WIKI.md` 2026-12-27 02:07 条、`F:\ai\rule\偏好.md` U-300、`F:\ai\rule\踩坑归档.md` P-532、`F:\ai\rule\总验收条件.md` Z-103。


## W-002 随机起始玩家 v5.3 · 接卡牌风三件套音效（预加载 / 逐指响 / 跳转循环且揭晓即停 / 确认音）+ 响度对齐主持台 click.wav 基准（2026-12-27 02:39）

- **触发**：任务要求给随机起始玩家接音效，音频在 `F:\ai\zhuoyou\ui\qishiwanjia\`：`手指放到屏幕_卡牌风.wav`（每根手指按下那一刻响一次，多指依次落下依次响）、`随机跳转过程_卡牌风_v2.wav`（随机跳转开始循环播放、定人揭晓立即停）、`确认起始玩家_卡牌风.wav`（定好玩家揭晓那一瞬间响一次）；要求预加载、跳转音循环但揭晓马上停不能拖尾、音量别爆按现有页面其它音效基准走；不加静音按钮、不加新控件、不改文案 / 配色 / 布局 / 其它逻辑；commit + push main + 线上实测并截图，结论分清本地改了 / 已提交 / 线上实测过。
- **改动**（`F:\ai\zhuoyou\widgets\w-002-start-player\design-start-player.html`，commit `9ed8765`，1 HTML + 3 wav，4 files +133 −20）：删原 `chime()` 四音上行琶音合成音；新增 `SFX_SRC / SFX_GAIN`（`finger 0.6 / spin 0.45 / confirm 0.35`）、`preloadSfx()`（启动建 10 个音频元素：8 手指声部 + 1 跳转 + 1 确认，`preload='auto'` + `load()`）、`ensureSfxChain()`（`MediaElementSource → GainNode → WaveShaper` 4096 点软限幅 |x|≤0.95 直通；`file://` 直接返回 null 退回 `element.volume`）、`playFingerSfx / playSpinSfx / stopSpinSfx / playConfirmSfx / stopAllSfx`。挂点：`onPointerDown` 计数成功后 `playFingerSfx()`；`startSpin()` `setPhase('spin')` 后 `playSpinSfx()`（`loop=true`）；`finishSpin()` 第一件事 `stopSpinSfx()`（`pause()+currentTime=0`）再 `setPhase('reveal')` + `playConfirmSfx()`；`resetGame()` 停跳转音；`pagehide / beforeunload` 调 `stopAllSfx()`。三个 wav 一并入库；未改音频文件、未改 `pwa\precache.js`（按 U-277 默认不升，离线需预缓存时随统一发版补入）。
- **响度实测**（Chrome `decodeAudioData` 48000Hz 单声道混音，与 Z-061 同口径）：基准 click.wav 峰值 0.4532 / 最大 50ms RMS 0.0957（-20.4 dB）；finger ×0.6 → 峰值 0.2840 / 最大 50ms RMS 0.0944（-20.5 dB，Δ-0.1 dB，active RMS 0.0620）；spin ×0.45 → 0.2128 / 0.0889（-21.0 dB，Δ-0.6 dB，R128 -23.6 LUFS）；confirm ×0.35 → 0.2014 / 0.0965（-20.3 dB，Δ+0.1 dB，R128 -21.4 LUFS）；三者削波 0、峰值 <0.95 限幅膝点。真实 Chrome 运行时用 ScriptProcessor 逐块（2048 帧）采样实际输出峰值 0.2842 / 0.2135 / 0.2015，与离线口径一致。
- **本地实测**（`.tmp\w002v6-sfx-audit.mjs`，真实 Chrome 非 `--mute-audio`，1440×900 3 人 / 1920×1080 5 人 / 390×844 2 人 + 中断即停探针）：**167/167 PASS、0 报错 0 404、0 音频警告**（`.tmp\w002v6-local-result.txt`）。预加载：第一次落指前 10 个元素全部 `readyState=4`（时长 0.140 / 1.371 / 0.470s，跳转 loop=true），3 个 wav 的 10 次请求全部在按下前发出，按下 / 重玩期间 0 新 wav 请求；手指：每根被计数手指 `play` 与落指同刻（Δ 22–26ms 含 CDP 派发延迟），逐块输出峰值 0.2842，多出的手指与人数控件点击不出声，70ms 连按 3 根各占独立声部；跳转：进入 `spin` 同步起播（Δ -0.6~-0.3ms），`currentTime` 到 >1.1s 后回绕到 <0.7s，峰值 0.2135；揭晓：`pause` 早于 reveal 状态 0.6–0.9ms、停时 `currentTime=0` 且保持暂停、确认音 1 次（Δ -0.2~0.0ms，峰值 0.2015），确认音播完后静音峰值 <0.01；中断探针（spin 中 `resetGame()`）最后有声采样距打断 0.6ms、120ms 后 tail=0（无拖尾）；回归：揭晓唯一赢家、再来一局按钮仍 136.28×55.19px、无溢出、无静音 / 音量控件。`file://` 探针 `.tmp\w002v6-file-probe.mjs` **8/8**（不建 AudioContext / 不挂 MediaElementSource，退回 `element.volume` = 0.6 / 0.45 / 0.35）。
- **提交 / 线上**：commit `9ed8765`（2026-12-27 02:35 +0800，4 files +133 −20），push `57b37ab..9ed8765`；Pages 02:36:13 更新（线上源码 33,580 B / SHA256 `0a3e04daf7ee3563b5da66d01d8fbfc4e057a142f57e31e75a0e51880decb533` = 提交 blob `8624488`）；线上三个 wav 均可访问（GET 200/206）。
- **线上直连复测**：同脚本 `--online` **163/163 全过、0 报错 0 404、0 音频警告**（`.tmp\w002v6-online-result.txt`；预加载 wait 2070ms 后全部 `readyState=4`；3 人 / 5 人 / 2 人每根手指 blockPeak 0.2842、落指→play Δ 22–26ms；spin 起播 Δ -0.4~-0.3ms、回绕、峰值 0.2135；揭晓 pause→reveal 0.6–0.9ms、confirm Δ -0.1~0.0ms、峰值 0.2015）。线上截图 `.screenshots\w002v6_online_{1440x900,1920x1080}_{00_idle,3p_01_wait2,3p_02_buffer3,3p_03_spin3,3p_04_reveal3,5p_01_wait4,5p_02_buffer5,5p_03_spin5,5p_04_reveal5}.png`、`w002v6_online_390x844_2p_{01_wait1,02_buffer2,03_spin2,04_reveal2}.png`（底图 / 切图已等加载完成）。
- **留痕**：本条、`pitfalls.md` PIT-0163、`验收条件.md` ZY-155、`design-start-player.md` / `widget-start-player.md` v5.3、`F:\ai\rule\WIKI.md` 2026-12-27 02:39 条、`F:\ai\rule\偏好.md` U-301、`F:\ai\rule\踩坑归档.md` P-533、`F:\ai\rule\总验收条件.md` Z-104。


## 2026-12-27 02:43 W-007 主持台：阿瓦隆配置页「版本/默认口吻」行间空白修复 + 瞎掰王台词与节奏改版（commit 57b37ab，本地 / 线上实测）

- **触发**：用户任务：① 先修阿瓦隆配置页「版本」行与「默认口吻」行之间多出一行多的空白，查根因（空容器 / margin / 占位），只改造成空白的那一处，两行胶囊与旁边元素位置不变；② 瞎掰王按给定逐字台词（身份阶段两版同一套 2 句、翻牌 1 句、发言教学 2 句 / 播报 1 句）改台词与节奏：停顿只按标注秒数走、标「无」不停、不用固定 8 秒、不拿音频播完当起点；闭眼 3 秒到点不等点击直进倒计时；发言念完展示记分规则 +「进行下一步」；倒计时不压字；删「主持人要做」小字；每屏只留必要一个按钮。
- **一、配置页空白根因与改法**：非空容器 / 写死 margin——`.steps` 第 1 行右列「人数」7 颗在 1024–1360 宽换两行把行高从 34 撑到 75，第 2 行默认口吻被推下 41px（1024/1194 间距 48px，1440/1920 为 7px）。`design-host-podium.html` L466-477 加 `@media (min-width:1024px)`：`count{grid-area:1/2/3/3}` 跨两行、`mode{grid-area:2/1/3/2}` 回左列第 2 行、`mode .chips{flex-wrap:nowrap}`。改后本地 / 线上 1024×768 / 1194×834 / 1440×900 / 1920×1080 四档间距均 **7.000px**；1024/1194 仅默认口吻 3 颗 y 上移 41px（x/w/h 不变），人数行与 1440/1920 全部 rect 零变化。
- **二、瞎掰王改法**：`data/host-podium-data.js` X01T/X01B 同套 2 句 `p:[3,0]`（删 X02T/X02B）、X02E 翻牌 `p:[5]`、X03T `p:[0,0]`、X03B `p:[]`，去掉 xia 的 `auto/hostAct/tip`；重录 6 句音频 L075–L080（2.232 / 10.32 / 3.744 / 10.44 / 13.752 / 5.952s），读秒 L081–L085；`design-host-podium.html` 新增 `clearLineTimer / xiaAdvanceLine` 从本句开始起算标注秒数、`无` 不停，`finishSegment` X01 直进倒计时 / X02E→X03 / X03 停住展示 `xiaScoreRulesHtml()` + 唯一「进行下一步」；倒计时数字与文字分两栏、只留「提前结束」；删 `.xia-do`「主持人要做」与多余流程按钮。
- **实测 / 对账**：`verify-flow-reconcile.js` **720/720**（并修复对账固定 Chrome profile 命中旧 SW 缓存导致 675/720 假失败：改每次时间戳 profile + `Network.setBypassServiceWorker`）；本地 `.tmp\w007r77_xia_probe.mjs` 教学 + 播报各一轮全走完、0 报错 0 请求失败，`L075→L076` 3005ms、`L077→L078` 5011ms、`L078→L079` 10525ms（≈10.44s 音频后直连）；线上同流程 0 报错（`L077→L078` 5059ms，第二轮缓存后 `L075→L076` 3015ms）；多视口布局探针本地 / 线上 1024×768 / 1440×900 / 1920×1080 倒计时交叠 0、溢出 0、按钮数正确、无「主持人要做」。
- **提交 / 线上**：commit `57b37ab`（31 files +531 −1099），push `0ab6a7e..57b37ab`（直连）；线上 HTML / data / lines.js / L075–L077 字节与 SHA256 逐项 = 提交 blob（HTML 208,121 B `1b5ba749…`、data 41,312 B `c714a9c0…`、lines.js 35,471 B `505ec67a…`）；`pwa\precache.js` 未动（U-277）。
- **截图**：`.screenshots\w007r77_config_after_fix2\`、`w007r77_local2\`、`w007r77_online2\`、`w007r77_layout_online_commit2\`。
- **留痕**：本条、`pitfalls.md` PIT-0164 / PIT-0165 / PIT-0166、`验收条件.md` ZY-156 / ZY-157 / ZY-158、`design-host-podium.md` / `widget-host-podium.md`、`F:\ai\rule\WIKI.md` 2026-12-27 02:43 条、`偏好.md` U-302 / U-303、`踩坑归档.md` P-534、`总验收条件.md` Z-105 / Z-106。


## W-007 主持台：瞎掰王删重复页（指认页 / 本局结算页）+ 修「继续当前局」+ 阿瓦隆加同一入口（2026-12-27 03:36）

- **触发**：用户任务（要点）① 瞎掰王流程三页重复（第 1 页发言阶段 + 五条记分规则 + 蓝色「进行下一步」、第 2 页指认老实人与质疑牌 +「指认与质疑完成 → 本局结算」、第 3 页本局结算又贴一遍记分规则 +「大聪明传给左手边 → 第 2 轮（换身份牌与题卡）」）：第 1 页保留，底部按钮换成第 2 页那颗；第 2、3 页整页删掉，第 3 页按钮动作（结算 / 传左手边 / 进下一轮换身份牌与题卡）并到第 1 页按钮，点一次就结算并进下一轮；教学 / 播报两线一致；数据文件、台词音频 manifest 里属于被删页面的条目清掉不留死引用；② 修「重回牌局」（用户口语；页面现为准备页「继续当前局 · 第 N 轮」）：先查现在绑的是什么、点了为什么不生效，修到真能回到牌局并继续，不许发明新页面；③ 同样的入口加到阿瓦隆流程（阿瓦隆缺这个），位置样式跟瞎掰王一致，别改阿瓦隆其它东西；④ commit + push main + 线上实测 + 截图，结论分清「本地改了 / 已提交 / 线上实测过」。
- **根因（重回牌局）**：瞎掰王准备页按钮 `#xiaResume`（`data-xia-resume="1"`）点击只做 `S.mode='run'` + `renderPlayer/renderStage`；而点返回时 `backBtn` 调 `stopAudio()` 把 `S.curId / S.lines` 清成 null，接着只切 mode 等于进到没有当前段的播报页（「句 0 / 0」、无台词、无按钮），点了没用。阿瓦隆准备页此前没有这个入口。
- **改动**（`F:\ai\zhuoyou\widgets\w-007-host-podium\design-host-podium.html`、`data\host-podium-data.js`、`data\host-podium-flow-spec.js`、`host-podium-flow-spec.md`、`flow-hosting-script.md`、`verify-flow-reconcile.js`、`host-podium-flow-reconcile.md`，commit `dd6bc98f7db488c02e80a66de709a49ad09ba8aa`，7 files +176 −145）：
  - 一、瞎掰王删重复页：`xiaPhaseHtml()` 删 `accuse` / `result` 两页整段；`xiaStageHtml()` 念完只留五条记分规则 + 唯一按钮 `id="xiaRoundNext"`「指认与质疑完成 → 本局结算」（末轮「打满 N 轮 → 查看最终结算」），点击调 `xiaAdvanceRound()`（原 `xiaNextRound` 改名）＝结算并进下一轮（大聪明传给左手边、轮次 +1、换身份牌与题卡；末轮 `xiaFinished=true` 进最终结算 `settle` 页）；删 `xiaTalkNext / xiaAccuseDone / xiaNextRound / xiaSettle` 旧 id、`xiaToAccuse`、`goNext` X03 分支、`stageLabel` / `renderPlayer` 的 accuse/result 分支；`nextFrom('X03*')='end'`。教学 X03T 与播报 X03B 共用同一分支。
  - 二、数据 / 音频清理：`.tmp\w007-gen-flowspec.js` 删 `accuse` / `result` 两步（步骤 8→6，版本 `2026-12-27-v2`）并重生成 `data\host-podium-flow-spec.js` 与 `host-podium-flow-spec.md`；`.tmp\w007-flowdoc.mjs` 重生成 `flow-hosting-script.md`；`data\host-podium-data.js` 改流程注释。逐条核对 `audio\manifest.json` / `audio\lines.js`：X 段只有 X01T / X01B / X02E / X03T / X03B，85 句全部被引用、0 孤儿条目，被删两页本来没有独立台词 / 音频条目（0 条可删）；页面 / 数据里旧 id 与旧指令文案（`xiaTalkNext|xiaAccuseDone|xiaNextRound|xiaSettle|xiaToAccuse|请让大聪明指认一位玩家|请把质疑牌交给某位玩家|指认老实人与质疑牌`）0 命中，`id="xiaRoundNext"` 恰 1 处。
  - 三、修「继续当前局」：新增 `snapResume()`（`backBtn` 与阿瓦隆 `panelBtn` 离开前记 `{curId, mode, wait, doneSeg, lineIdx, cdLeft, xiaPhase}`）、`resumeSegment(id, lineIdx)`、`resumeRun()`；`startCd(fromLeft)` 支持按剩余秒数续倒；`resumeRun()` 按快照恢复：瞎掰王正在播的段（从退出那句续播）/ 看答案倒计时（从剩余秒数继续）/ 已念完的规则页（仍出规则 + 唯一按钮）/ 最终结算；阿瓦隆正在播的段 / `wait=judge|hunt` 判定页 / 已播完停住的段。`resetXiaGame / resetNewGame / cfgNext / 自然结束回面板 / xiaAdvanceRound` 清空 `S.resume`，新局不指旧段。
  - 四、阿瓦隆入口：`panelHtml()` 准备页 `.pick-grid` 第一颗新增 `id="avResume"` `<button class="pick-btn go">`（`<b>继续当前局 · 第 N 轮</b><span>回到当前环节</span>`，与瞎掰王同位置同样式），只在存在现场快照（`S.resume` 且段有效）时出现；点击走同一个 `resumeRun()`；阿瓦隆其它流程 / 样式 / 文案未改。
- **实测 / 对账**：本地 `.tmp\w007r78_verify.mjs local local` **29/29**、0 页面报错 / 0 console error / 0 请求失败（瞎掰王教学第 1 轮、播报第 2 轮各只剩一页规则 + 一颗按钮、点完直接进下一轮；瞎掰王「继续当前局」在播放中 / 倒计时中 / 发言中 / 规则页 4 种退出后均恢复并继续；阿瓦隆在播放中 / 选阶段 / judge 判定等待 3 种退出后均恢复并继续，新开一局后旧快照清空）；`verify-flow-reconcile.js` **718/718**（未记录 5）；线上同脚本 `online online` **29/29**、0 报错 0 失败请求（`.tmp\w007r78_local_result.json`、`.tmp\w007r78_online_result.json`）。
- **提交 / 线上**：commit `dd6bc98`（7 files +176 −145），push `3c2dee8..dd6bc98`；Pages 2026-12-27 03:33:47 +0800 更新；线上 HTML 210,838 B SHA256 `44878868eda22deb7da7fe7b76990bbf7a3dc879997731eb17560ec1bac8666d` = 提交 blob `e356aac8`，online `data/host-podium-data.js` 41,423 B `6150d74c57fed4ed4019d081e83013b801828f6bea36fea06cba45f28af522fa` = 提交 blob，`host-podium-flow-spec.md` 51,465 B / `data/host-podium-flow-spec.js` 91,605 B 线上 = 本地；同文件他会话未提交的 ≤900 宽 `.step` 对齐 CSS hunk 未混入提交（仍在工作区）；`pwa\precache.js` 未动（U-277）。
- **截图**：`.screenshots\w007r78_local\` / `.screenshots\w007r78_online\` 各 8 张（01/03 规则页教学与播报、02 第 2 轮 X01B、04/05 瞎掰王准备页继续当前局与恢复后、06/07/08 阿瓦隆准备页无入口 / 继续当前局 / 恢复后）；线上 772 KB–1.30 MB，背景与按钮切图齐全（首轮线上截图因 SW 抢带宽缺背景，已按 PIT-0158 禁用 SW 注册 + 等切图 decode 后重截）。
- **留痕**：本条、`pitfalls.md` PIT-0167 / PIT-0168、`验收条件.md` ZY-159 / ZY-160、`design-host-podium.md` / `widget-host-podium.md`、`F:\ai\rule\WIKI.md` 2026-12-27 03:36 条、`偏好.md` U-304 / U-305、`踩坑归档.md` P-535 / P-536、`总验收条件.md` Z-107 / Z-108。
