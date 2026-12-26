# 踩坑归档（Pitfalls）

> 用途：记录已经发生的错误，并在同类任务开工前复查，避免重复踩坑。
> 规则：错误发生当天登记；**做相关任务前先读本文件**；编号 `PIT-NNNN` 只增不减。

## 登记流程

1. 出错 → 先止血，再记录，不凭记忆口头带过。
2. 按下方模板新增条目，编号顺延。
3. 写清“预防检查项”，必须能直接执行（例如“改圆角前先确认安全区避让”）。
4. 在索引表补一行，并把关联文件 / 小工具填上。
5. 排查同类位置是否还有相同问题，结果写入条目。

## 索引

| 编号 | 标题 | 关联 | 日期 |
| --- | --- | --- | --- |
| PIT-0001 | flex 子项 min-width:auto 导致窄屏横向溢出被裁切 | W-001 / 外壳 | 2026-11-28 |
| PIT-0002 | fixed + left:50% 的居中浮条宽度被半屏挤压 | 外壳 | 2026-11-28 |
| PIT-0003 | 无头 Chrome 390 宽截图实际按约 500 布局 | 外壳 / W-002 / 截图流程 | 2026-11-28 |
| PIT-0004 | 仅改 URL hash 不会重载页面，演示参数不生效 | W-002 / 截图流程 | 2026-11-28 |
| PIT-0005 | `.is-hidden em` 选择器误伤目标卡状态文案 | W-002 | 2026-11-28 |
| PIT-0006 | border-radius 不改变命中区域，圆形按钮实际命中方形 | W-002 | 2026-11-28 |
| PIT-0007 | 透明覆盖层没设 pointer-events 拦掉下层全部点击 | W-001 | 2026-11-29 |
| PIT-0008 | 归零态 stage::after 放射环挡住大圆点击 | W-001 | 2026-11-29 |
| PIT-0009 | 「按住计时」误把实时时长当反馈显示 | W-002 | 2026-11-29 |
| PIT-0010 | 牌桌画布写死 16:9；编辑器只存 dataURL 会抹掉 URL 贴图 | W-005 | 2026-12-14 |
| PIT-0011 | 导入无贴图档 → 46 槽贴图清零、排山退回旧横带 | W-005 | 2026-12-14 |
| PIT-0012 | 「已贴 42/46」是分母用了可见槽位，不是丢图 | W-005 | 2026-12-14 |
| PIT-0013 | 编辑器多出横贯桌心的牌带（双渲染 + 竖排双旋转） | W-005 | 2026-12-14 |
| PIT-0014 | 发布/分享 127.0.0.1 本地服务页被拒（dynamic target port not allowed） | W-005 | 2026-12-14 |
| PIT-0015 | 同一目录两组体积数字都对，差的是测量时间点（见条目区） | W-005 | 2026-12-14 |
| PIT-0016 | 开局转盘「指针不转」：新建元素同一帧改 transform，过渡不触发 | W-005 | 2026-12-14 |
| PIT-0028 | 负号看不见：`负.png` 是棕色圆角块不是减号，3px 硬投影又把细横杠拆成「=」 | W-005 终局页 / 牌桌分数 | 2026-12-16 |
| PIT-0029 | 「看不出牌局结束」：终局页 cqw 字号在手机缩到 4.7px，被飞原因混在小字里 | W-005 终局页 | 2026-12-16 |
| PIT-0030 | 按钮「点了没反应」先查绝对定位遮罩：`.lockmask` 盖住整条步进器 | W-005 条件页 | 2026-12-16 |
| PIT-0031 | 改值函数只重算不重画，输入框永远显示旧数字；连庄不重置 `S.deal` 会卡住下一局 | W-005 记分 / 开局流程 | 2026-12-16 |
| PIT-0032 | 布局里 `hidden` 的模板槽不进渲染循环；牌桌走 `slotContent()` 不是 `baked*`；`z=23` 会被中央板(25)/局名(36)盖住 | W-005 牌桌 / ALL LAST | 2026-12-16 |
| PIT-0040 | 三麻只有三面牌山，布局里那条上侧 `wall_top` 不在 `wallSideKeys()` 里 → 序号落到 0 号，与下侧重号，王牌/宝牌在两条墙同时出现 | W-005 牌桌 / 三麻 | 2026-12-18 |
| PIT-0041 | 记分页点一张牌就整页重绘：滚动归零＋和牌张行高变化 → 牌库整排位移，连点必点错；长按删除还要吃掉补发的 click | W-005 记分页 / 手动录牌 | 2026-12-18 |
| PIT-0042 | 计分页按座位旋转：`transform:rotate()` 会整体覆盖 `.sheet` 的 `translate(-50%,-50%)`，弹层跑出屏幕；手机端 `margin:auto` 也不给负值，必须用 `left:calc(50% - 100dvh/2)` 重新居中 | W-005 记分页 / 朝向 | 2026-12-19 |
| PIT-0043 | 打补丁时锚点落在「同段新增函数」上 → 只搬了后半段，前面的 `pushMeld` 没进线上文件，运行时报 `pushMeld is not defined`；锚点必须落在改动区外 | 双文件同步 / patch 脚本 | 2026-12-19 |
| PIT-0047 | 座位数组只建到「当前人数」：6 张卡里第 5 张没位置，布局循环在 index 4 抛错中断，看起来像多出一张空白卡 | W-006 计分器 / 座位布局 | 2026-12-20 |
| PIT-0048 | 只看「卡与卡不重叠」漏掉「卡压到角落控件」：6 人时右上角卡片被人数 / 设定控件盖住一半 | W-006 计分器 / 6 人布局 | 2026-12-20 |
| PIT-0056 | 积分项网格的「宽项」排在中间留空洞 → 多出一整行；上下两排按百分比各算边距会叠 8px | W-006 计分器 / 积分项布局 | 2026-12-20 |
| PIT-0058 | 「整站压暗一档」只改 CSS 变量不够：颜色大多是硬编码字面量；匀速压暗会压低大面积中灰底上的深字对比度，深色要按比例收 | 启动页 / W-001 / W-002 / W-003 配色基线 | 2026-12-20 |
| PIT-0072 | 响应式新页面只验用户点名的两档尺寸：手机横屏时表盘被上下排布的控件挤到 163.8px；结果区提示文字在 390 宽折行掉字 | W-008 转指针 | 2026-12-21 |
| PIT-0073 | 有现成背景图不用，页面又自造米褐渐变底（用户「背景图给你都不用是吧」） | W-008 转指针 | 2026-12-21 |
| PIT-0092 | 当前玩家金色光效被 hover 规则按特异性覆盖丢失，放大光效前先把悬停态并入同一套高亮 | W-001 回合倒计时 | 2026-12-23 |
| PIT-0096 | 骰子玩家编号牌用底盘背景图贴下缘，被圆形裁剪与骰面压住；改独立角标 + 验收只认正面骰面盒、不同 3D 隐藏面 | W-003 掷骰子 | 2026-12-23 |
| PIT-0106 | 设置页只留人数：不许把全部人数平铺在屏幕上，收进右上角单按钮点开选择、选完收起；旧设置抽屉 / 旧文案 / 旧流程控件要整段清除 | W-002 随机起始玩家 | 2026-12-23 |
| PIT-0108 | 人数选项写死在静态 HTML + 菜单靠 max-content 撑宽：缺项/裁切难发现；改由 MIN–MAX 常量生成 + 固定宽度网格 + 逐项在视口内可命中断言 | W-002 随机起始玩家 | 2026-12-23 |
| PIT-0119 | 准备/倒数/开始提示字太小、准备太短、无音效，玩家不知道什么时候开始；改固定槽位大字 + 4 秒准备 + 3/2/1 倒数 + 复用 wav 提示音并让计时与「开始」同一刻 | W-002 随机起始玩家 | 2026-12-24 |
| PIT-0135 | 拉斯维加斯把步长 10000 做成「1 分 = 1 万」显示折算（点 + 显示 1），且上限写死 4 位 9999 记不了 1 万分；改按实际分数显示、上限 99999 | W-006 计分器 | 2026-12-24 |
| PIT-0137 | 计分器三款游戏上限不一致（花砖 / 卡卡颂 4 位 9999、拉斯维加斯 5 位 99999），用户要求统一 999999；上限并成 `MAX_SCORE = 999999`、位数改 6 位并同步阈值 | W-006 计分器 | 2026-12-24 |

## 条目模板

```markdown
## PIT-0001 一句话标题

- 日期：YYYY-MM-DD
- 场景：在做什么任务时发生
- 现象：看到的错误表现，保留原始报错关键行
- 原因：根因，不确定就写“待查”并注明假设
- 处理：怎么修的
- 预防：下次做同类任务的检查项（可执行）
- 同类排查：其他位置是否也有该问题，结论
- 关联：小工具 / 文件 / 文档
```

## 记录区

## PIT-0001 flex 子项 min-width:auto 导致窄屏横向溢出被裁切

- 日期：2026-11-28
- 场景：做启动页与 W-001 计时器设计稿，需要在手机 390px 宽视口下验收
- 现象：手机视口下右侧卡片与玩家格被裁掉，页面实际宽约 470px；`body{overflow:hidden}` 直接切掉超出部分，且没有任何滚动提示
- 原因：`.app` 是 `.desk`（`display:flex`）的子项，flex 子项默认 `min-width:auto`，`width:min(1240px,100%)` 无法收缩到内容最小宽度以下
- 处理：给 `.app` 显式加 `min-width:0`，两页同时修复
- 预防：任何放在 flex 容器内的主容器（卡片、面板）一律显式写 `min-width:0`；窄屏验收必须用真实 390×844 视口渲染，不能只看桌面截图缩略
- 同类排查：`design-shell.html`、`w-001-turn-timer/design-turn-timer.html` 均已加；`.tb-left` 原本已有 `min-width:0`
- 关联：外壳、W-001 回合倒计时

## PIT-0002 fixed + left:50% 的居中浮条宽度被半屏挤压

- 日期：2026-11-28
- 场景：给外壳增加第三个预览入口（起始玩家），在 390 宽视口复核
- 现象：底部预览条的“设计稿预览”被压成两行竖排，浮条整体变高并压住底栏文字
- 原因：`.preview-bar` 为 `position:fixed; left:50%` 且未定宽，fixed 元素的 shrink-to-fit 可用宽度只按“从 left 到容器右缘”计算（约半屏），flex 子项因此把标签挤到换行
- 处理：给浮条显式 `width:max-content` + `max-width:calc(100vw - 16px)`，标签 `white-space:nowrap`；手机端卡片底部内边距 54 → 62
- 预防：任何 `left:50%` 居中的 fixed 胶囊/浮条，一律显式写 `width:max-content`（或定宽），并用真实 390 视口确认单行、不压内容
- 同类排查：外壳预览条已修；W-001 / W-002 页面无同类固定居中浮条
- 关联：外壳

## PIT-0003 无头 Chrome 390 宽截图实际按约 500 布局

- 日期：2026-11-28
- 场景：用 `chrome --headless --window-size=390,844` 复核手机视口
- 现象：截图文件宽 390，但页面按两列大卡渲染，第二张卡在右侧被裁掉，容易误判成 CSS 横向溢出
- 原因：桌面 Chrome 有最小窗口宽度（约 500px），`--window-size` 低于它时布局视口仍是约 500，截图只截了左侧 390
- 处理：改用 CDP `Emulation.setDeviceMetricsOverride({width:390,height:844,mobile:true})`，再 `Page.captureScreenshot`
- 预防：手机视口验收必须走设备模拟；看到“右侧整块被裁”先确认布局视口宽度，不要直接改 CSS
- 同类排查：外壳手机图、W-002 `ui-mobile.png` 均已用 CDP 重拍
- 关联：外壳、W-002、截图流程

## PIT-0004 仅改 URL hash 不会重载页面，演示参数不生效

- 日期：2026-11-28
- 场景：用 CDP 给 W-002 v2 的各演示态连续截图，地址只有 `#state=...` 在变
- 现象：第一张之后状态全部不生效，`phase` 仍停留在上一张的状态（例如一直是一人一次），截图与预期不符
- 原因：同一文档仅改变 `location.hash` 不会重新加载页面，`applyParams()` 不会再次执行，状态自然保留
- 处理：每次导航加唯一查询参数 `?t=<时间戳>` 再带 hash，强制重新加载；截图与自动化脚本都按此处理
- 预防：任何依赖 URL 参数直达的演示页，截图/验收时必须加 cache-busting 查询参数；导航后先读页面内状态变量确认已生效
- 同类排查：W-002 的截图脚本已改为 `?t=n#state=...`；其他工具的 hash 演示若接入截图流程需同样处理
- 关联：W-002 随机起始玩家、截图流程

## PIT-0005 `.is-hidden em` 选择器误伤目标卡状态文案

- 日期：2026-11-28
- 场景：W-002 v2 需要在目标卡右上角显示“已抽取 · 隐藏中”
- 现象：揭晓前右上角状态文案完全不显示，只有“隐藏秒数”标题
- 原因：v1 写的 `.target-card.is-hidden em{display:none}` 本意只隐藏单位“秒”，实际命中卡片内所有 `<em>`，把状态文案一起隐藏
- 处理：收窄为 `.target-card.is-hidden .tc-main em{display:none}`，`.revealed` 同理
- 预防：用后代选择器隐藏局部元素时，先确认该类名下是否还有同标签的语义元素；优先加专属类名，不用裸标签选择器
- 同类排查：`target-card` 内 `tc-head` / `tc-main` 两处 `<em>` 已逐一核对
- 关联：W-002 随机起始玩家

## PIT-0006 border-radius 不改变命中区域，圆形按钮实际命中方形

- 日期：2026-11-28
- 场景：W-002 同时按住改为“中央方框内任意位置可按”，一人一次仍需“只认圆形”
- 现象：pointerdown 绑到方框后，一人一次模式在圆外四角按下也会开始计时
- 原因：CSS `border-radius` 只影响绘制与裁剪，不改变元素命中测试；圆形按钮的点击区域仍是整个矩形
- 处理：一人一次分支用圆心距离判断（`Math.hypot(dx,dy) <= 半径`），圆外直接 return；同时按住则不判断，方框全区域有效
- 预防：凡是“视觉是圆形、只允许圆内响应”的交互，不能依赖 `border-radius` 当命中边界，必须做几何判断或 `clip-path`
- 同类排查：W-001 的大圆按钮若需要严格圆内点击，也应加同样判断；当前未出现误触反馈，暂不改
- 关联：W-002 随机起始玩家

## PIT-0007 透明覆盖层没设 pointer-events 拦掉下层全部点击

- 日期：2026-11-29
- 场景：W-001 部署到 GitHub Pages 后，用户实测「点中间大圆不开始计时」「返回键没反应」
- 现象：页面渲染正常、无控制台报错，但大圆、暂停、上一位/下一位、+5/-5 全部点击无响应；返回键单击也没反馈
- 原因：`.seat-layer` 是 `position:absolute;inset:0;z-index:4` 的全卡片透明容器，未设 `pointer-events:none`。它盖在舞台（z-index 2）和侧边按钮（z-index 3）之上，命中测试全部落在它身上，点击无法到达大圆与按钮；返回键虽在 z-index 6 可点，但当时是「连点两次」交互，单击只弹提示，看起来像没反应
- 处理：`.seat-layer` 加 `pointer-events:none`，`.seat` 单独加 `pointer-events:auto`；返回键改为单击直接返回，并显示 0.9 秒「已返回开局」反馈
- 预防：任何 `position:absolute;inset:0` 的全屏/全卡片容器，只要本身不接收事件，必须显式写 `pointer-events:none`，需要交互的子元素再单独开 `auto`；验收时不能只看截图，要用 `document.elementFromPoint(中心)` 确认命中的是目标元素
- 同类排查：`.table::after` 已设 `pointer-events:none`；`.snap`、`.ghost` 也已设；`#snapLayer` 无定位不覆盖。全项目其余覆盖层逐一核对无此问题
- 关联：W-001 回合倒计时；验证参数 `#probe=1` 输出 `PROBE:dial`

## PIT-0008 归零态 stage::after 放射环挡住大圆点击

- 日期：2026-11-29
- 场景：W-001 线上实测「倒计时归零后点中间大圆不进入下一位」
- 现象：归零显示正常，但点大圆毫无反应；点击中心命中的是 `.stage`，不是 `#dial`
- 原因：`.table[data-state="zeroed"] .stage::after` 用 `inset:-38px` 画出旋转虚线环，但没有 `pointer-events:none`。伪元素属于 `.stage`，命中后事件目标是 stage，挂在 `#dial` 上的 click 不触发
- 处理：给该伪元素补 `pointer-events:none`
- 预防：任何作为“装饰覆盖”的伪元素（`::before/::after`）都必须显式 `pointer-events:none`；归零、暂停等状态专属装饰要单独检查，不能只看默认态
- 同类排查：`.table::after`、`.ghost`、`.snap`、`.seat-layer` 均已设；全项目其余状态伪元素核对无同类问题
- 关联：W-001 回合倒计时；验证参数 `#state=zeroed&clicktest=1`、`#sec=2&autostart=1&clicktest=late`


## PIT-0008 桌面三栏布局在平板竖版被压扁

- 日期：2026-11-29
- 场景：W-002 在 iPad 竖版（820×1180、768×1024）打开
- 现象：三栏被挤成窄条，文字换行、面板互相叠压，整体看起来“竖版全乱”
- 原因：布局只为桌面（1440）和手机（≤640）写了断点，641–1120px 竖版没有专门规则；仅靠 `max-width:1120px` 的两栏网格在平板竖版仍放不下三块内容，且 `min(94%, …)` 在窄 flex 容器里把方框压小
- 处理：新增 `@media (min-width:641px) and (max-width:1120px) and (orientation:portrait)` 单列堆叠；再为 `max-height:1080px` 的矮平板把“玩家顺序 / 目标+玩法”并排，配 `grid-template-areas:"pad pad" "queue side"`；方框用 `min(100%, …)` 避免被压缩
- 预防：响应式验收必须覆盖“桌面 / 平板竖版 / 手机”三档；断点不能只按宽度，竖版平板要叠加 `orientation:portrait`；截图后用 `document.documentElement.scrollWidth === clientWidth` 与 `arena.scrollHeight` 判断有无横向溢出或纵向裁切
- 关联：W-002 随机起始玩家；截图脚本 iPad 视口必须 `mobile:true`（见 PIT-0003）

## PIT-0009 “按住计时”玩法误把实时时长当作反馈显示

- 日期：2026-11-29
- 场景：W-002 同时按住模式，在中央持续显示已按住秒数（如 4.28）与进度环
- 现象：用户反馈“游戏进行中显示持续时间，这个游戏还有什么意义”，玩法本质被破坏
- 原因：把“计时器需要实时读数”的通用做法套到“心中默数、尽量贴近目标秒数”的玩法上；玩家可以直接读数，不再需要默数
- 处理：进行中框内只保留目标数字与“保持按住”提示，隐藏实时秒数、持续时间、按压时长与进度环；全部手指离开后才统计并揭晓差值
- 预防：涉及“凭感觉/默数”的玩法，先确认哪些数值是给玩家看的、哪些只用于判定；判定值在结束前不得反馈到界面
- 关联：W-002 随机起始玩家

## PIT-0010 牌桌画布写死 16:9，预览纵向被压 0.805；编辑器只存 dataURL 会抹掉 URL 贴图

- 日期：2026-12-14
- 场景：W-005 编辑器 1194×834 平板预览 vs 牌桌页逐槽比对
- 现象：横向差值全 0，纵向 y/h 全部 ×0.805；编辑器打开一次后 ui-layout.json 里 26 个 `texture.src` 全变空
- 原因：牌桌 `.mj.baked` 写死 `aspect-ratio:16/9`，1194×834 的 iframe 里画布只有 1194×671；编辑器 `devicePayload()` 导出贴图只写 `{name,dataURL}`，URL 型贴图被当成 dataURL 写回，下一次读 `texture.src` 就没了
- 处理：画布改用 `--sw/--sh` 舞台比例，`?stage=WxH` 时画布正好 W×H；编辑器导出按 `^data:` 分流，URL 保留为 `src`、只有内嵌图才写 `dataURL`
- 预防：凡是「预览与编辑器 1:1」的验收，先打印画布实际 rect（不是 CSS 声明值）；贴图字段导出/导入必须成对检查 `src` 与 `dataURL` 两种形态
- 关联：W-005 rev27；断言脚本 `_tmp_r27.js`（46 槽 rect 差 0.02px、牌山 8 条几何断言）

## PIT-0011 导入无贴图档 → 46 槽贴图清零、排山退回旧横带

- 日期：2026-12-14
- 场景：W-005 用「frames-only（只有坐标没贴图）」存档在编辑器导入后自动 POST 回磁盘
- 现象：`ui-layout.json` 46 槽 `texture` 全为 null；`wall_right` 807,217 rot0、`wall_left` 340,207 rot180；牌桌只剩分数数字/牌山/场风
- 原因：编辑器进页 GET `/api/layout` 按「磁盘即真相」import，保存时 `devicePayload()` 整包回写，`texture:null` 原样落回磁盘；旧存档里排山只有一副 179×16 / 593×53 横带，照抄就只剩一副
- 处理：数据只取用户最后存档 `F:\ai\zhuoyou\麻将参考\ui\ui-layout (2).json`（先备份、只读）；非排山槽位照抄，排山按定值重建四条独立槽位（597,647 / 597,187 / 367,417 / 827,417，400×40 / 40×400，rot 0/180/90/270，R230，17 幢）；缺图 20 张从 `麻将参考\ui`、`assets\riichi-score\ui`、`mjpface_default/back.png` 裁，写前自检 46 槽 46 图
- 预防：改布局前先数 `slots.length` 与 `texture.src` 非空数，两个都必须 46；空图存档禁止整包回写；改完必须浏览器整屏看牌桌页 + 编辑器
- 关联：W-005 rev28；`F:\ai\zhuoyou\.tmp\w005\verify.js`、`build-layout.js`、`gen-textures.ps1`

## PIT-0012 「已贴 42/46」是统计分母用了可见槽位，不是丢图

- 日期：2026-12-14
- 场景：W-005 编辑器右下角贴图统计
- 现象：文件里 46 个 `texture.src` 全非空，编辑器显示「已贴 42」/「42/46」
- 原因：`renderSlotList()` 用 `visibleSlots()` 做分母；三麻预览跳过上家 4 个座位槽 + 上边牌山共 5 个，隐藏槽也不在可见集，分母缩成 41/42
- 处理：分母固定 `state.slots.length`，分子统计全量 `effTex`；另外显示「舞台显示 N」「隐藏 X」，`title` 列出未贴图槽位名
- 预防：所有「已贴 X/Y」类统计分母用全集；数量旁必须能列出缺哪几个
- 关联：`ui-editor.html` build 2026-12-14-0252

## PIT-0013 编辑器多出一条横贯桌心的牌带（贴图＋内置牌背两套渲染、竖排双旋转）

- 日期：2026-12-14
- 场景：W-005 编辑器舞台 vs 牌桌页
- 现象：编辑器 y≈417 有橙色牌带从 x≈170 横到 x≈1030 穿过桌心，牌桌页没有
- 原因：牌山槽位同时画 `.tex` 贴图与 `.wrow` 内置牌背排；`.wrow` 竖排用了 `.v{flex-direction:column}` 又叠 `rotate(90deg)`，两次旋转抵消成横排
- 处理：有贴图时不再生成 `.wrow`（只画贴图，与牌桌同源）；无贴图兜底牌排竖排不再叠加角度
- 检验：`#slots` 可见 `.wrow` = 0；`elementFromPoint` 桌心只命中骰子区/舞台；两页同区域裁块并排比对
- 关联：`ui-editor.html` build 2026-12-14-0259





## PIT-0014 发布/分享 127.0.0.1 本地服务页被拒（dynamic target port not allowed）

- 日期：2026-12-14
- 场景：W-005 要发布 / 分享 `http://127.0.0.1:8770/widgets/w-005-riichi-score/design-riichi-score.html`
- 现象：发布流程直接返回 `{"error":"dynamic target port not allowed"}`；该页本身还依赖同目录 `ui-layout.json`（46 槽坐标与贴图 src）与 `/api/events`，换端口也带不走贴图，脱离 8770 就是空桌
- 原因：发布端只接受固定域名 / 静态文件，回环地址 + 动态端口的「本机预览服务」不在允许范围；页面按编辑器实时联动设计，布局与贴图都靠运行时读盘
- 处理：另出单文件版 `design-riichi-score_standalone_20261214.html`（12.08 MB）：`ui-layout.json` 平板档 46 槽内联成 `STANDALONE_LAYOUT`（px→百分比），46 槽贴图去重成 35 张 dataURL 索引表，字体 / 桌布 / 分数条 / 牌背 / 数字 / 场风 / 骰子库全部内嵌；`ensureLayout()` 优先套内联快照，`loadEditorLayout()` 与 `watchLayout()` 在 `window.__RIICHI_STANDALONE__` 下首行返回
- 预防：凡是要发布 / 分享的页面，先问「`file://` 双击能不能自己打开」；不能就先导单文件版，并用 CDP 抓 `Network.requestWillBeSent` 确认除文档外只有 `data:`，同时数 46 槽可视内容与四面牌山朝向
- 同类排查：`widgets/*/serve.js` + `8770` 下的所有页面（W-001~W-005、`ui-editor.html`）→ 分享/发布前都要走单文件导出 → **可能触发**；`ui-editor.html` 属编辑器工具，不对外分享，保持本地服务形态 → **不适用**
- 关联：`F:\ai\zhuoyou\widgets\w-005-riichi-score\design-riichi-score_standalone_20261214.html`、`F:\ai\zhuoyou\.tmp\w005\build-standalone.js`、`F:\ai\zhuoyou\.tmp\w005\verify-standalone.js`、截图 `F:\ai\zhuoyou\.screenshots\w005_standalone_1194x834_20261214.png`

## PIT-0015 同一目录两组体积数字都对，差的是测量时间点

- 日期：2026-12-14
- 场景：W-005 交接 v3 §1.1 写 `F:\ai\zhuoyou\麻将参考` 的体量
- 现象：交接文档按 v2 写成「24 张实体牌照片」；用户口径 88,766 MB / 84,654 文件（含 `ui\blender\chajian` 87,445 MB / 77,087 文件）；2026-12-14 04:00 实测只剩 97 个文件 / 52.9 MB（55,452,867 B），`chajian` 目录不存在——三组数字互相矛盾
- 原因：用户在 03:48~04:00 之间自行删除了 `F:\ai\zhuoyou\麻将参考\ui\blender\chajian`（Blender 插件与资产库，含 24,268 MB 未完成下载残档 `.qkdownloading`、`asset.zip` 14,256 MB、`EasyEnv.zip` 6,024 MB），删除前后同一路径差 87 GB；交接只记了一个时间点的结果，没标测量时间
- 处理：现状按 04:00 实测写（97 个文件 / 52.9 MB，根 31 张 PNG、`ui\` 66 个文件，含只读基准 `ui-layout (2).json`），同时补历史注记（删除前 87,445 MB / 77,087 文件，全仓 88,766 MB → 2,434.4 MB / 33,885 文件，2026-12-14 04:00 实测），两组数字都带时间点
- 预防：体积 / 文件数 / 目录清单类数字必须带测量时间（YYYY-MM-DD HH:MM）；目录被删除或迁移后，交接只改现状、不删历史注记；两组数字对不上时先问「是不是不同时间点」，不要直接判对方错
- 关联：`F:\ai\zhuoyou\widgets\w-005-riichi-score\交接_W-005日麻牌局助手_v3_20261214.md` §1.1 / §1.3

## PIT-0016 开局转盘「指针不转」：新建元素同一帧改 transform，CSS 过渡不触发

- 日期：2026-12-14
- 场景：W-005 牌桌页点「开始」走开局定风转盘（`beginDeal()` → `spinDealWheel()`）
- 现象：转盘一点都不转，直接定格在结果扇区；从第一帧起 `getComputedStyle(#wheelDisc).transform` 就是终点矩阵（例如 `matrix(0.707107,-0.707107,0.707107,0.707107,0,0)` ≡ 315°），控制台无报错，节拍音效照响
- 原因：`renderDealStage()` 用 `innerHTML` 新建 `#wheelDisc`（本身没有初始 `transform`），`spinDealWheel()` 在同一个任务里紧接着写 `style.transition` + `style.transform = rotate(2475deg)`。元素还没有「改动前的计算样式」，过渡拿不到起点，浏览器直接把终点值当终值渲染；顺带 `none → rotate(2160°+)` 这种跨写法即使插值也会按矩阵分解抄近路
- 处理：生成 `#wheelDisc` 时带 `style="transform:rotate(0deg)"`；`spinDealWheel()` 改为先写 `transition:none` + `rotate(0deg)`、读一次 `offsetWidth` 强制布局，再在 `requestAnimationFrame` 里写 `transition:transform 2.7s cubic-bezier(.12,.86,.05,1)` 与 `rotate(360*6 + (360-center))deg`
- 预防：任何「动态插入 + 立刻加动效」的元素，先落初始态 → 强制一次布局 → 下一帧再写目标值；验收必须采样动画中段的 `getComputedStyle().transform`（矩阵要逐帧变化）+ 截中间帧，不能只看最后停在哪
- 同类排查：本页其余动效——`.die` 的 `dieShake` 走 CSS `animation`、`.all-last` 出场走 `animation`、`.lizhi-pop` 走 opacity/transform 但元素是常驻的 → **不适用**；`ui-editor.html` 没有「新建即过渡」写法 → **不适用**；`.wheel-disc` 本身是当前唯一「重建后立刻过渡」的位置 → **已触发**（1 处，已修）
- 关联：`F:\ai\zhuoyou\widgets\w-005-riichi-score\design-riichi-score.html` L1159（初始 0°）、L1196-1217（rAF 起转）；单文件版 `design-riichi-score_standalone_20261214.html` 重建后同源；探针 `F:\ai\zhuoyou\.tmp\w005\probe-wheel.js`、`probe-crop.js`

## PIT-0017 牌山开局指示左右全反：按「DOM 序号」算堆位，没按牌山这一圈的物理手性

- 日期：2026-12-14
- 场景：W-005 牌桌页开局掷骰后，牌山上高亮「起始牌堆 · 第 N 幢」与金色王牌区（宝牌 4 幢 + 杠牌堆 3 幢）
- 现象：用户连发多张截图——骰 6 时指示跑到右柱中段、骰 9 时落到第 8~11 幢、骰 4 时起始牌堆与宝牌区整体错位；越靠边的点数错得越多，且四面墙错的方向还不一样
- 原因：旧实现把「四面墙各自 1..17 的 DOM 序号」直接当堆位用（`breakIndexForSide` 里 bottom/left 用 `count-stacks+1`、right/top 用 `stacks`），既没有把四面接成一圈，也没处理各家「右手端」在哪、更没处理牌山槽位 rot180 会翻转 DOM 的画⾯顺序；王牌还写死成「本面最后 7 幢」，跨角就整个错
- 正确做法：把四面牌山接成一个环，按行牌方向（逆时针＝下→右→上→左）连续编号 0..4N-1（下 左→右、右 下→上、上 右→左、左 上→下）；每家右手端固定是「本面 base+count-1」，出目 S 的断点＝右手端−(S−1)；断点往逆时针 7 幢＝王牌（前 4 幢宝牌指示牌、后 3 幢杠牌堆），往顺时针 4 幢＝起始牌堆；所有判定都用「环上偏移 off」做，跨角自然成立
- 以后怎么检查：不要只截图肉眼看。用 CDP 把四面的 `.ws` 坐标读出来，按「各面从右手端数第几幢」反推期望集合（dead 7 / start 4 / brk 1 / kan 3），与渲染出来的 class 集合逐一比对；同一套断言至少覆盖 4 个开门者 × 多种点数（本项目 `verify-wall.js` 默认跑 庄3点4 / 庄0点6 / 庄0点9 / 庄1点7 / 庄2点11）
- 证据位置：`F:\ai\zhuoyou\widgets\w-005-riichi-score\design-riichi-score.html` 的 `wallRing() / wallIndex() / ringOffset() / breakIndexForSide() / wallInner()`；探针 `F:\ai\zhuoyou\.tmp\w005\verify-wall.js`；截图 `F:\ai\zhuoyou\.screenshots\w005_wall_d3_s4.png`、`w005_wall_d0_s6.png`、`w005_wall_d0_s9.png`
- 同类排查：三麻（`wallSideKeys()` 只给下/右/左、每面 18 幢，环长 54）同样按本条走 → **已覆盖**；`ui-editor.html` 只画圆点不判开局 → **不适用**

## PIT-0018 贴图是绝对定位、文字是静态流：底图把名牌文字整个盖住，看着像「字太暗」

- 日期：2026-12-14
- 场景：W-005 牌桌四家名牌（`gen-name.png` 深蓝底金边）+ 名字文字，用户反馈「玩家1/2/3/4 座位上方那行字根本看不清」
- 现象：文字能看见轮廓但整体发暗、对比极低，像蒙了一层深色玻璃；改文字颜色、加 `text-shadow` 都没明显改善
- 原因：`.texfill{position:absolute;inset:0}` 是定位元素，`.seat-name` 是普通静态流元素；同一层里定位元素永远画在静态元素之上，于是深色名牌底图盖在文字上面，只透出一点轮廓
- 正确做法：让文字进入定位层并抬高（`.seat-name{position:relative;z-index:2}`），再补对比（亮字 + `-webkit-text-stroke` 细深描边 + 双层暗投影）；凡是「底图 div + 文字 div」同槽的结构都要检查这一条
- 以后怎么检查：放大截一块名牌区域看名称是否锐利可读；用 `getComputedStyle` 确认文字元素 `position` 不是 `static`、`z-index` 高于底图
- 证据位置：`F:\ai\zhuoyou\widgets\w-005-riichi-score\design-riichi-score.html` 的 `.seat-name` / `.texfill` 规则；截图 `F:\ai\zhuoyou\.screenshots\w005_name_zoom.png`
- 同类排查：同页所有 `slotContent()` 里先铺 `plate` 再写文字的分支（局名 / 本场已按用户要求去掉底图，只剩文字）→ 已逐条看过；编辑器预览面板若也套底图+文字，同样适用 → **可能触发**

## PIT-0019 选择项只刷结果不重渲染：点了没反应，用户以为「选不了」

- 日期：2026-12-14
- 场景：W-005 记分弹窗「和牌方式 → 荣和 → 放铳者」
- 现象：点「玩家3」「玩家4」没有任何视觉变化，选中态一直停在默认那家；算分结果其实按新的人算了，但用户看不到，反馈成「荣胡选不了玩家」
- 原因：`setDiscarder(i)` 只写了 `draft.discarder = i` 再 `refreshScoreResult()`（只改结果区 DOM），而选中态的 class 是在 `renderScoreSheet()` 里生成的；同页其它 setter（`setMethod` / `setWinner` / `setSub`）都走重渲染，只有这一个漏了
- 正确做法：凡是「选中态写在整块重渲染里」的选项，点击一律走重渲染（`renderScoreSheet()`）；只刷局部结果的老写法要一起清掉，避免两套并存
- 以后怎么检查：点一次选项，断言「该键带 on 类」+「其余键不带」，再断言 `draft` 里的值与高亮一致；只对 `draft` 断言不够
- 证据位置：`F:\ai\zhuoyou\widgets\w-005-riichi-score\design-riichi-score.html` 的 `setDiscarder()`；探针 `F:\ai\zhuoyou\.tmp\w005\verify-r2b.js`（before 玩家2* → after 玩家4*）；截图 `F:\ai\zhuoyou\.screenshots\w005_r2_method.png`
- 同类排查：弹窗里所有 `setXxx()` 都要扫一遍是否只写了 state → `setDiscarder` 已修；`toggleDraftRiichi` / `toggleHaitei` / `setDraftNum` 是复选框与数字输入，值的显示靠 `value`/`checked` 属性本身，重渲染与否都能看出来 → **不适用**

## PIT-0020 手牌「总张数」没算副露：统计口径要写清门前/副露/杠

- 日期：2026-12-14
- 场景：W-005 记分弹窗「手牌 / 和牌张」页的张数提示
- 现象：录了 4 张门前牌 + 一组刻子，提示还写「暗手牌 4/11 张 · 副露 1 组」，用户以为总数算错——总数应该把副露算进去
- 原因：`tileCountHint()` 只报 `draft.tiles.length`，副露张数完全没参与；且分母写死 `14 - 3*melds`，遇到杠（实体 4 张）口径也对不上
- 正确做法：总数＝门前手牌＋各副露实体张数（`m.tiles.length`，杠按 4 张），分母＝14＋杠数；文案写清「门前 A ＋ 副露 B」，别只给一个总数
- 以后怎么检查：构造「4 张门前 + 刻子 + 杠」断言显示 11/15；只断言 `draft.tiles.length` 会漏
- 证据位置：`F:\ai\zhuoyou\widgets\w-005-riichi-score\design-riichi-score.html` 的 `tileCountHint()`；截图 `F:\ai\zhuoyou\.screenshots\w005_r3_hand.png`
- 同类排查：所有「X/Y 张」「已贴 X/46」这类计数（编辑器槽位计数、识别张数、宝牌计数）都要按本条复核口径 → **可能触发**

## PIT-0021 全局替换 CSS 作用域时，先确认「弹窗类名」在 JS 里也有同名字符串

- 日期：2026-12-14
- 场景：W-005 把 `.score-sheet` 的样式提升为 `.sheet`（让所有弹窗统一换皮）
- 现象：直接对整份文件做 `.score-sheet → .sheet` 替换，56 处命中；但要先确认 JS 里的类名字符串（`cls: 'score-sheet'`）不带点，否则会被一起改坏
- 原因：类名在 CSS 里带点、在 HTML/JS 里不带点，盲目全量替换容易把 `'score-sheet'` 改成 `'sheet'` 后与既有 `.sheet` 基础样式打架
- 正确做法：只替换带点的选择器（`.score-sheet`），改完跑语法检查 + 开两个不同类型的弹窗（记分、设置/流局）看背景与按钮是否都变；同时重建单文件版再验一次
- 以后怎么检查：替换后 `grep` 统计带点/不带点两种写法，各弹窗各开一张截图
- 证据位置：`F:\ai\zhuoyou\widgets\w-005-riichi-score\design-riichi-score.html`；截图 `w005_settings_sheet.png`、`w005_four_riichi_draw.png`
- 同类排查：任何「局部作用域样式提升为全局」的改动 → **可能触发**

## PIT-0022 改「某个页面」前先确认那个页面还在渲染分支里

- 日期：2026-12-14
- 场景：W-005 被要求「把首页和开局设置两屏换成素材风格」
- 现象：``S.screen`` 默认值是 ``'setup'``，但 ``render()`` 里只有 ``finished`` 与 ``else → table`` 两条分支，设置 ``S.screen='setup'`` 后仍进牌桌，``#screen`` 里没有任何 ``.card``/``.btn``
- 原因：早期版本的首页/设置屏已被删掉，默认值成了死代码；用户说的「两屏」其实是牌桌外壳（顶栏、卡片、弹窗）的旧样式
- 正确做法：先在 ``render()`` 里确认分支，再定位真正在渲染的元素；把皮肤作用域从 ``body:not(.table-mode)`` 提到 ``body`` 覆盖牌桌外壳
- 以后怎么检查：``S.screen`` 赋值后打印 ``#screen`` 内 ``.card``/``.btn`` 数量，为 0 就说明该屏已不存在
- 证据位置：``F:\ai\zhuoyou\widgets\w-005-riichi-score\design-riichi-score.html`` ``render()``；截图 ``w005_skin_table_check.png``
- 同类排查：任何「改某个页面」的需求 → **可能触发**

### PIT-0023　旋转图被牌框裁成一条：要按「旋转后的视觉宽高」反推原尺寸

- **触发**：牌桌左右两面（竖着的牌山）宝牌指示牌横躺、与牌背对不齐、看着像没翻面。
- **原因**：`rotate(90deg)` 不改变布局尺寸，`width:100%;height:100%` 的图转完视觉变成 25×40，超出 38×24 的牌框被 `overflow:hidden` 裁掉。
- **解法**：把图的 `width` 设成牌框的**高**（用 `cqh`）、`height` 设成牌框的**宽**（用 `cqw`），再旋转；方向按牌顶朝桌外（左 90°、右 270°）。
- **自查**：`getBoundingClientRect()` 打印旋转元素与父框尺寸，两者不相等就会裁。
- **证据**：`.tmp/w005/verify-wall-allsides.js`、`.screenshots/w005_wall_dead_sheet.png`。

### PIT-0024　模型文件「存在」不等于「完整」：先量字节再怀疑代码

- **触发**：拍照识别一律抛 `Can't create a session. ERROR_CODE: 7 … protobuf parsing failed`。
- **原因**：`assets/riichi-score/model/mahjong-yolos-best.onnx` 被截断成 13,762,816 B（上游应为 37,963,138 B），文件头里 graph 字段声明的长度对不上，ORT 解析到一半就报错。
- **解法**：与上游 `nikmomo/Mahjong-YOLO` models/small 的 tree size 对齐；`raw.githubusercontent.com` 走不通时用 GitHub blobs API（`Accept: application/vnd.github.raw`）拿完整 blob 覆盖。
- **自查**：`[IO.File]::ReadAllBytes(path).Length` + 前 32 字节（`08 06 12 07 70 79 74 6f 72 63 68` 才是真 onnx）；ERROR_CODE 7 基本都是文件本身坏了，不是 runtime 配错。
- **证据**：`.tmp/w005/recog-batch.js` warmup、`.tmp/w005/recog-batch.json`（30 张 0 失败）。

### PIT-0025　重模型 + 云端视觉模型的三条新坑（2026-12-15）

1. **CDP 30s 超时**：`cdp-lib.js` 的 `cdp()` 默认 30s deadline，large 单图 16.7–30.6s，批跑第 9 张就 `WS timeout`。→ deadline 提到 240s。
2. **云端视觉模型返回空**：`deepseek-flash` 默认 reasoning，思考链写在 `reasoning_content`，正文最后才出，`max_tokens` 给小了就只有思考没有答案。→ `max_tokens:16000` + `response_format:{type:'json_object'}`，并把失败张数单独统计。
3. **牌码两套写法**：提示词 `1m`、内部 `m1`，不 normalize 会让对照准确率变成 7.4%（假低）。→ 比对前统一成「花色+数字」、赤 5 去 r。
- **证据**：`.tmp/w005/recog-batch-large.json`、`recog-deepseek.json`、`recog-compare.json`。

### PIT-0026　本地页「Failed to fetch」先怀疑 file://，别怀疑服务（2026-12-15）

- `fetch()` 读同目录 JSON，在 `file://` 下必然 `Failed to fetch`，而 `curl` 服务端却是 200。排查顺序：curl 服务 → 看 `location.protocol` → 页面是否给了可操作提示。
- 交付带数据的本地页时，同时给两份：**服务版**（可写服务端状态）＋**内联数据版**（`window.__PROOFREAD_DATA__` 注入，双击即用，只存 localStorage）。

### PIT-0027　过滤即丢弃 = 漏检；先问「这些数据该归谁」（2026-12-15）

- 以用户手改结果为标准答案测：张级 87.4%、漏检 51/435。主因不是模型，是 `zoneLayout` 把「不像副露的组」（≥5 张/单张）和 `classifyMeld` 判不成的组直接扔掉。
- 修法：不合规则的组**退回手牌**，最后统一按 `14 − 副露 − 和牌张` 截断 → 漏检 51→40、张级 87.4%→89.9%。
- 负结果（别再试）：上调置信度阈值净亏、窄条框过滤零效果、2 倍放大重跑数量不变。

### PIT-0028　负号看不见：`负.png` 是棕色圆角块不是减号，硬投影又把细横杠拆成「=」（2026-12-16）

- **触发**：一家被打到负分，牌桌与终局页的「-1000」只看得到 1000，用户看不出是负分。
- **原因（三层，叠在一起）**：① `麻将参考\ui\负.png` 实际是一块 38×18 的棕色圆角块（#a9803f 附近、透明底），贴在深蓝分数条上既不像减号、对比度也低；② 终局页 `.fin-score` 原来挂 `filter:drop-shadow(0 3px 0 …)` 硬投影，负号这种 2~3px 细横杠会被投出第二条同形影子，看起来像「=」或按钮；③ 牌桌 `.baked-digits .neg` 字号 3.4cqh 偏小、颜色 #ffd9c1 与金色数字不搭，两侧留白把它推得离数字很远。
- **解法**：三处 `NEG_IMG` 全部改文字减号 `<span class="neg">−</span>`；终局页给 `.fin-score .fin-neg` 自带金色渐变 + `background-clip:text` + 2.2px 深棕描边（手机档降到 1px，否则 16px 字号下描边把笔画吃掉变棕色），`.fin-score` 硬投影改柔和 `0 2px 4px`；牌桌 `.baked-digits .neg` 提到 `5cqh` + `#ffcf6b`。
- **预防**：① 参考目录里带「负/正/加/减」字样的 png 先量尺寸、取色、看像不像字形，别凭文件名当字形用；② 细横杠、细线类元素不许叠 0 模糊硬投影，要投影就用模糊或描边；③ 描边宽度跟字号走（≤0.14em），小字号先降到 1px 再截图看。
- **同类排查**：`.s-sc-digits .neg`、`.baked-digits .neg`、`.fin-score .fin-neg` 三处已全改（`已触发`）；`NEG_IMG` 常量在 `index.html` 里还在但已无引用（`不适用`：build.py 仍会注入，删了下次重建还会回来）。
- **证据**：`F:\ai\zhuoyou\.screenshots\w005_neg_row_zoom.png`、`w005_table_neg_1194x834.png`、`w005_neg_*.png`（五种字形对照）；脚本 `.tmp\w005\probe-neg-glyph.js`、`probe-table-neg.js`。

### PIT-0029　「看不出牌局结束」：终局页 cqw 字号在手机缩到 4.7px，被飞原因混在小字里（2026-12-16）

- **触发**：一家被飞到负分，用户说界面没有任何终局提示、看不出结束没结束。
- **原因**：终局页 `.finish-wrap` 按背景图等比（1024/736），手机 390 宽时容器只有 374×269，所有字号用 cqw：标题 2.1cqw≈7.9px、被飞原因所在的 `.sub` 1.25cqw≈4.7px、按钮 1.5cqw≈5.6px；数据层 `screen=finished`、`finishWrap=1` 都正常，但「被飞，牌局直接结束」这句话等于看不见，用户以为还能继续打。
- **解法**：被飞原因从 `.sub` 里拆出来单独一行 `.finish-note`（金色 #ffd9a0、`max(12px,1.5cqw)`、900 字重），桌面/平板在头部右侧一行放完、手机 `flex:1 1 100%` 独占一行；手机档（`max-width:640px`）给标题 13px、副行 9px、按钮 21px/11px、记录行 10px 的下限，同时收 `.finish-wrap` 内边距与 `.fin-list` 宽度（50%）把多出来的高度补回去；另在 `render()` 加兜底：`S.screen!=='finished' && bustedSeats().length` 一律 `finishByBust()`。
- **预防**：① 用 cqw/cqh 做整页等比的页面，**每个字号都要在 390 宽实测**，2cqw 以下基本等于没有；② 保费高度时先量 `scrollHeight` 与容器高，改完两档（390×844 / 1194×834）都要 `scrollHeight<=height`；③ 媒体查询里的规则必须写在随后出现的同名普通规则**之后**，否则同权重被覆盖（本轮 `.fin-list` 第一次就没生效）。
- **同类排查**：`.finish-head`/`.finish-foot`/`.finish-hist` 已加手机下限（`已触发`）；其它用 cqw 的弹窗（记分页、番种表）手机上偏小但可读，未动（`可能触发`，待用户提了再改）。
- **证据**：`F:\ai\zhuoyou\.screenshots\w005_online_bust_390x844.png`（线上手机终局页）、`.tmp\w005\probe-bust.js`、`probe-fin-boxes.js`（两档 `scrollHeight` 实测 269/736 与容器相等）。

### PIT-0030　按钮「点了没反应」先查绝对定位遮罩：`.lockmask` 盖住整条步进器（2026-12-16）

- **触发**：记分弹窗条件页的 `−` / `+` 点了数字不动，用户只能用数字框自带的上下箭头。
- **原因**：`.stepper` 外面套了 `.lockwrap{position:relative}`，里面一层 `.lockmask{position:absolute;inset:0}` 是「长按 1 秒解锁」的手势层，它把整个步进器（含加减号与输入框）都盖住了；轻点被判成按住 0 秒，既不解锁也不触发按钮。
- **解法**：步进器、场风/自风、赤 5 全部去掉 `.lockwrap` + `.lockmask`，参数直接可调；`unlocked`/`holdUnlock`/`cancelHold` 保留未删但已不参与渲染。
- **预防**：① 任何 `inset:0` 的透明层都要先看它盖住了谁、`pointer-events` 与点击优先级；② 交互验收到「点一下值变没变」为止，不能只看元素在不在；③ 用 CDP 直接 `click()` 目标按钮并读回输入框值，可把「看着有、点了不动」一类问题一次测出来。
- **同类排查**：记分页 `.lockmask` 实测 0 个（`已触发`）；其它弹窗未用 lockmask（`不适用`）。
- **证据**：`.tmp\w005\probe-r7.js`（`lockmask:0`、本场 0→1）、`F:\ai\zhuoyou\.screenshots\w005_r7_cond.png`。

### PIT-0031　改值函数只重算不重画 + 连庄不重置发牌状态（2026-12-16）

- **触发**：一是加减号修好遮罩后数字仍不变；二是东三局打完后没有开始键、没有骰子、没有 ALL LAST，整局卡住。
- **原因**：① `stepDraftNum()` 只调 `setDraftNum()` → `refreshScoreResult()`，只重算分数、不重画条件页，输入框停在旧值；② `confirmScore()` 里庄家连庄走的是空分支 `else { }`，`S.deal` 留在上一局的 phase，中央既不是 `idle`（没有开始键）也不是 `dice`（没有骰子）；`advanceKyoku()` 开头的 `if (!rotate) return;` 让流局连庄同样不重置。
- **解法**：`stepDraftNum` 末尾补 `renderScoreSheet()`；新增 `resetNextDeal()`（`S.opening=null; S.deal=newDeal('dice')`），连庄分支调用它；`advanceKyoku` 去掉早退，收尾统一 `S.deal = newDeal('dice')`，并把 `S.opening=null` 提到最前。
- **预防**：① 状态函数分「只算」和「算完要重画」两类，步进器这种直接改值的一定要重画；② 每个结束分支（荣和/自摸/流局/连庄/轮庄）都要问一句「下一局靠什么开始」，缺一个分支就是卡死；③ 用「连庄」和「轮庄」两条路径各跑一遍再算完成。
- **同类排查**：`toggleHaitei`/`toggleDraftRiichi`/`setWindOv` 都已带 `renderScoreSheet()`（`不适用`）；`confirmDraw` 同样走 `advanceKyoku`，已被同一次修复覆盖（`已触发`）。
- **证据**：`.tmp\w005\probe-r7.js`（`honba:1`、连庄后 `phase:'dice'`、东三→东四 `allLast:true`）、`F:\ai\zhuoyou\.screenshots\w005_r7_east3.png`。

### PIT-0032　布局里的 hidden 模板槽 + z-index：ALL LAST 贴图「位置对了但看不见」（2026-12-16）

- **触发**：用户早就在 UI 编辑器里摆好了 `all last` 贴图（槽位 `cmxksm0b1an`，x 26.05%、y 37.29%、w 46.9%、h 22.42%），代码却仍画文字横幅；按槽位铺图后又发现只露出左右两截。
- **原因**：① 该槽位在布局里是 `hidden:true`，`renderTable()` 遍历 `LAYOUT.order` 时直接 `if (s.hidden) return;` 跳过，`slotBox()` 也拒渲染 hidden，所以必须先 `slotForce`/单独 push 才出得来；② 牌桌真实渲染是 `slotContent()` 逐槽拼串，`bakedCenterSlots()` / `bakedSeatName()` 那批 `baked*` 是旧路径，改它们等于白改；③ 槽位自身 `z=23`，被中央场风板(25)、局名(36)、本场(37)压住，位置再对也被盖掉中间。
- **解法**：`renderTable()` 末尾在 `isAllLast()` 且不在 dice/roll/marking 阶段时，用 `Object.assign({}, als, {z:41})` 交给 `slotWrap` 铺图（位置尺寸不动，只抬层级）；桌面配色改到 `slotContent()` 的名牌/分数条分支与 `seatWindSlot()`。
- **预防**：① 动牌桌外观前先确认走的是哪条渲染链（`slotContent` vs `baked*`）；② 布局槽位 `hidden` 是「模板」，要用就显式渲染，别指望循环带出来；③ 元素位置对但被遮住时，先比 `z-index` 再怀疑坐标；④ 用户摆好的东西优先用他的槽位，不要另造 DOM。
- **同类排查**：`分数条`/`名牌`/`自风指示物` 都在 `slotContent` 里改（`已触发`）；`bakedCenterSlots` 里的旧代码保留但已不参与牌桌渲染（`不适用`）。
- **证据**：`.tmp\w005\probe-r8.js`（rect 312,311,559,187）、`F:\ai\zhuoyou\.screenshots\w005_r8_table.png`、`w005_r8_dice.png`、`w005_r8_draw.png`。

## PIT-0033　单文件产物新增贴图/音效只写相对路径 → 线上破图、没声音（2026-12-16 19:26）

- 结算页左上返回 `back.png` 线上显示破图；新加的名次音效本地响、线上不响。原因是 `index.html` 里贴图必须 data URI、音效必须进 `SFX_DATA` 表，`assets` 不随仓库发布。
- 改法：新增贴图转 data URI 内联；新增音效补 `SFX_DATA['audio_mj/xxx.mp3']`。总踩坑 P-055。

## PIT-0034　平面元素加 rotate3d 冒充 3D → 只看得见一个面（2026-12-16 19:26）

- 骰子用平面 `.die` 做 `rotate3d` 翻滚，用户反馈「一张一片儿贴图在那儿晃」。真立体要六面拼接（cube）或直接复用成品实现；本页现用 W-003 的 `@gnuton/css-dice-roller`，`mountDealDice()` 挂载，`rollAll()` 出点数。总踩坑 P-056。

## PIT-0035　大段 CSS 用「首行特征」替换只替掉半条规则（2026-12-16 19:26）

- 结算页删底图时只替换了 `.finish-wrap{` 的前三行，后面 `background:url(score-bg…)` 与 `padding` 原样留着，页面看着「底图没删掉」。替换多行规则必须整条匹配，改完回读规则全文核对。

## PIT-0036　恢复入口页时继续引 `assets` → 线上 404、字体贴图全掉（2026-12-16 21:23）

- 建房页原本指向 `assets/riichi-score/ui/crop2/room_bg.png`、`room_on/off.png` 与 `assets/riichi-score/fonts/fonts/FZHT.ttf`；`assets` 不进仓库，线上访问这些路径一律 404（同日 `back.png` 破图同因）。
- 改法：整页自包含——字体按页面用字重新取子集后 data URI 内联、背景用已内联的桌布、规则图转 webp 内联；页面里不再出现 `../../assets`。总踩坑 P-057。

## PIT-0037　在 `--hide-scrollbars` 或移动模拟下量滚动条宽度 → 恒为 0，误判「CSS 没生效」（2026-12-16 21:23）

- 探针里 `offsetWidth - clientWidth` 一直是 0，看着像自定义滚动条没生效；实际是 headless 带 `--hide-scrollbars`，以及 `Emulation.setDeviceMetricsOverride({mobile:true})` 会切到覆盖式滚动条。
- 正确量法：去掉 `--hide-scrollbars`、用桌面档，并在弹层里塞一个 `overflow:scroll` 的测试块对比「弹层内 10px vs 弹层外 15px」，才能证明规则命中。
- 注意 `scrollbar-width:thin` 与 `::-webkit-scrollbar` 同时写时 Chrome 走标准属性（≈10px），视觉更细；两者都保留可兼容 Firefox。

## PIT-0038　线上 Pages 慢到 7 KB/s，3.3 MB 单文件长时间白屏 → 别当成脚本报错（2026-12-16 21:23）

- 现象：无头浏览器打开线上 `index.html` 后 `document.body` 为 null、`typeof S === 'undefined'`，像脚本挂了。
- 真相：`curl -w "%{time_total}"` 实测本站单文件下载 326 秒（约 7 KB/s），HTML 还没解析到 `<body>`；`Network.responseReceived` 里 `content-length 2303028 / gzip` 正常。
- 排查顺序：先把线上那份字节下载下来用本地服务器跑一遍（同字节能跑通 → 内容没问题，是传输慢）；再比对 `git cat-file -s HEAD:<path>` 与实际下载字节数。

## PIT-0039　「到点消失」的效果只写在渲染函数里 → 不重绘就永远不消失（2026-12-16 21:49）

- 现象：一局档 ALL LAST 贴图常挂。代码里明明有 `passed >= 2400 ? ' out' : ''` 和 `passed < 3100` 两道判断，看着逻辑没错。
- 根因：这两道判断只在 `bakedCenterSlots()` 重绘时求值。一局档没有下一局、玩家也不一定操作，DOM 不会再重算，`out` 类永远加不上。
- 修法：渲染后额外挂定时器（`scheduleAllLastFade()`：2.4 s 加 `.out`、3.1 s `remove()`），渲染函数里的时间判断只负责「中途重绘不闪回」。
- 以后怎么检查：所有「N 秒后淡出/自动关闭」的效果，验收必须做到「页面放着不碰」也能消失；只靠连续手动重绘的探针会漏掉这类问题。
- 同类排查：W-005 的 ALL LAST（**已触发**）、其它提示气泡/临时横幅 → **可能触发**。

## PIT-0040　三麻那条上侧牌山序号落到 0 号：王牌/宝牌在两条墙同时出现（2026-12-18 23:35）

- 现象：三麻牌桌上金色王牌高亮、宝牌指示牌在「下侧」与「上侧」两条牌山同时出现，被当成「宝牌复制了一份」；四麻看不出问题。
- 根因：`wallIndex()` 用 `wallSideKeys().indexOf(sideName) * count` 当该面起始序号。三麻的 `wallSideKeys()` 只有 `bottom / right / left`，而布局文件是四麻建的、多留了 `wall_top` 槽位 → `indexOf('top') = -1` → `base = 0`，与下侧完全同号，上下两条墙算出同一个断点与王牌格。
- 修法：`wallInner()` 里加 `ghost = playerCount() === 3 && sideName === 'top'`，这条墙照旧画牌背、但不参与断点/王牌/起始牌堆分类（`breakIdx = -1`）。
- 以后怎么检查：每种人数各跑一次，把每个墙槽算出 `.ws.dead` / 牌面次数打印出来；三麻必须是 `wall_top:0`、下+左=7 幢王牌。布局里存在但该模式不存在的槽位，一律在渲染入口显式排除，别指望 `indexOf` 兜底。
- 关联：`design-riichi-score.html` 的 `wallInner()` / `wallIndex()` / `wallSideKeys()`；总踩坑 P-061。

## PIT-0041　记分页每次整页重绘：滚动归零＋行高变化，连点必点错（2026-12-18 23:35）

- 现象：手动录手牌时同一张牌快速连点两下，会加进另一张牌或多出一张，用户描述「点快了会误触」。
- 根因：`addTile()` 每加一张就 `innerHTML` 重画整个弹层：① 弹层 `scrollTop` 归零；② 「和牌张」行从纯文字变成 48 px 缩略图，行高变 14 px。两次点击之间整排牌库发生位移。
- 修法：`openSheet(html, {keepScroll})` 同页重绘保滚动（翻页仍回顶部）；和牌张行写死 `height:48px`、手牌行 `height:58px` + `tiles scroll`（nowrap 横向滚动）；`addTile()` 加 40 ms 同牌去重（防浏览器补发，人手连点 ≥60 ms 不受影响）。
- 长按删除：手牌轻点＝打开替换页、长按 0.45 s＝删除（`.tile.holding` 放大＋红边做按压反馈，指针移动 >12 px 即取消，保证横滑）；删除后 500 ms 内吃掉 `openTileSheet('hand', i)`，否则会打开一张已经位移的牌。
- 以后怎么检查：录牌前记 `.tile-picker` 的 `getBoundingClientRect().top`，连加 6 张后再量，位移必须为 0。
- 关联：`design-riichi-score.html` 的 `openSheet()` / `renderScoreSheet()` / `addTile()` / `holdTileStart()`；总踩坑 P-062。

## PIT-0042　按座位旋转计分页：rotate 会吃掉 translate，手机 margin:auto 也不给负值（2026-12-19 02:37）

- 现象：给 `.sheet` 加 `transform: rotate(90deg)` 后，弹层整块跑到屏幕右下、大半在屏幕外；换成 `inset:0;margin:auto` 在手机上又只往右溢出（不居中）。
- 根因：① `.sheet` 本身是 `position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)`，`transform` 是整体覆盖，写 `rotate()` 就把平移丢了；② 绝对定位元素的 `margin:auto` 在「元素比容器宽」时算 0，不会给负值去居中。
- 修法：旋转版同时给出盒子的位置和尺寸——`left:calc(50% - 100dvh/2); top:calc(50% - 100dvw/2); width:100dvh; height:100dvw; transform: rotate(±90deg)`，让盒子中心正好落在视口中心；`rotate` 只管方向。方向口径：右侧那家逆时针 90°（字顶朝左＝朝他远侧），左侧那家顺时针 90°，对家 180°。
- 以后怎么检查：`getBoundingClientRect()` 在旋转后必须是 `[0,0,vw,vh]`（桌面 1194×834、手机 390×844 各测一次），只看 class 有没有加上不算过。
- 关联：`design-riichi-score.html` 的 `.score-sheet.face-right / face-left / face-top` 与 `openSheet()`；总踩坑 P-063。

## PIT-0043　补丁锚点落在「同段新增函数」上：只搬了后半段（2026-12-19 02:37）

- 现象：R18 把「投放区」那段从设计页同步到线上单文件，脚本报 13 段全 OK，但线上运行 `pushMeld is not defined`。
- 根因：设计页那段是 `pushMeld()` 在前、`addMeld()` 在后，而锚点写的是 `function addMeld(...)`；`find` 找到的是设计页里**新增代码之后**的 addMeld，于是 `[addMeld, removeMeld)` 区间只覆盖了 addMeld，pushMeld 根本没被搬过去。索引页的旧 addMeld 被正确替换，所以「看起来都成功」。
- 修法：补一个「把 pushMeld 段插回 addMeld 之前」的小补丁（`patch-r18b.py`）。原则：**锚点必须落在改动区之外**；如果同一段里新增了多个函数，锚点要取这一整段前面的第一行（注释头）而不是中间某个函数名。
- 以后怎么检查：补丁跑完先在目标文件里 `grep` 新增函数的定义（本例 `function pushMeld(`），再跑一次页面探针；只看「13 段 OK」不算过。
- 关联：`F:\ai\zhuoyou\.tmp\w005\patch-r18.py` / `patch-r18b.py`；总踩坑 P-064。

## PIT-0044　原生 HTML5 拖放在平板/手机上完全不触发（2026-12-19 19:47）

- 现象：桌面鼠标能拖牌进吃/碰/杠，平板上手指按住牌只是滚动页面，格子里永远不出现牌。
- 根因：`draggable="true"` + `dragstart/dragover/drop` 是桌面拖放模型，触屏浏览器不派发 `dragstart`；再把 `touch-action` 留给默认值，手指手势直接被当成滚动。
- 修法：统一走 pointer 事件——`onpointerdown/onpointermove/onpointerup/onpointercancel`，按下 `setPointerCapture(e.pointerId)`，移动超 8 px 才建 `.drag-ghost` 跟手，`document.elementFromPoint()` 判落点给格子加 `.hot`，松手命中就放牌；牌库按钮加 `touch-action:none` 防止手势被页面滚动吃掉。
- 以后怎么检查：用 CDP `Input.dispatchTouchEvent`（touchStart → 8 次 touchMove → touchEnd）在 820×1180 的移动档跑一遍，断言 `melds` 里出现刻子且 `scrollY` 仍为 0；只用鼠标事件测不算过。
- 关联：`design-riichi-score.html` 的 `dzPointerDown/dzPointerMove/dzPointerUp`、`.drag-ghost`、`probe-r19-touch.js`；总踩坑 P-065。

## PIT-0045　拖拽落格时重置缓冲：同一格每拖一张就把前面的清掉（2026-12-19 19:47）

- 现象：连拖 s3、s4、s5 进「吃」，格子里永远只有最后一张，副露永远成不了；点选方式（tapZone + 轻点）却正常。
- 根因：`dzPointerUp()` 先写 `draft.zoneBuf = { type, tiles: [] }` 再调 `dzAdd()`，每次落格都把该格已攒的牌清空。
- 修法：落格只设 `draft.dropTarget = type` 再 `dzAdd(t)`；缓冲清空只在换格时由 `dzAdd()` 判断 `zoneBuf.type !== type` 时做，攒够一副后由 `pushMeld()` 清。
- 以后怎么检查：探针里连续拖三张断言 `melds` 出现 `sequence/s3s4s5`，而不是只看第一张进没进格子（`buf:['s3']` 就以为好了）。
- 关联：`design-riichi-score.html` 的 `dzPointerUp()` / `dzAdd()`；总踩坑 P-066。

## PIT-0046　三个投放区用 flex 三等分：手机窄屏每格只剩一个字宽（2026-12-19 19:47）

- 现象：390×844 下「吃 / 碰 / 杠」三格并排，每格约 104 px，提示「顺子：同色连着的 3 张」被挤成竖排，牌面也塞不下。
- 根因：`.zone-row{display:flex}` + `.drop-zone{flex:1 1 0}` 强制三等分，窄屏不给换行。
- 修法：`.zone-row` 改 `display:grid;grid-template-columns:repeat(3,minmax(0,1fr))`；`@media (max-width:520px)` 里改两列，`.drop-zone[data-type="quad"]{grid-column:1 / -1}` 让杠独占一行。实测三格 `155/155/318`、`documentElement.scrollWidth` 仍等于 390。
- 以后怎么检查：手机档必须同时量三格 rect 与 `scrollWidth`，只看有没有横向滚动条不够（格子仍可能挤成竖排字）。
- 关联：`design-riichi-score.html` 的 `.zone-row` / `.drop-zone[data-type]`；总踩坑 P-067。

## PIT-0047　座位数组只建到"当前人数"：6 张卡里第 5 张没位置，布局循环在 index 4 抛错中断（2026-12-20 05:42）

- 现象：W-006 首版 4 人开局，页面上多出一张无位置、无内容的空座位卡；卡片之间的重叠检测全是 0，控制台也没有报错。
- 根因：`seatOf` 由 `DEFAULT_SEATS[4]` 初始化只有 4 个元素，而卡片固定建 6 张；`layoutCards()` 转第 5 张时 `seatOf[4]` 是 `undefined`，`SEAT_SNAPS[undefined].x` 抛 `TypeError`，整个 `forEach` 中断在 index 4（第 5 张已 `hidden`、第 6 张还在初始态），异常没被上报所以"看不出错"。
- 修法：座位数组按卡片总数初始化并补齐不冲突的点；`normalizeSeats()` 改成先把默认点给启用玩家、再给隐藏玩家补空位；布局循环不再依赖"当前启用人数"。
- 以后怎么检查：改人数上限 / 座位数后，控制台打印每张卡的 `hidden / left / top`，出现"隐藏但没位置"或"可见但没位置"就是循环被中断，别只看截图里卡多卡少。
- 关联：`design-score-counter.html` 的 `seatOf` / `normalizeSeats()` / `layoutCards()`；诊断脚本 `F:\ai\zhuoyou\.tmp\w006\diag.js`；总踩坑 P-385。

## PIT-0048　只看"卡与卡不重叠"漏掉"卡压到角落控件"：6 人时右上角卡片被控件盖住一半（2026-12-20 05:42）

- 现象：W-006 加到 6 人，右上角那张座位卡被人数 / 设定控件压住，卡片两两重叠检测却全是 0。
- 根因：12 点吸附环是 W-004 按 2～4 人（每边最多一张、顶排居中）调的；6 人时长边要摆两张，顶排被推到 33.5% / 66.5%，正好落在右上角控件的位置。
- 修法：5 人以上顶排内缩改成动态值 `topInset = max(12%, (控件底边 − 桌面顶边 + 卡高/2 + 10) / 桌面高)`；实测桌面 16.58%、手机横屏 25.69%，卡与控件相交面积为 0。
- 以后怎么检查：验收最多人数档时两组矩形相交断言都要跑——卡与卡、卡与 `.corner-top-right`，两组都必须为 0。
- 关联：`design-score-counter.html` 的 `topInset()` / `buildSnaps()`；探针 `F:\ai\zhuoyou\.tmp\w006\probe.js`；截图 `w006_02_six_players_1194x834.png`；总踩坑 P-386。

## PIT-0049　满屏牌桌按固定画布等比缩放，竖屏直接缩成中间一条、按键点不准（2026-12-20 05:45）

- 现象：W-005 390×844 竖屏下 `#mjStage` 只有 390×272，整桌卡在屏幕中间、上下黑底，「开始」33×12、「胡」25×16，手指点不中。
- 根因：`.mj.baked` 写 `width:min(100vw,100dvh*--sw/--sh)` + `aspect-ratio:1194/834`，竖屏按宽度算高度，所有槽位与按键同比缩到 0.327 倍，没有朝向分支。
- 修法：竖屏不再支持缩放，`@media (orientation:portrait)` 里整页只显示 `#rotateTip` 提示卡（米白卡 + 棕描边 + 圆角 26px，跟 `.sheet` 同一套材质），`body.table-mode .tablecard` 与 `.float-btns` 一起隐藏；横屏逻辑不动。
- 以后怎么检查：竖屏断言「提示可见 + 牌桌 rect 全 0 + 没有小于 40×40 的可点键」；横屏必须真跑开局→记分→确定，别只看截图。
- 关联：`design-riichi-score.html` / `index.html` 的 `.rotate-tip` / `#rotateTip`；探针 `F:\ai\zhuoyou\.tmp\w005\probe-r20-portrait.js`；截图 `w005_r20_portrait_390x844_live.png`；总踩坑 P-387。

## PIT-0050　单文件发布件里算分页「确定」键又写回 assets 路径，线上 404（2026-12-20 05:45）

- 现象：线上算分页右下「确定」是破图方块，`#confirmScoreBtn img` 的 `naturalWidth/naturalHeight` 都是 0；本地源页同一行 150×59 正常。
- 根因：`index.html` 的贴图走 `ASSET_DATA` 内联表，这次新增的 `<img src="../../assets/riichi-score/ui/user/live/btn-ok.png">` 没进表；`assets` 不进仓库，Pages 上必然 404（P-055 / P-057 同族第三次）。
- 修法：`btn-ok.png`（9,285 B）base64 写进 `ASSET_DATA`，`src` 改 `${A('../../assets/riichi-score/ui/user/live/btn-ok.png')}`；源页保持 assets 路径，用 `patch-r20.py` 锚点搬。
- 以后怎么检查：线上断言该图 `naturalWidth > 0`、整页 `naturalWidth===0` 的图片数为 0；发布前 grep 单文件产物里不该再出现 `src="../../assets`。
- 关联：`index.html` 的 `const ASSET_DATA` 与 `confirmScoreBtn`；探针 `probe-r20-portrait.js`（`btnImg.nw=150`、`broken: []`）；截图 `w005_r20_landscape_844x390_score_live.png`；总踩坑 P-388。

## PIT-0051　全屏按压区（或全屏底图）铺满后右缘出现暗带：收起状态的侧抽屉还在投影（2026-12-20 05:43）

- 现象：W-002 改成 `100vw × 100dvh` 全屏按压区后，截图右缘约 50 px 有一条由浅到深的暗带（像素实测 y=200 时 x=843 为 `150,93,82`，屏幕中部 `224,138,126`）；改成纯色背景 `#e08a7e` 复测暗带仍在，说明不是渐变。
- 根因：`.drawer`（设置抽屉，`right:0` + `translateX(103%)`）和 `.dbg`（调试台，同款）都把 `box-shadow:-30px 0 70~80px` 写在基础类上，元素虽然移出视口，投影仍从屏幕右缘漏进来；改用 `position:fixed` 铺满后整块背景更亮，这条影子就显眼了。
- 修法：阴影只在展开态出现——`.drawer.show{transform:translateX(0);box-shadow:…}`、`.dbg.show{transform:translateX(0);box-shadow:…}`，基础类删掉 `box-shadow`；改后同点取样与中部一致。
- 以后怎么检查：全屏/整屏铺底的页面，拿 `Page.captureScreenshot` 后在右缘和中部各取一个像素点比对 RGB，差值 >10 就查周边 off-canvas 固定元素的阴影；别只看肉眼看截图（缩放后只剩一条淡淡的边）。
- 关联：`F:\ai\zhuoyou\widgets\w-002-start-player\design-start-player.html` 的 `.drawer` / `.dbg` / `.st-card.is-focus .hold-stage`；探针 `F:\ai\zhuoyou\.tmp\w002-probe.js`、`w002-probe2.js`；截图 `F:\ai\zhuoyou\.screenshots\w002-after-1194x834.png`。

## PIT-0052　「整屏可点」与「圆角视觉块」做成同一个元素，改圆角必然二选一：要么四角点不到，要么圆角看不出来（2026-12-20 06:10）

- 现象：W-002 全屏按压区第一版按「整屏就是按钮」把 `.hold-stage` 和 `.pad` 都写成 `100vw × 100dvh`、`border-radius:0`，用户看到的是一块贴边直角块，要求「有 4 个圆角的那种全屏」。若直接把 `.pad` 缩进并加圆角，四角与四边缝隙就落在 `.pad` 之外，点下去没有任何反应。
- 根因：命中层（谁接收 `pointerdown`）和视觉层（画颜色与圆角）被合成一个元素。缩视觉块 = 缩命中区；扩命中区 = 圆角被撑平。
- 修法：两层分开——`.hold-stage` 保持 `position:fixed;inset:0` 作整屏命中层（事件监听仍挂在它上面，`touch-action:none`），`.pad` 改 `.hold-stage` 的绝对定位子元素：`position:absolute;inset:var(--pad-gap);width:auto;height:auto;aspect-ratio:auto;border-radius:clamp(...)`。缝隙里的 `pointerdown` 命中 `holdStage` 本身，照样冒泡到同一个监听器；手指点百分比仍按整屏 `holdStage.getBoundingClientRect()` 换算，所以「整屏可摆玩家点」不受影响。
- 以后怎么检查：改完别只看截图，要同时给三个数——① `pad` 与视口的四边 `gap`；② `getComputedStyle(pad).borderRadius` 实际像素；③ 四个角与缝隙各点一次的 `phase` 变化，并用 `document.elementFromPoint(x,y)` 打印实际命中的元素（本次四角都命中 `holdStage`，`phase` 从 `idle` 变 `waiting`）。
- 关联：`F:\ai\zhuoyou\widgets\w-002-start-player\design-start-player.html` 的 `.st-card.is-focus .hold-stage` / `.hold-stage.is-square .pad`；探针 `F:\ai\zhuoyou\.tmp\w002r27-probe.js`；截图 `F:\ai\zhuoyou\.screenshots\w002r27-desktop_idle_1194x834.png`、`w002r27-desktop_waiting_1194x834.png`、`online_r27_02_w002_1194x834.png`。

## PIT-0053　把「全场唯一参数」的当前值挂在每张卡上，用户会当成「每人一套规则」（2026-12-20 06:16）

- 现象：W-006 首版在每张座位卡右上角挂一个 `+N` 步长胶囊（实现上只是显示全局 `step`，并不能单独设），用户直接理解成每张卡各有一个可单独设的步长；加上上线截图里出现「设定写 +100、红家分数还是 1」的画面（探针先 +1 再切 +100 造成，界面本身没说明关系），更像每人一套规则。
- 根因：把「全场参数」的当前值画在每一个作用对象（座位卡）上，位置本身就在暗示「这是这张卡的设置」；可选条件（阈值）默认态也没有在控件上写明「空着 = 不生效」。
- 修法：删掉卡上胶囊，参数只在设定浮层里留一份，标题写「全场加分步长 +N」并实时显示当前值，补一行「全场只有这一份步长，改一次所有人都按它加减；座位卡上没有单独的步长」；设定按钮 `title` / `aria-label` 也带当前步长；`+ / −` 的 `aria-label` 带玩家号但仍共用同一个 `step`。阈值输入框默认无值、初值 0 = 不触发，控件文案「留空 = 不高亮」。
- 以后怎么检查：任何「全场参数」落地后断言四件事——① 每张卡 / 每个对象里没有该参数的可设控件或显示副本（`document.querySelectorAll('.p-step').length === 0`）；② 改一次后连点三个不同对象，增量数组必须全等（本次 `[10,10,10,10,10,10]`、终值 10/20/30）；③ 可选条件在默认态下把值推到远大于阈值的量级（如 100 分）仍不触发（`anyReached=false`）；④ 换人数、换座位后参数既不重置也不分叉（6 人改 100 → 回 4 人再点 `+` 仍是 100）。
- 关联：`F:\ai\zhuoyou\widgets\w-006-score-counter\design-score-counter.html`；探针 `F:\ai\zhuoyou\.tmp\w006\probe-r2.js`；截图 `w006_r2_03_step10_three_seats_1194x834.png`、`w006_r2_04_no_threshold_100_1194x834.png`；总踩坑 P-391。

## PIT-0054　用户说「某个交互保持不变」，先量——W-002 触点圈其实从来不跟手（2026-12-20 07:04）

- 现象：用户要求 W-002「手指按住时那个圈稍微变大、更明显一点，跟手的行为保持不变」。实读代码：`holdStage` 只挂了 `pointerdown` / `pointerup` / `pointercancel`，全文件 0 处 `pointermove`，`fingers` 的 `x/y` 只在按下那一刻写一次；探针把触点从 `(0.62W, 0.44H)` 拖到 `(0.42W, 0.58H)`，圆心位移实测 `0` px（1194×834 与 844×390 都一样）。
- 根因：用户描述的是预期（圈出现在手指底下，看起来像在跟手），不是当前实现；照着话头回「已保持跟手不变」等于替不存在的功能背书。
- 修法：只改外观，不擅自加交互——`.finger-dot` 从 `36×36 / margin -18px / 2px solid var(--fd) / 外白圈 3px 32%` 改成 `46×46 / margin -23px / 3px solid var(--fk)（玩家深色 col.d）/ 外白圈 2px 95% + 同色光晕 0 0 16px 3px`，投影加深、编号 `13→15px`；`renderFingers()` 内联变量补 `--fk:${p.col.d};--fg:${p.col.c}80`。按压区（`holdStage` 命中层 + `.pad` 视觉层）、跟手逻辑、`transition .2s`、`dotWin 0.7s` / `winHalo 1.6s` 全部不动。回复里如实写「现在不跟手，本次没加也没删」。
- 以后怎么检查：① 把用户提到的「已有行为」列一行，逐条给「实测有 / 实测无 + 证据」，动态行为真发事件量，不看代码猜；② 外观类改动前后给同一组数（本次 `36→46px`、`2→3px`、`rgb(234,150,137)→rgb(217,129,118)`、`3px/32%→2px/95%`、新增光晕）；③ 改完再验四角与缝隙仍能触发、揭晓态赢家 `59.8px` 不溢出、三人按住三圈不压叠（本次间距 102~126px）。
- 关联：`F:\ai\zhuoyou\widgets\w-002-start-player\design-start-player.html`（`.finger-dot` / `renderFingers()`）；探针 `F:\ai\zhuoyou\.tmp\w002r28-dot.js`（看 `follow.movedPx`）、`w002r28-states.js`；截图 `w002r28_before_hold_1194x834.png`、`w002r28_after_hold_1194x834.png`、`w002r28_live_hold_1194x834.png`、`w002r28_live_hold_844x390.png`、`w002r28_after_reveal_1194x834.png`；提交 `7058bec`；总踩坑 P-392。

## PIT-0055　数据文件用 fetch 加载 → 双击 HTML 就白屏；实测起的静态服务被命令结束回收（2026-12-20 07:5x）

- 现象：W-007 主持台第一版实测脚本连报「页面没加载出来：http://127.0.0.1:8799/design/design-shell.html」，同一 URL 用 `Invoke-WebRequest` 探活却是 200；换成后台常驻服务后一次通过（23/23）。另一头，数据若走 `fetch('data/host-podium-data.json')`，用户双击 HTML（`file://`，origin 为 `null`）必被浏览器拒绝，页面只剩空壳。
- 根因：① `file://` 页面不允许 `fetch` 本地文件（同 PIT-0026）；② Agent Shell 每条命令跑在作业对象里，命令一结束整棵子进程树被终止，`Start-Process python -m http.server` 不足以脱离（同总踩坑 P-001）。
- 修法：数据文件改成 `data/host-podium-data.js` + `<script src>` 写全局变量 `window.HOST_PODIUM_DATA`，`file://` 与 `http://` 都能读，以后加游戏只改这一个 JS；实测脚本改成先起后台常驻服务、开头先打印 `document.title` 与 `readyState`，把「服务没了」和「页面报错」分开。
- 以后怎么检查：① 所有「数据外置」的静态页，验收必须包含一次 `file://` 双击打开（不是只看 `http://`）；② 实测报「页面没加载出来」先 `curl` 同 URL，再判断是服务、网络还是脚本；③ 数据外置文件只用 `<script>` 或内联 JSON，不写 `fetch`。
- 关联：`F:\ai\zhuoyou\widgets\w-007-host-podium\design-host-podium.html`（末尾 `<script src="data/host-podium-data.js">`）、`data/host-podium-data.js`；脚本 `F:\ai\zhuoyou\.tmp\w007-verify.mjs`；日志 `F:\ai\zhuoyou\.tmp\w007-verify.out.txt`；总踩坑 P-395。

## PIT-0056　积分项网格「宽项」排在半路会留空洞多出一整行；两排卡按百分比各算上下边距会叠 8px（2026-12-20 08:3x）

- 现象：W-006 R3 卡卡颂 9 个积分项在 6 人手机横屏下，卡片比预期高 15px（151 vs 136），两排卡底边与顶排重叠 8px（探针 `overlap` 读到 `[0,2,236,8]` 三对）。
- 根因：① 「未完成修道院」是 `grid-column:1 / -1` 的宽项，原顺序排在第 8 项中间，稀疏排布不会回填前面的空单元格 → 9 项占 6 行而不是 5 行；② 顶排 y 由「控件底边 + 卡高/2 + 8」算、底排 y 由「100 − (卡高/2 + 8)/桌面高」算，两边各留 8px 看起来有缝，实际两排合计超出可用高度 8~9px，百分比各自算完不会互相让位。
- 修法：① 宽项挪到 `items` 末尾（农田放到宽项之前），网格不再留空洞；② `buildGameRing()` 里先算底排，再兜底 `if (top + (卡高+8)/桌面高*100 > bottom) top = max(6, bottom − 该值)`，顶排宁可上移也不让卡叠；③ 矮屏 `@media (max-height:520px)` 再压一档（行高 13px、分数行 `.108 × 卡宽`、内边距 `.026 × 卡宽`），实测卡卡颂 128px、拉斯维加斯 143px，两档 6 人重叠全为 0。
- 以后怎么检查：① 加积分项后先量 `getComputedStyle(grid).gridTemplateRows`，行数与「向上取整(项数/2) + 宽项数」对不上就是有空洞；② 6 人两档必须同时给「重叠矩形、控件相交、超出桌面、横向溢出」四个数，缺一不算验过；③ 百分比定位的双向布局不能只看单侧边距，要断言两排矩形不相交。
- 关联：`F:\ai\zhuoyou\widgets\w-006-score-counter\design-score-counter.html` 的 `GAMES.carcassonne.items` / `buildGameRing()` / `@media (max-height:520px)`；脚本 `F:\ai\zhuoyou\.tmp\w006-r3.js`；结果 `F:\ai\zhuoyou\.tmp\w006-r3-local.out.txt`；截图 `w006_r3_08_six_carcassonne_1194x834.png`、`w006_r3_09_six_carcassonne_844x390.png`、`w006_r3_10_six_vegas_844x390.png`；总踩坑 P-399。

## PIT-0057　2026-12-20 当轮 14 起事故 → 验收条件回写台账（一拍一条，2026-12-21 00:00）

- 现象：2026-12-20 这一天里用户当场抓到 14 起错：三麻选牌里出现 2～8 万、同种牌超过 4 张还能放进副露、吃碰杠放一张不自动补齐、闭眼段要人手动点下一步、台词相邻重复念两遍、BGM 关了窗口还在响（残留无头实例 + 页面不释放音轨）、音频文件名与代码拼的路径不一致导致 404 只跳数字、选中态整块变黄看不出阵营色、宝牌指示牌位置放错、三麻杠牌堆数量不对、线上破图（assets 相对路径）、手机竖屏硬塞横屏画布、没核实就报「已上线 / 在跑了」、会话停了自己没发现还说在跑。
- 根因：四类重复犯错——① 只验静态不验交互（牌理、自动补齐、连点重复）；② 资源路径靠猜、发布件没脱本地依赖；③ 交付前不自己打开成品看；④ 状态类断言（在跑 / 上线）没有实测证据就敢说。
- 修法：把 14 起错逐条拆成可执行验收条目，能跨项目复发的进 F:\ai\rule\总验收条件.md（Z-001 状态核实、Z-002 进程存活、Z-003 资源 404、Z-004 assets 相对路径、Z-006 残留实例与音轨、Z-007 重复触发、Z-008 竖屏硬塞、Z-009 选中态盖语义色），只属于本项目的进 F:\ai\zhuoyou\验收条件.md（ZY-001 三麻 2–8 万、ZY-002 副露 4 张上限、ZY-003 自动补齐、ZY-004 连续段自动衔接、ZY-005 宝牌指示位置、ZY-006 王牌 14 张）；两份清单都定了权重与 95 分门槛，按 F:\ai\rule\绝对准则.md 第 9 条执行，只增不减。
- 以后怎么检查：交付前把「总验收条件 + 本项目验收条件」两份按条目逐条打勾并算加权分，任一致命未过直接判不合格；每条都要给可执行证据（行号 / 断言 / 截图），只写「已修」不算过。
- 关联：F:\ai\rule\总验收条件.md、F:\ai\zhuoyou\验收条件.md、F:\ai\rule\绝对准则.md 第 9 / 10 条、F:\ai\rule\WIKI.md 2026-12-21 00:00 条、F:\ai\zhuoyou\wiki_桌游\README.md V-20261221-01。

## PIT-0058　「整站压暗一档」只改 CSS 变量不够：硬编码色值一大片，匀速压暗还会压低中灰底上的深字对比度（2026-12-20 23:5x）

- 现象：用户要求「用默认配色的页面统一压暗一档」。只看 `:root` 以为是改 8 个变量的事，实读后发现启动页 42 个、W-001 110 个不同的颜色字面量，卡片渐变、按钮高光、`rgba(255,255,255,.9)` 描边全是硬编码，只改变量则大片亮部照旧；而按统一 `L* -= 12` 匀速压暗后，W-002 大面积珊瑚底上的深棕字对比度从 7.03 掉到 4.88（大面积中灰底与深字同时压暗，WCAG 比值反而缩小）。
- 根因：① 这套设计稿的颜色既有令牌也有大量字面量，令牌只覆盖一部分；② WCAG 比值含 `+0.05` 的眩光项，两侧同时压暗时「亮暗差」缩小的速度快于比值不变的直觉，落在大面积中色块上的深字最敏感。
- 修法：写一次性换算脚本按 CIELAB 处理全文件颜色字面量——亮部（L\* ≥ 50）`L* -= 12`，深色（L\* < 50）`L* × 0.70`（比例收，保住文字与底色的亮度差），`a*/b*` 不动以保冷暖与色相关系，`rgba()` 同样处理并保留 alpha；改完逐个页面量「整图平均 L\*」「亮部 ≥90 的像素占比」「每块可见文字的对比度」，W-002 由 4.88 拉回 5.84。
- 以后怎么检查：① 做「整体压暗/换肤」类需求，先用脚本统计目标文件里的**颜色字面量总数**（不能只看 `:root`），数量级对不上就别承诺「改几个变量搞定」；② 验收必须给三类数：整图平均 L\*、亮部（L\*≥90）像素占比、最低文字对比度，并给改前改后同尺寸截图；③ 最低对比度出现下降时，先看它是不是落在大面积中色块上，改「深色按比例收」而不是继续加码压亮部。
- 关联：`F:\ai\zhuoyou\design\design-shell.html`、`F:\ai\zhuoyou\widgets\w-001-turn-timer\design-turn-timer.html`、`F:\ai\zhuoyou\widgets\w-002-start-player\design-start-player.html`、`F:\ai\zhuoyou\widgets\w-003-dice-roller\design-dice-roller.html`、`F:\ai\zhuoyou\widgets\w-005-riichi-score\samples\annotate.html`；换算与量测脚本在 `C:\Users\52586\AppData\Local\Temp\zy-tools\`（`dim.mjs` / `contrast.mjs` / `stats.mjs` / `swatch.mjs`，一次性工具，未入库）；截图 `F:\ai\zhuoyou\.screenshots\palette-dim-20261220\`；项目版本记录 `V-20261220-16`；总踩坑 P-407。

## PIT-0059　设计页字体还在指 assets：`design-riichi-score.html` 的 FZHT.ttf 线上 404（2026-12-21 00:2x）

- 现象：线上 `design-riichi-score.html` 返回 200，但它的 `@font-face` 写的是 `url('../../assets/riichi-score/fonts/fonts/FZHT.ttf')`，该 URL 线上实测 404；整链路跑下来控制台留 3 条 `net::ERR_ABORTED`（FZHT.ttf / HYWH.ttf / tip.png），牌桌本身能显示，所以肉眼容易判「没问题」。
- 根因：仓库里 `assets/riichi-score` 一个文件都没提交（`git ls-files` = 0），发布件 `index.html` 早把字体贴图内联成 `data:` URI，设计页这份没跟着内联，仍留相对路径。
- 修法：把设计页那个 `@font-face` 的 `src` 换成与 `index.html` 同一份 `MJFont` 的 `data:font/ttf;base64`；或整段删掉指向 assets 的 @font-face，统一吃内联字体。
- 以后怎么检查：对**发布件和设计页都**跑「静态引用枚举 → 线上 HTTP 状态」：`src=` / `href=` / `url(` 里非 `data:`、非 `http`、不含模板变量的引用逐条 curl，非 200 数必须为 0；只看页面能不能打开会漏掉这一条。
- 关联：`F:\ai\zhuoyou\widgets\w-005-riichi-score\design-riichi-score.html`、`index.html`（`const ASSET_DATA` / `const A = p => (ASSET_DATA[p] || p)`）、验收条目 `F:\ai\rule\总验收条件.md` Z-004、旧版对照提交 `45ce0ab`（`btn-ok.png` 线上 404）。

## PIT-0060　流程跳转写死段号字符串，段号改名后「跳过」直接卡死（2026-12-21 00:2x）

- **现象**：瞎掰王看答案倒计时点「跳过」不动。倒计时结束逻辑还写着 loadSeg('X03')，这一版把 X01–X03 拆成教学版 X01T/X02T/X03T 与播报版 X01B/X02B/X03B，段表里已没有 X03；loadSeg 查不到段就静默 return，界面停在倒计时结束、没有任何按钮可走。
- **根因**：跳转目标是字符串字面量，和段表是两份真相；改段名时只改数据文件与 nextFrom()，漏了倒计时里的硬编码。
- **正确做法**：① 所有跳转走统一入口，目标必须在段表里查得到（goSeg 里先判 SG[id]，不存在就报错回退）；② 测试里加「每个跳转目标 ∈ 段表」的静态断言；③ 跳过 / 重播 / 跳到某阶段必须真点一次，断言落入期望段号。
- **证据**：W-007 v9 修前后 .tmp/w007r15-verify.mjs 的「点跳过进 X02E」一项；对应验收条件 ZY-027、F:\ai\rule\踩坑归档.md P-410。

## PIT-0061　规则 / 角色数据表的格子靠推理填，被官方 FAQ 直接推翻（2026-12-21 00:2x）

- **现象**：导演剪辑版被写成「正义方三胜之后仍要猎杀」，还据此加了流程分支。实际 RulesPal 收录的官方 FAQ（dc-no-hunt-on-good-win，引 BGG 2783387）写明：勘误里「三胜后仍要猎杀」是给「非 DC + 可选盲眼杀手」的补丁，原文末尾就写着不适用导演剪辑版。
- **根因**：上一轮只核到勘误正文，没核到 FAQ 的适用范围；数据表没有「每格必须有出处」的强制字段，缺的格子就按直觉补。
- **正确做法**：① 规则数据每一格带 source 链接，查不到就写「未取到公开依据」并在页面标未冻结；② 交付给「格子 → 出处」对照表，缺出处单列并写清试过哪些源；③ 未冻结的档不参与校验、不出主持词。
- **证据**：W-007 v9 的 huntAfterWin() 与 required[10].minion=3；对应验收条件 ZY-028、F:\ai\rule\踩坑归档.md P-411。

## PIT-0062　文档改了口径，旧段落没同步，同一份文档两套说法（2026-12-21 01:1x）

- **现象**：导演剪辑版在 v9 更正为「三胜直接获胜、不触发猎杀」，但文档里 298、303 行仍写着「三胜后进猎杀」并附了当时的实测记录；验收时按哪一条都能自圆其说。
- **根因**：只在新章节写更正，没有回头扫旧章节；文档没有「同一结论只允许一处权威表述」的约束。
- **正确做法**：① 改口径时全局搜关键词，把所有出现处列出来；② 旧结论保留但加删除线与「已于 vX 更正，见第 N 行」；③ 交付前做一次「同一关键词多处结论比对」。
- **证据**：W-007 v10 文档第 298 / 303 / 432 行；对应验收条件 ZY-029、F:\ai\rule\踩坑归档.md P-412。

## PIT-0063　游戏界面堆玩家用不到的控件，还留点不动的空格（2026-12-21 01:1x）

- **现象**：游戏进行界面除了播放/暂停、上一步/下一步、音量条，还塞了「本轮口吻：教学/播报」与 BGM 选曲（1-1 / 2-1 / 自动 / 静音 / 音乐暂停）；瞎掰王建房页还留了一格什么都改不了的「轮次」chip。
- **根因**：把配置项默认放在最显眼的位置，没有按「这一刻玩家要做什么」筛控件；删功能时只删逻辑没删控件。
- **正确做法**：① 游戏界面每个可点控件都要能说清使用场景；② 摆盘前的配置（选曲、口吻、静音）放回建房页；③ 建房页不许留 disabled / 无效控件；④ 两档尺寸实测 scrollHeight ≤ innerHeight。
- **证据**：W-007 v10 的 .tmp/w007r17-verify.mjs（12/12）；对应验收条件 ZY-030、F:\ai\rule\踩坑归档.md P-413。

## PIT-0064　「换掉整套色调」不等于把原色压暗：带 alpha 的字面量、兼两职的变量、渐变收口会一起漏（2026-12-21 16:xx）

- **现象**：上一轮按「压暗一档」交的浅奶油版被判死，这一轮换成深褐夜色系后，第一版仍有三处漏：① W-002 整屏按压面中间留着一层近白径向光、卡片描边仍是近白细线；② W-001 座位号一度出现深底深字；③ 四页背景 `radial-gradient` 的最后一档跳亮，页面下方 1/4 出现一条比上方亮 10 个 L\* 的「亮带」，看着像忘了改。
- **根因**：① 颜色大多不是 CSS 变量而是字面量，且 `rgb()/rgba()` 与 `#hex` 是两套写法，只替换 hex 就漏掉带 alpha 的光晕与描边；② 同一个变量（如 `--d`）既被当文字色又被当渐变暗端，按「面」统一映射必然一头错；③ 渐变末档只按「整体压暗」算，末档与倒数第二档之间被拉开 15 个 L\*，在深色底上形成硬台阶。
- **正确做法**：① 统计口径必须分两类报数：`#hex` 与 `rgb()/rgba()` 各自「不同值个数 / 出现次数」，两类都要有改前改后对照；② 带 alpha 的按落地属性定角色：`color` 类换浅字并保留/抬高 alpha，`border/box-shadow/text-shadow` 类降成暗底可见的细线与小 alpha，`background` 里不透明度 ≥0.5 的当「面」压成暗色、<0.5 的当光泽再乘 0.3；③ 一个变量被多处引用时，先列出全部引用点再定角色；④ 渐变收口必须与倒数第二档对齐（本轮把末档 `#544636/#554737` 收到 `#453a2c`，纵向 L\* 台阶从 10.6 收到 5.1）；⑤ 交付给四页「整图平均 L\*、亮部（L\*≥90）占比、最低 WCAG 对比度」三组改前改后数字 + 同尺寸截图，最低对比度必须 ≥4.5。
- **同类排查**：所有「换肤 / 换色调 / 换主题」类需求 → `已触发`（本轮四页全部重扫一遍 hex 与 rgb()）；所有「只改变量就以为改完」的配色改动 → `已触发`（P-409 同根因）；所有带 `radial-gradient` 收口的页面 → `可能触发`（本轮修了 4 页，W-004/005/006/007 本来就是深色、未动，下次动它们时按同口径收口）；淡变/描边里 `rgba(221,221,221,…)` 这类近白残值 → `可能触发`（已确认为「文字浅色」与「低 alpha 光泽」，不是大面积填充）。
- **证据**：改动文件 `F:\ai\zhuoyou\design\design-shell.html`（323 行 / SHA256 前 12 位 `6F7E09FF48C9`）、`F:\ai\zhuoyou\widgets\w-001-turn-timer\design-turn-timer.html`（1701 / `0AA976021AEF`）、`F:\ai\zhuoyou\widgets\w-002-start-player\design-start-player.html`（2042 / `31B1AD14CD93`）、`F:\ai\zhuoyou\widgets\w-003-dice-roller\design-dice-roller.html`（570 / `BC13B4C61861`）；测量脚本 `F:\ai\zhuoyou\.tmp\pal-r2-measure.mjs`（输出 `F:\ai\zhuoyou\.tmp\pal-r2-measure.txt` / `pal-r3-measure.txt`）；截图 `F:\ai\zhuoyou\.screenshots\palette-night-20261221\`；对应验收条件 `F:\ai\zhuoyou\验收条件.md` ZY-031、`F:\ai\rule\踩坑归档.md` P-414。

## PIT-0065 把「调低对比度」做成「整体压暗」，整轮白做（2026-12-21 17:0x）

- **现象**：用户说「太亮了，把对比度调低一点」，上一版按「压暗一档 → 夜色系」把启动页 / W-001 / W-002 / W-003 推到整图平均 L\* 21–27 的深褐，用户当场退回：「太暗了，太丑了让你调低一点对比度，你全他妈调得暗的，你有病是吗」。整轮配色作废重做。重做时还发现交付口径只有下限：只报「最低文字对比度 4.62」就算过，最高对比度多少、整图多亮没人看。
- **根因**：① 把「对比度」（文字与底色的差）当成「明度」（整张图多亮）——两个完全不同的量；② 解法的方向错了：用户要的是「差变小、眼睛不累」，做法应是「底色抬到中明度 + 文字压成深墨」，而不是把整张图往下拖；③ 交付只报对比度下限，没有整图明度目标和对比度上限，压到多暗都「达标」。
- **正确做法**：① 接需求先翻译成两个可测数并写进口径：整图平均 L\* 区间 + 文字对比度**上下限**区间（本轮中明度暖纸：平均 L\* 45–60、文字 4.5–7）；② 交付四组数字一起报：平均 L\*、亮部（L\*≥90）占比、对比度最低值、对比度最高值，四页各一组，配 1440×900 改前 / 改后 / 线上同尺寸截图；③ 换色调要真换色相（a\*/b\* 至少一项明显变化），只挪 L\* 不算；④ 用像素取底色时别用「众数桶」——深色大字占满矩形会把文字自身当底色（本轮 `00:30` 一度报出对比度 1.0），改成「占比前 5 的桶里取最亮的」。
- **同类排查**：所有「太亮 / 刺眼 / 调低对比度 / 眼睛疼」类需求 → `已触发`（本轮四页重做）；所有「压暗一档 / 换深色系」的配色任务 → `已触发`（本轮推翻）；所有只给一个对比度数字的配色交付 → `已触发`（本轮补上限）；W-005 / W-006 / W-007 → `不适用`（用户点名不许碰）。
- **证据**：改动文件 `F:\ai\zhuoyou\design\design-shell.html`（323 行 / `43FBE5C187C5`）、`F:\ai\zhuoyou\widgets\w-001-turn-timer\design-turn-timer.html`（1701 / `9A67F1FC6E52`）、`F:\ai\zhuoyou\widgets\w-002-start-player\design-start-player.html`（2042 / `DAA8725A03EC`）、`F:\ai\zhuoyou\widgets\w-003-dice-roller\design-dice-roller.html`（570 / `E9954D15FA9A`）；测量脚本 `F:\ai\zhuoyou\.tmp\rep2-measure.mjs`（`rep16.log`）；截图 `F:\ai\zhuoyou\.screenshots\repaint-paper-20261221\`；对应验收条件 `F:\ai\zhuoyou\验收条件.md` ZY-032、`F:\ai\rule\总验收条件.md` Z-026、`F:\ai\rule\踩坑归档.md` P-415。

## PIT-0066 切图替换 CSS 视觉：不带九宫格、fill 冒白框、白图标压浅纹理、file:// 丢图（2026-12-21 18:xx）

- **现象**：启动页用 `ui\sliced\` 素材替换 CSS 渐变/纯色块，第一版 `border-image: url(边框1.png) 96 fill / 30px / 0 round` 带 `fill`，素材中心白底在内容区多画出一圈内框、正中多一条竖线；七个纹理圆贴图上的白色线稿图标没有描边，落在灰砖纹理上几乎看不见；若改用 `background-size:100% 100%` 铺帧会把整图非等比拉变形；只在本地 http 下测过，双击 `file://` 打开时切图全丢。
- **根因**：① 没按九宫格切边框，把「fill」当成「中间透明」；② 图标与贴图底色的对比没算，白线稿直接压在高明度纹理上；③ 大背景用拉伸而不是 `cover`；④ 只验了 http，没验 `file://`。
- **正确做法**：边框一律 `border-image` 切片 + `border-width`、不写 `fill`；大背景 `center/cover`；贴图上叠图标必须加描边/投影并与底色对比 ≥3；交付前用 `file://` 真开一次；1440×900 与 390×844 各出改前/改后截图，`scrollWidth` 不超视口、`pageerror` 0。
- **同类排查**：所有「素材替换 CSS」的页面 → `已触发`（本轮启动页）；所有 `border-image` 使用点 → `已触发`（本轮去掉 fill）；所有背景大图 → `已触发`（改 cover）；W-001～W-007 → `不适用`（用户点名不许碰）。
- **证据**：`F:\ai\zhuoyou\design\design-shell.html`（323 行 / `A2DFF2DE2C29`）；截图 `F:\ai\zhuoyou\.screenshots\art-20261221\`（before/after 1440×900 与 390×844、after-file）；探针 `F:\ai\zhuoyou\.tmp\art-render.mjs`；验收 `F:\ai\zhuoyou\验收条件.md` ZY-033、`F:\ai\rule\总验收条件.md` Z-027、`F:\ai\rule\踩坑归档.md` P-416。
- **补充（2026-12-21 20:1x）素材没入库 + 截图太早**：13 张切图最初没 `git add`，GitHub Pages 上全 404，线上截图整页无底图无外框、入口只剩白卡 + 米色圆圈；补提交 `6cbe8a8` 后逐个 HEAD 200，线上截图仍像丢图——探针只等 `document.readyState`（CSS 背景图 / 边框图既不在 `document.images` 也不受它约束），而这台机器到 GitHub Pages 实测约 33KB/s（2.89MB 的 `背景1.png` 60 秒只下到 1.98MB）。做法：素材先 `git ls-files` 确认入库 + 线上逐个 HEAD 200；截图前把所有 computed style 的 `url()` 用 `new Image()` 预载完（`F:\ai\zhuoyou\.tmp\art-live.mjs` 的 `ensureAssets()`，超时 240 秒）；截完目视确认底图/外框/图标/文字都在。证据截图 `F:\ai\zhuoyou\.screenshots\art-20261221\live7-1440x900.png` / `live7-390x844.png`；新增验收 ZY-036（总表 Z-030）。

## PIT-0068　「放大到 N 倍」只改尺寸上限就宣称达标：上限 ≠ 实际渲染值，视口先到顶的档位一点没变（2026-12-21 18:5x）

- **现象**：用户要求「把每个骰子的显示尺寸放大到现在的 1.5 倍（含桌面与手机）」。最省事的做法是把 `SIZE_CAP` 全部 ×1.5 就报「已放大 1.5 倍」。实测三件事：① 这个库的 `.dice-wrapper` 盒子等于 `--dice-size`，真正看得见的骰面只有约 0.55 倍（旧 320px 盒子看得见 171px），只报盒子数字用户量不出来；② 1440×900 上 4 颗、7～8 颗是「高度先到顶」，上限改了实际也只到 369px / 325px，不是 1.5 倍；③ 390×844 上 3 颗起尺寸完全不动（169px 就是该屏物理上限），若一并宣称手机也 1.5 倍就是假报。
- **根因**：① 把「配置上限」当成「实际渲染尺寸」；② 没把「放大 1.5 倍」换算成「占位面积 ×2.25」，忘了宽高两头都受视口限制；③ 没区分两种钳制——「上限先到」改上限就见效，「视口先到」改上限完全无效。
- **正确做法**：① 动手前先用无头浏览器量一版基线（每档人数 × 桌面 / 手机，取每颗 `getBoundingClientRect()` 边长 + 可见骰面边长），改后同法再量，交付按「改前 → 改后 → 倍率」逐格报；② 每格标明是「上限先到」还是「视口先到」，视口先到的直说「该屏物理上限」，并算出「要到 1.5 倍需要多少像素」；③ 校验收紧口径：出屏 0、页面滚动 0、骰子互相压叠 0、压角落控件 0；④ 跟着尺寸比例算的值要一起改（本轮骰面描边 `clamp(3px, size×.022, 8px) → 11px`，否则 480px 时描边比例失真）。
- **同类排查**：所有「放大 / 缩小到 N 倍」类需求 → `已触发`（本轮骰子）；由配置上限表驱动的元素尺寸 → `已触发`（`SIZE_CAP`）；`clamp()` 里按 `var(--dice-size)` 计算的值 → `已触发`（`.face-shape` 的 `stroke-width`）；W-001 / W-002 / W-005 / W-006 / W-007 的尺寸 → `不适用`（用户点名只改 W-003）。
- **证据**：`F:\ai\zhuoyou\widgets\w-003-dice-roller\design-dice-roller.html`（571 行 / SHA256 前 12 位 `3AF68B7E5B87`）；测量脚本 `F:\ai\zhuoyou\.tmp\w003-dice-size-measure.mjs`（`w003-size-before.json` / `w003-size-after.json` / `w003-size-after-multi.json`）；截图 `F:\ai\zhuoyou\.screenshots\w003-before-*` 与 `w003-after-*`；对应验收条件 `F:\ai\zhuoyou\验收条件.md` ZY-035、`F:\ai\rule\总验收条件.md` Z-029、`F:\ai\rule\踩坑归档.md` P-418。

## PIT-0069 加档位只改上限常量：分段控件会自己变宽、最小卡宽兜底会在窄屏直接失效（2026-12-21 20:0x）

- **背景**：W-006 计分器人数上限 6 → 8，本轮只改 `MAX_PLAYERS` 与落座表就以为完事。
- **现象**：① 人数键由 5 个变 7 个，右上角人数控件宽了 60px，844×390 上压住 4 人顶排座位卡 12×38px（改前 0 交叠）；② 密排卡宽兜底写成设计稿固定值 `min 150px`，390×844 竖屏 8 人时 4×150=600 > 桌面 370，6 处两两重叠、4 张卡出桌。
- **根因**：档位类控件的宽度随档数线性增长，而卡位 / 卡宽是按「档数不变」的历史值算的；「最小卡宽」这类兜底一旦写成固定像素，就会在比设计稿更窄的屏上直接失效。
- **修法**：① 窄屏媒体查询把键宽收到 26px、间距 1px（`@media (max-width:900px)`）；② 密排卡宽按容器实测宽反算（本项目 `× 0.238`），下限只留「还能点」的量级（60px）；③ 桌面 / 手机横屏 / 竖屏三档各跑「两两重叠 / 控件相交 / 超出 / 溢出」四项，全 0 才交付。
- **同类排查**：所有「分段选择器加档 / 加按钮」的改动（W-002 人数、W-005 番数档、W-007 人数 / 轮次）→ **必查**；纯文案、纯颜色改动 → 不适用。
- **证据**：`F:\ai\zhuoyou\widgets\w-006-score-counter\widget-score-counter.md` 第十节；`F:\ai\zhuoyou\.tmp\w006-r4.js`、`w006-r4b.js`、`w006-r4c.js`；`F:\ai\zhuoyou\验收条件.md` ZY-034；`F:\ai\rule\总验收条件.md` Z-028；`F:\ai\rule\踩坑归档.md` P-419。
## PIT-0070 圆形徽章整图替换图标：只换 url 不拆旧样式（白线稿叠图形、cover 切椭圆、白描边+压暗内阴影套脏边）（2026-12-21 20:3x）

- **现象**：七个入口圆位从「纹理圆底 + 白色线稿 `<svg>`」换成 `ui/sliced/yuan/` 的圆形徽章整图，只改 `background-image` 时：徽章自带图形上又叠一层白线稿，48px 手机档糊成一团；`background-size:cover` 把圆徽章切/撑成不圆；原 2px 白描边 + `box-shadow: inset 0 0 0 100px rgba(26,20,14,.10)` 给徽章套出一圈脏边。
- **根因**：旧样式（`cover`、白描边、压暗内阴影、`color:#fff` 与 `.e-ico svg`）全是给「纯底盘 + 线稿」服务的，换素材时必须整套下线。
- **修法**：`.e-ico` 改 `background-size:contain` + `background-color:transparent` + `filter:drop-shadow(0 4px 7px rgba(0,0,0,.28))`；删掉白描边、压暗内阴影与 `.e-ico svg` 两条尺寸规则；HTML 里的 `<svg>` 整段删掉；容器尺寸不动（桌面 68px / 手机 48px）；`yuan/`、`yuan2/`、`yuan3/` 三套只选一套不混搭。
- **同类排查**：所有「整图徽章 / 成品图标」替换旧线稿的位置 → `已触发`（启动页七卡）；仍用线稿图标的页面 → 不适用。
- **证据**：`F:\ai\zhuoyou\design\design-shell.html`；截图 `F:\ai\zhuoyou\.screenshots\art-20261221\before-1440x900.png` / `after-1440x900.png`（另 390×844 与 file:// 各一版）；`F:\ai\zhuoyou\验收条件.md` ZY-037；`F:\ai\rule\总验收条件.md` Z-032；`F:\ai\rule\踩坑归档.md` P-421。


## PIT-0071 换素材≠删图标：擅自删掉入口原有图标、又给底图加模糊（2026-12-21 22:3x）

- **现象**：用户给 `ui\sliced\yuan\` 圆徽章说「用那里面的」，我把七个入口原本的白色线稿 `<svg>` 与 `.e-ico svg` 尺寸规则一起删掉，用户反问「？谁让你把背景上面的图标删了的」；随后又自行给底图加 `blur(16px)`，被否「还是屎……不模糊」。
- **根因**：把「换底盘素材」扩写成「替换整块图标」；把个人审美当授权，删既有可见元素与加滤镜都没问。
- **修法**：图标位最终改成 `ui\sliced\icon\` 同名七张 PNG 单层整图（`contain`、透明底、无滤镜、不叠线稿、不垫 yuan 圆盘，因为 icon 自带圆徽章会出双环）；底图恢复清晰 `center/cover fixed`，只留 `rgba(26,23,19,.30)` 压暗遮罩。
- **同类排查**：所有「换素材 / 换皮」任务 → 必查「有没有顺手删掉用户没让删的既有元素、有没有加用户没要的滤镜」。
- **证据**：`F:\ai\zhuoyou\design\design-shell.html`；截图 `F:\ai\zhuoyou\.screenshots\art-20261221\icon-1440x900.png` / `icon-390x844.png` / `icon-file-1440x900.png`；`F:\ai\zhuoyou\验收条件.md` ZY-038；`F:\ai\rule\总验收条件.md` Z-033；`F:\ai\rule\踩坑归档.md` P-422。

## PIT-0072 响应式新页面只验用户点名的两档尺寸：横屏表盘被挤成 163.8px，窄屏提示文字折行掉字（2026-12-21）

- 日期：2026-12-21
- 场景：新建 W-008 转指针（`F:\ai\zhuoyou\widgets\w-008-pointer-spinner\design-pointer-spinner.html`），用户点名「手机 390×844 与桌面 1440×900 不溢出、不出屏」。
- 现象：① 首版只按竖屏定 `--dial: min(84vw, 46vh, 440px)`、横屏仍走上下单列，844×390 实测表盘只有 **163.8px**，7–8 个座位号挤在 164px 的圆里，跟「表盘」完全不像；② 结果区右侧提示写「共 6 人 · 这一轮由玩家 3 来」，390×844 下 `max-width:42%` 把它折成两行、末字「来」单独掉到第三行；③ 两处都不是用户点名的两档翻车，而是「没点名的档位」塌掉。
- 原因：把「用户点名的两档」当成验收全集，`--dial` 只用 `vw` / `vh` 里较小的那个算尺寸，没给横屏单独排布；控件提示文案按桌面宽度写的，没按窄屏 `max-width` 估字数。
- 处理：① 加 `@media (orientation:landscape) and (max-height:560px)`：`main` 改左右两栏（表盘按 `min(62vh, 380px)` 吃高度、面板 `min(360px,48vw)`），表盘回到 241.8px；② 结果区提示改成「共 N 人」，窄屏单行；③ 验收脚本把 844×390、1024×768 一起纳入，四档同跑。
- 预防：响应式页面开工前就把「目标档 + 横屏 + 更窄/更矮极端档」列成表，逐档量「表盘/主视觉边长、控件两两是否重叠、是否出容器、`scrollW/H`」；文案类提示按最窄档的 `max-width ÷ 字号` 估字数，超了就砍字不靠折行。
- 同类排查：W-001 / W-002 / W-003 都是上下单列全屏布局，横屏下主视觉同样靠 `vh` 兜、没有左右分栏 → **可能触发**（本轮未动，用户没点名就不改）；W-006 / W-007 桌面为主、已有横屏适配 → 不适用；W-008 → **已触发（1 处，已修）**。
- 关联：`F:\ai\zhuoyou\widgets\w-008-pointer-spinner\design-pointer-spinner.html`（landscape 媒体查询、「共 N 人」文案）；探针 `F:\ai\zhuoyou\.tmp\w008-verify.mjs`；截图 `F:\ai\zhuoyou\.screenshots\w008_844x390_done.png`（修后 241.8px）；`F:\ai\zhuoyou\验收条件.md` ZY-039；`F:\ai\rule\总验收条件.md` Z-034；`F:\ai\rule\踩坑归档.md` P-423。

## PIT-0073 有现成背景图不用，页面又自造米褐渐变底（2026-12-21）

- 日期：2026-12-21
- 场景：新建 W-008 转指针 v1.0，页面底色按 `F:\ai\rule\偏好.md` U-232 写了一套米褐径向渐变 + 纹理线，做出来后用户直接问「背景为什么还是那个屎一样的颜色，改的图呢？」「背景图给你都不用是吧」。
- 现象：页面看着"配色是对的"（页底 `#9b816e`~`#876d5c`、卡面 `#ad9784`），但和启动页 / 拿到的 `F:\ai\zhuoyou\ui\sliced\背景1.png`～`背景4.png` 完全不是一路，用户一眼看出「又是自己拿渐变糊的」。要求改成 `背景1~4` 里选一张 `cover/center/fixed` 铺满 + 启动页同款 `rgba(26,23,19,.30)` 压暗。
- 原因：把 U-232 的「配色基线」当成「页面底色必须用色值」，忘了同一个项目早就有现成背景图，也不知道用户对渐变底已经明确反感（启动页上一轮刚换过背景图）；新页面开工时没先看 `ui/sliced/` 里有什么、启动页用的是哪张。
- 处理：`body` 改 `#20201d url("../../ui/sliced/背景2.png") center center / cover no-repeat fixed`，上叠 `body::after` 的 `rgba(26,23,19,.30)`；删掉 v1.0 的 `radial-gradient` 与 `repeating-linear-gradient` 纹理；选 `背景2.png` 因为四张里它最暗，压暗后表盘与指针最清楚。
- 预防：新页面开工第一步先列「这个项目已有的背景 / 边框 / 图标素材清单」，页面底色一律从素材里选，不自造渐变；U-232 的色值只用于卡片、描边、文字与控件，不用来糊页面底；交付截图必须能看出底是那张图。
- 同类排查：启动页已用 `ui/sliced/背景1.png` 与 `icon/` 素材 → 不适用；W-008 → **已触发（1 处，已修）**；W-001 / W-002 / W-003 仍是米褐渐变底 → **可能触发**（用户没点名，本轮不动）；W-004 / W-005 / W-006 / W-007 走自己的皮肤 → 不适用。
- 关联：`F:\ai\zhuoyou\widgets\w-008-pointer-spinner\design-pointer-spinner.html`；探针 `F:\ai\zhuoyou\.tmp\w008b-verify.mjs`（背景 computed 值断言）；截图 `F:\ai\zhuoyou\.screenshots\w008b_390x844_done.png` / `w008b_1440x900_idle.png`；`F:\ai\zhuoyou\验收条件.md` ZY-040；`F:\ai\rule\总验收条件.md` Z-035；`F:\ai\rule\踩坑归档.md` P-424。

## PIT-0074 换底图/换圆件时的三类翻车：叠四层压暗把底图压成黑块、批量替换切图路径漏目录、给无 BOM 文件写回 BOM（2026-12-21）

- 现象一：W-002 全屏按住形态里 `body::before`(.50) + `.st-card` 渐变 + 全屏 `.pad` 暗罩 + `.focus-inner` 暗罩四层叠加，底图压到近黑，看着像「根本没过换底」。
- 现象二：正则把 `yuan/yuan_02_*.png` 换成 `1ui/1ui_33_*.png` 时只换文件名没换目录 → `sliced/yuan/1ui/...` 404，控制台 `ERR_FILE_NOT_FOUND`。
- 现象三：PowerShell `Set-Content -Encoding UTF8` 给原本无 BOM 的 `design-turn-timer.html` 加了 `EF BB BF`，`git diff` 多出「删除 `<!DOCTYPE html>`」，交付无法声明「diff 只有视觉」。
- 处理：`.st-card.is-focus` 透明化、只留中段径向暗罩；路径连目录一起替换并在探针里数破图；用 `ReadAllBytes` 跳过 BOM 重写，`git diff --numstat` 回到 +155/−0。
- 预防：换肤后四查——截图里底图认得出、破图 0 且切图文件存在、`numstat` 删除行 0、首字节不是 BOM。
- 关联：`F:\ai\zhuoyou\.tmp\ui-skin-probe.mjs`、`F:\ai\zhuoyou\验收条件.md` ZY-041、`F:\ai\rule\总验收条件.md` Z-036、`F:\ai\rule\踩坑归档.md` P-425。


## PIT-0075 只改本地、只报本地实测：用户点开线上还是旧版，等于没做（2026-12-21 23:3x）

- **背景**：W-006 计分器人数上限 6 → 8，20:0x 本地改完、本地两档实测通过，也写了留痕，但没 commit、没推。
- **现象**：23:2x 用户直接问「计分器的人数呢，我让你加到 8 个人，加的东西呢」——他点的是 GitHub Pages，线上仍是 6 人版；本地一切正常对用户没有意义。
- **根因**：把「本地实测通过 + 写了留痕」当成交付完成；漏了 commit → push → 线上实测这三步，也没在回复里说清「本地已改、未上线」。
- **修法**：① 收尾固定三步：只提交本轮文件的 commit → push main（443 重试）→ 线上页面实测（200 + 关键标记 + 交互）；② 报上线必须给 commit 短哈希、完整 URL、线上实测数字与截图路径；③ 推前先 `git status`，只 add 本轮文件，别的会话的改动与未跟踪素材一律不碰。
- **同类排查**：所有用户会点开看的页面改动 → 必查是否已上线并线上实测；纯本地脚本 / 纯文档 → 不适用。
- **证据**：commit `6ea91c3`；`F:\ai\zhuoyou\.tmp\w006-r4-online.js`、`w006-r4-online.out.txt`；`F:\ai\zhuoyou\.screenshots\w006_r4_online_*.png`；U-235；P-426；ZY-042；Z-037。

## PIT-0076 删四处小字要连空容器与死样式一起清；底图模糊层要外扩且不能盖住卡片（2026-12-21 22:5x）

- **现象**：用户点名删页脚两条、副标题、`线下桌游` 胶囊；只删文字会留下空 `<footer>`、空 `.tb-sub`、空胶囊边框与底部一条分隔线，只删 HTML 不删 CSS 会攒下 `.mode-chip` / `.tb-sub` / `.hub-foot` 六条死规则。给底图加 `blur` 时若伪元素不外扩，四周露糊边；层级压到 `.desk` 就卡片一起糊。
- **修法**：文案连容器删净 + 同步删死样式；`body::before` 做 `inset:-48px` + `filter:blur(15px)`，`body::after` 保持 `rgba(26,23,19,.30)` 遮罩，`.desk` 保持 `z-index:1`。
- **证据**：`F:\ai\zhuoyou\design\design-shell.html`；截图 `F:\ai\zhuoyou\.screenshots\art-20261221\final-1440x900.png` / `final-390x844.png` / `final-file-1440x900.png`；`F:\ai\zhuoyou\验收条件.md` ZY-043；`F:\ai\rule\总验收条件.md` Z-038；`F:\ai\rule\踩坑归档.md` P-427。

## PIT-0077 只被要求改人数，却擅自改座位锚点与卡片尺寸（2026-12-21 23:5x）

- **背景**：W-006 计分器人数上限 6 → 8。为了把 8 张卡塞进桌面，上一版新造「上下各 4 张」密排环、按桌面宽 0.238 反算卡宽、把窄屏人数键宽收到 26px。
- **现象**：用户「我他妈只让你改人数，谁让你他妈谁允许你改锚点位置了」「还有他妈那个记分板的大小谁允许你改」；随后要求连卡宽、卡高、字号、间距、圆角、积分格尺寸一律回到改动前。
- **根因**：把「按新人数能看」当成任务的一部分，替用户做了排版决策；且没有在交付时列出「除人数外的 diff」。
- **修法**：① 只改被点名的键 / 常量 / 钳制；② 物理放不下就量数报结论等指示，不自行缩尺寸或另造排布；③ 交付时列 diff 清单证明「除 X 外与改动前一致」。
- **证据**：回滚命令 `git checkout 6ea91c3^ -- widgets/w-006-score-counter/`；实测：桌面左下角空 224.5px、右下角空 214.5px，同尺寸卡需 386.8px，缺 162.3 / 172.3px；手机横屏缺 71.0 / 84.9px；U-236；P-428；ZY-044；Z-039。

## PIT-0078 图标位自绘箭头，素材库里早有现成切图（2026-12-22 00:2x）

- **症状**：用户看到 W-008 左上返回键还是米褐底 + 手绘白色箭头，直接开骂「我他妈没给你图标吗」。
- **根因**：写页面时把返回键当成"自己画的装饰件"，用 `<svg>` 勾了个 `M15 5l-7 7 7 7` 加底板，没去 `ui/sliced/常用/` 翻现成切图；`btn_03_arrow_left_green.png`（249×250）其实一直存在。
- **改法**：整颗 `a.corner` 只放 `<img src="../../ui/sliced/常用/btn_03_arrow_left_green.png">`，`object-fit:contain`；底板背景、描边、内阴影、`backdrop-filter` 全删；尺寸 48/44px、位置 18/14px、href 不变；不加滤镜不描边。
- **顺手一条**：该素材原为未跟踪文件，随页面一起 `git add` 才不会有线上 404；推送后 Pages 构建约 24s，`curl` 首查 404 属正常延迟，轮询到 200 再断言。
- **预防**：新建页面先列 `ui/sliced` 清单，按钮/图标位一律先找切图，找不到才自绘（总 Z-040、项目 ZY-045）。
- **证据**：commit `eda0b13`；`F:\ai\zhuoyou\.tmp\w008d-live.mjs` 16 项 16 PASS；截图 `F:\ai\zhuoyou\.screenshots\w008d_live_390x844_idle.png`。

## PIT-0078 换切图三连坑：切图被容器裁掉、数字牌被上层元素压住、给角按钮加 position:relative 弄丢绝对定位（2026-12-22）

- 现象一：`.clock` 字号 `clamp(112px,17.4vh,158px)`、盘径封顶 400px，大屏整行 388px + 切图外沿超盘径，最左最右两个 0 被盘沿切掉。
- 现象二：W-003 底盘 480px、骰面 263px，背景数字牌 `contain` 铺满时数字正好被骰面盖住，截图只剩彩色圆环。
- 现象三：给 `.corner-back,.corner-setup` 补 `position:relative` 想让伪元素定位，结果两枚绝对定位按钮掉回文档流，左上角叠成一坨。
- 处理：字号改 `min(原clamp, var(--d)*.315)`；圆牌照缩到 22% 贴底盘下缘 `50% 100%`；`position` 只加在确实需要的 `.mini` 上（其余原本就有定位）。
- 预防：换切图后必须量「最外侧图形到容器边界」，并确认切图层不被上层元素遮挡。
- 关联：`F:\ai\zhuoyou\.tmp\ui-icon-probe.mjs`、`F:\ai\zhuoyou\验收条件.md` ZY-045、`F:\ai\rule\总验收条件.md` Z-040、`F:\ai\rule\踩坑归档.md` P-429。

## PIT-0079 启动页加入口是纯追加：不许重排、不许漏素材、最小档不许溢出（2026-12-22 00:0x）

- **现象/风险**：加第八张「转指针」时把卡插到中间或重排队列 → 违背「主持台右边接着往右加」；只加链接不把图标素材入库 → 线上 404 白卡；8 张卡在 390×844 两列时多一行压出屏。
- **修法**：只追加在最后一张之后（本轮 `git diff` = `+5` 行，前七张零改动）；图标 `ui/sliced/yuan/yuan_05_circle_refresh_mint.png` 与页面同批 commit 推送；1440×900 与 390×844 双档截图 + `scrollWidth` 不超视口 + 出屏 0 + `pageerror` 0；八卡逐个打开 8/8。
- **证据**：`F:\ai\zhuoyou\design\design-shell.html`；截图 `F:\ai\zhuoyou\.screenshots\art-20261221\eight-1440x900.png` / `eight-390x844.png`；`F:\ai\zhuoyou\验收条件.md` ZY-046；`F:\ai\rule\踩坑归档.md` P-430。

## PIT-0080 删控件要四层清干净（节点/容器/专用样式/专用素材），线上还有构建延迟（2026-12-22 00:4x）

- **现象**：删启动页右上角「7 个工具可用」胶囊，只删文字会留下空 `.tb-right` 与 4 条死样式（`.tb-right` / `.awake` / `.awake i` 挂着 `1ui_03_check_green.png` / 手机档 `.awake{display:none}`）；推完立刻查线上读到旧文件，误判没生效（Pages 约 20–30 秒构建）。
- **修法**：节点 → 父容器 → 同名选择器 → 专用素材 URL 四层搜清零；`git diff` 只允许删除行；线上校验轮询到目标字符串消失。
- **证据**：`F:\ai\zhuoyou\design\design-shell.html`（`-14` 行）；截图 `F:\ai\zhuoyou\.screenshots\art-20261221\noawake-1440x900.png` / `noawake-390x844.png`；`F:\ai\zhuoyou\验收条件.md` ZY-047；`F:\ai\rule\踩坑归档.md` P-431。

## PIT-0079 只改父元素颜色漏掉 <b>、切图数组下标错一位（2026-12-22）

- 现象一：焦点态「本轮目标 5 秒」父级 `color` 已改浅，但 `5` 在 `<b>` 里且 `<b>` 自带深色，用户看到的仍是黑字。
- 现象二：`SEAT_PLATE` 从下标 0 放空字符串，取牌用 `arr[i]`，整体错一位：1 号座位没牌、2 号座位挂 1 号。
- 处理：`.fi-target b{color:#fff8ee!important}` + 统一 text-shadow；改用 `arr[i+1]` 并在探针里打印每颗牌文件名核对。
- 预防：改颜色必查子元素与伪元素；切图映射表固定「1 号 = 下标 1」，改完打印映射核对。
- 关联：`F:\ai\zhuoyou\.tmp\ui-round3-probe.mjs`、`F:\ai\zhuoyou\验收条件.md` ZY-046、`F:\ai\rule\总验收条件.md` Z-041、`F:\ai\rule\踩坑归档.md` P-430。

## PIT-0080 每帧无条件写 textContent → 大背景元素重绘闪烁（2026-12-22）

- 现象：倒计时秒数每秒才变，但数字与圆盘持续轻微闪烁。
- 根因：rAF 循环里 `clockEl.textContent = fmtSec(s)` 每帧执行，值相同也会触发文本布局失效 + 整个圆盘（5 层背景图）重绘，60fps 重绘造成闪烁。
- 处理：写入前比对新旧文本，仅变化时赋值；实测同 3 秒变更 188 → 9 次。
- 预防：任何 rAF 驱动的 DOM 写入都先比较再写；大背景+透明文字的元件尤其。
- 关联：`F:\ai\zhuoyou\widgets\w-001-turn-timer\design-turn-timer.html`、`F:\ai\zhuoyou\.tmp\ui-flicker-probe.mjs`、ZY-047 / Z-042 / P-431。

## PIT-0081 规则数据写了、流程没跟着走；官方原文给的扣置牌被当成配比错（2026-12-22）

- 现象：导演剪辑版 `dcRules` 明确「6 人以上盲眼杀手不竖大拇指、邪恶方不知道其身份」，但 `revealSeq()` 仍然播 T03/T06；T34 之后照旧播 T35「正义方三胜先过猎杀」，与 DC「三胜直接获胜」自相矛盾。4/5 人档官方表列 5/6 张（比人数多 1 张扣置牌），被当成「张数与人数对不上」把两档锁死，并把「少哪张」丢回用户确认。
- 根因：规则数据与流程分支是两套来源——`dcRules` 只是说明文字，流程没有从 data 的 `dc` 标记生成；同时按「角色张数必须等于人数」的直觉判配比，没把官方原文「随机取 2 张、未用到的扣在版图下」当成规则。
- 处理：DC 揭露改为 `6+ = T02>T04>T05>T11`、`4/5 = T02>T03>…>T06>T11`；DC 三胜 T34 直接进 T23；4/5 人按官方发牌（3 张正义方牌随机取 2 张 + 邪恶方全发 + 1 张扣置），扣置牌在猎杀段可识别；6–10 人侍从定死，不再有二选一。
- 预防：① 数据里写了的规则，流程必须有对应分支，并在测试里逐人数断言段序列；② 官方原文给出「比人数多一张」这类特例时，先按原文实现，不许按直觉判「配比错」；③ 4–10 人全档跑一遍张数 = 人数（+ 官方扣置），再交付。
- 关联：`F:\ai\zhuoyou\widgets\w-007-host-podium\design-host-podium.html`、`data\host-podium-data.js`、`.tmp\w007r20-dc45.mjs`、ZY-048 / ZY-049、总坑 P-435。
- **更正（2026-12-22 03:0x）**：本条「处理」里「6–10 人侍从定死、删除二选一」已撤回——二选一恢复成交给玩家自己选，见 PIT-0082。

## PIT-0082 把「玩家自选二选一」替玩家定死（2026-12-22）

- 现象：6–10 人板子上写「侍从 / 捣乱者」二选一，我按「减少选择步骤」把它删掉定死成侍从，还写「已定死」；用户纠正「如果是 2 选 1，那就让玩家自己去 2 选 1，你定死干嘛呢」。
- 根因：把「删确认步骤」误读成「替玩家做玩法选择」，没区分「规则随机」与「玩家选择」。
- 处理：恢复 `either`、`required` 去掉 `youth`，角色表出两个可点按钮（选/改选/不选都能播），`S.either` 只记录；`dcRules/notes/footnotes` 改为「由玩家自己二选一，工具只记录」。
- 预防：板子写「2 选 1」的位置一律留给玩家；删任何选择控件前先读板子原文；自己拍板前分清「规则随机」与「玩家选择」。
- 关联：`F:\ai\zhuoyou\widgets\w-007-host-podium\design-host-podium.html`、`data\host-podium-data.js`、`.tmp\w007r21-either.mjs`、`.tmp\w007r21-online.mjs`、ZY-050、总坑 P-436、偏好 U-240。

## PIT-0083 无主持场景只给了「主持发牌表」，玩家没法私密看自己那张（2026-12-22）

- 现象：4/5 人 DC 的随机发牌只提供「发牌表（主持）」一次列出 P1–Pn 全员身份；无主持时没人能私密读牌，玩家根本不知道自己的角色。另 T31 台词「本局有教士」在扣置牌正好是教士时会误报。
- 根因：只想着「主持能看到就能发牌」，没按「桌边一台共享屏、无主持」的真实场景设计私密路径；台词按「教士必在场」的旧假设写，没跟随机扣置对齐。
- 处理：角色界面改成零选择、只留规则说明；流程 `open` 段常驻「开局看牌」座位（点开只显示自己那张、盖回），`S.deal.seen/openSeat` 记录；4/5 的 T31 只播第一句并补屏幕说明；三职业能力文案固定展示。
- 预防：共享屏工具先问「有没有主持、怎么私密读牌」；随机扣置会让某些角色不在场，台词/提示不许写死「本局有 X」。
- 关联：`F:\ai\zhuoyou\widgets\w-007-host-podium\design-host-podium.html`、`.tmp\w007r22-seatview.mjs`、`.tmp\w007r22-online.mjs`、ZY-051 / ZY-052、总坑 P-437、偏好 U-241。

## PIT-0084 新加的浮层压在必须能点的按钮上，那一家点不了立直（2026-12-22）

- 现象：W-005 日麻把宝牌指示做成桌面浮层 `.dora-hud`（`left:50%;top:27.5%;z-index:36`），正好盖住上家立直棒 `stick_t`（平板档 y≈31.5%~33.9%，z=32）。线上 `document.elementFromPoint(立直棒中心)` 命中的是托盘里的 `img.dora-face`，点下去无反应；另外三根棒正常，看截图看不出是被压。
- 根因：只验了「浮层自己不溢出、画面看着不压」，没验「新浮层盖没盖住必须能点的控件」；浮层 z-index 高于立直棒，纵向还重叠约 2.4% 舞台高，没有任何断言盯这一项。
- 处理：删浮层（样式组 + `bakedDora()` + 挂载点），把宝牌指示牌放回牌山宝牌区那 5 幢（`.ws.dora-face`，点哪一幢录哪一张，侧墙 `doraFaceStyle` 转 90°）。
- 预防：加任何 `position:absolute` 浮层后，逐个对所有必须能点的控件跑 `elementFromPoint(中心)` 断言命中自己或子节点，再真点一次看状态变化；命中不是它时删浮层、把信息放回原处，不许挪按钮或调 z-index 硬盖。
- 关联：`F:\ai\zhuoyou\widgets\w-005-riichi-score\index.html`、`design-riichi-score.html`、`.tmp\w005\probe-r22.js`、`.tmp\w005\verify-r22.js`、ZY-053、总坑 P-438、偏好 U-242。

## PIT-0085 两个会话同时改同一份主持台 HTML，改动互相被盖（2026-12-22）

- 现象：W-007 `design-host-podium.html` 同时开两条线（阿瓦隆换皮 / 瞎掰王换皮），一方按旧内容做大段替换，把另一方刚写进去的区块还原，页面回退且 diff 看不出是撞车。
- 根因：没先确认有谁在写同一文件；`old_string` 圈太大，等于把这段时间对方写的内容一起覆盖。
- 处理：确认分工（谁负责哪个区块），改为短 `old_string` 的定点替换，禁止整文件重写；提交信息标明只动哪个区块。
- 预防：同一文件多会话动过时，收尾必须把两套皮肤都回归（本轮阿瓦隆 + 瞎掰王三屏），只验自己那半不算验过。
- 关联：`widgets\w-007-host-podium\design-host-podium.html`、`.tmp\w007r25-check.mjs`、总坑 P-441、偏好 U-243、ZY-054。

## PIT-0086 实测脚本「页面没加载出来」：端口被别的常驻服务占着（2026-12-22）

- 现象：`goto` 每次都报页面没加载出来，浏览器手开正常；脚本起的 `python -m http.server 8972` 其实没起来（8972 被另一个会话的 `node start.mjs` 占着），`waitHttp` 只探到端口有响应就继续，实际访问的是另一套目录。
- 处理：换高位端口（9701/8981）并在起服务前确认端口空闲；`waitHttp` 改成 `GET` 目标页判状态码。
- 预防：线上断言「图片全加载」别只等固定 2 秒，9 人档 20+ 张图要轮询到 `naturalWidth>0`，否则会把没下完误判成 404（本轮线上首跑就误报了 19 张）。
- 关联：`.tmp\w007r24-online.mjs`、`.tmp\w007r25-check.mjs`、`.tmp\w007r25-online.mjs`、总坑 P-442、ZY-054。

## PIT-0087 说明书把「来源：F:\…」直接写进正文字段 → 页面正文与讲解员都念出路径（2026-12-23）

- 现象：用户点「讲解员」时听到 `F:\ai\zhuoyou\…` 与「来源：」行；页面正文每段底部也显示「来源：F:\ai\zhuoyou\…」。
- 根因：把「每段标明来源」写成了字段正文的一部分，渲染层与朗读层只做了简单跳过空段，没有过滤来源行、盘符路径、`.md` 与括号出处；`stripSources` 只删了以「来源：」开头的行，但页面仍直接渲染原文。
- 处理：来源信息移出字段正文，只保留在 `data\manuals-data.js` 文件头注释与 `widget-manual.md`；`stripSourceLines()` 在渲染、编辑器取值、本地问答入口剔除来源行；`sanitizeSpeechText()` 彻底过滤「来源：」整行、盘符/反斜杠路径、`.md` 等文件名、括号出处与 URL。验收断言页面可见文本（`document.body.innerText`）、textarea 值、本地问答答案、讲解全文都不含 `F:\`、`.md`、`来源：`。
- 预防：给玩家看的正文与给核对用的出处分开存；任何朗读/展示前先过统一清洗函数，并用「脏文本单测 + 全文断言」双保险，不能只靠肉眼截图。
- 关联：`widgets\w-009-manual\design-manual.html`、`widgets\w-009-manual\data\manuals-data.js`、`.tmp\w009r2-verify.mjs`、`.tmp\w009r2-online.mjs`、验收 ZY-069 / ZY-070、commit `a92db58` / `2e84331`。

## PIT-0088 页面标题带 W-00x 编号与「UI 设计稿」、缺 favicon 导致每个页面一条 404（2026-12-23）

- 现象：W-001 标题「W-001 回合倒计时 · UI 设计稿」、W-002 同款、W-008「W-008 转指针 · 桌游小工具」；启动页/W-001/W-002/W-004/W-006 无 `<link rel="icon">`，控制台每个页面一条 `/favicon.ico` 404；W-003 设置面板眉标显示「W-003 · 掷骰子」；W-005 左下常驻 `build 2026-12-14-standalone-1703`。
- 根因：各页从设计稿阶段沿用开发标题与编号眉标；favicon 只在个别页补过；构建标记调试后忘了删。
- 处理：9 个入口标题统一为「工具名 · 桌游小工具」，全页补 `<link rel="icon" href="data:,">`，W-003 眉标改「掷骰子」，W-005 两页删 `#buildTag`；验收断言启动页逐个点开后 `document.title` 含工具名、两档控制台 error 与 4xx/5xx 为 0。
- 预防：新页交付前查四件：标题、favicon、正常界面是否出现 W 编号/Debug、构建标签；用 Network 监听统计 4xx 而不是只看截图。
- 关联：`design\design-shell.html`、W-001~W-006、W-008 页面、`.tmp\verify-5pass.mjs`、验收 ZY-071。

## PIT-0089 设置面板文案与实际行为不一致（模板 60 秒实为 30 秒 / 目标 3–10 实为 3–6 / 「自动记住」无持久化）（2026-12-23）

- 现象：W-001 高亮「标准回合 60 秒（默认）」实际打开是 30 秒；W-002 写「每局随机抽取 3 – 10 的整数秒」实际 3–6（6 人以上 3–5）；W-001/W-002 都写「改动立即生效 · 自动记住」但刷新即回默认。
- 根因：设计稿改版只改了标签没改 `data-*`/`cfg`；说明文案凭记忆写；持久化未做却先写了文案。
- 处理：W-001 `data-sec` 与 `cfg.roundSec` 改 60；W-002 说明改为实际范围；两页删「自动记住」。验收用「标签文字 ↔ 实际数值」成对断言。
- 预防：任何「默认值 / 范围 / 自动保存」文案都要有对应代码常量与实测断言；没做的能力不许写进文案。
- 关联：`widgets\w-001-turn-timer\design-turn-timer.html`、`widgets\w-002-start-player\design-start-player.html`、验收 ZY-072 / ZY-073。

## PIT-0090 日麻结算口径四处错：连庄本场不累加 / 一局档跑 4 局 / 流局满贯供托与轮庄 / 终局供托未分配（2026-12-23）

- 现象：玩家视角连打两局，庄家连庄本场一直是 1；选「一局」要打 4 小局才结束；流局满贯时供托不归达成者、本场错误 +1、轮庄按亲家听牌按钮而非达成者；终局时供托直接消失；四家立直判重查错类名（`show` 而实际是 `open`）导致重复弹窗。
- 根因：`S.honba` 写成 `isDealer ? 1 : 0`；`maxKyoku()` 对 `single` 仍返回人数；流局满贯沿用了早期「亲家听牌」模型；终局三处分支各自算排名，只有半庄分支分供托。
- 处理：`S.honba = isDealer ? S.honba + 1 : 0`；`maxKyoku()` 对 `single` 返回 1；流局满贯供托归达成者并清零、本场与轮庄按达成者、删「亲家听牌/未听」按钮；统一 `finishRanking()`；判重改 `.open`；`index.html` 与 `design-riichi-score.html` 同步。
- 预防：结算类改动必须跑「连庄两局 / 一局档非庄家和了 / 流局满贯 / 终局供托」四条真实流程，核对分数与供托前后值，不只看代码。
- 关联：`widgets\w-005-riichi-score\index.html`、`design-riichi-score.html`、`.tmp\audit-w005.mjs`、验收 ZY-075。

## PIT-0091 隐藏座位卡占着 DOM、侧列卡高按 51vh 算导致 8 人重叠（2026-12-23）

- 现象：W-006 8 人时左右两列上下卡重叠 2px（1366×768 重叠 8.68px 且卡片越出桌面）；自动化若用 `querySelectorAll('.seat-card').length` 会永远得到 8，误判人数切换没生效。
- 根因：`.table --card-w` 用 `calc(51vh - 19px)`，两张卡加间隙超过桌面内高；座位卡始终保留 8 个 DOM 节点，只靠样式隐藏未用座位。
- 处理：`--card-w` 改 `min(440px, 30vw, calc(50vh - 22px))`；测试改数「可见卡」（宽高 >2 且非 display:none / visibility:hidden / opacity≈0）。
- 预防：算卡片列高按「桌面内高 ÷ 2 − 间隙」留余量；统计可见元素别直接数 DOM 节点。
- 关联：`widgets\w-006-score-counter\design-score-counter.html`、`.tmp\audit-w006.mjs`、验收 ZY-076。

## PIT-0092 W-001 当前玩家光效被 hover 规则覆盖（2026-12-23）

- 现象：W-001 皮肤层 `.seat:not(.dragging):hover`（特异性 3 个类）排在 `.seat.active`（2 个类）之前但特异性更高，鼠标移到当前玩家座位牌时金色外环与光晕被普通 hover 阴影覆盖，光效消失。
- 根因：高亮态与悬停态各自写 `box-shadow`，靠源码顺序无法压过更高特异性的 hover 选择器。
- 处理：把高亮光效选择器写成 `.seat.active, .seat.active:not(.dragging):hover`，悬停只保留放大 1.04 与高亮阴影；同时放大外环与光晕（5px 金环 + 深色分隔 + 外扩光晕 + `::after` -18px 3px 金环）。
- 预防：改任何「高亮 / 选中 / 当前」态样式前，先用 `getComputedStyle` 在悬停与非悬停两种情况下断言关键属性一致；与 hover 共存的状态要把悬停态并进同一选择器组。
- 关联：`F:\ai\zhuoyou\widgets\w-001-turn-timer\design-turn-timer.html` L143-148、L499-516；`.tmp\w001-glow-verify.mjs`；`.screenshots\w001-glow-after_1440x900.png`、`.screenshots\w001-glow-after_1920x1080.png`；验收 ZY-079。

## PIT-0093 预缓存清单只抓 src/href/url()，漏掉 JS 字符串数组里的切图（2026-12-23）

- 现象：第一版预缓存清单只扫 `src=` / `href=` / `url()`，断网打开 W-009 说明书时 6 张面板图标（`1ui_04_gear_hazard`、`1ui_08_fastforward_orange`、`1ui_22_cloud_teal`、`1ui_23_triangle_yellow`、`1ui_29_crown_purple`、`1ui_30_sign_warning`）请求被 Service Worker 回 504。
- 根因：W-009 把九段字段图标放在页面 JS 的字符串数组里（`'../../ui/sliced/1ui/1ui_22_cloud_teal.png'`），既不在 HTML 标签也不在 CSS `url()`；只按标签抽路径必然漏。
- 处理：生成器 `.tmp\gen-precache.mjs` 增加引号字符串正则，抽取所有以切图/字体/音频扩展名结尾且含 `/` 的相对路径，再按页面目录解析；清单从 313 条补到 320 条。
- 预防：PWA 预缓存清单用「静态扫描（含 JS 字符串）+ 断网逐个入口实录 Network 请求」双向核对；任何 504/未缓存请求即判失败。
- 关联：`F:\ai\zhuoyou\.tmp\gen-precache.mjs`、`F:\ai\zhuoyou\pwa\precache.js`、`.tmp\pwa-verify.mjs`、验收 ZY-081。

## PIT-0094 入口页缺 favicon 链接，断网时请求作用域外的 `/favicon.ico`（2026-12-23）

- 现象：断网打开 W-007 主持台时网络出现一条 `FAIL net::ERR_INTERNET_DISCONNECTED http://127.0.0.1:8992/favicon.ico`；别的页面没有。
- 根因：W-007 的 `<head>` 没有 `<link rel="icon" href="data:," />`（上轮全站体检漏了 W-007），浏览器默认请求站点根的 `/favicon.ico`——不在 `/zhuoyou/` 作用域内，Service Worker 接管不到，离线必失败。
- 处理：W-007 与根跳转 `index.html` 的 `<head>` 补 `<link rel="icon" href="data:," />`（只加标签，不改视觉与功能）。
- 预防：范围内每个入口页 / 根跳转页都查 favicon 链接；断网验收断言 0 条加载失败、0 条作用域外请求。
- 关联：`F:\ai\zhuoyou\widgets\w-007-host-podium\design-host-podium.html`、`F:\ai\zhuoyou\index.html`、`.tmp\pwa-verify.mjs`、验收 ZY-082、既有 PIT-0088。

## PIT-0095 只开页面级离线模拟，Service Worker 自身仍能联网，离线验收假过（2026-12-23）

- 现象：CDP `Network.emulateNetworkConditions { offline: true }` 只作用于页面会话；首版离线探测 `fetch('/zhuoyou/__probe__')` 竟返回 404（本地静态服务仍可达），说明 Service Worker 的后台 `fetch()` 还在走网络，缺预缓存的资源会被「后台更新」救回来、掩盖离线缺口。
- 根因：浏览器离线模拟按会话/目标生效，Service Worker 是独立目标会话；不额外处理它就会继续联网。
- 处理：本地验收在预缓存装完后直接关停静态服务（真无网）并断言探测返回 504/失败；线上验收用 `Target.getTargets` 找到 `service_worker` 目标、attach 后同样置离线；两条都额外断言主文档响应 `fromServiceWorker=true`。页面会话之外的 SW 目标网络事件不计入页面报错（后台更新失败已被 SW 捕获）。
- 预防：任何 SW/离线验收都要先证明「真断网」：① 探测请求拿不到 200/404 ② 文档由 SW 供页 ③ 关服或对 SW 目标置离线，三者缺一不算通过。
- 关联：`F:\ai\zhuoyou\.tmp\pwa-verify.mjs`、`F:\ai\zhuoyou\.tmp\pwa-verify-online.mjs`、`F:\ai\zhuoyou\.tmp\pwa-cache-version-test.mjs`、验收 ZY-083。

## PIT-0096 W-003 玩家编号牌用底盘背景图贴下缘：被圆形裁剪 + 被骰面压住（2026-12-23）

- **现象**：玩家实玩看不到自己是几号玩家。数字圆牌作为 `.dice-wrapper` 的背景图放在 `50% 100% / 22% auto`，既被 `border-radius:50%` 裁掉下半截，又被 3D 骰面压在下面。
- **根因**：PIT-0078 当时只把圆牌缩到 22% 贴底缘，仍把「属于玩家的编号」画在骰子底盘背景里，没做成独立元素；它天然受圆形裁剪和骰面遮挡影响。
- **改法**：`.dice-wrapper` 只留深色径向压底；每颗骰子内新增 `span.die-no` 独立元素（`position:absolute; left:0; top:0; width:19.5%; height:19.5%; background:var(--plate) center/contain no-repeat; pointer-events:none`），放左上角，尺寸由骰子 `--dice-size` 等比缩放；不改 `SIZE_CAP` / `computeLayout` / 骰子数量与面数逻辑与既有配色。
- **验收坑**：`.die-face` 有多个背面朝下的隐藏面，`getBoundingClientRect()` 会把它们投影到整个底盘当重叠；必须只用 `elementsFromPoint(底盘中心)` 命中的正面骰面盒做重叠断言，同时断言编号牌中心命中自身底盘（未被遮挡）、两档视口 1～8 人 × 6 面数全过。
- **预防**：凡是「每颗棋子/每张牌属于几号玩家」的标识，一律做成独立 DOM 元素，禁止塞进会被裁剪/遮挡的底盘背景；验收同时看截图 + 几何断言。
- **关联**：`F:\ai\zhuoyou\.tmp\w003-verify.mjs`、`F:\ai\zhuoyou\验收条件.md` ZY-084、`F:\ai\zhuoyou\wiki_桌游\README.md` W-003 v2.2。

## PIT-0097 W-009 讲解员把整本详细规则念完、选游戏与规则挤一页、角色译名两套（2026-12-23）

- **现象**：玩家实玩反馈：① 进来「选游戏」和「规则」挤在同一页，左侧游戏列表还是旧奶油按钮 UI；② 讲解员把九段详细规则整本念完，讲解员累、玩家也听不完；③ DeepSeek 问答塞在最右边一栏，和规则挤在一起；④ 角色名出现两套叫法（说明书有「公爵/大公」「蛮夫」「盲眼杀手」，主持台角色选择面板显示「大公」）。
- **根因**：首版按「桌面三栏工具」设计，把选游戏、说明书、问答当成同屏功能；讲解员直接读 `game.fields` 没有「简要版」这一层数据；角色译名以多份规则文档为准且未与 `host-podium-data.js roleMeta` 对表。
- **改法**：拆成三页视图（`pick` 选游戏 → `manual` 说明书 → `qa` 独立问答），返回键逐级回退；数据加 `brief`（给讲解员念）与 `fields`（详细规则），讲解员只读 `brief`；选游戏卡片改用启动页 `ui\sliced\1ui` 通用框/图标与 `常用\btn_03/04` 箭头；角色名以 `host-podium-data.js roleMeta` 为唯一基准（`archduke.zh` 统一为「公爵」，说明书「蛮夫→野蛮人」「盲眼杀手→盲眼猎手」），全文禁止 `大公|蛮夫|盲眼杀手`。
- **预防**：以后做解说/朗读类工具，数据层先分「朗读版」与「详版」，讲解员只能读朗读版并断言不出现详版独有句子；多入口工具做独立页面/按钮，不把两件事挤同一屏；角色译名只认 `host-podium-data.js roleMeta`，改动后全仓 grep 第二套叫法清零。
- **关联**：`F:\ai\zhuoyou\.tmp\w009r3-verify.mjs`、`F:\ai\zhuoyou\.tmp\w009r3-online.mjs`、验收 ZY-085~ZY-089、项目 wiki W-009 v2.0。

## PIT-0098 W-006 选游戏时隐藏座位读到空吸附点抛异常，setGame 后半段不执行（2026-12-23）

- **现象**：W-006 计分器选任意游戏时控制台抛 `Uncaught TypeError: Cannot read properties of undefined (reading 'x')`（`layoutCards`），且 `setGame` 里排在 `layoutCards()` 之后的 `refreshScore` / `refreshReached` 整段没执行；v1.4 给拉斯维加斯加「万」显示后表现为分数没刷新、输入框宽度不生效。
- **根因**：游戏模式落座环只有 6 个点（`SEAT_SNAPS.length = 6`），但 `seatOfGame` 给 8 个玩家槽位补齐到索引 6 / 7；`layoutCards()` 只跳过 `dragging`，对 `el.hidden` 的隐藏座位仍执行 `SEAT_SNAPS[seats[index]].x` → 取到 undefined。
- **正确做法**：`el.hidden = index >= playerCount;` 后紧跟 `if (el.hidden || el.classList.contains('dragging')) return;`，隐藏卡不读吸附点（重新显示时由 `layoutCards()` 统一落位）。验收必须同时收 `Runtime.exceptionThrown`，不能只看 DOM 结果。
- **以后怎么检查**：任何「DOM 常驻 N 个、只隐藏未用」的环形落座 / 吸附逻辑，先确认席位数上限与环点数是否一致；验收脚本统计 `Runtime.exceptionThrown` 与 `window.onerror`，不要只看界面有没有变。
- **证据位置**：`F:\ai\zhuoyou\widgets\w-006-score-counter\design-score-counter.html`（`layoutCards`）、`F:\ai\zhuoyou\.tmp\w006-r5-audit.mjs`、验收 `F:\ai\zhuoyou\验收条件.md` ZY-090、总坑 `F:\ai\rule\踩坑归档.md` P-450。
- **同类排查**：W-006 `layoutCards`（**已触发**，已修）；W-004 同源座位卡逻辑（未动、无游戏模式 6 点环 → 不适用）；其它「常驻 DOM + hidden」列表（W-003 骰子、W-006 座位卡按 `el.hidden` 判断 → 已核对）。


## PIT-0099 角色名统一只改界面/数据，漏了预录音频、生成器与页面 UI 文案（2026-12-23）

- **现象**：W-007 主持台角色选择面板与 W-009 说明书统一成「公爵 / 野蛮人 / 盲眼猎手」后，主持台 T31 预录音频仍念「盲眼杀手…公爵、大公、学徒都按忠臣算」，另外 14 句音频与页面多处 UI 文案也仍写旧名「盲眼杀手」。
- **根因**：名称统一只扫了 W-007 `roleMeta` 与 W-009 说明书，没有把依赖文案生成的资产（`audio/lines.js`、`audio/manifest.json`、预录 mp3、`host-podium-flow-spec.js/.md`、`flow-hosting-script.md`、页面 UI 文案、对账脚本正则）纳入同一次改名。
- **改法**：全仓 grep `盲眼杀手|大公|蛮夫` 逐文件清零；用同一 TTS 脚本同音色同语速重录 15 句并核对相邻句响度；重跑定档与流程表生成器；清掉对账 Chrome 持久化缓存后复跑 588/588；线上逐文件比 SHA256。
- **预防**：术语/角色名统一必须列「数据 + 页面文案 + 预录媒体 + 生成器 + 对账断言 + 文档」六处一起改；音频重录后必须量邻句响度（mean_volume 差 ≤1.5dB）与码率格式，并清理测试浏览器缓存再复跑对账，最后回查线上文件哈希。
- **关联**：`F:\ai\zhuoyou\widgets\w-007-host-podium\data\host-podium-data.js`、`audio\L068.mp3` / `L069.mp3` / `lines.js` / `manifest.json`、`.tmp\w007-tts-gen.mjs`、`.tmp\w007-gen-flowspec.js`、`.tmp\w007-flowdoc.mjs`、验收 ZY-091。

## PIT-0100 闲置变淡用 :focus-within 当恢复条件，鼠标点过按钮后焦点残留导致永不淡出（2026-12-23）

- **现象**：W-006 计分器关闭设定面板后闲置 4 秒，`table` 已加 `idle` 但右上角设定键透明度仍是 1；W-004 同样写法在点过右上角按钮后也会失效。
- **根因**：`setSettingPanel(false)` 会把焦点还给 `settingBtn`，鼠标点击也会让按钮保持 focus；CSS 里 `.table.idle .corner-top-right:focus-within{opacity:1}` 把 idle 态覆盖掉。
- **正确做法**：闲置淡出只用 `:hover` 做鼠标临时提亮，外加 JS 监听 `pointerdown / pointermove / keydown / wheel / touchstart` 唤醒；面板 / 弹窗打开、拖动中通过 `controlsBusy()` 不进入 idle。验收直接读 `getComputedStyle` 的 opacity，断言闲置后与返回键数值相等。
- **以后怎么检查**：任何「闲置降透明度 / 自动隐藏」交互，先模拟「点开再关闭浮层」后静置等待，量 computed opacity；恢复条件不要挂在会被残留的 `:focus` 上。
- **证据位置**：`F:\ai\zhuoyou\widgets\w-006-score-counter\design-score-counter.html`、`F:\ai\zhuoyou\widgets\w-004-splendor-pokemon\design-splendor-pokemon.html`、`.tmp\w006-r5-audit.mjs`、`.tmp\w004-r5-audit.mjs`、验收 ZY-093、总坑 `F:\ai\rule\踩坑归档.md` P-452。
- **同类排查**：所有「悬停 / 聚焦恢复」的 CSS 交互（**已触发**：W-006、W-004，已改用 hover + JS 唤醒）；其它页面无闲置淡出逻辑 → 不适用。

## PIT-0101 flex 子项被压缩把按钮文案挤出框；步骤行换行挤掉下方播控区；角色表在窄栏里只能滚动（2026-12-23 桌游 W-007）

- **现象**：W-007 瞎掰王页在较窄横屏下，红框里「全程教学模式 / 只有第 1 段教学 / 无教学全程播报模式」和蓝框里「10 秒 老实人看答案」等小字溢出到胶囊框外；倒计时步骤被挤到第二行并折成两行，步骤区变高后下面粉色播控区被压到截断。阿瓦隆配置页左栏角色表半个屏，10 人时选人要内部滚动、看不全。
- **根因**：`.chip` 在 flex 容器里没写 `flex:0 0 auto`，空间不够时按钮本体被压窄但 `white-space:nowrap` 让文字照原宽溢出；`倒计时` 放在 grid 第二行右侧、空着第一行右侧；没有入口拆页，配置和播控挤在一屏，角色表只占半宽。
- **改法**：`.chip{flex:0 0 auto}` + 允许整颗换行；瞎掰王左「默认口吻」、右「倒计时」放第一行右上角，去掉游戏步骤行；阿瓦隆拆为入口选游戏 → 配置页（全宽，备选区 / 上场区左 + 预览位右并排，脚注另放可滚区）→ 准备页（选阶段 + 进入）；配置页底栏承载校验与「进入」。
- **预防**：任何 `flex-wrap:nowrap` 的按钮/胶囊组都要给子项 `flex:0 0 auto` 或允许整颗换行，断言文字 range 包围盒落在按钮盒内；多步骤顶栏改动后必须量下方主区最末一个按钮底边 ≤ 容器底边且 `scrollHeight ≤ clientHeight`；配置里要「看全不翻」的角色/选项区，用两档视口 × 全部数据组合循环断言每个卡片都在滚动容器可视框内。
- **证据位置**：`F:\ai\zhuoyou\widgets\w-007-host-podium\design-host-podium.html`、`.tmp\w007r60-verify.mjs`（5 遍 200/200）、`.screenshots\w007r60_*`、验收 `F:\ai\zhuoyou\验收条件.md` ZY-094、总坑 `F:\ai\rule\踩坑归档.md` P-453。
- **同类排查**：W-007 瞎掰王顶栏 / 阿瓦隆配置页（**已触发**，已改）；W-009 页签与卡片、W-006 大按钮（**已核对**：无 nowrap 压缩或已独立一行）；其他页面顶栏胶囊按钮 → 改版时按上条断言检查。


## PIT-0102 模式档位只靠局数上限收口：连庄 / 流局 rotate=false 分支全部绕开（2026-12-23 W-005）

- **现象**：玩家选「一局」却打了一整场；庄家和了记分后桌面直接摆出下一局骰子（东一场 本场 1），页面停在牌桌而不是终局结算。
- **根因**：`maxKyoku()=1` 只写在 `advanceKyoku(true)` 轮庄分支里；`confirmScore()` 庄家和了走 `else resetNextDeal()` 连庄、`confirmDraw()` 里 `rotate=false`（庄家听牌荒牌 / 庄家流局满贯 / 途中流局）走 `advanceKyoku(false)`，都不经过 `kyoku > maxKyoku()` 判断。
- **正确做法**：模式档位的收口在每条结果分支显式判断——`confirmScore()` / `confirmDraw()` 在记账与 `finishByBust()` 检查后加 `else if (S.rounds === 'single') finishRanking();`；终局页副标题一局档写「一局结束」；把庄家和、闲家和、荒牌流局、流局满贯、途中流局五条路径各跑一遍，断言终局页出现、停在第 1 局、无下一局骰子 / 开始键。
- **以后怎么检查**：任何有档位（一局/东风/半庄/局数）的游戏，搜所有「推进下一局 / 连庄 / 终局」分支，逐个确认档位判断；验收用各结果类型 × 一局档全跑，不能只测轮庄那一条。
- **证据位置**：`F:\ai\zhuoyou\widgets\w-005-riichi-score\design-riichi-score.html`、`index.html`、`.tmp\w005\patch-r23.py`、`.tmp\w005\probe-r23.js`、验收 ZY-095、项目 wiki W-005 R23。
- **同类排查**：W-005 一局档（**已触发**，已改）；东风 / 半庄沿用 `advanceKyoku` 轮庄分支本来有上限判断（**已核对**）；其它带档位的工具页（**不适用**：无局数流程）。

## PIT-0103 换素材装修必须整页替换旧 CSS；容器查询移动规则块别压过旋转 / 基础砖块（2026-12-23 W-005）

- **现象**：① 首版建房页新样式接在内联字体后面时把旧 CSS 一起保留，旧 `.mid{width:820px;margin:0 auto}` 让按钮整体右移 310px、第三颗选项被裁掉，旧 `.sheet-head button` 压过 `.x-btn` 材料背景；② 手牌页新样式块插在基础 `.tile/.tiles/.meld-row` 规则之前，被后面的 min-height、tile 尺寸覆盖，牌库和手机横屏仍需要滚动；③ 把 `.sheet.sheet{width:min(940px…)}` 挪到样式表末尾后压过 `.score-sheet.face-right{width:100dvh;height:100dvw}`，手机横屏点侧家胡牌时计分弹窗旋转被撑坏、按钮点不到。
- **根因**：整页重做只替换了新增段没清掉旧段；CSS 级联按同优先级后写者胜，新规则放错位置等于没写；容器宽度/高度与旋转尺寸同优先级，顺序错了就覆盖。
- **正确做法**：重做页面用正则只保留原 `@font-face` 与要保留的结构，其余旧 CSS 整段丢弃；新组件规则放在基础砖块（`.tile/.tiles/.drop-zone/.meld-row`）之后、或在媒体查询里用更高特异性；旋转类规则（`.face-right/left/top`）的 width/height 必须晚于 `.sheet.sheet` 宽度规则；改完两档视口各让「侧家胡牌」真点一遍。
- **以后怎么检查**：改完 grep 同名选择器出现次数与顺序；`getComputedStyle` 量按钮 rect、牌库 scrollHeight/clientHeight、旋转弹窗宽高；验收在 1440×900 与 844×390 都从建房点到终局。
- **证据位置**：`F:\ai\zhuoyou\widgets\w-005-riichi-score\design-riichi-room.html`、`design-riichi-score.html`、`index.html`、`.tmp\w005\patch-r24-room.py`、`patch-r24-cssmove.py`、`.tmp\w005\probe-r24-interact.js`、`probe-r24-flow.js`、验收 ZY-096、项目 wiki W-005 R24。
- **同类排查**：W-005 建房页 / 记分弹窗 / 手牌页（**已触发**，已改）；其它工具页换素材皮肤（**可能触发**：改前先看旧 CSS 是否同选择器残留、基础砖块与旋转规则顺序）；纯新增组件不动基础规则（**不适用**）。

## PIT-0104 建房页选项直接浮在背景上无容器、绝对定位行内容易错位与压按钮（2026-12-23 W-005）

- **现象**：建房页三行选项与标签直接叠在桌布背景上，视觉糊成一片；标签来自整张透明叠层图 + 选项用绝对百分比定位，改布局或换视口时行内容易错位、高级面板与创建键距离难控。
- **根因**：只靠整张 `room_other` 叠层保留标签和创建键，选项用 cqw 绝对坐标硬贴在标签右边；没有真正的容器来约束标签列、选项列和创建键。
- **改法**：把 `room_other` 裁成头部 / 规则键 / 三张行标签 / 创建键独立素材，三行放进 `.panel`（`width:max-content`、`padding:2.2cqw 2.8cqw`、`background:linear-gradient(rgba(13,22,46,.84),rgba(5,10,24,.88))`、金边 `rgba(233,194,106,.62)`、圆角、内高光 + 外阴影）；行内 label 固定宽 `12.9cqw`、gap `1.7cqw`、`.opts` 同一 gap、`.opt` 统一 `12.3cqw × 4.66cqw`；高级设置作为面板内 `.adv-box` 向下扩展；创建按钮居中放在面板下方 `.body` 内 `gap:2.4cqw`；全部用 cqw 随 16:9 舞台等比，不再靠绝对坐标硬贴。
- **以后怎么检查**：用 `getBoundingClientRect()` 断言三行标签左缘与首颗选项左缘各自相等、按钮尺寸集合只有 1 种、面板中心与创建键中心偏差 ≤1.5px、面板与创建键不相交、高级展开后面板内元素全部在面板内且创建键仍在下方；两档视口各跑一遍并截图。
- **证据位置**：`F:\ai\zhuoyou\widgets\w-005-riichi-score\design-riichi-room.html`、`.tmp\w005\patch-r25-room.py`、`.tmp\w005\probe-r24-room.js`、`F:\ai\zhuoyou\wiki_桌游\pitfalls.md` PIT-0104、验收 `F:\ai\zhuoyou\验收条件.md` ZY-099。
- **同类排查**：W-005 建房页（**已触发**，已改）；其它用整张透明叠层 + 绝对坐标贴控件的页面（**可能触发**：改布局前改裁切素材 + 弹性容器）；纯 CSS 流式表单页（**不适用**）。

## PIT-0105 三栏配置页上下四块用独立容器各自排版会错位；卡牌飞出动画被父级 overflow 裁掉；长角色名在窄卡被截断（2026-12-23 W-007）

- **现象**：阿瓦隆配置页原先备选区两框左右并排 + 预览位在右上 + 上场区在下方，玩家反馈又乱又错位、上下左右对不上；预览牌在原位时父级 `.pv-slot` 设了 `overflow:hidden`，改成「向右飞进上场区」后卡牌还没飞出中列就被裁掉；舞台 6 列卡片宽约 70px，12px 字号下「莫德雷德的爪牙」被省略号截断。
- **根因**：四个区域各用独立 flex/grid 容器，没有共享行轨道；预览与上场区不在同一个坐标系；卡片字号按固定 px 而不是按卡宽/视口缩放。
- **正确做法**：外层一个 `.cfg-grid` 定三列 + 两行共享轨道（左备选 / 中展示 / 右上场），左右两栏同一高度基准下各自 `grid-template-rows:1fr 1fr`，自然上下对齐；展示区 `.pv-slot` 不裁切、`.zone-preview` 提高 z-index，飞行动画用 `--fly-x` 按两区中心距实时算；卡片字号用 `clamp()` 随 vh 缩放并断言名字 Range 包围盒落在卡片内；4–10 人逐档量四块 rect 与卡片包围盒 + 两档视口 + 5 遍。
- **以后怎么检查**：配置页改版必须对每个档位断言：四块区域互不相交、左右上下边缘各自对齐（≤1.5px）、每张卡与其名字都在所属块内、确认动画在途中心 x 递增（向右）；同时截图逐档看一遍，不能只跑「卡片在滚动容器内」。
- **证据位置**：`F:\ai\zhuoyou\widgets\w-007-host-podium\design-host-podium.html`、`.tmp\w007r61-verify.mjs`、`F:\ai\zhuoyou\.screenshots\w007r61_config_standard_10_1440x900.png`、验收 `F:\ai\zhuoyou\验收条件.md` ZY-100。
- **同类排查**：W-007 阿瓦隆配置页（**已触发**，已改）；其它多区块并排配置页（**可能触发**：先定共享网格轨道再放子块）；单列列表页（**不适用**）。

## PIT-0106 设置页只留人数时不许把全部人数平铺主界面；旧设置抽屉 / 旧控件 / 旧文案要整段清干净（2026-12-23 W-002）

- **现象**：W-002 玩家要求「设置页那些内容全不要了，只留人数；人数单独提到界面右上角，独立成一个控件」后补充「别把 2 到 10 全部平铺在屏幕上，右上角就放一个按钮显示当前人数，点一下才展开人数选择，选完收起」。若沿用设置抽屉里的步进器 / 把 2–8 选项平铺出来，会把主操作区挤满，且旧抽屉、顶栏、三栏面板、底栏文案残留会和新流程互相矛盾。
- **根因**：删设置页时只删文字或只隐藏容器，没把整块控件、专用样式和旧流程（6–8 人一人一次、已就位 k/N、3 秒倒数、准备开始等）一起清掉；把「可调人数」理解成要把全部档位直接摊在主界面上。
- **正确做法**：人数收成一个右上角按钮，只显示当前人数（`N 人`），点击展开 `2–8` 选项菜单，选中立即生效并收起；主界面不平铺全部人数。旧设置抽屉 `.drawer/.scrim`、旧三栏面板、顶栏 / 底栏 / 模式 chip / 提示音开关 / 调试入口整段删除，2–8 人统一走同一条整屏按压流程，文档同步改成新口径。验收断言：旧选择器数量全 0、旧文案零命中、人数菜单默认隐藏且点开 / 选完 / 点空白均正确收合。
- **以后怎么检查**：任何「设置页只留某一项」的改版，先列出旧设置容器与旧流程依赖的 DOM / CSS / JS，整段删除后 grep 旧 ID / 旧文案必须 0 命中；所有可调档位用「单按钮 + 展开选择 + 选完收起」模式，不在主界面平铺。
- **证据位置**：`F:\ai\zhuoyou\widgets\w-002-start-player\design-start-player.html`、`design-start-player.md`、`widget-start-player.md`、`F:\ai\zhuoyou\.tmp\w002v3-audit.mjs`（2829 项断言）、`F:\ai\zhuoyou\.screenshots\w002v3_local_1440x900_menu.png`、验收 `F:\ai\zhuoyou\验收条件.md` ZY-104。
- **同类排查**：W-002 随机起始玩家（**已触发**，已改）；其它带设置抽屉 / 平铺档位的工具页（**可能触发**：改版前按同口径整段清理并断言旧文案 0 命中）；无设置页页面（**不适用**）。

## PIT-0108 人数选项写死在静态 HTML + 菜单靠 max-content 撑宽：被裁或漏档时很难发现（2026-12-23 W-002）

- **现象**：玩家反馈右上人数菜单点开只剩 2、3 两档；实查本地与线上源码均为 2–8 七个选项，4 档视口（1440×900 / 1920×1080 / 390×844 / 820×1180）量得菜单 222×118 或 196×104，七项 rect 全部在视口内、`elementFromPoint` 命中自身、鼠标与触控逐个点选 2–8 都改人数并收起，未复现「只剩 2、3」。
- **根因 / 隐患**：选项表写死在静态 HTML，菜单宽度靠 `width:max-content` 由内容撑开；一旦碰到窄容器、样式覆盖、缓存旧页或静态表被截断，界面只会静默少几档，源码里也没有「七项都在视口内且能点在自身」的断言兜底。
- **正确做法**：选项由 `MIN_COUNT..MAX_COUNT` 统一循环生成，不写死；菜单用固定宽度 4 列网格（桌面 222px = 4×44 + 3×8 + 2×10 padding + 2 border；手机 196px = 4×40 + 3×6 + 2×8 + 2），`grid-auto-rows` 固定、`overflow:visible`；验收逐项断言 rect 落在视口内、中心 `elementFromPoint` 命中按钮自身、点选后 count / 按钮文案 / 菜单收起三项同时通过，并同时测鼠标与触控。
- **以后怎么检查**：任何由上下限决定的可调档位一律用常量循环生成；弹出面板给固定宽度并写进计算式；交付前同时核对本地与线上源码选项数是否等于 `MAX-MIN+1`，并量每项矩形与命中。
- **证据位置**：`F:\ai\zhuoyou\widgets\w-002-start-player\design-start-player.html`、`F:\ai\zhuoyou\.tmp\w002v3-audit.mjs`（2899 项断言）、`F:\ai\zhuoyou\.tmp\w002v3-menu-probe.mjs`、`F:\ai\zhuoyou\.screenshots\w002-menu-probe-*.png`、验收 `F:\ai\zhuoyou\验收条件.md` ZY-107。
- **同类排查**：W-002 人数菜单（**已触发**，已加固）；其它用上下限决定档位的工具页（**可能触发**：改版时按同法生成并断言）；单值固定按钮无档位（**不适用**）。

## PIT-0107 W-009 只换新 logo 没补游戏规则；讲解员残留音色标签/选项，AI 入口与编辑按钮未整段清掉（2026-12-23）

- **现象**：新一批游戏 logo 进目录后，说明书列表只有 7 款且多款 0/9 未记录；讲解员下仍亮着「音色 二」标签、没有音量条、九段不能点着跳讲；右上残留「编辑说明书」和「DeepSeek 问答」入口，页面还留着整套 Key/上下文/聊天代码。
- **根因**：上一版把重点放在布局与朗读过滤，数据层只填了阿瓦隆2，其余游戏用空占位；删入口时只隐藏按钮没清整套 DOM/CSS/JS；讲解音量与点步跳讲未纳入交互。
- **改法**：新 logo 入库同日补全 21 款游戏 brief/fields 各九段（0 未记录）；讲解员删音色标签/语速，页签右侧加 0–1 音量条并实时写 utterance.volume；简要版九段加 is-clickable 委托点击 / 键盘 Enter，按 secKey 找 chunk 下标调 narratorStart(idx)；整段删除 QA 视图、CSS、JS 与按钮；编辑按钮删除只留新增；详细规则用 **关键** 标记渲染为加粗并断言比例 <15%；PWA 预缓存补新 logo 并 5 遍离线验收。
- **预防**：新增游戏 logo ≠ 只换图，必须同步补齐该游戏两版九段并断言 0 未记录；删功能要按「HTML + CSS + JS + 数据 + 测试」整段清；讲解类工具把音量、点步跳讲、状态显示一起验；加粗用「有且不过量」双断言。
- **关联**：`F:\ai\zhuoyou\widgets\w-009-manual\design-manual.html`、`data\manuals-data.js`、`ui\sliced\icon\`、`.tmp\w009r4-verify.mjs`（5×49）、`.tmp\w009r4-online.mjs`（5×22）、`.tmp\pwa-verify.mjs`（5×115）、验收 ZY-105 / ZY-106。

## PIT-0109 W-003 掷骰音效按「增益 0.05~0.16 同档」定值，实测能量比参照低 15~40 dB 听不清（2026-12-23）

- **现象**：用户反馈掷骰音效太小听不清；代码里滚动嗒声增益 0.12→0.0705、落点声 0.15 都落在旧验收写的 0.05~0.16 区间内，看起来「已加音效」，实际 OfflineAudioContext 实测滚动嗒声峰值仅 0.0626（-24.1 dBFS）、活跃 RMS 0.0082（-41.7 dBFS）、最大 50ms RMS 0.0063（-44.0 dBFS），落点声峰值 0.1516（-16.4 dBFS）、活跃 RMS 0.0317（-30.0 dBFS）。
- **根因**：带通白噪短脉冲（Q 1.1、35ms）峰值因数高、能量低，GainNode 设 0.12 实际输出 RMS 只有 -42 dBFS；旧验收 ZY-084 只断「增益节点最大值在 0.05~0.16」，没按峰值 / 活跃 RMS / 最大 50ms RMS 与已验收参照（W-007 对齐阿瓦隆 wav：峰值 0.43 / 活跃 RMS 0.08 / 最大 50ms 0.11）对齐。同型问题此前已在 W-007 瞎掰王出现过（ZY-061）。
- **改法**：滚动声增益 0.95→0.642、Q 0.8、单声 55ms+i×3ms；落点声落地 0.44、脆点 0.2。改后滚动嗒声峰值 0.60（-4.5 dBFS）/ 活跃 RMS 0.057 / 最大 50ms 0.059；落点声 0.434 / 0.084 / 0.110；削波 0。
- **以后怎么检查**：合成音效验收必须给「峰值 / 活跃 RMS / 最大 50ms RMS」实测值并与某个已验收参照对比（偏差 ≤3~6 dB），不得只看 GainNode 设定值或 maxGain 区间；改完用真实点击跑单击与双击两条路径，断言削波 0。
- **关联**：`F:\ai\zhuoyou\widgets\w-003-dice-roller\design-dice-roller.html`、`.tmp\w003-audio-measure.mjs`、`.tmp\w003-audio-verify.mjs`、验收 `F:\ai\zhuoyou\验收条件.md` ZY-108、总坑 P-461、总验收 Z-050。

## PIT-0110 W-007「删多余小字」漏掉口吻按钮内 `<small>`：平板实机仍挂着三段说明（2026-12-23 W-007）

- **现象**：ZY-100 批次要求「这几页多余的小字说明删掉」并已验收 52/52，但用户在平板上从主屏图标打开阿瓦隆配置页，发现「默认口吻」三颗胶囊里还带着 `全程教学模式 / 只有第 1 段教学 / 无教学全程播报模式` 三段小字（截图红框框住整行）；实查本地与线上源码，`renderSteps()` 一直拼着 `<small>esc(xm[m].desc)</small>`，不是缓存旧版。
- **根因**：上一轮清小字按「顶栏副标题 / 角色表说明 / 教程句 / 脚注 / `.src-line`」清单逐项删，没把复用组件（口吻、倒计时、版本按钮）内部的 `<small>` 纳入清单；验收脚本也没断「页面可见文本不得含模式说明文案」，所以漏项通过。
- **改法**：`design-host-podium.html` 的 `renderSteps()` 口吻按钮只输出短名 `新手 / 普通 / 老手`，删 `<small>` 拼接与 `.step[data-step="mode"] .chip small` 样式；`title` 保留（桌面悬停可见，平板不可见）；口吻整行、三档逻辑与默认「普通」不变。
- **以后怎么检查**：清小字类需求要按「页面全部可见文本」扫一遍，不能只按上一轮清单核；只要页面上还有 `<small>` / 说明句 / 括号注记，就逐条确认是否属于要删的小字；验收脚本加「页面 innerText 不得命中待删文案」断言，并在两档视口 × 在线 + 安装态断网离线都跑一遍。
- **关联**：`F:\ai\zhuoyou\widgets\w-007-host-podium\design-host-podium.html`、`F:\ai\zhuoyou\.tmp\w007r62-mode-verify.mjs`（5×38）、`.screenshots\w007r62-mode\`、验收 `F:\ai\zhuoyou\验收条件.md` ZY-109、总坑 P-462。


## PIT-0111 配置页内容撑高 + 内部滚动导致下方大片空白、固定尺寸展示牌溢出框（2026-12-23 W-007）

- **现象**：阿瓦隆配置页 4–5 人时中列展示区只有 222.6px 高、下方空 178px（1920×1080 空 270px），选中角色后固定展示牌比框还高上下压框；不同人数框体高度 222.6↔347.8 跳变。
- **根因**：`.cfg-grid` 在 flex 列里没有 `flex:1`（高度被内容决定），`#rolesBody` 带 `.scroll` 仍可内部滚动；`.zone-preview` 内绝对定位的牌不撑高容器；`.roles-main.no-pool` 为 `flex:0 0 auto`。
- **改法**：`#rolesBody{overflow:hidden}`，`.cfg-grid{flex:1 1 auto;min-height:0;grid-template-rows:minmax(0,1fr) minmax(0,1fr)}`；标准版三列固定、卡片按行高撑满并用容器查询单位适配；固定版本预留固定附加区高度（无附加块取消）；`.pv-slot{container-type:size}` + `fitPreviewCard()` 按实测宽高等比缩放整张牌。
- **预防 / 验收**：3 版本 × 4–10 人逐档断言 `scrollHeight<=clientHeight`、`main` 底边与 `#rolesBody` 底边差 ≤1.5px、容器矩形尺寸逐档唯一、卡与名字不出框、选中角色时展示牌 rect 落在展示区内；两档视口逐档截图。
- **关联**：`F:\ai\zhuoyou\widgets\w-007-host-podium\design-host-podium.html`、`.tmp\w007r62-verify.mjs`、`F:\ai\zhuoyou\验收条件.md` ZY-110、总坑 `F:\ai\rule\踩坑归档.md` P-463。

## PIT-0112 音量滑杆只作上限 + 独立静音态：显示 100% 实际 0.75、静音后拖滑杆无声、0% 仍显示有声（2026-12-23 W-007）

- **现象**：准备页拉到 100% 实际 `audio.volume` 仅 0.75，播报页人声在播时显示 70% 实际 0.175；点过喇叭静音后拖滑杆数值/填充变化但实际输出始终 0；拖到 0% 喇叭键仍是有声态。
- **根因**：`S.bgmCap` 先与阶段 gain 取 min 再乘 duck，不是最终输出；`S.bgmMute` 与滑杆值独立且 `onBgmVolInput` 不清 `bgmMute`；ramp 900ms 与拖动不同步；`bgmBarHtml` 仍输出 `#bgmNow` 曲名/百分比。
- **改法**：`bgmDesired()` 直接返回 `bgmShownVol()`（`bgmMute/paused` 时为 0），`bgmApply()` 直接写 `el.volume`，0 时所有音轨归零并 `pause()`；`input/change` 都绑；静音态由有效音量推导，`S.bgmLastVol` 供喇叭键恢复；播报/读秒页 `bgmBarHtml(true)` 去掉百分比与曲名；切槽/离页清旧轨、`pick` 页不播。
- **预防 / 验收**：真实鼠标拖 0/10/39/70/100，逐档断言 `audio.volume==value/100`、0% 所有音轨 `volume=0 && paused`、拖动中途采样相等、滑块/`--p`/百分比/喇叭 `aria-pressed` 四点一致、喇叭再点恢复静音前音量；播报页文本不得命中 `BGM`/曲名/`%`，两档本地+线上连续 5 遍。
- **关联**：`F:\ai\zhuoyou\widgets\w-007-host-podium\design-host-podium.html`、`.tmp\w007r62-verify.mjs`、`F:\ai\zhuoyou\验收条件.md` ZY-110、总坑 `F:\ai\rule\踩坑归档.md` P-464。


## PIT-0113 可替换提示整块阵营框发光：固定位乱闪、具体目标卡没提示（2026-12-24 W-007）

- **现象**：5 人标准版拖备选角色到两张「亚瑟的忠臣」目标卡没有任何高亮；右下邪恶方两个不能换的位置（摩根勒菲 / 王储）却一直闪绿光；可选角色用完后绿光仍在。
- **根因**：`.zone-stage.ok .camp-block` 把配对通过光效整块套在正义 / 邪恶两个框上，与替换态无关；拖拽只给整块 `.camp-block` 加 `.drop-hover`；固定版本仍把忠臣 / 爪牙位按 swap 位渲染；选中 / 拖拽没有具体卡 key。
- **改法**：去掉整块 ok 绿光；新增 `.slot.replace-target` 与每张上场位唯一 `data-replace-key`；点中具体卡只亮该卡；预览只亮将被替换的那张；拖拽悬停哪张只亮哪张并按 `S.slotPlace` 精确落位；固定位 / 已替换位 / 空位不加目标 class 且拒落；`swapFree` 按「未替换 swap 位 + 阵营仍有可选角色」计算，名额满或不可选时清零；`swap0 = !b.fixed && ...`。
- **预防 / 验收**：3 版本 × 4–10 人逐档逐张点、悬停、拖放、固定位拒落、选满清光；断言普通态无整块阴影、每张可替换卡 green 色值正确、固定位无 class、选满后 `.replace-target`=0。
- **关联**：`F:\ai\zhuoyou\widgets\w-007-host-podium\design-host-podium.html`、`.tmp\w007r63-verify.mjs`、`F:\ai\zhuoyou\验收条件.md` ZY-111、总坑 `F:\ai\rule\踩坑归档.md` P-465。

## PIT-0114 把用户指定的口吻按钮文案误删成只剩短名（2026-12-24 W-007）

- **现象**：默认口吻三颗从「新手 全程教学模式 / 普通 只有第 1 段教学 / 老手 无教学全程播报模式」被删掉 `<small>` 说明只剩短名，用户明确说这不是他的意思。
- **根因**：上一轮把用户在平板上的反馈未经原话核对就解释成删说明小字；而文档里用户原话写着三颗完整文案（`design-host-podium.md` L113、`WIKI.md` L3189、`交接文档.md` L74、`验收条件.md` L679 ZY-059）；ZY-109 误记为只留短名且未标作废。
- **改法**：恢复 `<small>esc(xm[m].desc)</small>` 与 `.step[data-step="mode"] .chip small{font-size:9.5px;margin-left:4px}`；按钮显示恢复原文案，两套皮肤同步；三档逻辑 / 默认普通不变；新增 ZY-111 更正 ZY-109 第①条并保留旧记录。
- **预防 / 验收**：改文案前引用用户原话文件+行号；脚本断言三颗 name+desc 逐字相等、一行排齐、两套皮肤一致、切换正常；交付回复附原话文件名与行号。
- **关联**：`F:\ai\zhuoyou\widgets\w-007-host-podium\design-host-podium.html`、`design-host-podium.md` L113、`F:\ai\rule\WIKI.md` L3189、`F:\ai\zhuoyou\交接文档.md` L74、`F:\ai\zhuoyou\验收条件.md` L679、`.tmp\w007r63-verify.mjs`、`F:\ai\zhuoyou\验收条件.md` ZY-111、总坑 `F:\ai\rule\踩坑归档.md` P-466。


## PIT-0115 身份阶段自动停留按人数加长：必须从最后一句音频结束后再计（2026-12-24 W-007）

- **现象/风险**：T01 看身份 + 揭示 T02–T11 停留改成基础 3.5s + 每多 1 人 0.5s（4→10 人 3.5…6.5s），若写进数据 auto 数字或提前计时会先于最后一句音频结束就推进。
- **改法**：`isIdentityHoldSeg(id)` 判定 T01 或 `phase==='reveal'`；`identityHoldSec(count)=round((3.5+(clamp(4,10,count)-4)*0.5)*10)/10`；`autoHoldSec` 优先返回；仍只有 `finishSegment`（最后一句含规则提醒音频 ended 回调）调用 `setGap`；`window.__w007Api` 暴露函数供对账。定档与流程表由生成器同步，对账脚本逐段逐人数核对。
- **预防 / 验收**：真实播放断言播放中无 gap、ended 后 gapTotal==公式值、gap 到切段时长 ≥ 预期-0.18s；多句 T01 跳句后停顿后仍等最后一句；非身份段保持 1.5s；对账 659/659。
- **关联**：`F:\ai\zhuoyou\widgets\w-007-host-podium\design-host-podium.html`、`host-podium-flow-spec.md`、`verify-flow-reconcile.js`、`.tmp\w007r64-hold-verify.mjs`、`F:\ai\zhuoyou\验收条件.md` ZY-112、总坑 `F:\ai\rule\踩坑归档.md` P-467。

## PIT-0116 瞎掰王无结束条件循环转 + 顶栏轮次读错字段 + 换局残留 + 字段笔误（2026-12-24 W-007）

- **现象**：X03 播完 `xiaRound+1` 并 1.4s 后回 X01 无限循环；顶栏「第 N 轮」读 `S.round` 对瞎掰王永远第 1 轮；换局不清 `modeRound`；旧分支 `S.xiaRoundMode` 拼错残留；页面没有人数档/总局数/指认计分/换人换题/最终结算。
- **改法**：data 加 `xia` 配置（3–10 人数档、官方 3–9 与 10 人提示、每人当局次数、初始 3 分、难度说明、16 题卡池）；页面加 `xiaCount/xiaHost/xiaTotalRounds/xiaScores/xiaRoles/xiaPhase/xiaHistory...`；`resetXiaGame()` 清轮次分数历史与 `modeRound`；完整阶段机（身份逐个查看→难度→看题→X02+倒计时仅显示答案→X02E 封答案→X03 发言→指认+质疑牌→公开计分→传左手边换身份换题→最终结算排名/赢家/每局记录/重开）；顶栏与舞台轮次统一用 `xiaRound` 并显示共 M 轮；修正 `xiaRoundMode` 笔误。
- **预防 / 验收**：脚本用按钮从第 1 轮打到最终结算（5 人 10 轮），逐轮断言计分（猜中老实人双方+N、指到瞎掰人该人+N、质疑牌对瞎掰人+1/-1、给错老实人-3）、大聪明左移、身份重抽、题目不重复、顶栏第 N 轮、10 人提示不可开局、重开/重进清零、无官方别名、结算一屏可读。
- **关联**：`F:\ai\zhuoyou\widgets\w-007-host-podium\design-host-podium.html`、`data\host-podium-data.js`、`.tmp\w007r65-xbw-verify.mjs`、`.screenshots\w007r65_xbw_*`、`F:\ai\zhuoyou\验收条件.md` ZY-113、总坑 `F:\ai\rule\踩坑归档.md` P-468。

## PIT-0117 W-009 自测里两条断言形同虚设：一条恒真、一条恒假（2026-12-24 W-009）

- **现象**：`.tmp\w009r5-verify-single.log` 报 47/49 PASS，两条 FAIL 都是「从该步起念到结尾并停在已念完 | n=2 st=已念完」；同时「21 款游戏…无未记录」这条显示 PASS，但 `manuals-data.js` 里有 47 行含「未记录」。
- **根因**：① `.tmp\w009r4-verify.mjs` L254 断言写 `spoken.length >= 3`，但这一步只从第 9 段「结算流程」起念（该段 645 字被切成 2 句），长度恒为 2 → 恒假；② 同文件 L194 断言 `!/未记录/.test(JSON.stringify(allGames))`，而 `allGames` 每项只存 `id/name/bFilled/fFilled/secs/briefHasBold` 六个字段、不含任何正文 → 永远匹配不到「未记录」，恒真。
- **改法**：第 ① 条改成按该段实际分句数断言（`>= 2` 或直接比对 `snapshot().texts` 条数）；第 ② 条把正文一并采集进 `allGames`（或改为遍历 `snapshot().brief/fields` 全量文本）再判「未记录」。
- **预防 / 验收**：断言里被检测的文本必须确实在采集对象里；新增断言先做一次「故意注入错误看它会不会红」的反向验证；报 PASS 但同类数据里能搜到反例时，先怀疑断言而不是数据。
- **关联**：`F:\ai\zhuoyou\.tmp\w009r4-verify.mjs` L194 / L254、`.tmp\w009r5-verify-single.log`、`F:\ai\zhuoyou\widgets\w-009-manual\data\manuals-data.js`、`F:\ai\zhuoyou\验收条件.md` ZY-114、总坑 `F:\ai\rule\踩坑归档.md` P-473。


## PIT-0118 根目录备份与旧交接并存，下一棒易读到过时结论（2026-12-24 交接改造）

- **现象**：项目根目录堆着 2026-12-13 的布局备份 JSON 11 个（约 40MB）、临时脚本 `_tmp_r27.js` 与 7 张未引用图片；`交接_总_20261221.md` 与 `交接文档.md` 两份「交接」并存，旧档仍写「配色重做待重开」「W-006 v1.3」等 12-21 的过时状态；W-005 目录另有 6 份旧交接 v1~v6。
- **根因**：历史备份只放根目录不归档、旧交接只「保留」不标作废，没有唯一现行入口与清单。
- **改法**：按 `F:\ai\rule\交接模板.md` 重写唯一现行 `F:\ai\zhuoyou\交接文档.md`；旧交接与根目录无引用备份 / 临时脚本 / 图片全部移 `F:\ai\zhuoyou\_archive\` 并写 `F:\ai\zhuoyou\_archive\README.md`（原路径→归档路径→原因）；交件前跑 `F:\ai\rule\tools\handoff_check.py` 必须 PASS。
- **预防 / 验收**：根目录只留现行入口与运行必需文件；任何「保留旧版」一律进 `_archive\`；接手先读唯一现行交接，不看归档旧档；`handoff_check.py` 章节 10/10、缺失路径 0。
- **关联**：`F:\ai\rule\交接模板.md`、`F:\ai\rule\tools\handoff_check.py`、`F:\ai\zhuoyou\交接文档.md`、`F:\ai\rule\踩坑归档.md` P-478、`F:\ai\rule\总验收条件.md` Z-059。


## PIT-0119 准备/倒数/开始提示字太小、准备太短、没有音效，玩家不知道什么时候开始（2026-12-24 W-002）

- 日期：2026-12-24
- 场景：W-002 随机起始玩家在真实桌边试玩后的反馈
- 现象：放满手指后主行「请在心中默数到第 X 秒时松手」，下面只有 18px 的「准备」，1.2s 就变成 23px 的「开始」，全程没有声音；玩家刚把默数文案读完就突然进入计时，不知道该从哪一刻开始默数。
- 原因：把「准备/开始」当装饰性小字处理（18px / 23px / 1200ms / 900ms），没有按「关键时机提示」给足可读字号与停留时间；提示音只有揭晓时的琶音，准备与开始没有任何听觉标记；计时起点虽然在 `enterGo` 设置，但没有和画面/声音形成同一刻的强提示。
- 处理：① 准备/倒数/开始共用固定高度槽位（`clamp(112px,20vh,220px)`），字号放大到 82.8/130.5/103.5px（1440×900）与 99.4/156/124px（1920×1080），主行同步放大到 37.8/44px；② 准备停留 4000ms → 倒数 3/2/1 每拍 800ms → 开始 900ms，`enterGo` 里 `holdStartAt`、`renderAll()`、`sfxPlay('confirm')` 同一刻；③ 复用 W-007 阿瓦隆现有 `pick/click/confirm.wav`，按 click 基准峰值折算 volume 0.47/1.00/0.55；④ 准备或倒数中任一手指导起即清定时器退回等待，不触发开始。
- 预防 / 验收：凡是「让玩家在某一刻做动作」的提示，必须同时满足三件：字一眼可见（≥主文案 2 倍）、停留按读完+反应给足（本次 4.0s+2.4s 倒数）、提示音与动作起点同一刻；验收用 MutationObserver + 音效事件时间戳核对 DOM 出现 / 音效触发 / `holdStartAt` 三者差值，并逐阶段比较 mainRect 与槽位布局高宽为 0 位移。
- 同类排查：W-001 回合倒计时、W-003 掷骰子、W-007 主持台播报/倒计时均已检查为有独立提示与音效（**不适用**）；以后新增「准备→开始」「倒计时→开始」类流程（**可能触发**）。
- 关联：`F:\ai\zhuoyou\widgets\w-002-start-player\design-start-player.html`、`F:\ai\zhuoyou\验收条件.md` ZY-115、总坑 `F:\ai\rule\踩坑归档.md` P-481、偏好 `F:\ai\rule\偏好.md` U-270。

## PIT-0120 各工具音效增益各写各的、无统一响度基准，W-004/W-006/W-001/W-008/W-005 实测远低于阿瓦隆点击音（2026-12-24）

- 日期：2026-12-24
- 场景：全站音效音量统一（基准＝W-007 主持台阿瓦隆 `click.wav`）
- 现象：W-004 / W-006 加减分与到分音峰值只有 0.045–0.049、最大 50ms RMS 0.011–0.014；W-001 tick 峰值 0.038 / 0.011；W-008 tick 峰值 0.0685 / 0.0157；W-005 click 以 volume 0.62 播峰值 0.108 / 0.014，比基准 click.wav（峰值 0.453 / 最大50ms 0.096）低 8–28 dB。
- 原因：全站音效机制不统一（WebAudio 合成、`new Audio` 播 wav/mp3、master 增益），增益各自按感觉写，没按同口径实测对齐；只有 W-007 瞎掰王合成音与 W-002 提示音做过基准折算。
- 处理：逐条按实测比例改增益/volume（W-001 tick 0.04→0.35、start 0.15→0.26；W-004/W-006 加减分 0.05/0.032→0.43/0.27 与 0.42/0.27、到分→0.36/0.32/0.27、球→0.45/0.44；W-005 默认 0.62→1、wheelStart/wheelTick/roll/pai→1、rank234 0.5/0.55/0.6→0.72/0.76/0.8、rank1 0.75→1，源页与 index.html 同步；W-008 tick 0.13→0.78、chime 0.26→0.44，master 0.55 不动）；未改 master（W-008 保持）、未改音频文件；源文件满音量仍不达标的（W-005 click / pai / wheelStop）列缺口不硬凑。
- 预防 / 验收：新增或改音效必须附「工具 → 音效 → 原增益/新增益 → 改前改后峰值 + 最大50ms RMS + 削波」对照表，与阿瓦隆 click 基准差 ≤3 dB、削波 0；多会话并行只改点名文件，不碰并发会话正在改的 W-003（改为播 `ui\dice_roll_card_game.wav` 实测峰值 0.9656 / 最大50ms 0.3835，峰值比基准高 6.6 dB、最大50ms RMS 比基准高 12.1 dB，发版前复核）。
- 同类排查：W-001 / W-004 / W-005（源页 + index）/ W-006 / W-008 已逐条对齐（**已触发**）；W-002 / W-007 已同档、W-009 无音效（**不适用**）；W-003 并发改动（**可能触发**）。
- 关联：`F:\ai\zhuoyou\.tmp\zhuoyou-sfx-measure.mjs`、`zhuoyou-sfx-before.json`、`zhuoyou-sfx-after.json`、`zhuoyou-sfx-verify.mjs`（33/33）、`F:\ai\zhuoyou\验收条件.md` ZY-116、`F:\ai\rule\踩坑归档.md` P-482、`F:\ai\rule\总验收条件.md` Z-061、`F:\ai\rule\偏好.md` U-271。



## PIT-0121 iPad/Safari 忽略 HTMLMediaElement.volume，音量拉杆 1–99 档听不出变化（2026-12-24）

- 日期：2026-12-24
- 场景：W-007 主持台两游戏音量拉杆
- 现象：只有拉到 0 时 BGM 静音，1–99 档听感无变化；源码里 `el.volume` 数值确实在变，桌面 Chrome 正常。
- 原因：iPad / iOS Safari 忽略 `HTMLAudioElement.volume` setter（读恒为 1），旧实现只有 0 档会走到 `el.pause()` 才静音；另音效只跟 BGM 静音开关联动、无独立音量。
- 处理：建 `AudioContext`，用 `bgmGain` / `sfxGain` 两个 GainNode 做总线（`createMediaElementSource` 接入 BGM 音轨、阿瓦隆 wav 池；瞎掰王合成音直接接 sfxGain），媒体元素 `volume=1`；两拉杆独立写增益；无 WebAudio 环境退回 `el.volume`。
- 预防 / 验收：任何需要调音量的页面一律以实际输出增益（GainNode 值 + 真实经总线 Analyser RMS）实测 0/25/50/75/100 五档，并做一次「屏蔽 el.volume setter」的 iOS 模拟验证；不能只看 `el.volume` 或状态变量。
- 关联：`F:\ai\zhuoyou\widgets\w-007-host-podium\design-host-podium.html`、`.tmp\w007r66-audio-verify.mjs`（42/42）、`.tmp\w007r66-audio.log`、`F:\ai\zhuoyou\验收条件.md` ZY-117、`F:\ai\rule\踩坑归档.md` P-483、`F:\ai\rule\总验收条件.md` Z-062、`F:\ai\rule\偏好.md` U-272。

## PIT-0122 口吻行按钮 inline-flex 居中导致主字与说明小字基线错开、上方行不同字号基线不齐（2026-12-24）

- 日期：2026-12-24
- 场景：W-007 主持台「默认口吻」三颗按钮（阿瓦隆配置页、瞎掰王讲解台）
- 现象：按钮里主字与 `<small>` 说明小字各自按盒高居中，小字视觉上浮/错位；瞎掰王人数行 8 颗在 1440×900 换行，把默认口吻行挤到第三行。
- 原因：`.chip` 用 inline-flex + align-items:center 单独居中每个子项，不同字号基线不共线；主字字号（12px）又低于上方行（12.5/13px）；瞎掰王人数行宽度差 0.1px 换行。
- 处理：`.step{align-items:baseline}`；`.step .chip` 改 inline-block + line-height=内容高（阿瓦隆 34px / 瞎掰王 20px），主字与 `<small>` 自然共基线；默认口吻主字字号与上方行一致；瞎掰王人数 ≥1360 压紧 padding 4px / gap 4px 保持单行；三段文案原字不动。
- 预防 / 验收：对齐类问题用「零宽 inline-block 探针」实测基线坐标（标签/主字/小字与行内偏移差 ≤0.8px），并两套皮肤、两档视口各测一次；不能只看盒子 top。
- 关联：`F:\ai\zhuoyou\widgets\w-007-host-podium\design-host-podium.html`、`.tmp\w007r66-ui-verify.mjs`（44/44）、`.tmp\w007r66-ui.log`、`F:\ai\zhuoyou\验收条件.md` ZY-117、`F:\ai\rule\踩坑归档.md` P-484、`F:\ai\rule\偏好.md` U-272。


## PIT-0123 骰面贴图引用路径变了又并发切图：根目录 1～6.png 中途消失，页面全 404；缺图兜底验收还被 SW 缓存蒙混（2026-12-24 W-003）

- 日期：2026-12-24
- 场景：W-003 掷骰子接用户骰面贴图（按 1～6 命名），多会话并行改仓库 + 另一会话正在切图。
- 现象：开工时 `F:\ai\zhuoyou\ui\1.png～6.png` 存在（264×264）；验收跑到一半全部 6 张 404，页面贴图探针全失败；随后实查最终切图输出到了 `F:\ai\zhuoyou\ui\骰子\1.png～6.png`（320×316，82～107 KB），根目录旧图已被移走。补测「缺一张/全缺回退默认样式」时，即使 `Network.setBlockedURLs` 已阻断，页面仍加载出贴图（假通过）——PWA Service Worker 先给缓存、后台更新（sw.js stale-while-revalidate），阻断网络前已被缓存。
- 根因：① 把用户口头说的「ui 下」当成根目录写死，切图会话按素材目录落子目录且替换了旧图；② 兜底验收没绕开 SW/HTTP 缓存，测的不是真实缺图路径。
- 处理：改为候选基路径 `['../../ui/骰子/', '../../ui/']`，每个候选「六张全有（naturalWidth>0）」才启用，缺任一 → 换下一候选 → 全无则整体回退默认 `.theme-solid` SVG+数字；贴图地址由 JS 写 `--face-tex-1..6` 再挂 `has-face-tex`，CSS 只作用 `.d6`（D4～D20 保持默认）。兜底验收改用 `Network.setBlockedURLs`（按 URL 编码后的中文目录路径 + 通配）+ `Network.setCacheDisabled(true)` + `Network.setBypassServiceWorker(bypass:true)`，实阻断 `3.png` 与全部 12 个候选 URL 两种场景。
- 预防：接外部素材前先用 `Get-ChildItem` / `Test-Path` 核实**当前真实路径与尺寸**并写成多候选接口；不要只信任务描述里的目录；贴图类一律「全体就绪才切换、缺一整体回退默认视觉」；缺图兜底验收必须禁用缓存 + bypass SW，并保存断网/阻断后的截图。
- 同类排查：本项目其它新接素材页（W-007 的 wav 池、W-008 切图）均已是固定同目录且已验收（**不适用**）；以后任何「等另一会话产出素材再接」的页面（**可能触发**）。
- 关联：`F:\ai\zhuoyou\widgets\w-003-dice-roller\design-dice-roller.html`、`.tmp\w003-wav-face-verify.mjs`（75/75）、`.screenshots\w003-wav-face\09-fallback-missing-3-1440x900.png`、`10-fallback-all-missing-1440x900.png`、`F:\ai\zhuoyou\验收条件.md` ZY-118。

## PIT-0124 骰子落定面验收踩两坑：3D 骰子 elementsFromPoint 命中错面；无头 --disable-gpu 下 CSS 过渡被节流，800ms 兜底先于渲染帧（2026-12-24 W-003）

- 日期：2026-12-24
- 场景：W-003 换贴图后自动断言「落定显示面 == 随机结果」与「滚动+落定总时长对齐 wav」。
- 现象：① 8 颗骰子全掷后 `elementsFromPoint(中心).find(.die-face)` 8 颗全返回面 1，单颗 6 次里有 1 次返回旧面 3（截图也是旧面），但 `state.last` 与 `style.transform` 目标都是新结果；② 时间脚本先测到音频 ended 比 DOM 落定晚 30～80 ms，换 MediaElementSource 后又变成早 17～44 ms；③ 无头 Chrome 有些轮次 computed transform 一直停在旧值、`transitionend` 不触发，`roll()` 走库内 800ms 超时兜底，导致快照已出结果但落定帧未画完。
- 根因：① 3D `preserve-3d` 下 hit-test 不按视觉前后排序，会命中背面/旧面不可信；② 无头无 GPU/后台页时 CSS 过渡依赖合成帧推进，帧被节流时不触发 `transitionend`；`getComputedStyle` 读到的可能是未推进的动画值；③ 音频事件时间受播放管线（HTMLMediaElement 定时 vs WebAudio 时钟）影响，单次差 40ms 属帧/管线粒度。
- 处理：① 结果一致性改核 `.dice-result` 内联 `style.transform` 与 d6 六种 viewRotations 的精确映射（+ 截图目视核对点面，8 人多次覆盖 1～6）；② 时间对齐单独用 MutationObserver（is-rolling）+ `.dice-result` transitionend + 媒体 playing/ended 事件日志，多跑 3 次看区间，不拿单次差值下结论；③ 测试浏览器加 `--disable-background-timer-throttling --disable-renderer-backgrounding --disable-backgrounding-occluded-windows`，关键截图前等 700ms 让合成帧追上；④ 真实用户页面不受 headless 节流影响。
- 预防：3D/变换类状态验收一律先核对 DOM 的目标值（inline style / 类名 / 数据状态），再以截图目视作视觉证据，不用 `elementsFromPoint` 判断 3D 可见面；无头自动化里过渡时长/落定时间要对多次取区间并把测试环境的帧节流写进报告。
- 同类排查：W-003 骰子落定/翻转动画（**已触发**）；以后任何用无头 Chrome 验 CSS 过渡/3D 页面（**可能触发**，同法取目标值 + 截图）；纯 2D 固定布局探针（**不适用**）。
- 关联：`F:\ai\zhuoyou\widgets\w-003-dice-roller\design-dice-roller.html`、`.tmp\w003-timing-measure.mjs`、`.tmp\w003-face-debug.mjs`、`.tmp\w003-wav-face-verify.mjs`（75/75）、`F:\ai\zhuoyou\验收条件.md` ZY-118。

## PIT-0125 改默认音量只改初始化一处，静音恢复与「自动」仍回旧默认 70%（2026-12-24 W-007）

- 日期：2026-12-24
- 场景：W-007 主持台 BGM 默认音量从 70% 改 60%
- 现象：同一默认值 0.7 写在 `S.bgmCap/bgmLastVol` 初值、`bgmShownVol()` 兜底、喇叭键恢复兜底、`bgmAuto` 复位 4 处；只改初值的话首屏是 60%，但静音后恢复或点「自动」会跳回 70%。
- 原因：默认值没有单一来源，状态初始化、兜底、交互复位各写一份字面量。
- 处理：4 处 0.7 全部改 0.6（L1048 / L2668 / L3464 / L3476）；`sfxVol` 那路未动。
- 预防 / 验收：改默认值前 `Grep` 旧数值列清单并全部同步；改后实测首屏默认 + 静音→恢复 + 自动/复位路径都回到新默认，同时确认无关那路（音效 100% / sfxGain 1）未变。
- 关联：`F:\ai\zhuoyou\widgets\w-007-host-podium\design-host-podium.html`、`.tmp\w007r68-bgm60-verify.mjs`（24/24）、`F:\ai\zhuoyou\验收条件.md` ZY-119、`F:\ai\rule\踩坑归档.md` P-487、`F:\ai\rule\总验收条件.md` Z-064、`F:\ai\rule\偏好.md` U-274。


## PIT-0126 W-009 官方图查看器自测不等图加载完就翻页/关闭 + 空 src 计破图 + 慢网截图早于背景图（2026-12-24）

- 现象：本地 63/63 后线上首测 12/16：viewer `loaded=false` 且 reqFails 报 `net::ERR_ABORTED`；`file://` 首屏 `bad=1`；线上首轮截图背景/图标全白。
- 根因：① 翻页/关闭立即改 `img.src` 会中断未完成图片请求；② 查看器 `<img>` 初始无 src，被 `!complete || !naturalWidth` 判成破图；③ 线上 GitHub Pages 慢（背景图 2.89MB 约 70KB/s），截图与断言早于 CSS 背景图下载完成（同类 PIT-0066 / ZY-036）。
- 处理：查看器 img 初始放 1×1 data URI 占位、关闭时重置；测试轮询 `img.complete && img.naturalWidth>0` 再翻页/关闭；截图前与首屏断言前先预载 CSS 背景/边框图并等待（最长 90s）。
- 以后怎么检查：图片弹层/查看器一律等目标图加载完成再操作或关闭；空 src 的 img 不能直接算破图（给占位或用可见性过滤）；线上慢网先预载背景/边框图再截图（同 PIT-0066）；区分网络慢导致的超时与功能失败。
- 关联：`F:\ai\zhuoyou\widgets\w-009-manual\design-manual.html`、`.tmp\w009r4-verify.mjs`、`.tmp\w009r6\online-verify.mjs`、`F:\ai\zhuoyou\验收条件.md` ZY-120、`F:\ai\rule\踩坑归档.md` P-488、`F:\ai\rule\总验收条件.md` Z-065。


## PIT-0127 无头 Chrome 里轮转的 <audio> 池测音效峰值会得到 0（元素卡 readyState=1 / err=2，play() 被下一次 pause() 打断）（2026-12-24）

- 日期：2026-12-24
- 场景：W-007 主持台音效固定基准实测（阿瓦隆 click.wav 池，池内 4 个 `<audio>` 轮转）
- 现象：连点 `#bgmMute` 测峰值，多次得到 peak 0 / max50 0，偶有一次才出 0.45；`window.__w007Sfx.err` 记 `The play() request was interrupted by a call to pause()`；`__w007SfxEls` 里部分元素 `readyState=1`、`error.code=2`（上一轮 `w007r66-sfx-real.log` 里 lv=100 峰值 0 也是同因）。
- 原因：`sfxPool` 每档 4 个音频元素轮转，无头 Chrome（`--mute-audio`）下未加载完的池元素 `play()` 出不了帧，且下一次 `sfxPlayWav` 的 `el.pause()` 会打断上一次 play；是测量环境问题，与音量/增益代码无关（改前改后同样出现）。
- 处理：测音效峰值 / 最大 50ms RMS 改从池里取 `readyState>=3 && !error` 的元素直接 `currentTime=0; play()` 重复采样取最大；按钮点击只用来验触发（`__w007Sfx.count` +1、`mode=wav`）。
- 以后怎么检查：音效实测先看元素 `readyState / error` 与 `__w007Sfx.err`；轮转池出现 0 峰先换已加载元素复测，别判成「音量坏了」；前后对比用同一测法。
- 关联：`F:\ai\zhuoyou\widgets\w-007-host-podium\design-host-podium.html`、`.tmp\w007r69-sfx-fixed-verify.mjs`（18/18）、`.tmp\w007r69-sfx-fixed-before.log` / `-after.log`、`F:\ai\zhuoyou\验收条件.md` ZY-121、`F:\ai\rule\踩坑归档.md` P-489、`F:\ai\rule\总验收条件.md` Z-066。


## PIT-0128 计时数字用 CSS 多层 background-image 换数：新切图解码晚一帧造成缺字帧（2026-12-24 W-001）

- 日期：2026-12-24
- 场景：W-001 回合倒计时中央大圆数字（4 位数字 + 冒号 5 层切图背景）
- 现象：换秒瞬间某一位数字偶发空一帧 / 整块闪一下再补齐；上轮只把 `textContent` 改成按秒写入减轻了重绘，换背景图本身仍会缺帧。
- 原因：`.clock` 用 5 层 `background-image` 拼数字，`paintClockDigits()` 每次换数整体替换 `background-image` 字符串；浏览器对新换上的切图要先解码，解码完成前的那一帧该层没有可绘制像素，整串替换也会让整块重绘。
- 处理：改固定图层——4 位数字各 10 张 + `sym_17_colon.png` 共 11 张预加载并 `img.decode()`；每位一个 `.dg-slot` 内叠放所有候选 `.dg-layer`，位置 / 尺寸沿用旧版五层公式、`zIndex` 按旧叠放顺序；换数只 `classList.toggle('on', …)`，`dgKey` 同值直接返回；只写 `clockTextNode.nodeValue` 不写 `textContent`；同时删掉会改 font-size 的「大字号」开关，避免缩放抖动。
- 以后怎么检查：数字 / 计时换字验收必须逐帧看——同秒连拍两帧一致、跨秒连续抓帧确认每一位始终有且仅有一层可见、数字块 `getBoundingClientRect()` 跨秒不变；禁止运行时换 `background-image` 或用 font-size / scale 换数。
- 关联：`F:\ai\zhuoyou\widgets\w-001-turn-timer\design-turn-timer.html`（`DG_SLOTS` / `buildClockDigits` / `paintClockDigits`）、`F:\ai\zhuoyou\widgets\w-001-turn-timer\design-turn-timer.md` 第四节、`F:\ai\zhuoyou\widgets\w-001-turn-timer\widget-turn-timer.md`、`F:\ai\zhuoyou\验收条件.md` ZY-122、`F:\ai\rule\踩坑归档.md` P-490、`F:\ai\rule\总验收条件.md` Z-067、commit `c2cf848`。


## PIT-0129 多会话并行改同一仓库：另一次发版把版本号 / precache 清单与提交抢在手里（2026-12-24 桌游统一发版）

- 日期：2026-12-24
- 场景：W-001 / W-002 / W-003 / W-004·005·006·008 音效 / W-007 / W-009 多会话同时改 `F:\ai\zhuoyou`，约定「不 commit / 不 push / 不改 precache，等统一发版」
- 现象：W-009 会话因要上线自行把 `pwa\precache.js` 升到 `20261224-03`（529 文件 / 84.04 MB）并提交 `aa20273` + `a1c2420`，且 `gen-precache` 扫到并发会话的未跟踪素材报 untracked，只能到干净 worktree 生成后回填；收口会话最后再升 `20261224-04`（535 文件）一次提交 `c2cf848`。并行期间任何会话再写 precache.js / 提交，就可能版本同号、清单互相回退、把别人半成品或未跟踪素材带进提交。
- 原因：`ZHUOYOU_VERSION`、整份预缓存清单、git 提交都是仓库级单点资源，没有「同一时刻只允许一个会话写 / 提交」的约定；各会话各自按本地视角生成整份清单，看不到别会话的工作区与暂存区。
- 处理：并行会话只改点名文件，交付注明「未 commit / 未 push / 未改 `pwa\precache.js`」；收口由一个会话独占：汇总核对 → 只升一次版本号 → 重生成清单 → 按点名文件清单逐个 `git add`（不用 `git add -A`）→ 单次提交推 `main` 并线上回查；中途必须自推的会话先确认版本号，遇 untracked 用干净 worktree 或显式排除，不把并发产物扫进清单。
- 以后怎么检查：写 precache 前记录当前 `ZHUOYOU_VERSION` 与文件哈希，写完复测是否被覆盖；提交前 `git status --short` 与 `git diff --cached --stat` 逐项核对，出现非本会话文件立即拆出；推后核对线上 `pwa/precache.js` 版本；清单条目增减要能逐条解释（本次 529 → 535：+`ui/logo3.png`、+`ui/dice_roll_card_game.wav`、+`ui/骰子/1～6.png` 6 张，−`ui/logo1.png`、−`ui/sliced/2ui/2ui_08_icon_gear_orange.png`）。
- 关联：`F:\ai\zhuoyou\pwa\precache.js`（`20261224-04`，535 条，SHA256 前 16 位 `7D26138E231ACEE9`）、commit `c2cf848`、`F:\ai\zhuoyou\wiki_桌游\README.md` W-009 v4.0 条「并发边界」与统一发版条、`F:\ai\rule\踩坑归档.md` P-491。


## PIT-0130 卡下方快捷按钮写死单一游戏、且先量卡高后重建：切游戏串按钮 / 落座环按旧卡高算会叠卡（2026-12-24 W-006）

- 日期：2026-12-24
- 场景：W-006 计分器给卡卡颂加一排快捷加分按钮，复用花砖物语 `.quick-row` / `.quick-btn` 同一套样式与点击逻辑
- 现象 / 隐患：原 `buildCards()` 把快捷按钮写死读 `GAMES.azul.quick`，只有花砖有数据；若只往 `GAMES.carcassonne` 加 `quick` 而不改构建，卡卡颂按钮不会出现；若在 `setGame()` 里等 `buildSnaps()` 量完卡高再插按钮，落座环仍按旧卡高算，加了快捷行变高的卡会与另一排叠在一起 / 贴出桌外；另若用属性选择器把 `.quick-row` 规则权重抬高，会顶掉 `@media (max-width:700px)` 的竖排一列。
- 原因：快捷行按游戏口径变化，但构建时机写死在初始渲染；`.game-on` 落座环依赖 `offsetHeight` 实测卡高；`@media` 覆盖靠同权重后置顺序。
- 处理：`GAMES.carcassonne.quick` 4 档（`+1/+2/+3/+9`）+ `rules` 4 行；新增 `renderQuickRow(index)` 按 `gameDef().quick` 重建每张卡快捷行；`setGame()` 设完 `dataset.game` 后立刻重建、再 `normalizeSeats() → buildSnaps() → layoutCards()`；卡卡颂网格仍用 `.table[data-game="carcassonne"] .quick-row` 单类 + 单属性（与花砖同权重），4 列只加一条后置覆盖，`≤700px` 竖排不变。
- 以后怎么检查：给「卡下方快捷区」加游戏时，必须同时验「新游戏按钮出现 / 其它游戏按钮不串 / 切回原游戏恢复 / 6 人最挤两档无重叠」；`setGame()` 里任何改卡内容或卡高的动作都要排在 `buildSnaps()` 之前；新增布局覆盖规则后回归 `≤700px` 与 `max-height:520px` 两档。
- 关联：`F:\ai\zhuoyou\widgets\w-006-score-counter\design-score-counter.html`（`GAMES.carcassonne.quick` / `renderQuickRow` / `setGame`）、`design-score-counter.md` 十三、`widget-score-counter.md` 十四、`F:\ai\zhuoyou\验收条件.md` ZY-123、`F:\ai\rule\踩坑归档.md` P-492、`F:\ai\rule\总验收条件.md` Z-068。


## PIT-0131 音效只按未加权最大 50ms RMS 对齐：低频骰子 wav 数值等响、听感小 4–7 dB（2026-12-24 W-003）

- 日期：2026-12-24
- 场景：W-003 掷骰音效 `ui\dice_roll_card_game.wav` 按 U-271 对齐主持台 click.wav
- 现象：gain 0.25 时最大 50ms RMS 0.0965 vs click 0.0957（+0.1 dB）看似已对齐，用户仍反馈「还是太小」「往上推」。
- 原因：骰子 wav 66.6% 能量在 150Hz 以下（click 仅 2.5%），A 计权 / 小喇叭把低频大幅衰减；同 RMS 下 A 计权最大 50ms RMS 低 4.07 dB、A 计权活跃 RMS 低 6.50 dB、EBU R128 积分响度低 7.4 LU（-32.8 vs -25.4 LUFS）。
- 处理：按感知响度重定 `ROLL_SOUND_VOLUME` 0.25→0.6（+7.6 dB），后级加 DynamicsCompressor 安全限幅（-1 dBFS / knee 0 / 20:1 / 3ms / 100ms）；改后峰值 0.5797（-4.74 dBFS）、最大 50ms RMS 0.2315（-12.71 dBFS）、A 计权最大 50ms -20.42 dBFS（比 click 高 3.5 dB）、A 计权活跃 -28.77 dBA（高 1.1 dB）、R128 积分 -25.2 LUFS（高 0.2 LU），削波 0、reduction 0 dB；不改 wav / 时长 / 骰面。
- 以后怎么检查：短促或低频音效对齐要同时报 R128 积分 LUFS + A 计权短时 RMS + 峰值/削波，不能只拿未加权 50ms RMS 下结论；改后验限幅 reduction 0、时长对齐与贴图未退化。
- 关联：`F:\ai\zhuoyou\widgets\w-003-dice-roller\design-dice-roller.html`、`.tmp\w003-vol-boost-verify.mjs`、`.tmp\w003-wav-face-verify.mjs`（71/71）、`F:\ai\zhuoyou\验收条件.md` ZY-124、`F:\ai\rule\踩坑归档.md` P-493、`F:\ai\rule\总验收条件.md` Z-069、`F:\ai\rule\偏好.md` U-279。


## PIT-0132 补录官方说明书照片按「宽 / 短边 1080」压竖拍图会撑成两倍高、体积超出现有档（2026-12-24 W-009）

- 日期：2026-12-24
- 场景：W-009 说明书补印加宝藏官方说明书 8 页实拍图（用户提供，竖拍 1:2）
- 现象 / 隐患：原 14 个 `official\<id>\` 目录里 13 个是横版 PDF 页转图，长边统一 1080 px、字节中位 102–273 KB；新图是 1387×2760～1802×3616 的 1.44–2.19 MB 原图。若按固定宽 1080 或「短边 / 高度 1080」压，会得到 1080×2168 级、体积远超同档；直接入库则 8 张约 14 MB。
- 原因：横版 PDF 页的「长边 = 宽 = 1080」；竖拍图长边是高，基准口径必须写成「长边 1080」而不是固定宽 / 固定高。
- 处理：先量基准 `official\davinci\`（1080×1080，73,137–136,292 B，中位 101,862 B）；按长边 1080 等比缩放（Pillow LANCZOS）+ JPEG 质量 88 + optimize 存 `official\inca\p01.jpg～p08.jpg`，实得 520–543×1080、90,117–133,549 B（合计 857,294 B），落在基准同档；数据头注释写明来源为用户提供的实拍图；`official\niutou\` 28 页与 `shuoming\niutouwang\` 4 张源图未动。
- 以后怎么检查：补录后逐张打印 `宽×高 / 字节`，断言长边 = 1080 且字节在基准目录 min–max 内、`official.images` 条数 = 目录页数；同时核页序与页脚页码；查看器必须逐页翻到末页 + 断言三档（1440×900 / 1920×1080 / 390×844）不溢出。
- 关联：`F:\ai\zhuoyou\widgets\w-009-manual\official\inca\`、`F:\ai\zhuoyou\widgets\w-009-manual\data\manuals-data.js`、`.tmp\w009-inca-verify.mjs`（90/90）、`F:\ai\zhuoyou\widgets\w-009-manual\widget-manual.md` 14.6、`F:\ai\zhuoyou\验收条件.md` ZY-125、`F:\ai\rule\踩坑归档.md` P-494、`F:\ai\rule\总验收条件.md` Z-070。


## PIT-0133 主持台把私密身份 / 正确答案做成屏幕步骤，让玩家逐个点开或盯着屏幕看（2026-12-24 W-007）

- 日期：2026-12-24
- 场景：W-007 主持台瞎掰王（口头解释版）把身份确认做成逐座位「P2 查看身份 / 看完盖回」，看答案倒计时页直接显示正确答案，本局结算再列全员身份与答案。
- 现象：用户原话「瞎掰王这个主持台完全大错特错，他现在直接把身份让我在网页上看，可我是线下桌游，我不可能在网页上看完再去线下对身份；我只需要他像阿瓦隆那样，给我个流程，当个主持人就行了。」
- 原因：把「线下桌游辅助台」做成了电子牌桌：工具自己随机发身份、存题卡答案并展示，玩家被迫在屏幕上完成私密信息动作；与阿瓦隆已定档的「物理私有信息不上屏、只出提醒式台词」冲突。
- 处理：瞎掰王改纯主持流程：删逐个点开身份/盖回、屏幕答案、屏幕身份列表与随机角色/题卡状态；身份牌、题卡、答案都走实体桌，页面只显示当前步骤、对玩家说的话（原有 X 段播报不改）与「主持人要做」提示（发身份牌/私下看牌/给老实人看答案后收回/翻回题卡/轮流解释追问/指认质疑牌核对）；推进全靠主持人点按钮（X02 播完点下一步才计时，X02E 手动）；指认与质疑牌结果由主持核对实体身份牌后点选报入，计分口径不变。
- 以后怎么检查：主持台任何多人游戏上线前检查三件事：① 默认有主持时 DOM 无 `[data-xia-peek]` / `.xia-peek` / `.xia-answer` / `.xia-rolecard` 等翻牌或答案展示；② 看身份/看答案步骤只有文字提示（如「请把身份牌发下，各自私下查看后扣好」「请把答案给老实人看一眼，看完收回」）+ 主持人按钮；③ 导航/对账脚本对私密信息上屏做反向断言（答案文本遍扫、stage scroll 检查）。新增主持台流程必须同步 `host-podium-flow-spec.md`、`flow-hosting-script.md` 与 `verify-flow-reconcile.js`。
- 关联：`F:\ai\zhuoyou\widgets\w-007-host-podium\design-host-podium.html`、`data\host-podium-data.js`、`host-podium-flow-spec.md`、`flow-hosting-script.md`、`verify-flow-reconcile.js`、`.tmp\w007r70-xbw-host-verify.mjs`、`F:\ai\zhuoyou\验收条件.md` ZY-126、`F:\ai\rule\踩坑归档.md` P-495、`F:\ai\rule\总验收条件.md` Z-071。


## PIT-0134 整站已定深褐 + 金色皮肤，W-009 顶栏与官方说明书查看器按钮仍是旧奶油底浅色按钮（2026-12-24 W-009）

- 日期：2026-12-24
- 场景：W-009 说明书页顶栏右侧「新增游戏」与官方说明书图片查看器的右上角关闭叉、上一页、下一页、底部关闭按钮。
- 现象：用户原话「还有那个官方说明书的界面，里面那些按钮怎么又他妈用的是原本的那个 UI，丑的要死那个 UI，上面那个叉什么上页下页关闭都用的那个」；这些按钮仍在用旧 `.btn` / `.x-btn` 浅色（`#F4ECDD` 底 + `#D8CBB6` 边、方角叉），与整站现行深褐 `#291d17` + 金色 `#f2d57c` 皮肤、其它工具右上角圆形按钮、主持台按钮质感都对不上；同类问题在 PIT-0097 已出现过一次（选游戏列表旧奶油按钮 UI）。
- 原因：W-009 v4.0 做查看器时直接复用早期 `.btn` / `.x-btn` 样式；整站后来换皮（U-232 中明度暖纸 / 深褐墨线 / 金色点缀、U-277 角落按钮统一圆形）时只扫了各工具主页面，没把浮层、查看器、弹窗里的 `<button>` 纳入排查；规格里「沿用启动页通用 UI」也被当成可不用整站皮肤的依据，没人对照现行皮肤。
- 处理：只改点名的 5 个按钮（`#btnNewGame` / `#viewerClose` / `#viewerPrev` / `#viewerNext` / `#viewerCloseBtn`）：深褐渐变底 `#3a2a1e→#291d17` + 金色细边 `rgba(242,213,124,.52)` + 金色字 `#f2d57c` + 内高光 / 内暗边 / 落影；悬停金边提亮 + 柔光 + 上移 1px，按下 `scale(.97)`，`:focus-visible` 2px 金环，禁用 `opacity .42` 虚线边；关闭叉 32×32 不变改圆形，与其它工具右上角圆键同形。
- 以后怎么检查：页面换皮 / 新做浮层与查看器时，先遍扫页面里所有 `<button>` 与 `[role=button]`（含 `.overlay`、`.sheet`、查看器、弹窗、顶栏），逐个数出仍是旧浅色 / 未换皮的元素；用户点名的必须换到位，未点名的列清单报给用户并保持原样（守 U-236 只改点名项）。验证脚本加计算样式断言（背景、边框色、字色、圆角、禁用 opacity），并在截图里能看出新旧皮肤差别。
- 关联：`F:\ai\zhuoyou\widgets\w-009-manual\design-manual.html` L411–L454、`.tmp\w009btn-shot.mjs`、`.tmp\w009-inca-verify.mjs`、`F:\ai\zhuoyou\验收条件.md` ZY-127、`F:\ai\rule\踩坑归档.md` P-496、`F:\ai\rule\总验收条件.md` Z-072、`F:\ai\rule\偏好.md` 2026-12-24 20:37 条。
- 同类排查：W-009 页签 `.tab`、官方说明书入口 `.refbtn`、教学视频 `.vidlink`、讲解员 `.nbtn`、新增游戏浮层 `.btn`×3 与 `.x-btn`（**已触发，未点名**，按用户口径保持原样并报告）；W-001 / W-002 / W-003 / W-004 / W-006 右上角圆键与 W-007 主持台按钮（**已核对**：已是深色圆键 / 主持台深褐 + 金色）；W-005 / W-008（**本次未点名**，未逐页核对）。


## PIT-0135 拉斯维加斯把步长 10000 做成「1 分 = 1 万」显示折算，且上限写死 4 位 9999 记不了 1 万分（2026-12-24 W-006）

- 日期：2026-12-24
- 场景：W-006 计分器拉斯维加斯模式：设定里步长选 10000，卡上点 `+` 加分
- 现象 / 隐患：步长显示 `+10000`、aria 也是「加 10000 分」，但点一次 `+` 分数框只显示 `1`；直接填 `99999` 被 4 位输入截成 `9999`；用户原话「现在的积分方式很他妈蠢，我当时给他说的是把步长改成1万，他现在认为是一分就是1万，后面没有个0，上面积分就是1，很他妈蠢；然后现在这个计分器，我发现他的上限是9999，记不了1万分」。
- 原因：把「步长 1 万」误解成「1 分 = 1 万」的计分单位——`GAMES.lasvegas` 写 `unit:10000`，显示 ÷10000、输入 ×10000；上限写死 `MAX_SCORE = 9999` 且输入框 `maxLength=4` / 过滤 `slice(0,4)`，5 位分数进不来；切进拉斯维加斯还按整万取整。
- 处理：拉斯维加斯去掉 `unit:10000`（`unitOf()` 恒为 1，显示与输入都不再折算）；新增 `VEGAS_MAX_SCORE = 99999` 与 `maxDigits()`（拉斯维加斯 5 位、其它 4 位），`setGame()` 同步切 `score.maxLength` / `#thresholdInput.maxLength` 并在跨模式时钳回上限，`setThreshold()` 上限改 `maxScore()`；删掉进拉斯维加斯按整万取整；卡卡颂 / 花砖物语分档、快捷按钮、上限 9999 与 4 位输入全部保持原样。
- 以后怎么检查：改计分器任何游戏口径后，必须在真实浏览器报「点一次 + 实际显示什么」「填上限值显示什么」「输入框 / 阈值 maxLength 多少」，并与其它游戏的分档 / 快捷按钮 / 上限 / 位数逐项回归；用户点名的上限原样落常量（本次 99999），不要自行换算；两档 1440×900 / 1920×1080 测五位分数 `scrollWidth ≤ clientWidth` 与布局不溢出。
- 关联：`F:\ai\zhuoyou\widgets\w-006-score-counter\design-score-counter.html` L565 / L634 / L798 / L898–L904 / L1254–L1262 / L1328、`.tmp\w006-vegas-score-audit.mjs`（两档各 52/52，共 104/104）、`.screenshots\w006-vegas-score-fix\`、`design-score-counter.md` 十四、`widget-score-counter.md` 十五、`F:\ai\zhuoyou\验收条件.md` ZY-128、`F:\ai\rule\踩坑归档.md` P-498、`F:\ai\rule\总验收条件.md` Z-074、`F:\ai\rule\偏好.md` U-281。


## PIT-0136 WebAudio 增益链两坑：DynamicsCompressor 默认参数压掉阈下短瞬态；file:// 下非 data: 音频挂 MediaElementSource 变静音（2026-12-24 W-005）

- 日期：2026-12-24
- 场景：W-005 日麻牌局助手 click / pai / wheelStop 三个源文件偏轻（volume=1 时最大 50ms RMS 低于基准 12.5 / 8.7 / 16.6 dB），不换源文件改走 WebAudio 增益链。
- 现象：① 用 DynamicsCompressorNode（threshold -1、knee 0、ratio 20、attack 0.003、release 0.1）放到 GainNode 后级，离线渲染 btn_click.mp3（峰值 0.1744，远低于 -1 dBFS 阈值）峰值反被压到 0.1024、最大 50ms RMS 0.0226 → 0.0142，短瞬态被压掉约 4.7 dB，且 ratio=1 也照样衰减；attack 0.0001 / release 0.0001 时虽不衰减但 gain 8 热信号峰值 1.2745、15 个削波样本，限不住。② `design-riichi-score.html` 以 `file://` 打开时，相对路径 mp3 经 `MediaElementSource` 输出全 0 静音（http(s) 下正常）。
- 原因：Chrome 的 DynamicsCompressorNode 内部有 6ms 预延迟和检测 / 增益平滑初始化，短于释放时间的突发瞬态即使低于阈值也会被改变；软压缩本质不等于硬限幅。`MediaElementAudioSourceNode` 要求同源（origin-clean），`file://` 页面加载同目录相对路径音频被判成跨源导致静音，data: URI 不受影响。
- 处理：限幅改用 `WaveShaperNode` 确定性软限幅曲线（4096 点，|x|≤0.95 线性直通，超过后 `0.95 + 0.05 * tanh((|x|-0.95)/0.05)`，端点 0.9881 < 1），前级 GainNode 取实测差值（click 4.23 / pai 2.71 / wheelStop 6.79）；增益 ×4 热测试峰值 0.9881、0 削波；`getSfxChain(url)` 遇到 `location.protocol === 'file:' && !/^data:/i.test(url)` 直接退回原 `element.volume`，不再挂 MediaElementSource。
- 以后怎么检查：用 OfflineAudioContext 或页面内 ScriptProcessor 抓真实链路最终输出，逐条报峰值、最大 50ms RMS、削波样本数，并做 ≥4 倍增益热测试确认限幅真压得住；分别在 http(s) 与 `file://` 下各跑一遍确认不静音、元素能播完；不要用 DynamicsCompressorNode 默认参数当透明限幅器。
- 关联：`F:\ai\zhuoyou\widgets\w-005-riichi-score\design-riichi-score.html` L1379–L1444、`F:\ai\zhuoyou\widgets\w-005-riichi-score\index.html` L1399–L1464、`.tmp\w005-audio-verify-impl.mjs`、`.tmp\w005-audio-attack-release.mjs`、`.tmp\w005-audio-gain-verify.mjs`、`.tmp\w005-audio-file-mode.mjs`、`.tmp\w005-audio-file-play-probe.mjs`、`F:\ai\zhuoyou\验收条件.md` ZY-129、`F:\ai\rule\踩坑归档.md` P-499、`F:\ai\rule\总验收条件.md` Z-075。
- 同类排查：`F:\ai\zhuoyou\widgets\w-003-dice-roller\design-dice-roller.html` 同样用 DynamicsCompressor 限幅（**可能触发**，本轮未改，待复核）；W-007 主持台 BGM / 瞎掰王合成音（**不适用**：只有 GainNode / Oscillator → destination，无压缩器限幅、无跨源 MediaElementSource）；W-005 其它音效（**已核对**：不走增益链，volume 原样）；W-005 `index.html` 全部为 data: URI（**已核对**：`file://` 下正常出声）。


## PIT-0137 计分器三款游戏上限不一致（花砖 / 卡卡颂 4 位 9999、拉斯维加斯 5 位 99999），用户要求统一 999999（2026-12-24 W-006）

- 日期：2026-12-24
- 场景：W-006 计分器三款游戏（花砖物语 / 卡卡颂 / 拉斯维加斯）直接填分数与到分高亮阈值。
- 现象 / 隐患：上一轮只把拉斯维加斯放宽到 99999 / 5 位，花砖与卡卡颂仍 4 位 9999；用户要求三款统一 999999 时，填 `999999` 在花砖 / 卡卡颂只收成 `9999`、拉斯维加斯只收成 `99999`，阈值同样被截。
- 原因：上限 / 位数按游戏分支写（`MAX_SCORE = 9999` + `VEGAS_MAX_SCORE = 99999`，`maxDigits()` 5/4），HTML 阈值框与建卡处 `maxLength` 写死 4；`setThreshold()` 上限跟分支走。
- 处理：`MAX_SCORE = 999999`、删 `VEGAS_MAX_SCORE`，`maxScore()` 统一返回 `MAX_SCORE`，`maxDigits()` = `String(MAX_SCORE).length` = 6；`#thresholdInput maxlength="6"`、`score.maxLength = maxDigits()`、阈值 / 分数过滤与钳制统一走 `maxScore()` / `maxDigits()`；步长（`MAX_STEP = 99999`、`customStep maxlength="5"`）、快捷按钮分档、布局不动。
- 以后怎么检查：改上限后必须在两档视口 × 三款游戏逐一实测「填上限值完整收下 → 再点 + 仍封顶 → 点 − 正常递减」，并同时记录输入框 / 阈值 `maxLength`、六位数 `scrollWidth ≤ clientWidth`、阈值到分高亮、步长与快捷按钮回归；验收给改前改后数字与截图。
- 关联：`F:\ai\zhuoyou\widgets\w-006-score-counter\design-score-counter.html` L532 / L564 / L761 / L797 / L897–L902 / L1253–L1258 / L1288 / L1327、`.tmp\w006-score-unify-audit.mjs`（两档各 41/41，共 82/82）、`.tmp\w006-score-unify-{before,after}.json`、`.screenshots\w006-score-unify\`、`design-score-counter.md` 十五、`widget-score-counter.md` 十六、`F:\ai\zhuoyou\验收条件.md` ZY-130、`F:\ai\rule\踩坑归档.md` P-500、`F:\ai\rule\总验收条件.md` Z-076。

## PIT-0138 把线下动作做成网页点选控件：难度点选 / 大聪明指认座位 / 质疑牌对象（2026-12-24 W-007 瞎掰王）

- 日期：2026-12-24
- 场景：W-007 主持台瞎掰王「选题目难度」「指认老实人与质疑牌」阶段。
- 现象 / 隐患：上一轮把难度 1/2/3 做成 `button[data-xia-diff]`、把指认座位做成 `button[data-xia-accuse]`（P2–P6 圆形按钮）、把质疑牌对象做成 `data-xia-doubt`（不给质疑牌 / P2–P6），并把结果换算成 `S.xiaScores`；用户指出这些都是线下动作（玩家在桌上指认、递牌，大聪明口头定难度），页面只该念指令，不记录人选、不让人在软件里点；按此口径分数也无法继续由页面自动记。
- 原因：把「记录并播报公开结果」误做成替全桌记录人选与分数，缺少主持台的定位约束（只念当前步骤与指令、点按钮推进）。
- 处理：三张难度卡改静态 `div.xia-diff` + `#xiaToQuestion` 推进；指认 / 质疑牌改纯指令文案 + `#xiaAccuseDone`；删 `xiaSeats/xiaSeatChips/xiaScoresHtml/xiaSettleRound`、状态 `xiaDifficulty/xiaAccuse/xiaAccuseKind/xiaDoubt/xiaDoubtKind/xiaScores/xiaHistory/xiaRoundDelta` 与 `.xia-seat/.xia-cards/.xia-scores/.xia-sc/.xia-rank/.xia-rk/.xia-hist/.xia-winner`；本局结算只念五条计分口径，最终结算只留轮次汇总 +「重开一局（清空轮次）」。
- 以后怎么检查：主持台任一阶段出现「选座位 / 选对象 / 选档位」按钮（`button` 或 `data-xia-*`）即视为把线下动作搬上屏；实测必须断言 `#stage button` 内无 `P2–P6` 文本、无 `[data-xia-diff]` / `[data-xia-accuse]` / `[data-xia-doubt]` / `.xia-seat` / `.xia-cards`，且 `S` 无难度 / 人选 / 分数记录字段；要保留计分就必须先取得用户对「是否允许记录人选」的口径。
- 关联：`F:\ai\zhuoyou\widgets\w-007-host-podium\design-host-podium.html`、`.tmp\w007r72-xbw-host.mjs`（两档 52/52）、`verify-flow-reconcile.js`（715/715）、`F:\ai\zhuoyou\验收条件.md` ZY-132、`F:\ai\rule\踩坑归档.md` P-508。

## PIT-0139 九宫格面板切块直接套小面板压字 / CSS 背景切图首拍空白 / 仓库副本缺块（2026-12-24 W-004 宝可梦）

- 日期：2026-12-24
- 场景：W-004 宝可梦页把 `ui\baokemeng\宝可梦UI图集切图_20261224` 里的九宫格面板（图集1 23～31）、圆形加减号（图集3 10/11）、桌布与三个 wav 接进页面。
- 现象 / 隐患：① 面板 9 片实测边框带宽 28～30px（角块 40×40 内 opaque 约 30px），直接 `inset:0` 画在 276px 设定面板里会把 10～12px 内边距的「设定 / 人数 / 民间扩展」压住；② 线上抓图时 `panel_1440x900.png` 第一张只出了左上角一块白片，其余边框空白——CSS `background-image` 在 `display:none → 显示` 后才发起请求，点击后固定 sleep 500ms 截早了（同一轮读 computed style / resource 断言已经通过，说明只是截图时机早）；③ `F:\ai\zhuoyou\ui\baokemeng\宝可梦UI图集切图_20261224\` 是 169 文件的外部副本，缺 9 块（图集1 21/22/27、图集5 04、图集6 01/02/03/08/09）；④ 切图里 5 颗球是 红白/蓝/绿/紫/黄，与页面规则书五色（红/蓝/黑/粉/黄）不符。
- 原因：九宫格「40px 切片」不等于可见边框只有 40px 内很细——带宽就是 30px；背景图懒请求无 load 事件；外部副本副本与成品目录不同步；AI 生成素材的颜色分类与规则书五色不是一套。
- 处理：① 把设定面板外框改成 `::before` 外扩 `inset:-26px -26px -30px -30px`（角块 40×40 原像素、边块 `calc(100% - 80px)` 延展、`pointer-events:none; z-index:-1; isolation:isolate`），并给 900 / 640 两档补右边距外扩；② 线上/本地截图前在页面内 `new Image()` 预载 8 张边框图 + 2 帧 rAF + 350ms 再 `captureScreenshot`；③ 本次只引用副本里现有的 10 片切图，未从 out 补块（缺的 9 块未引用）；④ 五色球保留原 `assets/splendor-pokemon/ball-*.png`，不换色。
- 以后怎么检查：接九宫格前先量每片 opaque 带宽（alpha>0 的 rows/cols），带宽大于面板内边距就只能外扩画在面板外侧或改大面板（后者违反尺寸不许动）；E2E 截图前对 `getComputedStyle(el,'::before').backgroundImage` 里 8 个 URL 逐个 `Image()` 预载；引用 `ui\baokemeng\宝可梦UI图集切图_20261224` 前先与 `F:\ai\image editing\out\宝可梦UI图集切图_20261224` 对文件清单，缺块要么从 out 原样复制并写进报告、要么不用；球类素材先对照规则书五色与页面 `BALLS` 配色。
- 关联：`F:\ai\zhuoyou\widgets\w-004-splendor-pokemon\design-splendor-pokemon.html`、`.tmp\w004-ui-audio-verify.mjs`（40/40）、`.tmp\w004-ui-online.mjs`（36/36）、`F:\ai\zhuoyou\验收条件.md` ZY-133、`F:\ai\rule\踩坑归档.md` P-509、`F:\ai\rule\总验收条件.md` Z-080。

## PIT-0140 计分器状态只在内存 + 切人数 / 游戏强制重排 + 7/8 人选游戏抛错 + 整卡可拖无锁定（2026-12-24 W-006 计分器）

- 日期：2026-12-24
- 场景：W-006 计分器 8 人局，快速连点 / 误触设定面板后，用户看到所有计分卡被按顺序重排、数值大面积回 0（只剩玩家 2=240000、玩家 6=13），卡片散在四角旋转。
- 现象 / 根因：① 旧版没有任何持久化（无 `localStorage`），分数 / 人数 / 座位全在内存（L590、L1364–1369），任何重载（误触返回启动页再进、刷新、PWA 被系统重载）都回 4 人全 0 默认座位——「全部重置」的真实来源；同会话内没有 reset/sort 函数（连点 40 次 / 随机 40 点实测 `loadId` 不变）。② `normalizeSeats()`（L975–1003）挂在 `setPlayerCount`（L1212）与 `setGame`（L1246）上，会把不落在默认点的玩家强制拉回默认座位表 →「按顺序排序」；`GAME_SEATS` 只有 2–6，`seatDefaults[playerCount] || seatDefaults[MAX_PLAYERS]`（L978）在 7/8 人时均 undefined，L984 抛 `Uncaught TypeError: Cannot read properties of undefined (reading 'indexOf')`，`setGame` 后半段（重建环 / 重排 / 刷新）不执行、停在半切换状态。③ 整卡除 `input/button/a` 外全是拖动把手，`onDown` 无锁定拦截、`pointerdown` 立刻 `moveSeat`（L1155）、4px 即判 moved（L1166）、190px 内吸附换座（L575 / L1190）、`onUp` 只用 rAF 兜底（L1193）→ 单击 / 抖动就挪卡、双击停在非吸附坐标（实测 10.1128%）。④ 无锁定 / 编辑态，+− / 快捷键 / 直接输入 / 设定面板全裸露，输入框清空即归 0（L799–802）。
- 处理：`STORE_KEY="zhuoyou.w006.score.v1"` 持久化分数 / 人数 / 步长 / 阈值 / 游戏 / 座位两份表 / 锁定态（每次变更 + pagehide + visibilitychange(hidden)，启动校验恢复）；拆 `repairSeats()`（只补缺不重排，切游戏 / 读档）与 `normalizeSeatsForCount()`（仅改人数时按新人数默认表收口）；`usesGameRing()` = 有游戏且人数 ≤ 6，7/8 人选游戏继续走 12 点环、不重排、不新增锚点；`onDown` 不挪卡、超过 10px 才拖动、`onUp` 未拖动时同步 `layoutCards()` 写回吸附点；顶栏 `#lockBtn` + `applyLockStateUI()` 真拦截（按钮 `disabled`、输入 `readOnly`、分数 / 人数 / 游戏 / 步长 / 阈值 / 拖动处理函数先判 `locked` 直接 return、锁定态持久化）。
- 以后怎么检查：计分 / 记分 / 座位类页面验收必须跑「刷新 / 离开再进后数值与座位保留」「快速连点 40 次坐标与分数不乱」「人数与游戏切换后无 TypeError、7/8 人可选游戏」「锁定态下点按 / 键入 / 拖动 / 改设定全不生效且刷新后仍锁定」四类；检查 `GAME_SEATS` 与 `DEFAULTS` 的键覆盖到 `MAX_PLAYERS`；禁止把「强制回默认座位」塞进游戏切换 / 读档路径。
- 关联：`F:\ai\zhuoyou\widgets\w-006-score-counter\design-score-counter.html`、`design-score-counter.md` 十六、`widget-score-counter.md` 十七、`.tmp\w006-repro-hammer.mjs`（根因取证）、`.tmp\w006-unified-audit.mjs`（本地两档 214/214）、`.tmp\w006-unified-online.mjs`（线上两档 214/214）、截图 `F:\ai\zhuoyou\.screenshots\w006-unified-ui-fix\` / `w006-unified-ui-fix-online\`、`F:\ai\zhuoyou\验收条件.md` ZY-134、`F:\ai\rule\踩坑归档.md` P-510、`F:\ai\rule\总验收条件.md` Z-081、`F:\ai\rule\偏好.md` U-287；commit `a28e703`。

## PIT-0141 切图加减号沿用成品红/绿双色、只给面板套边框漏玩家卡、数字混用带底方块（2026-12-25 W-004 宝可梦）

- **现象**：上一版 − / + 直接用 `图集3_image2/10_红色圆形减号` 与 `11_绿色圆形加号`（同一玩家一红一绿）；只给设定面板套 `图集1_image` 九宫格外框，玩家卡仍是 CSS 2px 边线，用户问「边框为什么不改」；切图有带方形底的「数字方块」与多套无背景数字，易误用带底套。
- **根因**：把切图当整块成品贴而未拆成「纯色圆底 + 单独符号」；只改点名面板未排查同页同类容器；选数字套系未按「无背景」口径核对图集。
- **正确做法**：加减键用 `图集4_image3/05~08` 纯色圆 + `09_米白加号 / 10_米白减号` 上层叠加，同玩家 `data-pid` 固定同色；玩家卡补同一套九宫格 8 片，因卡内边距 18.1/12.1px 与贴桌沿 0.5px 不能 30px 外扩，按角块 15px（带宽 11.25px）缩进内边距带，面板保持 40px 1:1 外扩；数字用无背景 `图集1_image/36~45`，分数 / 减免 / 人数 / 页码全覆盖，原文本与输入、aria 保留。
- **以后怎么检查**：同页同类位置逐处有切图才算改完，漏一处报告要写原因与实测数字；同一玩家加减键两层背景圆底 URL 必须相同；全页不得再出现 `10_红色圆形减号 / 11_绿色圆形加号`；数字断言对 `图集1_image` 36~45。
- **证据位置**：`F:\ai\zhuoyou\widgets\w-004-splendor-pokemon\design-splendor-pokemon.html`、`.tmp\w004-ui-r5-verify.mjs`（本地/线上各 56/56）、`F:\ai\zhuoyou\验收条件.md` ZY-135、`F:\ai\rule\踩坑归档.md` P-511、`F:\ai\rule\总验收条件.md` Z-082。
- **同类排查**：所有带默认配色/默认底的切图按钮与数字（**必查**：能否拆成纯色底 + 无底符号/无背景数字）；所有只给面板套框的页面（**必查**：同页卡片是否也该套）；W-006 计分器共用样式（**待用户点名**，本轮未动）。

## PIT-0142 用户只说换 UI 就把启动页整套外壳搬进单页工具、回退后界面元素全变；锁定键横排加宽压到 8 人右侧上卡（2026-12-25 W-006 计分器）

- 日期：2026-12-25
- 场景：W-006 计分器上一轮用户只要求「界面换成启动页同一套通用 UI」，交付版把启动页外壳整套搬入：顶部 logo `icon/计分器.png`、返回键图片 `常用/btn_03_arrow_left_green.png`、蓝色桌面框 `1ui_12_frame_blue.png`、黄色座位卡 / 面板框 `1ui_13_frame_yellow.png`、标题星标 `1ui_21_star_pink.png`、暖纸 `.btn`、红蓝切图加减键——原版 1b6a76c 本来都没有；用户看到后要求以原版为准回退界面，只把背景换成用户指定的 `ui\计分器背景.png`。
- 现象 / 隐患：① 把「换 UI」理解成整套套壳，破坏了原版简单布局与辨识度，用户要的是原来那个简单界面；② 回退时先恢复原版右上角只有 44px 设定键的布局，再把锁定键横排加在设定键旁边，右上角控件群宽 96px，在 1440×900 8 人（12 点环右列上卡 x=90%、y=25%）实测与卡片重叠 42.95×44px（8 人游戏模式 53.8×15px），自测布局断言当场抓出；③ 7/8 人选游戏切 12 点环沿用放大卡宽时，1440×900 左列上卡与左上返回键相交 1.81×15px。
- 根因：需求边界没核对「用户只点名换 UI 不等于把整套设计系统搬进来」，没有先列原版 DOM / 元素清单逐项比对；新增控件只按样式好看摆放，没先量它与既有 12 点环 / 6 点环卡片包围盒的相交；7/8 人游戏模式在旧版本来抛错没有可比布局，回退时直接沿用 4–6 人放大卡宽。
- 处理：整份 CSS / DOM 回到 `1b6a76c` 原版，只把 `body` 背景改为 `url("../../ui/计分器背景.png") center center / cover no-repeat`；`#lockBtn` 改为设定键正下方竖排（`.corner-top-right` 改 `flex-direction:column`，横向占位仍 44px，默认 `opacity:.72`），实测 8 人普通 / 游戏模式与角落控件重叠 0；补 `.table.game-on[data-count="7"|"8"]` 两条卡宽规则（含 `max-height:520px` 档），7/8 人切游戏 0 异常且不压角落控件；保留本机存档 / 10px 拖动阈值 / 只补缺不重排 / 锁定真拦截等修复逻辑。
- 以后怎么检查：用户说「换 UI / 回退界面」时先按用户给的原版 commit `git show <原版>:<文件>` 列元素清单（DOM 结构、可见控件、用到的素材），交付前用无头浏览器断言「原版没有的元素一个都不出现（logo / topbar / `.app` / `<img>` / `border-image` 计数 0）」「设置面板文案与 placeholder 逐字等于原版」；新增任何角落控件先量它与其他控件 / 座位卡包围盒相交，8 人与 7 人普通 + 游戏模式都要测；用户指定背景图若未入库，必须随本次提交入库并在线上实测 `Image()` 加载成功。
- 证据位置：`F:\ai\zhuoyou\widgets\w-006-score-counter\design-score-counter.html`、`.tmp\w006-revert-audit.mjs`（本地两档 328/328、线上两档 328/328）、`.tmp\w006-revert-audit.out.json` / `.tmp\w006-revert-online.out.json`、截图 `.screenshots\w006-revert-ui\` / `w006-revert-ui-online\`、对照图 `.screenshots\w006-revert-ui\compare-orig-prev-revert-1440x900.png`、commit `a4f1898`、`F:\ai\zhuoyou\验收条件.md` ZY-136、`F:\ai\rule\踩坑归档.md` P-512、`F:\ai\rule\总验收条件.md` Z-083、`F:\ai\rule\偏好.md` U-289。
- 同类排查：所有按「复用启动页 / 通用 UI」改过的单页工具（**必查**：是否加了原版没有的 logo / 返回图 / 九宫格框 / 星标 / 暖纸按钮；W-004、W-005、W-007、W-008、W-009 本轮未点名未动）；所有角落新增按钮（**必查**：横排加宽是否压到 5–8 人座位卡与角落返回键）；所有 7/8 人游戏模式（**必查**：12 点环卡片与角落控件相交）。

## PIT-0143 底图只换 body::before 且保留遮罩像没换、精灵球与加减键共用同一对 wav（2026-12-25 W-004 宝可梦）

- **现象**：新桌布只挂在 `body::before`（`center/100% 100%`），`body::after` 暗色遮罩与 `.table` 深色渐变保留，页面仍发暗、用户反馈积分板下方还能看见上一套底图；6188def 把 `playScoreSound` 与 `playBallSound` 都映射到 `plus/minus` 两个 wav，点球和点加减键同音。
- **根因**：换底图只改 URL 未按「根层 `body` + center/cover、去旧分层与遮罩」做；音效改造统一塞进一张映射表，没保留加减键原合成音。
- **正确做法**：`body` 根层 `background:#070a1a url("../../ui/baokemeng/桌布.png") center/cover no-repeat`，删 `body::before` / `body::after`；`SFX_FILES` 改 `ballPlus/ballMinus/reached`，`playBallSound` 只播球 wav，`playScoreSound` 恢复 `playTone(760→1020 / 540→400 triangle)`，`silenceAudio` 同时清 `activeAudios` / `activeTones` / `audioCtx`。
- **以后怎么检查**：换底图后查 body 计算样式 center/cover、伪元素 content=none、全页 0 旧图 url/请求、积分板下方截图；音效逐控件断言（球 wav / 键合成音且 wav 播放 +0 / 18 分 `分数达标.wav` 一次）。
- **证据位置**：`F:\ai\zhuoyou\widgets\w-004-splendor-pokemon\design-splendor-pokemon.html`、`.tmp\w004-r6-verify.mjs`（本地/线上各 28/28）、`F:\ai\zhuoyou\验收条件.md` ZY-137、`F:\ai\rule\踩坑归档.md` P-513、`F:\ai\rule\总验收条件.md` Z-084。
- **同类排查**：所有换过底图的页面（必查是否留旧层/遮罩）；所有多控件共用音效页面（必查球 / 加减键 / 达标是否分开）；W-006 同口径（另一会话处理，未动）。

## PIT-0144 换皮配色只搬旧蓝紫壳、不做 8 色区分与对比度校验、留装饰性左竖条与毛玻璃（2026-12-25 W-006 计分器）

- **现象**：W-006 回退版虽已换 `ui\计分器背景.png`（实测主色 `#212121` 中性石墨），外壳仍是旧蓝紫渐变 + 毛玻璃；卡片仅靠 6 个马卡龙色点区分玩家、卡底都是同一蓝黑半透明，8 人时 5～8 号与前 4 色相撞；卡片左侧 `::after` 4px 发光竖条、圆点霓虹光晕、毛玻璃 `backdrop-filter` 属装饰；浅色名字在浅端渐变上对比度只有 3.9–4.3:1。
- **根因**：配色没从底图材料取；8 色只按色相凑，没在感知均匀色空间铺开并校验对比度；对比度只按中间值算，没按渐变最浅端；沿用旧皮肤的左竖条 / 毛玻璃装饰，未按 `craft-floor` 清理。
- **正确做法**：先采样底图主色定中性外壳（`#212121` 石墨 + `#f3cf7a` 单金强调）；玩家 8 色用 OKLCH 色相环铺开（本次色相 20.7/254.5/151.9/97.2/304.5/340.1/199.7/55.9，最小间隔 35.1°），卡底 `bg1→bg2`、边框 `line`、名字 `c` 同色系，卡底与边框同色相；对渐变最浅端 `bg1` 校验墨色 ≥4.5:1、名字 ≥4.5:1、边框 ≥3:1；删 `::after` 左竖条与 `backdrop-filter`，到分高亮改成金边金底 + 轻金环；DOM / 文案 / 布局锚点用回退版基线逐项对比（本次元素总数 206、`--card-w` 与 4/8 人 rect 全一致）。
- **以后怎么检查**：任何“换皮 / 配色重做”先采样底图/素材主色写进令牌，再出 8 色表并跑脚本断言：OKLCH 色相最小间隔、两两 OKLab ΔE、5～8 与 1～4 交叉 ΔE、渐变两端对比度、无 `::after` 竖条 / 无 `backdrop-filter`；与上一版 HTML 比对元素总数 / 标签计数 / id / 文案 / `getBoundingClientRect()`；两档本地与线上直连实测。
- **证据位置**：`F:\ai\zhuoyou\widgets\w-006-score-counter\design-score-counter.html`、`design-score-counter.md` 十八、`widget-score-counter.md` 十九、`.tmp\w006-color-audit.mjs`（本地 390/390、线上 370/370）、`.tmp\w006-color-audit.out.json`、`.tmp\w006-color-online.out.json`、截图 `.screenshots\w006-color-redo\` / `w006-color-redo-online\`、commit `cea0929`、`F:\ai\zhuoyou\验收条件.md` ZY-138、`F:\ai\rule\踩坑归档.md` P-514、`F:\ai\rule\总验收条件.md` Z-085、`F:\ai\rule\偏好.md` U-291。
- **同类排查**：W-004 宝可梦页（**已核对**：本轮未点名、另一会话在改，配色按自己 UI 切图，不套本条）；W-005 日麻（自有木桌皮肤，不适用）；其它有玩家/队伍色的页面（W-007 主持台等，后续碰到须按本条校验 8 色与对比度）。

## PIT-0145 图集切图只入库过已引用子集、新引用切图不逐个 stage 会线上 404；去玻璃层只叠新图不去旧渐变仍发灰（2026-12-25 W-004 宝可梦）

- **现象**：`ui\baokemeng\宝可梦UI图集切图_20261224` 目录下 171 块切图只有前几轮引用过的 30 个被 git 跟踪，其余全是未跟踪文件；本轮新增引用图集3 方形按钮、图集4 方框、图集5/6 装饰共 14 张，若只改页面不逐个 `git add`，本地正常但线上 404。旧 `.table` 有半透明圆角渐变 + `backdrop-filter`、`.seat-card` 有渐变 + 毛玻璃，若只叠切图不清旧层，桌布仍被灰罩压住。浅奶油玩家名放在 bg.png 浅绿卡底上对比度只有 2.10:1（黄 2.96:1），大字号也不达 3:1。
- **根因**：切图目录未整体入库，入库口径是「按引用逐个 stage」；视觉重做只加新层没删旧层；文字颜色沿用上一版玩家色，没按新卡底实测对比度。
- **正确做法**：新引用切图先 `git ls-files` 查是否已跟踪，未跟踪的逐个 `git add -- <路径>`，提交前 `git diff --cached --name-only` 对清单（本次 19 文件，禁 `git add -A`）；`.table` 删圆角/渐变/描边/阴影/`backdrop-filter`，`.seat-card` 删渐变/`backdrop-filter`，卡底 `::after` 用 bg 切图 `border-image` 九宫格 `fill`、边框 `::before` 用同色方框 `border-image`，加减键换 `图集3_image2` 同色方形按钮_A 并删圆形规则；玩家名改墨色 `#241a14`（红 3.88 / 蓝 4.76 / 绿 7.56 / 黄 5.36，全部 ≥3:1）。
- **以后怎么检查**：换皮后断言计算样式（`.table` 无 bg/shadow/backdrop/圆角、`.seat-card` 无 bg/backdrop）+ 21 项引用图片 `new Image()` 全部 naturalWidth>0；用上一版 HTML 在本地拦截同路径加载做基线，逐卡逐球对比 `getBoundingClientRect()` 相对卡内几何（本次 296 项 0 偏差）；线上轮询 19 文件 SHA256 一致后再直连实测并截图（整体 + 积分板 2x 特写）。
- **证据位置**：`F:\ai\zhuoyou\widgets\w-004-splendor-pokemon\design-splendor-pokemon.html`、`ui\baokemeng\宝可梦UI图集切图_20261225\`、`.tmp\w004-visual-verify.mjs`（本地 40/40、线上 38/38）、`.tmp\w004-visual-pages-poll.py`、截图 `.screenshots\w004-visual\` / `w004-visual-online\`、commit `3a8d90f`、`F:\ai\zhuoyou\验收条件.md` ZY-139、`F:\ai\rule\踩坑归档.md` P-515、`F:\ai\rule\总验收条件.md` Z-086、`F:\ai\rule\偏好.md` U-292。
- **同类排查**：W-001/002/003/006 等引用 `ui\` 切图的页面（**可能触发**：新增引用切图前先 `git ls-files` 确认是否入库）；W-004 面板 `.num-style` 旧白框保留、未动；W-006 本轮另一会话处理、未动。


## PIT-0146 换深色底图后只调卡片对比度、漏了直接压底图的标题与小标题（米白字压白砖缝实测 1.13–1.32:1）+ 对比度量了带 padding 的盒子（2026-12-25 启动页）

- **现象**：启动页工作区换成深色砖墙底图后，9 张卡都按最坏情况（白砖缝）调了半透明底与米白字，但顶栏「桌游小工具」与「全部小工具」直接压在底图上，字压在砖墙白缝处时文字色 vs 实际背景对比度只有 1.32 / 1.13（中位数 12.2 / 10.0 掩盖了局部失效）；第一次给标题加标牌后复量 min 仍报 1.26 / 1.31，原因是量的是带 `padding` 的元素盒，把圆角标牌外、未被标牌覆盖的角像素也算进去了。
- **根因**：只按「卡片」这个显眼对象做对比度校验，没把页面上所有直接压在底图上的文字（标题、小标题、分隔线）纳入；对比度取样范围用了 `getBoundingClientRect()` 的盒子，没有用字形实际覆盖区域。
- **正确做法**：直接压在底图上的文字加深色半透明标牌（本次 `background:rgba(14,16,20,.72)`，`padding` 与负 `margin` 等量——`4px 10px` / `-4px -10px`、`3px 9px` / `-3px -9px`——外框占位与卡片位置不变），文字改米白 `#FFF6E8` + `text-shadow`；对比度取样用 `document.createRange()` 选中文本节点取字形矩形，再对隐藏文字后同位置的渲染像素逐像素算 WCAG 对比度。
- **以后怎么检查**：换底图后把所有压在底图上的文字（不只卡片）都列入对比度清单；对比度按字形 Range 矩形取样，不按带 padding 的盒子；同时量 hover / 常态；报告写清「文字色 vs 实际渲染背景」的 min / p05 / median / max。
- **证据位置**：`F:\ai\zhuoyou\design\design-shell.html`、`.tmp\zy-shell-verify.mjs`（本地 / 线上各 32/32）、`.tmp\zy-shell-contrast-check.py`（`.tmp\zy-shell-contrast-local.json` / `zy-shell-contrast-online.json`）、`F:\ai\zhuoyou\验收条件.md` ZY-140、`F:\ai\rule\踩坑归档.md` P-516、`F:\ai\rule\总验收条件.md` Z-087。
- **同类排查**：所有把白底 / 浅底工作区换成深色底图的页面（**必查**：标题、小标题、分隔线、角标是否直接压底图；W-004 宝可梦页已按自己口径处理、W-006 计分器深色页已有暗壳，本轮未动）；所有用「加标牌 / 底板」保对比度的改动（**必查**：padding 与负 margin 等量，卡片位置逐像素不变；取样按字形矩形）。

## PIT-0147 换工作区底色不加 background-clip:padding-box，底图会从边框图透明外角与半透明内缘透出（2026-12-25 启动页）

- **现象**：启动页 `.app` 用 `border:30px solid transparent` + `border-image:url(边框1.png) 96 / 30px / 0 round` 画黄黑斜纹外框；只把 `.app` 的 `background` 从 `#FFFCF7` 换成底图时，底图按默认 `border-box` 铺到边框带下面，边框图外角透明像素（离内缘 28–30px）与内缘 1–2px 半透明像素处会透出底图而不是原先的白色，等于改了外框观感；若改回 `border-box` 让底图填边框，外框圆角外又会露出方形底图。
- **根因**：`border-image` 只在边框带绘制，不提供底；`.app` 的背景默认裁剪到 `border-box`，会把底图铺到边框图透明 / 半透明像素下面。
- **正确做法**：`.app{background:#14161b url("../ui/启动页工作区背景.png") center/cover no-repeat; background-clip:padding-box}`，底图只铺 padding box（工作区），边框图与 `border` / `border-image` 一字不动；验收时用改前 / 改后整页截图对边框带做逐像素 diff 掩码，确认差异只落在边框图透明外角与半透明内缘，黄黑斜纹 0 差异。
- **以后怎么检查**：任何 `border-image` 页面换底色，先看是否要加 `background-clip:padding-box`；换底后跑边框带 diff（app 外接矩形减 padding box），差异像素的位置分布必须全部对应边框图 alpha < 255 的像素；外框外 40px 环应 0 差异。
- **证据位置**：`F:\ai\zhuoyou\design\design-shell.html`、`.tmp\zy-shell-framediff.py` / `.tmp\zy-shell-framediff2.py`（`.screenshots\zy-shell-verify\framediff_mask.png`：边框带 97,340 像素、5,057 处差异，全在透明外角与内缘 1–2px；外环 139,680 像素 0 差异）、`F:\ai\zhuoyou\验收条件.md` ZY-140、`F:\ai\rule\踩坑归档.md` P-517、`F:\ai\rule\总验收条件.md` Z-087。
- **同类排查**：所有用 `border-image` 画外框的页面（**必查**：启动页、W-006 回退后已无 border-image、W-004 面板九宫格 `::before` 为独立层不适用）；所有把白底换深色底图的容器（**必查**：`background-clip` 与边框图透明角的关系）。


## PIT-0148 Chrome 计算样式把 rgba(86,96,112,1) 序列化成 rgb(86, 96, 112)，按源码原文断言 filter 会误报；去 blur 要连 localStorage 读档一起堵（2026-12-25 W-004 宝可梦页）

- **现象**：球图加 `brightness(1.04)` 后，按源码原文断言计算 filter「含 `rgba(86, 96, 112, 1)`」直接 FAIL——Chrome 实测序列化为 `brightness(1.04) contrast(1.1) drop-shadow(rgb(86, 96, 112) 0px 4px 9px) saturate(0.9)`（alpha=1 的 `rgba` 写成 `rgb`，`contrast(110%)` 写成 `contrast(1.1)`）。另：`numStyle.imgBlur` 默认改 0 后，`initNumStyle()` 仍读 `localStorage` 的 `w004-ball-num-style`，旧存档会把 `blur(1.5px)` 带回来。
- **根因**：`getComputedStyle` 返回浏览器规范化序列化文本，与 CSS/JS 源码字面量不同；读档优先级高于默认值。
- **正确做法**：断言用 `/rgba?\(86,\s*96,\s*112(,\s*1)?\)/` 兼容两种写法，并加「新 filter === `'brightness(1.04) ' + 旧 filter.replace('blur(1.5px) ', '')`」的基线逐字比对；去 blur 时默认值 `imgBlur:0` 与读档 `numStyle.imgBlur = 0` 两处一起改。
- **以后怎么检查**：改 `filter` 先打印计算样式原文再写断言；改默认参数先搜 `localStorage.getItem` 同 key 读档路径。
- **证据位置**：`F:\ai\zhuoyou\widgets\w-004-splendor-pokemon\design-splendor-pokemon.html` L290 / L840 / L1579、`.tmp\w004-ballimg-verify.mjs`、`.tmp\w004-ballimg-local.json` / `w004-ballimg-online.json`、`F:\ai\zhuoyou\验收条件.md` ZY-141、`F:\ai\rule\踩坑归档.md` P-518、`F:\ai\rule\总验收条件.md` Z-088。
- **同类排查**：所有用 `getComputedStyle(...).filter` 做断言的页面（**必查**：W-004 宝可梦球图、W-006 高亮 `brightness(1.22)`）；所有改默认参数又保留 `localStorage` 读档的页面（**必查**：W-004 `w004-ball-num-style`）。

## PIT-0149 断言 linear-gradient 计算样式时按源码写 `180deg` 会误报 FAIL——Chrome 省略默认方向（2026-12-25 启动页）

- **现象**：9 张卡底色改 `linear-gradient(180deg,rgba(C,.79),rgba(41,29,23,.79))` 后，验证脚本按 `^linear-gradient\(180deg,...` 解析 `getComputedStyle(el).backgroundImage`，9 张卡全部解析为 null，10 项渐变断言在两档全部误报 FAIL（实际计算值为 `linear-gradient(rgba(45, 91, 122, 0.79), rgba(41, 29, 23, 0.79))`）。
- **根因**：`180deg` 与 `to bottom` 是 `linear-gradient` 的默认方向，Chrome 计算样式序列化时省略默认方向；与 PIT-0148（`rgba(...,1)` 写成 `rgb(...)`）同类，都是把源码字面量当计算样式断言。
- **正确做法**：解析 / 断言 `backgroundImage` 时把方向写成可选（`/^linear-gradient\((?:180deg,\s*|to bottom,\s*)?(rgba?\([^)]*\)),\s*(rgba?\([^)]*\))\)$/`），或先打印计算样式原文再写断言；断言「恰好两色」用 `(bgImage.match(/rgba?\(/g)||[]).length === 2`。
- **以后怎么检查**：任何对 `getComputedStyle(...).backgroundImage` / `filter` / `transform` 的断言，先跑一次打印原文；方向、默认值、alpha=1 的序列化差异都按可选写法兼容。
- **证据位置**：`F:\ai\zhuoyou\design\design-shell.html` L153-L162、`.tmp\zy-shell2-verify.mjs`（修解析后本地 / 线上两档各 36/36）、`F:\ai\zhuoyou\验收条件.md` ZY-142、`F:\ai\rule\踩坑归档.md` P-519、`F:\ai\rule\总验收条件.md` Z-089。
- **同类排查**：所有用 `getComputedStyle` 断言 `background-image` 渐变 / `filter` / `transform` 的验证脚本（**必查**：启动页 `.tmp\zy-shell2-verify.mjs`、W-004 `.tmp\w004-ballimg-verify.mjs`、W-006 颜色审计脚本）；所有把 CSS 源码字面量直接当计算样式比对的新断言。

## PIT-0150 换皮截图 diff 不等背景图加载完出现按钮外假差异；跨端口比 URL 字符串误报 FAIL（2026-12-25 W-009）

- **现象**：W-009 官方说明书入口按钮换皮后，改前 / 改后整页截图逐像素 diff 报「按钮外 963 像素差异」，差异落在讲解员「停止」按钮图标与「设置开始」段图标处；检查发现改前截图拍得早、这两张背景图还没加载出来（改后图有、改前图空）。另：跨两次本地随机端口运行比较 `iconBg` 的 `url("http://127.0.0.1:<port>/...")` 字符串，文件相同却判不等，2 条断言误报 FAIL。
- **根因**：背景图是 CSS `background-image`，`document.readyState==='complete'` 不代表全部背景图已解码绘制；两次运行本地服务端口随机，计算样式里的绝对 URL 带端口。
- **正确做法**：截图 / diff 前先 `await document.fonts.ready`，再把当前页面所有 `background-image` URL 用 `new Image()` 预加载完成、等所有 `<img>` complete，再停 350ms 截图；比较资源是否同一张只比路径末段文件名（或按路径去掉 origin），不比带端口的绝对 URL；先打印计算样式原文再写断言。
- **以后怎么检查**：换皮 / 改样式做整页 diff 时，diff 若落在与改动无关的图标 / 图片位置，先查两次截图资源是否都加载完（`imgBad` / `bgBad` / `complete`），别先怀疑样式串了；跨端口 / 跨环境比较计算样式先归一化 URL。
- **证据位置**：`F:\ai\zhuoyou\.tmp\w009-refbtn-verify.mjs`（`waitAssets()`）、`.tmp\w009-refbtn-diff.py`、`.tmp\w009-refbtn-compare.mjs`、`.tmp\w009-refbtn-diff.json`（两档框外 0 差异）、`F:\ai\zhuoyou\验收条件.md` ZY-143、`F:\ai\rule\踩坑归档.md` P-520、`F:\ai\rule\总验收条件.md` Z-090。
- **同类排查**：所有用截图 diff 做换皮验收的页面（**必查**：W-004 / W-006 / 启动页 / W-009）；所有跨本地随机端口比较 `getComputedStyle` URL 的脚本（**必查**：`w009-refbtn-compare.mjs` 已按末段文件名比较）。

## PIT-0151 删掉 1px 边框把绝对定位子元素与百分比锚点挪 1px；Chrome 把 border-image-width 取整到整数 px（2026-12-25 W-006）

- **现象**：W-006 换边框时把 `.table` 的 `border:1px solid rgba(...)` 改成 `border:0`，`.corner-back` 从 (27,37) 变成 (26,36)、卡片百分比锚点 rect 与 cea0929 基线差约 0.5~1px，布局锚点一致性断言失败。另：`--frame-w: calc(var(--card-w) * .032)` 在 428px 卡上为 13.696px，`getComputedStyle(el,'::before').borderImageWidth` 返回 `13px`（Chrome 取整），拿未解析的自定义属性原文 `parseFloat` 得 NaN。
- **根因**：绝对定位子元素与 `inset:0` 图层以包含块 padding box 定位，父级 1px 边框被删后 padding box 外扩 1px；`getPropertyValue('--frame-w')` 返回原始 `calc(...)` 字符串不是像素值。
- **正确做法**：只需要去掉可见边框而不动几何时，用 `border:1px solid transparent` 占位，不要改成 `border:0`；测实际边框宽度用 `getComputedStyle(el,'::before').borderImageWidth`（或 `borderTopWidth`），并对整数取整留 ≤1px 容差。
- **以后怎么检查**：改容器边框 / padding 前先跑布局锚点 rect 与基线逐项比对；断言边框宽度不要 `parseFloat` 自定义属性原文，先读计算样式。
- **证据位置**：`F:\ai\zhuoyou\widgets\w-006-score-counter\design-score-counter.html`（`.table` `border:1px solid transparent`、`--frame-w`）、`.tmp\w006-frame\audit.mjs`（`layoutExpr` / `styleExpr`）、`.tmp\w006-frame\audit.out.json`（两档 126/126）、`F:\ai\zhuoyou\验收条件.md` ZY-144、`F:\ai\rule\踩坑归档.md` P-521、`F:\ai\rule\总验收条件.md` Z-091。
- **同类排查**：所有「去边框 / 换边框」改版页面（**必查**：W-004 宝可梦页、W-006 计分器、W-009 说明书、启动页）；所有用 `getPropertyValue('--x')` 当像素值 `parseFloat` 的验证脚本（**必查**：`.tmp\w006-frame\audit.mjs` 已改读计算样式）。

## PIT-0152 切图符号居中要按可见主体包围盒算；拆 background 简写漏 background-color 会露按钮灰底；9-slice 中心片带阴影边拉伸进文字区（2026-12-25 W-004 宝可梦）

- **现象**：① `图集3_image2` 四色方形按钮切图 173×173 里按钮主体（alpha≥250）只占 (3,3)-(162,153) 左右、右下是半透明投影，符号按元素盒中心放会偏右约 0.9px、偏下约 2.0~2.4px；② 把 `.score-step` 的 `background` 简写拆成 `background-image/position/size/repeat` 长属性后漏写 `background-color:transparent`，按钮 UA 默认灰底从切图透明角透出，实测「黑白底不透明掩码」把整个元素盒当按钮主体；③ 卡底 `::after` 九宫格 `slice 38` 的中心片含 tile 内阴影暗像素，拉伸到名字区形成暗块，红卡名字实心字形最低对比仅 3.05（纯黑上限也 <3.2）；④ 删设定面板 `border:1px` 使面板高度少 2px（276×214→276×212）。
- **根因**：切图自带投影导致可见主体中心≠图片中心；长属性拆分不会自动重置 UA 默认 `background-color`；9-slice 中心片边界没避开内阴影；只按面板底色算对比度、没按实际渲染像素测。
- **正确做法**：符号偏移用 `alpha≥250` 主体包围盒中心与符号墨迹中心差算成 `--sym-dx/--sym-dy`（× `--card-w`）；拆背景简写必须补 `background-color:transparent`；九宫格 slice 调到中心片纯填充区（38→42）并实测字形区背景；面板改直角实色时保留 `border:1px solid <同底色>` 占位，面板 rect 与基线逐项一致；对比度按 DPR 渲染截图、实心字形像素对实际卡底像素算最小/中位/最大。
- **以后怎么检查**：带切图按钮先算主体包围盒中心再定符号偏移，实测符号中心与主体中心偏差（两档视口）；拆 `background` 后查 computed `background-color`；九宫格切片先扫中心片有无暗边/花纹；改面板边框跑 rect 基线对比。
- **证据位置**：`F:\ai\zhuoyou\widgets\w-004-splendor-pokemon\design-splendor-pokemon.html`、`.tmp\w004-r9-verify.mjs` + `.tmp\w004-r9-pixels.py`（本地两档 77/77、线上两档 69/69）、`F:\ai\zhuoyou\验收条件.md` ZY-145、`F:\ai\rule\踩坑归档.md` P-522、`F:\ai\rule\总验收条件.md` Z-092、commit `9aefe1b`。
- **同类排查**：所有切图按钮 / 符号叠加（**必查**：W-004 加减键、W-006 加减键）；所有把 `background` 简写拆长属性的页面（**必查**：W-004 `.score-step` 已补透明底）；所有 `border-image` 九宫格 `fill` 中心片（**必查**：W-004 卡底 slice 已调 42；面板九宫格外扩不走 fill）；所有改容器边框的面板（**必查**：W-004 面板 1px 同色占位）。


## PIT-0153 给容器补半透明底/框时描边阴影走 box-shadow 不占布局；底色采样避开卡片、对比度只取实心字形像素（2026-12-25 W-004 宝可梦）

- **现象**：给 W-004 `.table` 加回半透明底时，若照旧版加 `border:1px` 会让包含块 padding box 内缩 1px、`.seat-layer` 百分比锚点与四张卡 rect 全部偏移；首版校验在 y=50% 行取 x=14% / 86% 两个点正好落在左右玩家卡不透明切图上，读数与改前一致被误判「底色没生效」；标题对比度把 coverage≥0.5 抗锯齿边缘算进去最低只有 4.4，实心字形（coverage≥0.9）最低 7.17。
- **根因**：`border` 参与盒模型改 padding box；卡片 / 标题盖在底色层之上，采样落在它们身上读不到底色；抗锯齿边缘是混合像素不代表字形主体。
- **正确做法**：只做描边视觉不改几何用 `inset box-shadow`；投影用外 `box-shadow`；底色校验按 DOM rect 排除卡片 / 标题 / 控件后选点，并逐通道核对「改后 = α×面板色 + (1−α)×改前像素」；文字对比度取 coverage≥0.9 实心字形并同时给改前改后值。
- **以后怎么检查**：给已有容器补底 / 补框先跑容器与子元素 rect 与基线 0 偏差；底色采样点做 rect 碰撞过滤；对比度断言只算实心字形像素。
- **证据位置**：`F:\ai\zhuoyou\widgets\w-004-splendor-pokemon\design-splendor-pokemon.html`（`.table`）、`.tmp\w004-r10-verify.mjs` + `.tmp\w004-r10-pixels.py`（本地 105/105、线上 81/81）、`F:\ai\zhuoyou\验收条件.md` ZY-146、`F:\ai\rule\踩坑归档.md` P-523、`F:\ai\rule\总验收条件.md` Z-093、commit `274b9d1`。
- **同类排查**：所有「给已有容器补半透明底 / 描边 / 投影」的页面（**必查**：W-004 `.table`、W-006 `.table`、启动页卡片、W-009 面板）；所有按坐标取截图像素做底色 / 对比度断言的脚本（**必查**：`.tmp\w004-r10-pixels.py` 已改按 DOM rect 选点、标题改 coverage≥0.9）。


## PIT-0154 pdf2zh 规则书翻译五类坑（DocLayout 误判 / 白字不可见 / 下标规则 / 长条 PDF / 页码撑大段落）（2026-12-25）

- **现象**：13 款外文官方说明书里多页整块正文留英文（atonement p3/p11、riichi p41-43、carcassonne p4、quest p2、niutou p3、loveletter p2）；riichi 表格译文变白字在浅底不可见；atonement p11 标题与正文同行的正文被当角标跳过；flip7 2 页 5.25:1 长条默认 0 译文；flip7 p2 重标模式卡牌数量挤成一行重叠；页码与正文同 class 合并把段落 x1 撑到 207pt 导致中文溢出；carcassonne p4 默认半页英文。
- **根因**：pdf2zh DocLayout 把正文框/表格/图注判成 figure/table/abandon（cls=0 当公式保留）；跳过公式字符回填颜色状态不可靠；`converter.py` 下标规则 `child.size < pstk[-1].size*0.79` 在同一 class 内把大标题后的小正文当角标；flip7 1512×288 缩到 1024 后字太小检测不到；手风琴长条正文跨面板、只裁 CropBox 会保留面板外文本对象。
- **正确做法**：`F:\ai\boardgame-translator\_probe\manual_cn\translate_manual.py` 的 `relabel`（保留模型框、跳过类改名成正文类）与 `blocks`（PyMuPDF 文本行按字号/列分组当框，面积大到小画、x1 内收 2.2pt、skip_map 保留装饰图）逐页混用；flip7 用 `insert_pdf` + redaction 删面板外内容 + `set_cropbox` 真拆面板并 redact 页码；先跑默认并逐页审计 CJK/残留英文，再出联系表目检。
- **以后怎么检查**：新规则书先跑默认并统计每页 CJK/残留英文；0 译文或表格/图注页改 blocks/relabel 对比联系表；检查白字/深底颜色、标题正文同行、跨页/手风琴、页码；压图后抽查 100% 与放大可读性，线上全量校验每张图字节 = 本地。
- **证据位置**：`F:\ai\boardgame-translator\_probe\manual_cn\translate_manual.py`、`build_final.py`、`contact_sheet.py`、`final_stats.json`、`sheets\`、`F:\ai\boardgame-translator\screenshots\`、commit `dd3385a` / `9fe6971`、`验收条件.md` ZY-147。
- **同类排查**：所有用 pdf2zh/DocLayout 翻译带表格、彩色标题、手风琴或长条页的说明书（**必查**：`official/*` 后续新增说明书、`boardgame-translator` 批量翻译）；所有把 CropBox 当拆页手段的脚本。

## PIT-0155 升 precache 前新素材未入库会被 gen-precache 判 untracked；验收脚本「textLen>5 才算非空白」会误判纯视觉页（2026-12-25 PWA 20261225-01）

- 场景：`F:\ai\zhuoyou\.tmp\gen-precache.mjs` 用 `git ls-files` 判断清单内文件是否已入库，未入库（untracked）直接 exit 1；本轮 122 张宝可梦图集切图 + 12 张 `shuoming` 实拍图在清单里但尚未 `git add`。
- 现象：直接跑生成器报 untracked 退出；`.tmp\pwa-online-20261225.mjs` 沿用旧断言 `textLen > 5` 判非空白，把 `w003-dice`（无文字无 `<img>`、15 个可见块）与 `w008-spinner` 误报 4 项 FAIL，截图实际正常渲染。
- 处理：先只 `git add` 要入清单的切图与实拍图（排除 `对照图_*` / 切图说明 / PSD 源图），再跑生成器；验收断言改为 `textLen > 5 || (imgCount > 0 && badImgs.length === 0) || visibleBlocks > 3` 并纳入联网态检查。
- 以后怎么检查：升 `ZHUOYOU_VERSION` 前先确认清单新增项都已入库；纯视觉页（掷骰子 / 转指针）用可见块数或截图判非空白，不只看 innerText。
- 关联：`F:\ai\zhuoyou\.tmp\gen-precache.mjs`、`F:\ai\zhuoyou\pwa\precache.js`、`.tmp\pwa-online-20261225.mjs`、commit `f86a9c4`、验收 ZY-148。


## PIT-0156 位置锁定别把计分按钮一起锁；5 键快捷行窄卡溢出/撑高与旋转卡片顺序断言（2026-12-26 W-006 计分器）

- 场景：W-006 计分器顶栏锁定键原实现把分数输入 `readOnly`、`+ / −` 与快捷按钮全 `disabled`，并在 `setScore()` 里拦截；用户要的是只锁卡片位置（不被拖动、不被重排），数字加减与快捷加分照常可用。另给拉斯维加斯加一排 5 个带中文单位的快捷按钮 `+3万/+4万/+5万/+7万/+9万`。
- 现象：① 锁定后所有计分按钮按不动，用户直接反馈「锁错了东西」；② 5 个 `+N万` 按钮沿用桌面 3/4 键的字号 `max(22px, .09×卡宽)` 时在 340px 卡上约 63px 宽 > 每列 58px 溢出；`≤700px` 沿用其它游戏的 `1fr` 竖排会变成 5 行 52px，390×844 卡高从约 277px 涨到 389px，顶排卡压住返回键与右上控件（25.6×9.8 / 25.6×50.8px）；③ 顶排座位卡旋转 180°，快捷按钮 DOM 顺序与视觉从左到右相反，按 DOM 顺序断言「从左到右」会误报。
- 根因：锁定态按「整页冻结」实现而不是按用户点名的「锁位置」分层；新游戏快捷行只换了数据与列数，没按 5 键重算字号与窄屏行数；测试忽略座位卡按边旋转。另：验收脚本清 `localStorage` 若在计分器页内清，导航离开触发 `pagehide` → `saveState()` 把旧状态写回；`<details hidden>` 内 `innerText` 为空应读 `textContent`。
- 处理：锁定态只拦拖动（`onDown` / `onUp` / `placeSeat`）与设定（人数 / 游戏 / 步长 / 阈值），去掉计分侧 `locked` 拦截与 `readOnly` / `disabled`；锁定键提示改为「锁定卡片位置（加减分照常可用）」。拉斯维加斯快捷按钮桌面 5 列一排、字号 `max(16px, .062×卡宽)`，`≤700px` 改 3+2 两行、字号 `max(12px, .11×卡宽)`、高 `max(44px, .155×卡宽)`。测试对 5 键只断言「同一行顶边一致 + 排序后不重叠」，清缓存改在启动页做。
- 以后怎么检查：凡「锁定 / 只读 / 防误触」需求，先写清锁的对象清单，再逐项断言「锁住的确实不动」与「没点名锁的确实仍可用」；新增带单位文案的快捷按钮要按最窄卡宽实测 `scrollWidth ≤ clientWidth` 与卡片总高、是否压角落控件；旋转座位上的按钮只按几何位置断言。
- 关联：`F:\ai\zhuoyou\widgets\w-006-score-counter\design-score-counter.html`、`.tmp\w006-lock-vegas\audit.mjs`、commit `2f56b20`、验收 ZY-149。

## PIT-0157 把按钮改成静态 div / disable 不算删选项；用户要「删掉」必须真删 DOM、脚本、样式与数据（2026-12-26 W-007 瞎掰王）

- 现象：上一轮把瞎掰王难度三张卡从 `<button data-xia-diff>` 改成静态 `<div class="xia-diff">` 并留着整页「选题目难度」与推进按钮，用户反馈「里面乱七八糟的，什么选难度啊那些，全删掉。注意：是让你删掉，不是把能按的变成不能按的（要真删 DOM 与相关脚本，不是 disable/置灰）」。同样「10 人」档此前保留为带「超出支持」不可开局的 chip，用户要求直接删掉。
- 根因：把「不让点」当成「删掉」；只改交互态没清页面结构、事件分支、样式与数据，页面仍是多一屏多一步。
- 正确做法：点名删除的选项 / 页面按四层一起清——DOM 输出分支、事件处理分支与函数（`xiaDiffHint` / `xiaTo*` / `data-xia-to`）、样式（`.xia-diffs/.xia-diff/.xia-warn`）、数据（`counts` 去掉 10、`overMaxHint`）；验收断言源码 + 运行时 DOM 双 0 残留（`/xia-diff|xiaToDifficulty|xiaToQuestion|xiaToAnswer|xiaDiffHint|data-xia-to|xia-warn|overMaxHint|xiaValidCount/` 命中 0、`[data-xiacount="10"]` 0 个）。
- 以后怎么检查：凡是「删掉 X」先问「X 的 DOM / 事件 / 样式 / 数据还在不在」；交付报告列出删掉的 DOM 数、函数名、样式选择器、数据字段，并对源码与运行时各跑一遍 0 残留断言。
- 证据位置：`F:\ai\zhuoyou\widgets\w-007-host-podium\design-host-podium.html`、`data\host-podium-data.js`、`verify-flow-reconcile.js`、commit `40ba7e4`、验收 ZY-150、总坑 P-527。

## PIT-0158 线上无头 Chrome 截图缺背景 / 按钮切图不是页面坏了：HTTP/2 流卡住 + SW 预缓存抢带宽（2026-12-26 W-007）

- 现象：线上实测逻辑 56/56 全过，但 `Page.captureScreenshot` 截出来的图背景纯橙、按钮无切图（约 96 KB，正常整图约 815 KB），`new Image()` 30 秒仍 `complete=false`；Network 面板里 `xbw/bg2-face.jpg` 等已 200 但 DATA 分片极慢，HTTP/2 连接被 81 KB 的图标流占住；同时页面 `pwa/register.js` 首次访问会装 SW 并预缓存 737 文件（102 MB）进一步抢带宽。
- 根因：沙箱网络下 Chrome HTTP/2 多路复用被单条慢流拖死；截图时机只看 `document.readyState`，没等关键切图 `decode` 完；SW 预缓存与页面图片并发。
- 正确做法：线上截图用 `--disable-http2` 启动无头 Chrome；测试里用 `Page.addScriptToEvaluateOnNewDocument` 把 `ServiceWorkerContainer.prototype.register` 置为 resolve 空对象（不产生失败请求）；切到 xbw 主题后等 `bg2-face.jpg / frame.png / square-teal.png / chip-block.png / btn-left.png / sound.png` 等 `Image().onload` 全完成再截第一张；正常整图 PNG 约 770 KB–1.18 MB，若截图只有 ~96 KB 说明切图未绘出，不能当证据。
- 以后怎么检查：线上截图先看文件体积与肉眼是否缺背景/边框/按钮切图；对 1440×900 / 1920×1080 各抽查至少 1 张；逻辑断言通过 ≠ 截图可用。
- 证据位置：`.tmp\w007r74-xbw-host.mjs`、`.tmp\w007r74-online-debug*.mjs`、`.screenshots\w007r74_xbw_online_*`（22 张，769 KB–1.18 MB）、commit `40ba7e4`、总坑 P-528。


## PIT-0159 胶囊文字看着不居中：拉伸底图透明内窗偏 0.375px + 小字下伸 1px + 行盒基线整像素台阶（2026-12-27 W-007）

- 现象：阿瓦隆配置页「版本」三颗与「默认口吻」三颗胶囊（`bar-small.png` 254×92 按 100%×100% 拉伸到 34px 高）改过几次仍被说文字偏，选中态「普通 只有第 1 段教学」最明显；但按按钮盒量 ink 中心 vs 内容盒中心只有 0.00~0.15px（普通档 +0.50px）。
- 根因：① 底图透明内窗不垂直居中（源图 alpha 内窗 y=21.37–68.60，中心 45.0 比图心 46.0 高 1 源px）→ 34px 高时内窗中心 16.625px 比盒中心 17px 高 0.375px；原 `padding` 上下 0 + `line-height:34px` 按整盒居中，文字相对内窗低 0.375px；普通档说明小字含下伸笔画墨底再低 1px（墨心 +0.5px）→ 共 0.875px，距内窗下沿仅 0.46px。② Chrome 行盒基线按整像素台阶落位（contentH 固定时 line-height 16.95→18.0px 跨台阶基线跳 1px），在台阶边缘调参会突然偏 1px。
- 处理：内容盒按内窗做——`body[data-theme="avalon"] .step .chip{padding-top:8.375px;padding-bottom:9.125px;line-height:17.5px}`（内窗中心 16.625、内容盒高 16.5；17.5 落在基线偏 13px 的台阶中段）；height / 左右 padding / 锚点 / 配色 / 文案不动；≤640 加 32px 高换算（padding 7.4/8.1、line-height 16.45）；瞎掰王对称 8px 九宫格皮肤不动。
- 预防 / 验收：居中类返工先量 ink 中心 vs 内容盒中心、ink 中心 vs 底图透明内窗中心、行标签基线/墨心 vs 胶囊；`background-size:100% 100%` 带透明内窗的底图必须先量源图 alpha 内窗；调 line-height 连续扫值确认基线台阶；验收主口径用 canvas `actualBoundingBox*` + 基线探针，DPR=1 像素差分只作交叉验证（量化 ±0.5px、字顶淡行会漏）。
- 证据位置：`F:\ai\zhuoyou\widgets\w-007-host-podium\design-host-podium.html` L438-445 / L935、`.tmp\w007r75-chip-center.mjs`、`.tmp\w007r75_frame_window.py`、`.tmp\w007r75_diffcheck.py`、`.tmp\w007r75_local_localfix-20261227.json`、`.tmp\w007r75_online_online-final-20261227.json`、commit `{COMMIT}`、验收 ZY-151、总坑 P-529、总验收 Z-100、偏好 U-297。


## PIT-0160 整图拉伸底图透明内窗横向偏心让胶囊文字看着偏左；左右 padding 补偿必须落在 1/64px 网格（2026-12-27 W-007）

- 现象：阿瓦隆配置页「版本」「默认口吻」两排胶囊被用户多次反馈文字横向偏左；按按钮盒量 ink 中心几乎居中（只比内容盒中心右 +0.145px），上一轮据此判「不是横向问题」。线上真实浏览器三档实测 ink 中心 − 金框内窗中心 dx=−0.027~−0.203px（六颗全负、按钮越宽越偏），dy=−0.262~−0.267（普通档 +0.235）。
- 根因：`bar-small.png`（254×92 按 `background-size:100% 100%` 拉伸）alpha 内窗横向 10.27%–90.26%，内窗中心在按钮宽 50.266% 处 → 比按钮中心右 0.266%×宽（版本行 +0.17~0.23、默认口吻行 +0.28~0.36px）；ink 中心只比内容盒中心右 +0.145px，抵掉后净偏左 0.03~0.20px。
- 处理：只加两条左右 padding（和不变）：版本行 12.046875/11.953125（δ=3/64）、默认口吻行 9.171875/8.828125（δ=11/64），外框宽度与 x 坐标逐项不变；改后线上 dx=+0.020/−0.014/−0.034 与 +0.037/+0.009/−0.031。
- 坑中坑：12.06/11.94 会被 Chrome LayoutUnit 截断成 12.046875/11.9375（和少 1/64）→ 按钮窄 1/64px、后面按钮左移最多 0.03px；`text-indent` 被算进 max-content → 按钮变宽 0.1~0.33px；删按钮内文案不锁 `min-width` 会让按钮变窄、1024 下第 3 颗换行位置改变（本次锁 135.9219px）。
- 预防 / 验收：居中类问题量三样——ink vs 内容盒、ink vs 底图内窗（横+纵，alpha 过零点插值）、内窗 vs 按钮盒；`background-size:100% 100%` 底图内窗偏心随宽度线性放大；改后逐颗比对 rect 与 x 坐标（4 位小数）；padding 补偿取 1/64px 整数倍。
- 证据位置：`F:\ai\zhuoyou\widgets\w-007-host-podium\design-host-podium.html` L446-454、L484-485、L1811、`.tmp\w007r76-chip-measure.mjs`、`.tmp\w007r76_online_{before,after}.json`、`.tmp\w007r76_online_{before,after}_xiabaiwang.json`、commit `a6795e61b69e38f613e20588998cada73c639a58`、验收 ZY-152、总坑 P-530、偏好 U-298、总验收 Z-101。


## PIT-0161 多人同时按住类工具用「稳定 N ms」计时冒充「全员就位」，不校验人数 → 人没齐就启动（2026-12-27 W-002）

- 现象：W-002 随机起始玩家 v5.0（整屏按压计数 n / 8：计数 → 防误触缓冲 1500ms → 光圈随机）在真实使用中被用户判「人没齐就开始了」「手指没放够就自己启动随机」：只按 1～3 根手指，过约 1.8 秒也会自动进入随机；期间抬指 / 多指抖动也不会阻止（先减一，再重新计时）。
- 根因：v5.0 删掉了人数目标（没有 count 目标），用 `SETTLE_MS = 300` 的「最后一次手指变化后 300ms 无变化视为全员就位」兜底，`enterBuffer()` 只判 `fingers.size === 0`，从未校验人数是否到位；即「拿计时判」冒充「拿人数判」。
- 处理：删 `SETTLE_MS / scheduleSettle / settleTimer`，改为固定人数判：`fingers.size === MAX_PLAYERS(8)` 才会 `enterBuffer()`；`< 8` 时没有任何定时器（停多久都不启动）；第 8 根落下瞬间进 1500ms 缓冲，缓冲期抬指立即取消回 `waiting`（补满 8 根才重新缓冲）；第 9 指忽略且不打断缓冲。
- 预防 / 验收：凡「全员到齐 / 全部完成才开始」类交互，先写清判据是「人数 / 状态」还是「时间」；禁止用「稳定 N ms」替代条件达成；验收必须包含「永远不到齐」的负向用例（1～7 根 / 3 根停 5 秒断言绝不启动）+「到齐瞬间 → 1～2 秒缓冲 → 自动开始」的正向计时 +「缓冲期撤掉一根」取消用例，并在真实浏览器合成多指触控实测。
- 证据位置：`F:\ai\zhuoyou\widgets\w-002-start-player\design-start-player.html`（commit `cf64c91`）、`.tmp\w002v5b-fullhouse-audit.mjs`、`.tmp\w002v5b-local-result.txt`、`.tmp\w002v5b-online-result.txt`、`.screenshots\w002v5b_*`。


## PIT-0162 把「上限 8 人」当成「必须满 8 人」并删掉人数控件 → 3–7 人局永远启动不了（2026-12-27 W-002）

- 现象：W-002 v5.1 把「人齐」写死成 `fingers.size === MAX_PLAYERS(8)`、计数分母写死 ` / 8`，人数菜单在 v5.0 被删；选 5 人放 5 根后一直停在 `5 / 8`，永远不进缓冲，3–7 人局根本开不了；用户明确「不许删人数控件——最多 8 人，不是必须 8 人」。
- 根因：把「最多 / 上限 8 人」误读成「必须 8 人」；v5.0 真删人数菜单时连目标人数一起删掉，v5.1 修「人没齐不启动」时又拿上限常量当人齐阈值，没有「当前所选人数」这一状态；分母在静态 HTML 里写死 ` / 8`。
- 处理：从 git v3.1（commit `91fe221`）原样恢复右上角人数控件（`.count-ctl / .count-btn / .count-menu / .count-opt`、`buildCountOptions / setMenuOpen / setCount`，2–8 默认 3，上限锁 8，未重做未换配色）；`enterBuffer / startSpin` 改判 `fingers.size === count`；`onPointerDown` 在 `fingers.size >= count` 时直接忽略多余手指（不打断缓冲）；`renderCount()` 写 `fiCountMax = ' / ' + count`；`syncDebug` 分母同步 `count`。
- 预防 / 验收：需求里出现「最多 / 上限 / 不超过 N」时必须区分「上限 N」与「目标 N」——上限只用于封顶，人齐 / 全员到位的判据只能是当前可选的目标人数；恢复用户认可的旧控件直接从 git 历史对应 commit 原样搬，不重做；验收覆盖 2 人 / 中档（5 人）/ 8 人三档：未齐停 ≥3.5 秒不启动、人齐瞬间进缓冲、1.5s 档自动随机、多出指忽略且不打断缓冲、分母随所选人数，真实浏览器合成多指 + 线上直连截图。
- 证据位置：`F:\ai\zhuoyou\widgets\w-002-start-player\design-start-player.html`（commit `1bdde89`，控件样式/交互源自 `91fe221`）、`.tmp\w002v5c-count-audit.mjs`、`.tmp\w002v5c-local-result.txt`、`.tmp\w002v5c-online-result.txt`、`.screenshots\w002v5c_*`、验收 ZY-154、总坑 P-532。


## PIT-0163 无头 / 真实 Chrome 首次建 AudioContext 后主线程约 100ms 空窗：20ms 轮询 AnalyserNode 会把 0.14s 短音峰值漏采成 0.05–0.13，误判音量不足（2026-12-27 W-002）

- 现象：W-002 v5.3 接三件套音效后用 `setTimeout(...,20)` 轮询 AnalyserNode（2048 帧）测真实输出，首根手指音（0.14s）三次实测峰值只有 0.0542–0.1315，而离线 `decodeAudioData` 口径是 0.284；同一次会话第 2 根手指起又测到 0.2842，看起来像「首播音量没生效 / 首音被截断」。
- 原因：首次 `new AudioContext()` + `createMediaElementSource` + `play()` 在指针事件里同步执行，音频设备初始化让页面定时器空窗约 117ms（采样点 29ms → 146ms 之间整段没有 Analyser 快照），0.14s 短音只剩尾巴被采到；不是增益链或音量失效。另用 CDP 轮询 `currentTime` 判循环回绕也会因每次 evaluate 往返 100–200ms 漏掉回绕。
- 处理：并挂 `ScriptProcessorNode(2048,2,2)`（输出写 0 经 0 增益接 destination，不占主链、不改音色）逐块记录真实输出峰值；循环回绕 / 暂停改为注入页面内 20ms 采样的 `spinTrace`，一次读取。改后每根手指（含第 1 根）块峰值均 0.2842，与离线口径一致；跳转回绕、揭晓 pause 时序全部测到。
- 预防 / 验收：短音（<0.5s）或需要精确时序（play/pause/回绕）的音频实测不得只靠主线程定时轮询 Analyser / CDP 轮询；必须用音频块级采样（ScriptProcessor 或 AudioWorklet / OfflineAudioContext 离线口径）交叉核对；离线 `decodeAudioData` 口径管响度，运行时块采样管「是否真出声 / 峰值 / 停得干不干净」，两者数值应一致。
- 证据位置：`F:\ai\zhuoyou\.tmp\w002v6-sfx-audit.mjs`、`.tmp\w002v6-local-result.txt`、`.tmp\w002v6-online-result.txt`、`F:\ai\zhuoyou\widgets\w-002-start-player\design-start-player.html`（commit `9ed8765`）、验收 ZY-155、总坑 P-533、总验收 Z-104。


## PIT-0164 配置页「版本」与「默认口吻」两行之间多出 48px 空白：不是空容器 / margin，是右列「人数」换两行撑高共享 grid 第 1 行（2026-12-27 W-007）

- 现象：W-007 阿瓦隆配置页在 1024×768 / 1194×834 下，左列「版本」（标准版 / 官方推荐 / 导演剪辑版）与下方「默认口吻」（新手 / 普通 / 老手）之间空出 48px（用户说「大概一行多的高度」），1440/1920 宽却是正常 7px；DOM 里 `#steps` 只有 board / count / mode 三个子项，无空容器、无写死 margin/padding。
- 根因：`.steps` 是两列 grid 共用行轨，第 1 行左「版本」高 34px、右「人数」7 颗在 1024–1360 宽放不下一行（`.chips` 默认 `flex-wrap:wrap`）换两行 → 第 1 行行高被撑成 75px；`mode` 用 `grid-area:2/1/3/3` 排第 2 行，被整行推下 41px，视觉上就是版本行下方空白。并非最近删行留下占位。
- 处理：`design-host-podium.html` L466-477 新增 `@media (min-width:1024px)`：`body[data-view="config"] .step[data-step="count"]{grid-area:1/2/3/3}`（人数跨两行、自身 x/y/尺寸不变）、`.step[data-step="mode"]{grid-area:2/1/3/2}`（回左列第 2 行、x 仍从同一列起点算，胶囊 x/宽/高不变）、`.step[data-step="mode"] .chips{flex-wrap:nowrap}`（1024 下口吻三颗横向溢出 32.6px 到列间空白，距右侧人数第二行仍 65px，不重叠）。<1024 保持原排法。
- 预防 / 验收：遇到「两块之间莫名空白」先量 `.steps` 的 `gridTemplateRows`、row-gap 与每个子项 rect，再查是否相邻列换行撑高共享行轨；不要先猜空容器 / margin / padding，更不许用负 margin 硬凑。验收必须量「上行底 → 下行顶」实际 px，并逐颗对比所有胶囊 rect（x/y/宽/高）确认只有目标行整体上移、人数行与其它胶囊零变化，三档 + 基准 1194×834 + 1024×768 全测。
- 证据位置：`F:\ai\zhuoyou\widgets\w-007-host-podium\design-host-podium.html` L466-477；`.tmp\w007r77_gap_probe.mjs`、`.tmp\w007r77_gap_local_before.json` / `w007r77_gap_local_after1.json` / `w007r77_gap_online_after_fix2.json`；截图 `.screenshots\w007r77_config_after_fix2\config_online_1024x768.png`。

## PIT-0165 瞎掰王停顿用固定 8 秒 / auto 值并拿音频播完当起点 → 节奏与台词标注脱节（2026-12-27 W-007）

- 现象：W-007 瞎掰王上一版把停顿写成 `auto: 8 / auto: 3 / auto: 5`，全都等整段最后一句音频 `ended` 后才开始计时；用户指定 `台词（暂停 X 秒）` 标注（闭眼 3 秒、翻牌 5 秒、其余「无」）后，出现固定 8 秒与脚本标注不符、标「无」的句子仍等空档、整段播完才起算的问题（另有倒计时数字/文字相压、页面残留「主持人要做」小字与多余按钮）。
- 根因：把「段级 auto 停留」当成逐句停顿，而且计时锚点绑在音频 `ended` 事件上；没有「标秒的停顿从本句开始起算」这层语义；界面沿用旧「主持人要做」块与上一步/播放/下一步/选阶段/工具等冗余控件。
- 处理：`data/host-podium-data.js` 给每句写 `p:[3,0]` / `[5]` / `[0,0]` / `[]`（「无」=0），去掉 xia 的 `auto`、`hostAct`、`tip`；`design-host-podium.html` 在 `playLine` 里为瞎掰王标秒句从本句开始起计时（`clearLineTimer / xiaAdvanceLine`，音频比标注长时不截断、等音频播完再走），「无」= 不额外停、音频播完直接接下一句；`finishSegment` 改为 X01→直进倒计时、X02E→X03、X03→停住展示记分规则 +「进行下一步」；删除 `.xia-do` 与多余流程按钮，重录 6 句新音频。
- 预防 / 验收：凡「停顿 X 秒」需求先确认写进数据的是逐句 `p[i]`（不是段级 auto），并确认起点是本句开始显示/播放而非音频播完；验收同时量「本句开始 → 下一句开始 / 下一环节」日志时间差（本地 3005ms / 5011ms）与「无」句紧跟音频结束（10525ms≈10.44s），并断言播放中 0 按钮、交互屏仅 1 个必要按钮、全文无「主持人要做」。
- 证据位置：`F:\ai\zhuoyou\widgets\w-007-host-podium\data\host-podium-data.js` L474-503、`design-host-podium.html` L1554-1601 / L2376-2415 / L2484-2560；`.tmp\w007r77_xia_probe.mjs` 本地 `w007r77_xia_local_local2.json` / 线上 `w007r77_xia_online_online2.json`；`verify-flow-reconcile.js` 720/720。

## PIT-0166 对账 / 自动化用固定 Chrome user-data-dir 残留旧 Service Worker 缓存 → 读到旧页面旧数据（2026-12-27 W-007）

- 现象：本轮改完瞎掰王后台账，首轮跑出 675/720，失败项里 `window.HOST_PODIUM_DATA` / `W007_LINES` 还是旧台词（X01T 旧 3 句、X02T 仍在）、页面按钮也是旧版；但磁盘文件与本地浏览器实测都是新版。
- 根因：`verify-flow-reconcile.js` 把 Chrome `--user-data-dir` 固定为 `F:\ai\zhuoyou\.screenshots\.tmp-cdp-w007recon`（12-26 起沿用），该目录 `Default\Service Worker\CacheStorage` 残留旧版 PWA 预缓存；页面被 SW 用旧 HTML / data / lines.js 响应，对账测的是旧版。
- 处理：`verify-flow-reconcile.js` L8-10 改为每次运行新建 `.tmp\w007-recon-chrome-<Date.now()>` 配置目录；L46-47 加 `Network.enable` + `Network.setBypassServiceWorker({bypass:true})`；重跑 720/720。
- 预防 / 验收：所有无头 Chrome 对账 / 探针使用本次唯一 `user-data-dir`（带时间戳）并在 CDP 层 bypass ServiceWorker / 清缓存；发现页面数据与磁盘源码不一致时先查 SW 缓存和 profile 路径，不要改断言迁就旧版。
- 证据位置：`F:\ai\zhuoyou\widgets\w-007-host-podium\verify-flow-reconcile.js` L8-10 / L46-47；`.tmp\w007r77_reconcile.log`；`.screenshots\.tmp-cdp-w007recon\Default\Service Worker\CacheStorage`（旧 profile 残留现场，未删）。


## PIT-0167 「继续当前局 / 重回牌局」只切 mode 不回现场：离开时 stopAudio 清空 curId/lines → 点完空白播报页（2026-12-27 W-007）

- 现象：W-007 瞎掰王准备页那颗「继续当前局 · 第 N 轮」（`#xiaResume` / `data-xia-resume="1"`）点了没反应：页面进了播报页却只显示「开局 · 第 1 轮 / 共 10 轮」「句 0 / 0」、没有台词、没有任何按钮（实测在 X01T 播放中按返回后点它，`S.curId=null`、`#stage` 0 颗流程按钮）。阿瓦隆准备页根本没有这颗入口。
- 根因：点击处理只做 `S.mode='run'` + `renderPlayer()`，以为状态还在；但 `backBtn`（以及阿瓦隆 `panelBtn`）退出时 `stopAudio()` 把 `S.curId / S.lines / S.lineIdx / S.curLine` 清成 null，倒计时也 `stopCd()` 归零；恢复入口没有保存退出时的现场。
- 处理：新增 `snapResume()`（`backBtn`；阿瓦隆 `panelBtn` 进入前）记录 `{curId, mode, wait, doneSeg, lineIdx, cdLeft, xiaPhase}`；新增 `resumeSegment(id, lineIdx)` 从退出那一句继续播、`resumeRun()` 按快照分支恢复（正在播的段 / 看答案倒计时按剩余秒数 `startCd(fromLeft)` / 已念完规则页 / 阿瓦隆 `wait=judge|hunt` 判定页 / 已播完段）；`resetXiaGame / resetNewGame / cfgNext / 自然结束 / 进下一轮` 清空 `S.resume`；阿瓦隆准备页 `.pick-grid` 第一位加同款 `pick-btn go` 的 `#avResume`。
- 预防 / 验收：凡「继续 / 恢复 / 返回牌局」入口，验收必须实测「退出时场景 → 点入口 → 回到同一段 / 同一倒计时 / 同一判定并继续走」；只看到入口出现或 `mode==='run'` 不算通过；同时验「开新局 / 改配置后旧快照清空、不指回旧段」；两游戏共用同一 `snapResume / resumeRun` 口径，入口位置与样式对齐。
- 证据位置：`F:\ai\zhuoyou\widgets\w-007-host-podium\design-host-podium.html` `snapResume / resumeSegment / resumeRun / backBtn / panelBtn / panelHtml #avResume`；`.tmp\w007r78_resume_before.mjs`（改前复现：after-click-resume `cur:null`、btns: `[]`）；`.tmp\w007r78_verify.mjs` 本地 / 线上各 29/29；commit `dd6bc98`；`F:\ai\zhuoyou\验收条件.md` ZY-160。

## PIT-0168 瞎掰王三页内容重复（发言规则页 / 指认页 / 本局结算页重复五条记分规则与推进）；删页要连数据与旧 id 一起清（2026-12-27 W-007）

- 现象：W-007 瞎掰王一轮要走三屏重复内容：第 1 页发言阶段念完贴五条记分规则 +「进行下一步」；第 2 页指认老实人与质疑牌 +「指认与质疑完成 → 本局结算」；第 3 页本局结算又贴同样五条记分规则 +「大聪明传给左手边 → 第 2 轮（换身份牌与题卡）」，用户要来回点三次。
- 根因：把「发言念完看规则」「指认指令」「本局结算」拆成三个 `S.xiaPhase` 屏（`talk` / `accuse` / `result`），规则文案 `xiaScoreRulesHtml()` 复用在两页，推进按钮拆成 `xiaTalkNext` / `xiaAccuseDone` / `xiaNextRound` / `xiaSettle` 四颗；流程定档数据 `host-podium-flow-spec.js` 也按两页单独列了 `accuse` / `result` 两步。
- 处理：保留第 1 页（发言阶段 + 五条记分规则），底部按钮换 `id="xiaRoundNext"`「指认与质疑完成 → 本局结算」（末轮「打满 N 轮 → 查看最终结算」），点击一次 `xiaAdvanceRound()`＝结算 + 传给左手边 + 轮次 +1 + 换身份牌与题卡（末轮进最终结算）；整页删 `accuse` / `result` 分支、旧 id、旧文案与 `goNext` X03 分支；`.tmp\w007-gen-flowspec.js` 删 `accuse` / `result` 两步（8→6，v2026-12-27-v2）重生成 `data\host-podium-flow-spec.js` / `host-podium-flow-spec.md`，`.tmp\w007-flowdoc.mjs` 重生成 `flow-hosting-script.md`；逐条核对 `audio\manifest.json` / `lines.js`：X 段只有 X01T / X01B / X02E / X03T / X03B、85 句全被引用 0 孤儿，被删两页无独立音频可删；`verify-flow-reconcile.js` 同步删旧断言并加「旧 id / 旧文案 0 命中、`xiaRoundNext` 1 处」。
- 预防 / 验收：删重复页面必须整页删 DOM / 脚本 / 文案 / 旧 id，并把数据文件（flow-spec）、generator、生成文档、对账脚本、台词 manifest 的死引用一起清；验收按「教学版、播报版各走一轮：只剩一页规则、一颗按钮、点一次直接进下一轮」实测，单按钮文案与动作同时核对，旧页面指令文案 0 命中。
- 证据位置：`F:\ai\zhuoyou\widgets\w-007-host-podium\design-host-podium.html` `xiaStageHtml / xiaPhaseHtml / xiaAdvanceRound`；`data\host-podium-flow-spec.js`；`verify-flow-reconcile.js` 718/718；`.tmp\w007r78_verify.mjs` 本地 / 线上各 29/29；commit `dd6bc98`；`F:\ai\zhuoyou\验收条件.md` ZY-159。
