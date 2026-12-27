# W-009 说明书

> 类型：小工具主文档 ┃ 状态：**可交互 v4.0（2026-12-24，简要说明改一整段+设置开始/游戏中/结算流程；详细规则按官方原文核对；15 款官方说明书 199 页逐页图与查看器（含印加宝藏 8 页用户实拍图）；21 款 B 站教学视频；保留星杯传说/忍者之夜/超级兔女郎公司改名）** ┃ 归属项目：桌游 `F:\ai\zhuoyou`
> 线上：`https://cbw-sky.github.io/zhuoyou/widgets/w-009-manual/design-manual.html`
> 页面：`F:\ai\zhuoyou\widgets\w-009-manual\design-manual.html`
> 数据：`F:\ai\zhuoyou\widgets\w-009-manual\data\manuals-data.js`
> 登记表：`F:\ai\zhuoyou\wiki_桌游\README.md`

## 一、定位

为每款桌游按统一、简单好记的模板记录规则和玩法要点：

1. 开局前帮玩家快速了解怎么玩；
2. 游玩中回答玩家的规则疑惑；
3. 根据用户提供的规则内容生成或更新说明书，依据说明书回答，不编造规则；缺少的内容向用户确认或说明未记录。

## 二、模板（固定九段）

### 2.1 介绍这款桌游（五段）

| 序 | 字段 | 口径 |
|---|---|---|
| 1 | 游戏背景 | 世界观或情境 |
| 2 | 你的角色 | 玩家扮演什么 |
| 3 | 最终目标 | 要达成什么，并归入大类（先达到某个目标 / 先获得多少分 / 击败对手或阵营 / 某些棋子比对手多 / 未归类） |
| 4 | 达成目标的方法 | 用「目标 + 获得方法」写，例如「需要获得 100 分；得分方法有购买货物、摧毁敌方货物、升级自己的货物」 |
| 5 | 附加条件与细节 | 从笼统到详细，逐步说明条件、所需资源、限制和例外 |

### 2.2 基础流程（四段）

| 序 | 字段 | 口径 |
|---|---|---|
| 1 | 设置流程 | 牌怎么摆、每人抽几张、其他开局前设置 |
| 2 | 开始流程 | 选角色并放置、决定谁先开始 |
| 3 | 游戏中流程 | 每回合可选行动、回合结束能做什么，按玩家听得懂的顺序 |
| 4 | 结算流程 | 什么条件触发结算、是否公平轮、怎么结算判胜负 |

## 三、内容口径（用户 2026-12-23 定）

1. **纯文本**：规则内容一律纯文本录入保存，不用规则书图片、截图或扫描件当内容来源；页面里九段各自一个文本框，分开存，不塞成一坨。
2. **不编造**：默认数据文件 `data/manuals-data.js` 不预置任何规则正文；阿瓦隆2：亚瑟传奇作为样例条目已搭好九段结构，未录入的字段统一显示「未记录」。
3. **游戏条目范围**：只列项目里已出现的桌游——阿瓦隆2：亚瑟传奇、瞎掰王、璀璨宝石：宝可梦、卡卡颂、花砖物语、拉斯维加斯、日本麻将；没列明的不编内容。
4. **存档**：用户录入的说明书存浏览器 `localStorage`（键 `zhuoyou.manual.games.v1`），不改默认数据文件；点右上「编辑说明书」可改当前条目，点「新增游戏」可加新条目。

## 四、规则问答口径

1. **没填 Key**：只用本地已录入条目做关键词匹配（中文二元组）回答，命中哪个字段就返回该字段全文并标注命中来源；九段全空或匹配不到时直接说「没记录 / 还没有录入」，不编造。
2. **填了 DeepSeek Key**：Key 由用户在页面里自己填、只存本机 `localStorage`（键 `zhuoyou.manual.apikey.v1`），页面不预置任何密钥。
3. **请求结构**（按用户原话口径）：
   - 地址 `https://api.deepseek.com/chat/completions`，模型 `deepseek-chat`，`stream:false`；
   - 系统提示只写「你是《游戏名》的规则助手」加边界（不确定 / 没记录直接说没记录，不要编造规则），**不塞整本规则**；
   - 用户消息先拼本局实况（人数、阵营配比、本局启用角色），再拼玩家问题；
   - 不做联网搜索。
4. **本局实况**：页面右侧三栏输入「本局人数」「阵营配比」「本局启用角色」，按当前游戏分别保存在会话内存，切换游戏各自保留。

## 五、界面与素材

- 整页沿用启动页通用 UI：`ui\sliced\背景1.png`（单独层 `blur(15px)`）+ `rgba(26,23,19,.30)` 压暗、`ui\sliced\边框1.png` 九宫格外框（`96 / 30px / 0 round`）、`ui\sliced\1ui\` 的 `1ui_12/13/14_frame_*` 三块面板框与 9 个字段图标、`ui\sliced\常用\btn_03_arrow_left_green.png` 返回键、`ui\sliced\icon\说明书.png` logo。
- 不自创配色，不用其他工具页皮肤；圆角、间距、字号按启动页口径（`.app` 内边距 24/30/20、顶栏底线 `#E9E1D3`、主文字 `#231E18` / `#2A2118`、次文字 `#5E5548` / `#6B5E4D`、弱文字 `#948672`）。（用户点名例外：2026-12-24 顶栏右侧「新增游戏」与官方说明书查看器的上一页 / 下一页 / 关闭 / 叉改用整站深褐 + 金色按钮皮肤，见 14.7；2026-12-25 详情区「官方说明书」入口 `#btnOfficial` 也改用同一套皮肤，见 14.8；其余按钮未点名仍为原样。）
- 滚动条全部自绘 7px 细轨道（`::-webkit-scrollbar` + `scrollbar-width/scrollbar-color` 两套都写）。
- 启动页 `design\design-shell.html` 增加第 9 张入口「说明书」，用 `ui\sliced\icon\说明书.png`，既有 8 张入口不动。
- 约定：以后所有小工具的 logo 统一放 `F:\ai\zhuoyou\ui\sliced\icon\`。

## 六、文件结构

```text
widgets/w-009-manual/
├── design-manual.html        # 可交互页面（唯一运行文件）
├── data/manuals-data.js      # 模板定义 + 默认游戏条目（不含规则正文）
└── widget-manual.md          # 本文件
```

## 七、验收记录（2026-12-23 v1.0）

脚本 `F:\ai\zhuoyou\.tmp\w009-verify.mjs`（无头 Chrome + CDP，本地 http + `file://` 直开）：**44/44 PASS，0 FAIL**。

