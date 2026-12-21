# W-008 转指针

> 类型：小工具主文档 ┃ 状态：**可交互 v2.0（2026-12-21，未加入启动页入口）** ┃ 归属项目：桌游 `F:\ai\zhuoyou`
> 页面：`F:\ai\zhuoyou\widgets\w-008-pointer-spinner\design-pointer-spinner.html`
> 设计说明：`F:\ai\zhuoyou\widgets\w-008-pointer-spinner\design-pointer-spinner.md`
> 登记表：`F:\ai\zhuoyou\wiki_桌游\README.md`

## 一、这是什么

线下桌游开局用的「随机选一位玩家」小工具。整页只有两个元素：**表盘 + 指针**。点表盘（或指针）即开始转，指针带缓停转 4–5 圈后停在随机角度，玩家按自己站/坐的方位读指针即可。

- 单文件页面，双击即开（`file://` 下背景图与两张素材都显示），不依赖本地服务、不读 JSON、不联网。
- 素材固定三张，全部原图使用、不加滤镜不加描边：
  - 背景 `F:\ai\zhuoyou\ui\sliced\背景2.png`（`cover` / `center` / `fixed`，上叠 `rgba(26,23,19,.30)` 压暗遮罩）
  - 表盘 `F:\ai\zhuoyou\ui\sliced\yuan\yuan_05_circle_refresh_mint.png`
  - 指针 `F:\ai\zhuoyou\ui\sliced\指针.png`
  - 页面里写相对路径 `../../ui/sliced/...`，从 `widgets/w-008-pointer-spinner/` 出发定位。
- 页面上**没有**返回键、标题、人数键、座位数字、结果文案、开始按钮——用户 2026-12-21 明确「其余一律不给」。

## 二、交互规则

1. 点表盘、点指针、或舞台任意位置（表盘居中、外圈也算）都开始转；键盘 `Enter` / 空格同样触发。
2. 转动中再点不重复触发（`spinning` 守卫），也不会重置轨迹。
3. 每次转 **4–5 圈**（随机），停位取 `Math.random() × 360°`，即圆上任意角度等概率，不预设人数与扇区。
4. 停稳后可再点继续转；两次停位互不影响。
5. 没有任何文字提示与结果区——指针指向就是结果，人数不限，玩家自己按方位认。

## 三、文件结构

```text
widgets/w-008-pointer-spinner/
├── design-pointer-spinner.html   # 可交互页面（唯一运行文件）
├── design-pointer-spinner.md     # 界面与交互设计、实测数字
└── widget-pointer-spinner.md     # 本文件：定位、规则、状态
```

## 四、状态

- 启动页入口：**按用户要求暂不加入** `F:\ai\zhuoyou\design\design-shell.html`，等用户确认后再加。
- v1.0（同日早些时候）曾带人数 2–8、座位号、结果区、开始键；v2.0 按用户要求全部删掉，只留表盘与指针，并把指针放大到 0.63 倍盘径、底色换成背景图。
- 自动化快照：只读 `window.__pointer.snapshot()`（`spinning / rot / rotMod`）；带参 `?spin=1` 可在加载后自动转一次。

## 五、验收记录（2026-12-21 v2.0）

脚本 `F:\ai\zhuoyou\.tmp\w008b-verify.mjs`（无头 Chrome + CDP，全部 `file://` 直开）：**28 项断言全 PASS，0 FAIL**。

- 390×844 / 1440×900 / 844×390 三档：页面可见元素只有 `main + 表盘 img + 指针 div + 指针 img`（按钮/输入/文字均为 0）；背景实测 `url(file:///.../背景2.png)` + `cover` + `50% 50%` + `fixed` + 遮罩 `rgba(26, 23, 19, 0.3)`；`scrollWidth/Height` 等于视口、舞台四边不出屏。
- 指针：`指针宽 / 盘径 = 0.63`（390×844 盘径 296.4px、指针 186.7px；1440×900 盘径 684px、指针 430.9px）。
- 动画：点表盘后 620ms / 1520ms 两次 `transform` 矩阵不同（真在转）；转动中再点两次不重复触发；停稳后矩阵不再变；转完再点能继续转且两次停位不同；`pageerror` 0。
- 随机性：24 次停位覆盖 8 个 45° 扇区（5/1/3/5/3/2/3/2）。

截图：`F:\ai\zhuoyou\.screenshots\w008b_390x844_idle.png` / `w008b_390x844_mid.png` / `w008b_390x844_done.png`、`w008b_1440x900_*.png`、`w008b_844x390_*.png`、`w008b_1440x900_done.png`。
