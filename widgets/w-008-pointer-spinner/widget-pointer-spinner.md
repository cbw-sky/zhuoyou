# W-008 转指针

> 类型：小工具主文档 ┃ 状态：**可交互 v3.0（2026-12-21，已上线，未加入启动页入口）** ┃ 归属项目：桌游 `F:\ai\zhuoyou`
> 线上：`https://cbw-sky.github.io/zhuoyou/widgets/w-008-pointer-spinner/design-pointer-spinner.html`
> 页面：`F:\ai\zhuoyou\widgets\w-008-pointer-spinner\design-pointer-spinner.html`
> 设计说明：`F:\ai\zhuoyou\widgets\w-008-pointer-spinner\design-pointer-spinner.md`
> 登记表：`F:\ai\zhuoyou\wiki_桌游\README.md`

## 一、这是什么

线下桌游开局用的「随机选一位玩家」小工具。页面上只有三样东西：**左上返回键、表盘、指针**。

- 单文件页面，双击即开（`file://` 下背景图与两张素材都显示），不依赖本地服务、不读 JSON、不联网。
- 素材三张，原图使用：
  - 背景 `F:\ai\zhuoyou\ui\sliced\背景2.png`（单独一层 `blur(15px)`，外扩 30px，`cover` / `center` / `fixed`）
  - 表盘 `F:\ai\zhuoyou\ui\sliced\yuan\yuan_05_circle_refresh_mint.png`
  - 指针 `F:\ai\zhuoyou\ui\sliced\指针.png`
  - 页面内写相对路径 `../../ui/sliced/...`。
- 页面上**没有**人数键、座位数字、结果文案、开始按钮、标题文字。

## 二、交互规则

1. 点表盘、点指针或舞台任意位置都开始转；键盘 `Enter` / `空格` 同效。
2. 转动中再点不重复触发，也不会重置轨迹。
3. 每次转 **4–5 圈**（随机）、**顺时针**（CSS 正角），缓停 `4.4s cubic-bezier(.13,.72,.04,1)`；停位取圆上随机角度。
4. 停稳后可再点继续转，两次停位互不影响。
5. 左上返回键回 `../../design/design-shell.html`（启动页），样式与其它工具页一致（桌面 48px、手机 44px 圆角键）。

## 三、文件结构

```text
widgets/w-008-pointer-spinner/
├── design-pointer-spinner.html   # 可交互页面（唯一运行文件）
├── design-pointer-spinner.md     # 界面与交互设计、实测数字
└── widget-pointer-spinner.md     # 本文件：定位、规则、状态
```

## 四、状态

- 启动页入口：**仍未加入** `F:\ai\zhuoyou\design\design-shell.html`，等用户确认。
- 版本：v1.0（人数 2–8 + 座位号 + 结果区 + 开始键）→ v2.0（只留表盘指针、指针 0.63 盘径、底换背景2）→ v3.0（加回返回键、背景 15px 模糊、指针顺时针、表盘 ×0.95、指针 ×1.05、指针加米白细描边）。
- 自动化快照：只读 `window.__pointer.snapshot()`（`spinning / rot / rotMod`）；`?spin=1` 加载后自动转一次。

## 五、验收记录（2026-12-21 v3.0）

脚本 `F:\ai\zhuoyou\.tmp\w008c-verify.mjs`（无头 Chrome + CDP，全部 `file://` 直开）：**32 项断言全 PASS，0 FAIL**。

- 三档 390×844 / 1440×900 / 844×390：可见元素只有返回键（`a.corner`，1 个）+ 表盘 + 指针，按钮/输入 0 个、`innerText` 为空；返回键左上 44px（手机）/ 48px（桌面）、`href=../../design/design-shell.html`；背景层 `blur(15px)` + `inset:-30px` + `背景2.png` + `cover` + `50% 50%` + 遮罩 `rgba(26, 23, 19, 0.3)`；`scrollWidth/Height` 等于视口。
- 尺寸：390×844 盘径 296.4 → **281.6px（×0.9501）**、指针 186.7 → **196.0px（×1.0496）**；1440×900 盘径 684 → **649.8px（×0.95）**、指针 430.9 → **452.3px（×1.0496）**。
- 顺时针：转动中每 240ms 采一次角度，11 个区间全部为正增量（390×844 净转 1060.8°）。
- 返回键：点击后 `location.href` 落到 `file:///F:/ai/zhuoyou/design/design-shell.html`；`pageerror` 0。
- 指针全角度边界（另跑 `F:\ai\zhuoyou\.tmp\w008c-bounds.mjs`）：390×844 最右 388.9px（右边距 1.1px）、最左 1.1px；1440×900 最右 1167.5px、最上 2.5px——都在视口内。

截图：`F:\ai\zhuoyou\.screenshots\w008c_390x844_idle.png` / `_mid` / `_done`、`w008c_1440x900_*.png`、`w008c_844x390_*.png`。