- 1440×900 与 1920×1080：三栏面板都在视口内（1440 三栏 `l/t/r/b` 分别落在 `86/165/298/824`、`312/165/968/824`、`982/165/1354/824`），页面无横纵溢出，图片全加载，`pageerror 0` / console error 0。
- 九段模板齐全，默认全部显示「未记录」；默认选中「阿瓦隆2：亚瑟传奇」；7 个游戏条目可切换。
- 编辑浮层：录入纯文本保存后正文立即显示，刷新后仍在（`localStorage`）；浮层在两档都在视口内。
- 本地问答：空条目时答「还没有录入任何规则」；录入「护身符…」后问「护身符什么时候发放？」命中「附加条件与细节」并返回原文。
- DeepSeek 请求（stub `fetch` 验证）：系统提示只含规则助手 + 边界，不含规则正文；用户消息顺序为「本局实况（人数/阵营配比/本局启用角色）→ 玩家问题」；地址 / 模型 / 鉴权头正确；Key 存 `localStorage` 并可清除。
- 启动页：9 张入口（既有 8 张 + 说明书），图标全加载，无溢出；`file://` 直开两页正常。
- 截图：`F:\ai\zhuoyou\.screenshots\w009_1440x900_main.png`、`w009_1440x900_editor.png`、`w009_1920x1080_main.png`、`w009_1920x1080_editor.png`、`w009_shell_1440x900.png`、`w009_shell_1920x1080.png`。

## 八、阿瓦隆2 样例填充清单（2026-12-23 v1.1）

> 口径：每段正文末尾带「来源：…」行；页面显示来源、讲解员朗读时跳过来源行。6–10 人档身份配置按用户要求显示「未记录」，不自行补。

| 段落 | 状态 | 主要来源（项目内文件 / 外查） | 缺项 |
|---|---|---|---|
| 1 游戏背景 | 已填 | `F:\ai\zhuoyou\阿瓦隆2亚瑟传奇_规则核准_20261220.md`（§〇）；`F:\ai\zhuoyou\.tmp\quest\quest_zh.txt`（中文说明书 14 页抽文 p1–2） | 无 |
| 2 你的角色 | 已填 | `quest_zh.txt`（二、三、四、八、九）；`widgets\w-007-host-podium\data\host-podium-data.js`（boards / roleMeta）；`规则核准`（§一、§三） | 无 |
| 3 最终目标 | 已填（大类：击败对手或阵营） | `quest_zh.txt`（二、七）；`规则核准`（§4）；`host-podium-data.js`（T34–T38、dcRules） | 无 |
| 4 达成目标的方法 | 已填 | `quest_zh.txt`（六、七）；`规则核准`（§二、§4）；`host-podium-data.js`（T12–T29） | 无 |
| 5 附加条件与细节 | 已填 | 身份配置：`host-podium-data.js` 的 `boards[2].required` / `deal` / `either`（用户指定来源）；任务人数 / 双失败：`规则核准`（§二）、`阿瓦隆2亚瑟传奇_角色配置对照表_20261220.md`（表 B）、`quest_zh.txt`（六）；魔法指示物 / 领袖 / 护身符 / 角色能力 / 变体：`quest_zh.txt`（四、六、八、九、十、十一）、`规则核准`（§二、§三、§4.4、§六）、`host-podium-data.js`（roleMeta、amuletRounds、T13、T19–T21、dcRules）；角色译名冲突：`角色配置对照表`（表 C、C1–C11） | **6–10 人档身份配置：未记录（待用户确认）**；未知角色变体 / 猎杀变体未逐条抄录（正文指向中文说明书第十节） |
| 6 设置流程 | 已填 | `quest_zh.txt`（四）；`host-podium-data.js`（amuletRounds、boards[2].required）；`规则核准`（§一、§二） | 6–10 人档身份配置：未记录 |
| 7 开始流程 | 已填 | `quest_zh.txt`（五、九（二））；`host-podium-data.js`（T02–T11）；`规则核准`（§二.9、§三） | 无 |
| 8 游戏中流程 | 已填 | `quest_zh.txt`（六）；`host-podium-data.js`（T12–T22）；`规则核准`（§二） | 无 |
| 9 结算流程 | 已填（含触发条件、最终任务、猎杀、最后机会、公平轮口径、角色修正） | `quest_zh.txt`（七、八、九（二））；`规则核准`（§4.1–4.4）；`host-podium-data.js`（T23–T32、dcRules、roleMeta） | 无 |

- **外查权威来源核对**：`https://www.rulespal.com/quest/rulebook`（Quest Rulebook，2026-12-23 实读）用于核对 Objective / Setup / Reveal / Gameplay / Game End / Final Quest 章节；项目内已有 `规则核准`（底本为 Devir 官方西语 PDF + RulesPal 英文转写）与 `quest_zh.txt`（中文说明书 14 页 PDF 抽文，PDF 出处见 `阿瓦隆2亚瑟传奇_角色配置对照表_20261220.md`），流程与结算细节均已覆盖，未另造内容。
- **还缺**：① 6–10 人档身份配置（按用户要求先显示「未记录」，等用户确认）；② 未知角色变体 / 猎杀变体只写入口、未逐条抄录；③ 其余 6 款游戏（瞎掰王、璀璨宝石：宝可梦、卡卡颂、花砖物语、拉斯维加斯、日本麻将）九段仍为「未记录」，等用户录入。

## 九、讲解员（v1.1，Web Speech API 本地朗读）

