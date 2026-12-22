/*
 * W-009 说明书 · 默认数据文件
 *
 * 口径（2026-12-23 用户定）：
 *   1. 规则正文一律纯文本、由用户自己逐字录入；本文件不预置任何编出来的规则正文。
 *   2. 游戏条目只按项目里已列明的来（W-004 / W-005 / W-006 / W-007 里出现过的桌游）。
 *   3. 没录入的字段一律留空，页面统一显示「未记录」。
 *   4. 用户录入的内容存浏览器 localStorage（键 zhuoyou.manual.games.v1），不改本文件。
 */
window.MANUALS_DATA = {
  version: '2026-12-23',
  template: {
    intro: [
      { key: 'background', title: '游戏背景', hint: '世界观或情境' },
      { key: 'role', title: '你的角色', hint: '玩家扮演什么' },
      { key: 'goal', title: '最终目标', hint: '要达成什么，并归入大类' },
      { key: 'method', title: '达成目标的方法', hint: '目标 + 获得方法' },
      { key: 'details', title: '附加条件与细节', hint: '从笼统到详细：条件、所需资源、限制和例外' }
    ],
    flow: [
      { key: 'setup', title: '设置流程', hint: '牌怎么摆、每人抽几张、其他开局前设置' },
      { key: 'start', title: '开始流程', hint: '选角色并放置、决定谁先开始' },
      { key: 'play', title: '游戏中流程', hint: '每回合可选行动、回合结束能做什么' },
      { key: 'end', title: '结算流程', hint: '什么条件触发结算、是否公平轮、怎么结算判胜负' }
    ]
  },
  goalTypes: [
    '先达到某个目标',
    '先获得多少分',
    '击败对手或阵营',
    '某些棋子比对手多',
    '未归类'
  ],
  games: [
    { id: 'quest', name: '阿瓦隆2：亚瑟传奇', sub: '4–10 人 · 隐藏阵营', goalType: '', fields: {} },
    { id: 'xiaibaiwang', name: '瞎掰王', sub: '身份推理 · 人数未记录', goalType: '', fields: {} },
    { id: 'splendor-pokemon', name: '璀璨宝石：宝可梦', sub: '2–4 人 · 积分', goalType: '', fields: {} },
    { id: 'carcassonne', name: '卡卡颂', sub: '人数未记录', goalType: '', fields: {} },
    { id: 'azul', name: '花砖物语', sub: '人数未记录', goalType: '', fields: {} },
    { id: 'lasvegas', name: '拉斯维加斯', sub: '人数未记录', goalType: '', fields: {} },
    { id: 'riichi', name: '日本麻将', sub: '三麻 / 四麻', goalType: '', fields: {} }
  ]
};
