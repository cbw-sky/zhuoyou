# W-008 转指针 · 界面与交互设计

> 类型：界面与交互设计 ┃ 状态：v3.0（2026-12-21）┃ 对应页面：`F:\ai\zhuoyou\widgets\w-008-pointer-spinner\design-pointer-spinner.html`
> v1.0 的人数键 / 座位号 / 结果区 / 开始键已在 v2.0 删除；v3.0 加回返回键、背景模糊、指针顺时针 + 放大 5%、表盘缩小 5%、指针加细描边。

## 一、版式

```text
┌──────────────────────────┐
│ ←                        │  左上返回键（桌面 48 / 手机 44px 圆角键）
│                          │
│         ╭──────╮         │
│         │ 表盘  │→指针     │  舞台 = min(100vw, 100dvh)
│         ╰──────╯         │
└──────────────────────────┘
```

- 舞台 `--box: min(100vw, 100dvh)` 正方形，`display:grid; place-items:center`，整块可点。
- 表盘 `inset:13.9%` → 盘径 = 舞台 **72.2%**（上一版 76%，缩 5%）。
- 指针图宽 = 新盘径 **69.6%**（上一版 63% × 1.05），换算成绝对长度比上一版长 5%。
- 指针从盘心伸出，箭尖接近但不出视口：390×844 最右 388.9px（右边距 1.1px）；1440×900 最右 1167.5px、最上 2.5px。

## 二、背景（单独一层）

```css
.bg{position:fixed;inset:-30px;z-index:0;
    background:#20201d url("../../ui/sliced/背景2.png") center center / cover no-repeat fixed;
    filter:blur(15px);pointer-events:none}
body::after{content:"";position:fixed;inset:0;z-index:1;background:rgba(26,23,19,.30);pointer-events:none}
.stage{z-index:2}
```

- 模糊只作用在 `.bg` 这一层，表盘与指针在 `z-index:2` 保持锐利。
- `inset:-30px` 把模糊层向四周外扩 30px，blur 的软边落在视口外，不会露白。
- 压暗遮罩保留与启动页同一档 `rgba(26,23,19,.30)`。

## 三、指针

- 结构：`.needle` 铺满盘面、只做 `rotate()`；内层 `img` 用 `translate(-3%,-50%)` 把箭尾钉在盘心。
- 描边：`filter: drop-shadow(±1.5px 0 0 #f4efe6) drop-shadow(0 ±1.5px 0 #f4efe6)`，四向叠出跟着箭头外形走的 1.5px 米白细边；不用黑色、不描 box。
- 只加这一条 `filter`，没有 blur / 变色 / 改形。

## 四、转动与停位

1. 目标角 = `Math.random() × 360`（圆上等概率）。
2. 顺时针：CSS `rotate` 正角即顺时针，顺向差值 `delta = normalize(target - cur)` 恒为正；`delta < 24°` 时补一圈，避免刚起步就停。
3. 圈数 4–5；总旋转 = `当前角 + 圈数×360 + delta`。
4. 过渡 `4.4s cubic-bezier(.13,.72,.04,1)`；按 PIT-0016 先落初始角 → `void offsetWidth` → `requestAnimationFrame` 写目标角；`transitionend` + 4400+260ms 兜底。
5. 转动中 `spinning` 守卫，连点不重启。

## 五、实测（2026-12-21 v3.0，无头 Chrome，全部 `file://`）

| 视口 | 舞台 | 盘径 | 指针宽 | 指针/盘径 | 指针最右 | `scrollW/H` |
|---|---|---|---|---|---|---|
| 390×844 | 390×390 | 281.6px（×0.9501） | 196.0px（×1.0496） | 0.696 | 388.9px | 390 / 844 |
| 1440×900 | 900×900 | 649.8px（×0.95） | 452.3px（×1.0496） | 0.696 | 1167.5px | 1440 / 900 |
| 844×390 | 390×390 | 281.6px | 196.0px | 0.696 | — | 844 / 390 |

可见元素：`div.bg`、`a.corner`、`main#stage`、`div.dial`、`img.plate`、`div#needle`、`img`；按钮与输入 0 个，`innerText` 为空。
顺时针实测：转动中每 240ms 采角度，390×844 净转 1060.8°、1440×900 净转 807.4°，11 个区间全为正增量。
返回键：点击后 `location.href = file:///F:/ai/zhuoyou/design/design-shell.html`。

## 六、版本对照

| 项 | v1.0 | v2.0 | v3.0 |
|---|---|---|---|
| 元素 | 顶栏+表盘+座位号+结果区+人数+开始键 | 只有表盘+指针 | 返回键+表盘+指针 |
| 指针 / 盘径 | 0.50 | 0.63 | 0.696（绝对长度 +5%） |
| 盘径 / 舞台 | — | 76% | 72.2%（−5%） |
| 底色 | 米褐渐变 | 背景2 原图 + 30% 压暗 | 背景2 + **blur(15px)** + 30% 压暗 |
| 指针描边 | 无 | 无 | 1.5px 米白细描边 |
| 转向 | 顺时针 | 顺时针 | 顺时针（显式补 24° 下限） |