- **入口**：中间「说明书」面板顶部 `讲解员` 栏（主按钮 `#btnNarrate`，图标用 `ui\sliced\1ui\1ui_01_play_blue.png`），点一下按九段顺序朗读当前游戏已录入内容（介绍五段 → 流程四段）。
- **朗读口径**：跳过空段（未记录不念）；朗读前统一走 `sanitizeSpeechText()` 过滤——删掉「来源：」整行、任何盘符/反斜杠路径（如 `F:\...`）、`.md` 等文件名、括号里的出处（含 § / PDF / 出处 / 来源 / 规则核准 / 对照表等）、URL 与引号反引号，只念人话正文；每段第一句前加段名（如「游戏背景：…」）；长段按句号 / 分号 / 问号切句，逐句排队朗读，避免浏览器长句截断。界面正文里的「来源：…」仍保留显示。
- **控制**：暂停 / 继续（`speechSynthesis.pause()/resume()`，按钮文案在「暂停 / 继续」间切换）、停止（`cancel()` 并清空高亮）；两档音色（`一 / 二`，优先取浏览器中文音色列表前两个；只有一个音色时音色二用 `pitch 0.85` 降调区分）、两档语速（`标准 1.0` / `慢速 0.85`）；朗读中换音色 / 语速会从当前句重启生效。
- **状态与高亮**：状态条显示「待命 · 按九段顺序念」「正在讲 N/9 · 段名」「已暂停 · 段名」「已念完 · 共 N 段」；当前段卡片加 `.is-speaking` 描边高亮并滚入视口。
- **边界**：只用浏览器自带 `speechSynthesis`，不联网、不引外部服务、不加任何依赖；浏览器不支持时按钮置灰并显示「当前浏览器不支持语音合成」；切换游戏 / 保存编辑自动停止朗读；九段全空时点讲解员提示「九段都未记录，没有可讲内容」。
- **验收记录（v1.1）**：脚本 `F:\ai\zhuoyou\.tmp\w009r2-verify.mjs`（无头 Chrome + CDP + 注入语音合成桩，本地 http + `file://` 直开）：**35/35 PASS**。覆盖：九段已填且有来源、6–10 人配比未记录、两档无溢出且讲解员栏与正文不重叠、切图全加载、pageerror 0；点讲解员第一句为「游戏背景：…」、九段顺序念完且不念来源行、暂停/继续/停止、换音色（Fake Male / pitch 0.85）、换慢速（0.85）、本地问答命中已填内容、切游戏自动停止、空条目提示、`file://` 直开。截图：`F:\ai\zhuoyou\.screenshots\w009r2_1440x900_main.png`、`w009r2_1440x900_narrating.png`、`w009r2_1920x1080_main.png`、`w009r2_1920x1080_narrating.png`。
- **线上验收（v1.1）**：脚本 `F:\ai\zhuoyou\.tmp\w009r2-online.mjs`（线上 `https://cbw-sky.github.io/zhuoyou/widgets/w-009-manual/design-manual.html`，两档 + 注入语音桩）：**16/16 PASS**（九段有来源、4/5 配比已填 / 6–10 未记录、无溢出且讲解员栏不压正文、19 张切图全加载、pageerror 0、讲解员九段顺序念完/暂停/继续/停止/换音色/换语速）。首次线上验收抓到讲解员用的 `2ui_03_btn_pause_orange.png`、`2ui_05_btn_close_green.png` 未入库导致 404，已补提交 `15cfdf8` 后复验全过（对应验收 ZY-036 / 新回写 ZY-063）。

## 十、v1.2：阿瓦隆2 九段按新写法重写 + 朗读过滤（2026-12-23）

### 10.1 朗读过滤

- 新增 `sanitizeSpeechText()`：先删「来源：」开头的整行，再删括号出处（含 § / PDF / 出处 / 来源 / 规则核准 / 对照表 / boards / roleMeta / Txx 等）、盘符与反斜杠路径、`.md/.png/.js/.json/.pdf/.txt` 等文件名、URL、引号反引号；界面仍显示来源行，朗读只出人话正文。
- 自动化用例：`F:\ai\zhuoyou\.tmp\w009r2-verify.mjs` 与 `F:\ai\zhuoyou\.tmp\w009r2-online.mjs` 新增「朗读全文不得包含 `F:\`、`.md`、`来源：`、反斜杠、括号出处、URL」断言，并加脏文本单测（含来源行 / 盘符路径 / `.md` / 括号出处 / URL / 反引号）；本地 39/39、线上 20/20 全过。

### 10.2 阿瓦隆2 九段重写（每段开头一句）

| 段 | 开头一句 | 写法要点 |
|---|---|---|
| 1 游戏背景 | 圆桌之上，亚瑟王麾下的骑士们正为远征任务集结，而莫德雷德的爪牙已暗中混入其中，伺机破坏任务。 | 2 句话，带出场景、身份、动机 |
| 2 你的角色 | 你是一名秘密效忠某一方的圆桌成员：开局会拿到一张角色牌，知道自己属于亚瑟的忠臣阵营还是莫德雷德的爪牙阵营，部分角色还带有专属能力。 | 只写你是谁、手里有什么、你要做什么，不重复目标 |
| 3 最终目标 | 亚瑟一方要让三次任务成功，或者在最终任务里准确指出所有莫德雷德的爪牙；莫德雷德一方要让任务失败三次（4 人局为两次），并在最终任务里躲过指认，或让盲眼杀手说中两名亚瑟一方角色的身份。 | 只用玩家能懂的话写怎么赢；页面不再显示「目标大类」分类名（数据里仍保留分类供编辑用） |
| 4 达成目标的方法 | 目标：让自己所属的一方先达成胜利条件。 | 目标 + 获得方法，按真实规则写 |
| 5 附加条件与细节 | 先看人数与身份配置：4 人局莫德雷德一方是摩根勒菲、盲眼猎手，亚瑟一方从教士、公爵、侍从三张牌里随机取两张，剩下一张面朝下扣置；……6–10 人档的身份配置未记录。 | 从笼统到详细：身份配置、上车人数、魔法指示物、领袖、护身符、角色能力、变体；身份配置仍取 `boards[2].required`，6–10 人保持未记录 |
| 6 设置流程 | 先把对应人数的玩家面板放在桌子中央，把计分标志、任务牌、退伍领袖指示物、魔法指示物摆在面板旁。 | 牌怎么摆、每人拿什么、开局前设置 |
| 7 开始流程 | 所有人确认角色与阵营后进入揭露阶段，由领袖宣读指令，莫德雷德一方在闭眼状态下互相识别。 | 发角色、秘密查看、揭露阶段、第一位领袖开始 |
| 8 游戏中流程 | 每个回合分三段：队伍编成、任务执行、过渡。 | 按玩家听得懂的顺序写每回合行动与回合结束 |
| 9 结算流程 | 触发结算有两种情况。第一种：亚瑟一方完成三次任务成功，亚瑟一方获胜；…… | 触发条件、最终任务、猎杀/最后机会、是否公平轮、平局判定（明确无平局） |

- 来源：各段末尾仍保留「来源：…」行，来源文件与 v1.1 相同（`规则核准`、`quest_zh.txt`、`host-podium-data.js`、`角色配置对照表`、RulesPal 外部核对）；界面可见、朗读过滤。
- 仍缺：6–10 人档身份配置（未记录，等用户确认）；未知角色 / 猎杀变体未逐条抄录；其余 6 款游戏九段仍为未记录。
- 验收：本地 + file:// `F:\ai\zhuoyou\.tmp\w009r2-verify.mjs` **41/41**；线上 `F:\ai\zhuoyou\.tmp\w009r2-online.mjs` **22/22**；两档无溢出、讲解员栏不压正文、切图全加载、pageerror 0；提交 `a92db58`、`2e84331`。截图 `F:\ai\zhuoyou\.screenshots\w009r2_1440x900_main.png`、`w009r2_1920x1080_main.png`、`w009r2_online_1440x900.png`、`w009r2_online_1920x1080.png`。

### 10.3 v1.3：来源行彻底移出页面可见区

- 用户可见区域彻底不出现来源行：`manuals-data.js` 的字段正文不再含「来源：」行，来源只保留在数据文件头注释与本文档第八节表格里供核对；`stripSourceLines()` 在渲染、编辑器取值、本地问答入口再兜底剔除，`sanitizeSpeechText()` 继续过滤朗读文本。
- 自动化断言：`document.body.innerText` 与所有 textarea 值、本地问答答案、讲解全文都不得出现 `F:\`、`.md`、`来源：`；两档本地 + file:// 41/41、线上 22/22 全过；验收回写 ZY-070（v1.2 朗读过滤与重写为 ZY-069；编号因并行会话占号两次顺延，避免与 W-007 的 ZY-064/068 冲突）。


## 十一、v2.0：玩家实玩反馈返工（2026-12-23 17:05）

1. **三页结构**：`viewPick`（进来只有选游戏，7 张卡片）→ 点卡片进 `viewManual`（该游戏说明书，返回键回选游戏）→ 右上「DeepSeek 问答」按钮进 `viewQA`（独立问答页，返回键回说明书）。不再同屏三栏。
2. **规则两版**：`manuals-data.js` 每款游戏有 `brief`（简要说明，九段，给讲解员念）与 `fields`（详细规则，玩家自己翻）；说明书页「简要说明 / 详细规则」页签切换，默认简要说明；讲解员只读 `brief`，不读 `fields`；编辑浮层每段两个输入框分别保存。
3. **通用切图 UI**：选游戏卡片用 `ui\sliced\1ui\1ui_13_frame_yellow.png` 外框 + `1ui` 图标 + `常用\btn_04_arrow_right_purple.png`，返回键 `常用\btn_03_arrow_left_green.png`，三页主面板 `1ui_12/13/14_frame_*`；删除旧列表样式。
4. **角色名统一**：以 `widgets\w-007-host-podium\data\host-podium-data.js` `roleMeta` 为唯一基准；`archduke.zh` 改为「公爵」，说明书全文对齐（「蛮夫」→「野蛮人」，「盲眼杀手」→「盲眼猎手」），不再出现「大公」这类第二套叫法。
5. **验收**：本地 `.tmp\w009r3-verify.mjs` 5 遍 × 61 项 = 305/305；线上 `.tmp\w009r3-online.mjs` 5 遍 × 26 项 = 130/130；1440×900 / 1920×1080 两档、各视图无溢出、切图全加载、pageerror 0、讲解词无路径；`file://` 直开通过。


## 十二、v2.1：讲解员只留第二个音色 + 删语速 + 清教程小字（2026-12-23 17:28）

1. 音色只保留第二个：`TTS.voiceIdx = 1`，优先取浏览器中文音色列表第 2 个（只有 1 个时用第 1 个并 `pitch 0.85`）；页面只留静态「音色 二」标签，无两项音色选项。
2. 语速选项删掉，固定 `rate = 1` 标准语速。
3. 清除教程式说明小字：选游戏/问答页说明段、页签副标题、讲解员状态尾巴、九段字段小字解释、问答 key-note / qa-hint / 输入框示例、聊天默认开场白、编辑浮层说明段与字段小字、顶栏副标题；只留页面名/游戏名、字段名、数据与操作按钮。
4. 验收：本地 5 遍 × 65 = 325/325，线上 5 遍 × 28 = 140/140；两档无溢出、切图全加载、pageerror 0；commit `ff9715b`。


## 十三、v3.0：新游戏 logo + 21 款两版九段全填 + 音量/点步/删 AI/加粗（2026-12-23 19:16）

1. 游戏列表扩到 21 款（新增 14 款新图标游戏，原有 6 款同步补全），卡片与说明书页头用 `ui\sliced\icon` 新游戏 logo；启动页入口图标不动。
2. 每款游戏 `brief` 与 `fields` 九段全填，全文 0 处「未记录」；详细规则用 `**关键**` 标记渲染加粗，比例控制在 <15%。
3. 讲解员：删除「音色 二」标签与音色/语速选项；页签行详细规则右侧加音量条（0–1，实时写 utterance.volume）；简要版九段卡片可点，点哪步从哪步开始讲，讲解途中点另一步立即切换。
4. 删除右上「编辑说明书」按钮（只留新增游戏）与整套 DeepSeek/AI 问答（页面、按钮、CSS、JS、Key 存储）。
5. PWA 预缓存重新生成（版本 `20261223-17`，337 文件）含全部新 logo；本地 5×49、线上 5×22、离线 5×115 全过；commit `1c9d8d8`。


## 十四、v4.0：简要说明重做 + 详细规则核对 + 官方说明书图片 + 教学视频（2026-12-24）

### 14.1 简要说明重做（21 款）

1. 简要说明由原九段改为 **1 段介绍 + 3 段基础流程**：
   - 介绍：一整段连贯的话，不分小标题，把背景、玩家角色、最终目标、达成方法、附加细节写在同一段；不再出现「游戏背景 / 你的角色 / 最终目标 / 达成目标的方法 / 附加条件与细节」五个小标题，`brief.intro` 内无换行。
   - 基础流程固定三段、按阶段顺序：**设置开始 → 游戏中 → 结算流程**（`brief.setup / brief.play / brief.end`，设置开始合并原设置流程与开始流程）。
2. 模板：`data/manuals-data.js` 新增 `template.brief`（intro + flow 三段）；详细规则继续用 `template.intro / template.flow` 九段不变。
3. 旧存档迁移：`localStorage` 里旧版九段 brief 会自动把五段介绍合成 intro、setup+start 合成设置开始，其余照旧；详细规则九段保持。
4. 讲解员：只念 brief；intro 不加小标题前缀，三段流程按「游戏中：… / 结束流程：…」念；状态显示 N/4；四段都可点从该段续讲；音量条、第二音色、标准语速不变。
5. 页面渲染：简要版介绍 paragraph 为无标题卡片，下方「基础流程」组标题 + 设置开始/游戏中/结算流程三张卡；详细规则页签仍为「介绍这款桌游（五段）+ 基础流程（四段）」九段原小标题。

### 14.2 详细规则按官方原文核对补齐

- 详细规则 9 个标题原样保留（游戏背景 / 你的角色 / 最终目标 / 达成目标的方法 / 附加条件与细节 / 设置流程 / 开始流程 / 游戏中流程 / 结算流程）。
- 核对与补齐（来源明细写在 `manuals-data.js` 文件头注释）：
  - 卡卡颂：官方 2021 版规则 PDF 核对，先手改「最年轻的玩家先手」；补充新版可选内容（5 个修道院长、12 张河流板块，首次可不用的口径）。
  - 达芬奇密码：按 Winning Moves 德国官网德语 PDF（6 页，757,545 B）核对：2–4 人（4 人局 3 张，其余 4 张）、2 张 dash 百搭进阶（可放相同数字之间/0 左/11 右，摆后不能动）、官方计分玩法 Punktspiel（猜中数字 10 分、6 或 dash 20 分、完全公开对手 50 分、轮末赢家加未公开数字）、英文版礼仪（不可写下猜测）、官方未规定平局；删除原先的「未记录」「锦标赛计分」旧写法。
  - 瞎掰王：按 2026-12-24 五款查证报告，无官方电子规则书；补官方发行方商品页配件（卡牌 300 张 63.5×88mm、指示物 25 个、说明书 1 本），其余未核实处照实标未记录。
  - 超级兔女郎公司：官方没有公开电子说明书；补 Game Market 官方页内容物（カード類 77 枚、説明書），二手中文规则页 78 张与官方 77 张不一致照实标「未核」；其余标未记录。
  - 恶魔轮盘：按五款查证报告补开发者置顶 FAQ 口径（Steam 版比 itch.io 多 4 个新道具、Double or Nothing 通关后解锁/赢 3 轮兑现或翻倍），无官方规则书照实说明。
  - 骗子酒馆：按五款查证报告补官方 Liar's Dice 快速参考图内容（掷骰、猜总数、质疑、输者喝毒药、2 瓶出局），注明 Steam「查看手册」链接是宣传图不是规则；无完整官方规则书照实说明。
- 口径：16 款可查全的游戏正文 **0 处「未记录」**；5 款无完整官方原文的游戏（瞎掰王 / 星杯传说 / 超级兔女郎公司 / 恶魔轮盘 / 骗子酒馆）保留的缺口照实标「未记录」。
- 保留本机未提交重写里的三款官方改名：星杯 → 星杯传说、忍者刺杀之夜 → 忍者之夜、兔女郎公司 → 超级兔女郎公司。

### 14.3 官方说明书图片（15 款 199 页）

- 目录：`F:\ai\zhuoyou\widgets\w-009-manual\official\<游戏id>\pNN.jpg`；v4.0 时 14 款 191 页已入库并进 PWA 预缓存（191 条）；2026-12-24 补印加宝藏 8 页后共 15 款 199 页，本次未改预缓存（`pwa\precache.js` 仍 `20261224-04`，新增 8 张未进清单）。
- 逐页转图来源（官方 PDF 用 PyMuPDF 逐页转 JPEG）：
  - quest（阿瓦隆2）：Devir 官方西语规则书 12 页
  - carcassonne：Z-Man / Hans im Glück 官方英文规则书 6 页
  - azul：Next Move 官方规则书 6 页
  - lasvegas：Ravensburger 新版官方规则书 6 页
  - riichi：EMA 2025 立直麻将规则 46 页
  - atonement：IELLO 官方规则书 12 页
  - burgundy：alea / Ravensburger 官方英文规则书 12 页
  - loveletter：Z-Man 新版官方规则书 16 页
  - davinci：Winning Moves 德国官方德语 PDF 6 页
  - niutou：AMIGO 官方规则书 28 页
  - ninja：Brotherwise 官方规则书 4 页
  - crown：Japanime Games 官方规则书 32 页
  - flip7：The Op 官方规则书 2 页
  - splendor-pokemon：项目内 3 张中文官方规则书照片（`F:\ai\zhuoyou\baokemengguize1/2/3.jpeg` 压缩入库）
  - inca（印加宝藏）：用户提供的实拍图 8 页（`F:\ai\zhuoyou\widgets\w-009-manual\shuoming\yinjiabaozang\1.jpg～8.jpg`，非官方 PDF 转图）；按 `official\davinci\` 基准（长边 1080 px、JPEG 73–136 KB）压缩存 `official\inca\p01.jpg～p08.jpg`（520–543×1080、90,117–133,549 B，JPEG 质量 88，2026-12-24 补齐）
- 无官方说明书图片的 6 款（瞎掰王、星杯传说、德州扑克、超级兔女郎公司、恶魔轮盘、骗子酒馆）页面按钮显示「官方说明书：未记录」（禁用），不编造图片；骗子酒馆官方快速参考图本次网络取不到也标未记录。
- 查看器：说明书页「官方说明书」按钮可点开浮层，显示页图、上一页/下一页、页码 N / M、关闭；支持鼠标、键盘 Esc、遮罩关闭；`file://` 直开可看图。

### 14.4 教学视频（21 款共 41 条 B 站链接）

- 每款 1–2 个：赎罪之旅 1 条，其余 20 款各 2 条；全部用 S-016 Agent-Reach `bilibili search` 搜索并 `bilibili read` 核验标题 / UP / 时长，优先播放量高、时长短的教学向视频。
- 页面资料行显示「教学视频」+ 视频标题链接（`target=_blank` 新窗口，页面不显示 URL）；无官方图游戏资料行仍保留视频。
- 超级兔女郎公司在 B 站只找到试玩 / 实况（无纯教学），照实放两条试玩链接并在本文件与数据注释写明；其余游戏均有教学向视频。
- 数据字段：每款 `videos: [{ title, url, author, duration }]`，注释里保留 `official.images` 列表，页面与朗读不出现来源 / URL 文本。

### 14.5 验收记录（v4.0）

- 本地：`F:\ai\zhuoyou\.tmp\w009r4-verify.mjs` 两档（1440×900 / 1920×1080）+ `file://`：**63/63 PASS**（日志 `F:\ai\zhuoyou\.tmp\w009r6\verify-final.log`）：
  - 修好原两条坏断言：L194「未记录」口径改为把 brief/fields 正文一并采集后再判（不再恒真），L254 段数断言改为按 end 段实际分句数 `endChunks` 比较（不再恒假）。
  - 新增断言：brief 4 段且 intro 单段无小标题/无换行、三段流程顺序、16 款 0 未记录 + 5 款照实未记录、14 款官方图计数与逐款首页加载、7 款无图未记录、21 款 1–2 个 B 站链接新窗口、查看器打开/下一页/关闭、新增游戏浮层 4+9 字段、`file://` 官方图可看。
  - 反向验证：故意给 quest intro 注入换行 + 给 quest 详细规则注入「（未记录）」→ 脚本 55/63 报红（含「未记录」口径与关键断言），恢复后 63/63 全过。
- PWA：`pwa\precache.js` 版本 `20261224-02` → `20261224-03`，529 文件 / 88,119,845 B（84.04 MB），含 191 张官方说明书图（因并发会话有未跟踪素材，用干净 worktree 跑 `.tmp/gen-precache.mjs` 同逻辑生成后回填）。
- 线上：`.tmp\w009r6\online-verify.mjs` 两档 **16/16 PASS**（数据 `manuals-data.js` 164,570 B、`precache.js` `20261224-03`、官方图 200；浏览器禁用 SW 注册以隔离 84MB 预缓存占满慢速链路；页面静态资源与交互实测通过）。
- 截图：`F:\ai\zhuoyou\.screenshots\w009r5_online_1440x900_pick.png`、`_brief.png`、`_viewer.png`、`_full.png` 及 1920×1080 同四张。
- 提交：`aa20273`（主体）+ `a1c2420`（查看器上下页按钮不折行 + 预缓存 03）。
- 边界：只动 W-009 数据 / 页面 / 官方图 / 预缓存与对应文档；未动并发会话的 W-001 / W-002 / W-003 / design-shell / ui/logo3.png / ui/dice_roll_card_game.wav。

### 14.6 印加宝藏官方说明书补录（2026-12-24）

- 来源：用户提供的实拍图 8 页 `F:\ai\zhuoyou\widgets\w-009-manual\shuoming\yinjiabaozang\1.jpg～8.jpg`（1,442,094–2,186,131 B/张，竖拍 1387×2760～1802×3616，页序 1～8 与页脚页码一致）；`shuoming\niutouwang\` 4 张源图与 `official\niutou\` 28 页未动。
- 压缩基准：`official\davinci\`（达芬奇密码）6 张 1080×1080、73,137–136,292 B（中位 101,862 B）；按长边 1080 px 等比缩放 + JPEG 质量 88 + optimize 压到 `F:\ai\zhuoyou\widgets\w-009-manual\official\inca\p01.jpg～p08.jpg`：538×1080 / 520×1080 / 527×1080 / 531×1080 / 528×1080 / 532×1080 / 543×1080 / 527×1080，字节依次 133,549 / 103,232 / 120,247 / 90,117 / 111,305 / 96,283 / 112,244 / 90,317 B（合计 857,294 B）。
- 数据改动：`data\manuals-data.js` 文件头注释第 15 条写明来源为用户提供实拍图与压缩基准；`inca.official.images` 由 `[]` 改为 `../official/inca/p01.jpg`～`p08.jpg` 8 条；查看器 HTML / JS / CSS 未改。
- 验证：`.tmp\w009-inca-verify.mjs` 1440×900 / 1920×1080 / 390×844 三档共 90/90 PASS（`.tmp\w009-inca-verify.log`）；逐页翻 1→8 页码 / 路径 / 真实像素 / 上下页禁用态正确，第 8 页回翻再翻回、Esc 关闭、0 报错 0 404；三档无溢出（390×844 浮层 342×780，页图 100×205 px 在框内，但三栏排版下偏小，是否改手机查看器待用户点名）。
- 边界：未 commit、未 push、未改 `pwa\precache.js`；截图 `.screenshots\w009_inca_{1440x900,1920x1080,390x844}_viewer_p01/p04/p08.png`。

### 14.7 顶栏与官方说明书查看器按钮换整站皮肤（2026-12-24）

- 触发：用户原话「还有那个官方说明书的界面，里面那些按钮怎么又他妈用的是原本的那个 UI，丑的要死那个 UI，上面那个叉什么上页下页关闭都用的那个」。
- 范围（只改点名 5 个按钮）：顶栏右侧「新增游戏」`#btnNewGame`；官方说明书查看器 `#viewer` 里右上角关闭叉 `#viewerClose`、上一页 `#viewerPrev`、下一页 `#viewerNext`、底部关闭 `#viewerCloseBtn`。文案、位置、尺寸、功能与查看器翻页 JS 未动；未点名的页签 / 官方说明书入口 / 教学视频链接 / 讲解员按钮 / 新增游戏浮层按钮与叉保持原样。
- 改动（只改 `design-manual.html` 的 `<style>`，新增 L411–L454）：深褐渐变底 `linear-gradient(180deg,#3a2a1e 0%,#291d17 100%)` + 金色细边 `rgba(242,213,124,.52)` + 金色字 `#f2d57c` + 内高光 / 内暗边 / 落影；悬停金边提亮 `rgba(242,213,124,.88)` + 金色柔光 + 上移 1px；按下 `scale(.97)`；`:focus-visible` 2px 金色焦点环；禁用态 `opacity .42` + 虚线边、无阴影；关闭叉 32×32 不变改圆形（`border-radius:50%`），对齐其它工具右上角圆键。
- 实测：`.tmp\w009-inca-verify.mjs` 三档 90/90 PASS（`.tmp\w009-inca-verify-afterbtn.log`）；`.tmp\w009btn-shot.mjs` 两档采集改后计算样式（`.tmp\w009btn-shot.out.txt`）：`#btnNewGame` 86.8×38、`#viewerClose` 32×32 / 半径 50%、`#viewerPrev` 64×32 禁用 `opacity .42`、`#viewerCloseBtn` 68.4×40，`#editorClose` 仍为旧样式 `rgb(244,236,221)`，`#btnNewGame` 在说明书页仍 `display:none`；`.tmp\w009r4-verify.mjs` 59/63（4 条失败全为脚本写死「14 款官方图 / inca 无图」的过期数据断言，inca 20:23 已补 8 页，与按钮外观无关）。
- 边界：未 commit / 未 push / 未改 `pwa\precache.js`；未动图片与 `data\manuals-data.js`；截图 `.screenshots\w009btn_{1440x900,1920x1080}_{pick,pick_hover,brief,viewer_p01,viewer_p02_hover_next,viewer_p02_hover_close,viewer_p02_hover_x}.png` 及 `w009btn_*_crop_{x,prev,next,close,newgame,newgame_hover}.png`。
- 留痕：`F:\ai\zhuoyou\验收条件.md` ZY-127、项目坑 PIT-0134、总坑 P-496、总验收 Z-072。

### 14.8 详情区「官方说明书」入口按钮换整站皮肤（2026-12-25）

- 触发：跨会话任务——把详情区那个「官方说明书」入口按钮 `#btnOfficial`（`.refbtn`）也换成和顶栏「新增游戏」、查看器上一页 / 下一页 / 关闭 / 叉同一套 UI 皮肤；只改皮，文案、尺寸、位置、点击行为一律不动；用现有已入库的同一套贴图，不新找素材、不新造图。
- 改动（只改 `F:\ai\zhuoyou\widgets\w-009-manual\design-manual.html` 的 `<style>` 皮肤块 L411–L456，1 file +7 −2；改前 61,341 B / SHA256 `251D0C958CAECA65CAACFD5DE5F05EE48EAA19BA01AC940761D82D452118B8F7` → 改后 61,521 B / 1,489 行 / SHA256 `44CD39BEF074B7307793F54781A8F38AD437617C785DAADA41EC1280CBB4826C`）：
  1. 在既有皮肤选择器里加 `.refs .refbtn` 五处：常态（`.tb-actions .btn, .refs .refbtn, .viewer-sheet .btn, .viewer-sheet .x-btn`）、悬停 `.refs .refbtn:hover:not(:disabled)`、按下 `.refs .refbtn:active:not(:disabled)`、焦点 `.refs .refbtn:focus-visible`、禁用 `.refs .refbtn:disabled`（与查看器 `.btn:disabled` 同口径 `.42 / not-allowed / dashed / 无阴影`）；注释同步写上「详情区『官方说明书』入口」。
  2. 未改 DOM / 文案 / 图标 / JS / 数据 / 其它样式：`#btnOfficial` 仍为 `.refbtn`，图标仍是既有 `ui\sliced\1ui\1ui_05_menu_purple.png`，未新增任何图片素材（页面背景图 URL 数 31→31）。
- 实测（CDP 无头 Chrome 真鼠标事件，1440×900 / 1920×1080 两档）：
  - 改前基线 `.tmp\w009-refbtn-verify.mjs before` → `.tmp\w009-refbtn-before-local.json`；改后 `.tmp\w009-refbtn-verify.mjs after` → `.tmp\w009-refbtn-after-local.json`；对比 `.tmp\w009-refbtn-compare.mjs` **34/34 PASS**（`.tmp\w009-refbtn-compare-local.log` / `.json`）。
  - 文案与尺寸：可用态（阿瓦隆2，12 页）文案「官方说明书」/ title「共 12 页」/ 可点，按钮 **109.5×32**，1440×900 位置 (126, 285)、1920×1080 位置 (366, 332.42)，图标 17×17、资料行与「教学视频」标签矩形与改前逐项 0 偏差；禁用态（骗子酒馆，0 页）文案「官方说明书：未记录」/ title「官方说明书图片：未记录」/ 禁用，按钮 **157.91×32**，位置 (126, 285) / (366, 368.44) 与改前一致；字体 12px/800、内边距 0 12px、圆角 10px、gap 6px、高 32px 未变。
  - 点击行为：真实鼠标点 `#btnOfficial` 打开查看器「1 / 12」、图 `official/quest/p01.jpg` 1080×1466 加载完成、上一页禁用 / 下一页可点，点下一页到「2 / 12」，Esc 关闭（open=false / aria-hidden=true）；禁用态真点不打开查看器；与改前逐项一致。
  - 皮肤：改后计算样式 color `rgb(242, 213, 124)`、背景 `linear-gradient(rgb(58, 42, 30) 0%, rgb(41, 29, 23) 100%)`、边 `rgba(242, 213, 124, 0.52)`、box-shadow 与 `#btnNewGame` 逐字相同；悬停提亮渐变 `rgb(74, 53, 39)→rgb(51, 36, 27)` + 金边 `rgba(242, 213, 124, 0.88)` + 柔光 + `translateY(-1px)`，与 `#btnNewGame` 悬停一致；Tab 聚焦 `outline: 2px solid rgb(242, 213, 124)` / offset 2px；禁用态 opacity .42 / cursor not-allowed / 虚线边 / 无阴影。
  - 资源与截图：0 404 / 0 请求失败 / 0 控制台报错 / 0 页面异常，页面 2 张 `<img>` + 31 个背景图 0 破图，无溢出；改前改后整页截图逐像素 diff（`.tmp\w009-refbtn-diff.py` / `.tmp\w009-refbtn-diff.json`）差异只在按钮外扩 28px 区域内（1440 差 4,736 像素、1920 差 4,729 像素，框外 0 差异）；截图 `.screenshots\w009-refbtn-before\` / `w009-refbtn-after\` / `w009-refbtn-online\`（每档 5 张：整页 brief、按钮特写、悬停、禁用、查看器）。
- 提交 / 线上：只 stage `widgets/w-009-manual/design-manual.html` 1 个文件（`git diff --cached --name-only` 核对，禁 `git add -A`；他人未提交改动未入提交），commit `acccf9cc9d7d9c935ab5fb67f68976b2394acc8f`（父 `4163c3d`，2026-12-25 01:50:27 +0800，1 file +7 −2），经代理 `127.0.0.1:7890` push main `4163c3d..acccf9c`；`.tmp\w009-refbtn-pages-poll.py` 01:51:32 ALL_UPDATED（200，61,521 B / SHA256 `44CD39BEF074B7307793F54781A8F38AD437617C785DAADA41EC1280CBB4826C` = 提交 blob）；线上直连两档实测 `.tmp\w009-refbtn-verify.mjs online` → `.tmp\w009-refbtn-online.json`，与本地基线对比 **34/34 PASS**（`.tmp\w009-refbtn-compare-online.log` / `.json`），截图 `.screenshots\w009-refbtn-online\`。`pwa\precache.js` 仍 `self.ZHUOYOU_VERSION = '20261224-04'`，未动。
- 留痕：`F:\ai\zhuoyou\验收条件.md` ZY-143、`F:\ai\zhuoyou\wiki_桌游\pitfalls.md` PIT-0150、`F:\ai\rule\踩坑归档.md` P-520、`F:\ai\rule\总验收条件.md` Z-090、`F:\ai\rule\WIKI.md` 2026-12-25 01:53 条、`F:\ai\rule\偏好.md` 2026-12-25 01:53 条、`F:\ai\rule\Skill登记表.md` 六。未获用户「验收通过」，只写助手自检。


## 十四之九、官方说明书 13 款外文规则书汉化 + 压图（2026-12-25 03:27，commit dd3385a / 9fe6971）

- **范围**：`official/` 下 13 款外文规则书（atonement、azul、burgundy、carcassonne、crown、davinci、flip7、lasvegas、loveletter、ninja、niutou、quest、riichi）全部替换为中文译文页；`inca`、`splendor-pokemon` 原本已是中文实拍图，未动。
- **文件约定**：仍为 `official/<id>/pNN.jpg`（JPEG，无 PNG），`data/manuals-data.js` 的 `official.images` 显式挂载；仅 `flip7` 由 2 页长条拆为 12 页（p01..p12），清单同步为 12 条；其余 12 款页数、路径名不变。`pwa/precache.js` 与 `ZHUOYOU_VERSION` 未动（U-277）。
- **翻译**：`F:\ai\boardgame-translator` 项目 `translate_pdf`（pdf2zh + DeepSeek 保排版、`_VFONT` 去斜体跳过）；DocLayout 误判页面用 `_probe\manual_cn\translate_manual.py` 的 `blocks`（文本行按字号/列分组、面积大到小画框、x1 内收 2.2pt、skip_map 保留 15 分装饰图）或 `relabel` 逐页混用：atonement/quest/niutou/loveletter/riichi 整本 blocks；carcassonne p4 blocks + 其余默认；flip7 12 页按页选 relabel/blocks/默认。
- **压图**：JPEG `optimize=True`，长边 900px / quality 64；crown 850px / quality 60；flip7 900px 长边。13 款 186→198 页：30,308,504 B → 15,307,585 B（50.5%）；全站 official 32,422,097 B → 17,421,178 B（53.7%）；209 文件全 JPEG。逐本明细见 `F:\ai\boardgame-translator\_probe\manual_cn\final_stats.json`。
- **实测**：本地浏览器 riichi 1/46→2/46 + 150% 缩放可读、flip7 1/12→12/12；线上直连 riichi 1/46→2/46、flip7 1/12→10/12→12/12、crown 1/32→2/32；线上 211 URL 全 200、198 图字节与本地一致；截图 `F:\ai\boardgame-translator\screenshots\`。留痕：`验收条件.md` ZY-147、`wiki_桌游\pitfalls.md` PIT-0154、`wiki_桌游\README.md` 03:27 条。


## 十五、v4.1：选游戏页人数筛选 + 新增 涂鸦6 / 谁是伪人（2026-12-28）

- **数据（`F:\ai\zhuoyou\widgets\w-009-manual\data\manuals-data.js`）**
  - 21 款既有条目各补 `players: { min, max }`（取自各自 `sub` 与规则正文；`flip7` 为 `{ min: 3, max: null }`，表示「3 人以上」无上限；`roulette` 为 `{ min: 2, max: 2 }`）。
  - 新增 `tuya6`「涂鸦6」：`sub` 3–5 人 · 涂鸦牌型，`players` 3–5，`goalType` 击败对手或阵营；`official.images` 接 `../official/tuya6/p01.jpg`（来源：`F:\ai\tuya6\说明书.jpg`，长边 1080 / JPEG 质量 88 压缩，274,095 B）；`videos` 空（未记录）。
  - 新增 `weiren`「谁是伪人」：`sub` 3–12 人 · 身份造句，`players` 3–12，`goalType` 先获得多少分；`official.images` 空、`videos` 空（官方说明书图片未记录）。
  - 两款游戏的 `fields` 各段末尾保留「来源：」行（页面渲染与讲解员统一 `stripSourceLines()` 剔除，只在数据与文档里可查）。
- **页面（`F:\ai\zhuoyou\widgets\w-009-manual\design-manual.html`）**
  - 选游戏页 `panel-head` 下新增 `#countBar`：`人数` 标签 + `#countChips` 按钮组（`全部` + 1 人..12 人，选项由全部游戏 `players` 并集动态推导）+ `#countSum` 计数（`共 23 款` / `N 人可玩 · M 款`）。
  - 交互：点某个人数 → `state.countFilter = N`，只保留 `gameMatchesCount(g, N)`（`players.min ≤ N ≤ players.max`，`max:null` 按 `N ≥ min`）的桌游并高亮该按钮；再点同一个或点「全部」→ 恢复全部 23 款；从说明书返回选游戏保留当前筛选；自定义无人数条目只在「全部」出现，卡片 chip 显示「支持 人数未记录」。
  - 每张卡片 `.pick-info` 内新增 `.pick-range` + `.chip`「支持 X 人」（`playersLabel()`：`N 人` / `N–M 人` / `N 人以上` / `人数未记录`）；未改动既有标题、`sub` 文案与样式。
  - `normalizeGame()` 保留 `players`；`loadGames()` 合并旧 `localStorage` 存档时以基础数据回退（基础 23 款仍有 `players`，旧自定义条目 `players:null`）。
  - `window.__manual.snapshot()` 新增 `countFilter` / `countOptions` / `visibleIds` 与 `games[].players`（供自动化核对）。
- **验证**：`F:\ai\temp_20261228_31\verify-w009-count.mjs`（CDP 无头 Chrome + `--mute-audio` + 1112×834 + 真鼠标点击 + SW/缓存绕过）本地 **60/60 PASS**、线上 **结果见交付**，0 控制台报错 / 0 请求失败 / 0 ≥400；各人数条数 `1:1、2:13、3:19、4:22、5:14、6:10、7:9、8:9、9:7、10:6、11:3、12:2`。
- **未动**：其它页面、配色、既有文案、`pwa\precache.js`（U-277）。
