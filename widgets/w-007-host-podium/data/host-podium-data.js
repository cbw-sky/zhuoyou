/*
 * W-007 主持台 · 数据文件（唯一需要改动的地方）
 *
 * 加游戏只改本文件，不动页面结构。
 * 每个游戏用 flow 声明自己要走哪几步：
 *   'count' 选人数 / 'roles' 选版本与角色 / 'play' 播主持词
 * 阿瓦隆2 = ['count','roles','play']；瞎掰王这类没人数没角色的 = ['play']。
 *
 * 规则来源（冲突处已在 conflict / note 里原样标出，未替任何人挑边）：
 *   0. F:\ai\zhuoyou\阿瓦隆2亚瑟传奇_角色配置对照表_20261220.md（2026-12-20 07:19 出现的按人数对照表，按用户令以它为准）
 *   1. F:\ai\zhuoyou\阿瓦隆2亚瑟传奇_规则核准_20261220.md
 *   2. 阿瓦隆2 中文完整说明书 14 页 PDF（zhangjh915/Avalon2-WX_mini-program/docs/rules）
 *   3. postman777li/Avalong/docs/rule-config.json
 * 三份的人数表完全一致；个别角色的「适用人数/阵营」口径不同处，已按官方说明书 + 对照表 C1／C2／C10／C11 定死，逐条写在 note 里。
 */
window.HOST_PODIUM_DATA = {
  version: '2026-12-24',
  roleMeta: {
    'loyal-servant': { zh: '亚瑟的忠臣', camp: 'good' },
    minion: { zh: '莫德雷德的爪牙', camp: 'evil' },
    morgan: { zh: '摩根勒菲', camp: 'evil' },
    scion: { zh: '王储', camp: 'evil' },
    changeling: { zh: '幻形妖', camp: 'evil' },
    duke: {
      zh: '公爵',
      camp: 'good',
      min: 6,
      note: '6 人基础局不放公爵（基础配比表给 3 名忠臣）；6 人起可以在可选角色里勾，勾一个就顶掉一个忠臣。7 人起按人数表自动上场。'
    },
    archduke: {
      zh: '公爵',
      camp: 'good',
      note: '9 人及以上按人数表上场的第二位公爵（能力改为最后机会坏人降手后可改变任意一名玩家一只手的指向）；角色选择面板与说明书统一只叫「公爵」，不出现第二套叫法。'
    },

    cleric: {
      zh: '教士',
      camp: 'good',
      min: 6,
      note: '三份来源一致：6 人起（说明书允许最多 2 张，本工具每个角色只能勾 1 张）。知道第一个队长的阵营。'
    },
    'blind-hunter': {
      zh: '盲眼猎手',
      camp: 'evil',
      min: 6,
      note: '中文版叫「盲眼猎手」。中文说明书建议所有人数加入；本工具按规则核准与小程序口径取 6 人起，4–5 人局用「官方推荐可选角色包」自带的盲眼猎手。'
    },
    troublemaker: {
      zh: '捣乱者',
      camp: 'good',
      min: 7,
      note: '规则核准文档里叫「麻烦制造者」。7 人起：中文说明书第 9 页正文与建议配置表都从 7 人档才出现。'
    },
    youth: {
      zh: '侍从',
      camp: 'good',
      min: 6,
      note: '规则核准文档里叫「青年」（同一能力两个译名，别同时开两个）。被放魔法指示物时反而必须出失败。'
    },
    apprentice: {
      zh: '学徒',
      camp: 'good',
      min: 4,
      note: '规则核准写任意人数可用、说明书未写下限（小程序按 5 人起）；本工具按 4 人起，一局最多两个但这里只能勾 1 个。'
    },
    brute: {
      zh: '野蛮人',
      camp: 'evil',
      min: 7,
      note: '规则核准文档里另有旧译名（统一叫「野蛮人」）。只能在前三个任务出失败牌。'
    },
    lunatic: {
      zh: '疯子',
      camp: 'evil',
      min: 4,
      note: '说明书未写下限（小程序按 5 人起），本工具按任意人数；参与的任务必须出失败，除非被放魔法指示物。'
    },
    mutineer: {
      zh: '叛徒',
      camp: 'evil',
      min: 4,
      note: '规则核准文档里叫「叛变者」；说明书未写下限（小程序按 5 人起）。不认识其他坏人；最后指认可以不降手。'
    },
    arthur: {
      zh: '亚瑟',
      camp: 'good',
      min: 7,
      note: '开局就知道摩根勒菲是谁。'
    },
    trickster: {
      zh: '骗徒',
      camp: 'evil',
      min: 6,
      note: '规则核准文档里叫「骗子」。被查验时可以给假答案。'
    },
    revealer: {
      zh: '揭露者',
      camp: 'evil',
      min: 7,
      note: '规则核准文档里叫「揭发者」。第 3 个任务失败后必须公开身份。'
    },

    galahad: {
      zh: '加拉哈德',
      camp: 'good',
      min: 5,
      source: '仅见中文说明书 14 页 PDF（36 张角色牌版），英文规则书没有这名角色。',
      note: '第二次任务失败后可揭露身份、自动成为新队长（须自己没有老兵/护身符标记）。'
    },
    percivale: {
      zh: '珀西瓦里',
      camp: 'good',
      min: 7,
      source: '仅见中文说明书 14 页 PDF。',
      note: '开局知道教士是谁。'
    },
    guardian: {
      zh: '守卫',
      camp: 'good',
      min: 6,
      source: '仅见中文说明书 14 页 PDF。',
      note: '第一个护身符查验目标时，守卫可同步查验同一目标。'
    },
    boaster: {
      zh: '吹嘘者',
      camp: 'evil',
      min: 5,
      source: '仅见中文说明书 14 页 PDF。',
      note: '若当第五次任务的领袖，必须在编成队伍前公开身份。'
    },
    'reluctant-leader': {
      zh: '不情愿的领袖',
      camp: 'good',
      min: 7,
      source: '仅见中文说明书 14 页 PDF。',
      note: '说明书第 8 页把他列在「正义方可选角色」第 9 条，对照表也记「好」，按好人算。当第二次或第三次任务的领袖时必须打失败牌。'
    },
    outsider: {
      zh: '边缘人',
      camp: 'evil',
      min: 5,
      source: '仅见中文说明书 14 页 PDF，说明书没写适用人数（小程序按 5 人起）。',
      note: '坏人不知道他，他知道其他坏人。说明书未写人数下限，按小程序口径取 5 人起。'
    },
    saboteur: {
      zh: '破坏者',
      camp: 'evil',
      min: 5,
      source: '仅见中文说明书 14 页 PDF，说明书没写适用人数（小程序按 5 人起）。',
      note: '持有退伍领袖标记时每个任务都必须出失败。说明书未写人数下限，按小程序口径取 5 人起。'
    },
    lancelot: {
      zh: '兰斯洛特（成对）',
      camp: 'good',
      min: 6,
      note: '正义与邪恶兰斯洛特必须一正一邪两张同时加入（对照表 C11，说明书第 11–12 页）。本工具一名角色只能加一张，所以不进可选表；要玩请自己把两张都摆上，再用「官方推荐可选角色包」以外的方式人工补。'
    }
  },

  games: [
    {
      id: 'quest',
      name: '阿瓦隆2 · 亚瑟传奇',
      en: 'QUEST',
      meta: '4–10 人 · 约 30 分钟',
      flow: ['count', 'roles', 'play'],
      counts: [4, 5, 6, 7, 8, 9, 10],
      boards: [
        {
          id: 'standard',
          name: '标准版',
          desc: '按人数固定配比；可选角色是换掉一个忠臣或一个爪牙，不改变好坏人总数。',
          required: {
            4: { 'loyal-servant': 2, morgan: 1, scion: 1 },
            5: { 'loyal-servant': 3, morgan: 1, scion: 1 },
            6: { 'loyal-servant': 3, minion: 1, morgan: 1, changeling: 1 },
            7: { 'loyal-servant': 3, duke: 1, minion: 1, morgan: 1, changeling: 1 },
            8: { 'loyal-servant': 4, duke: 1, minion: 1, morgan: 1, changeling: 1 },
            9: { 'loyal-servant': 4, duke: 1, archduke: 1, minion: 1, morgan: 1, changeling: 1 },
            10: { 'loyal-servant': 4, duke: 1, archduke: 1, minion: 2, morgan: 1, changeling: 1 }
          },
          optional: [
            'cleric', 'blind-hunter', 'troublemaker', 'youth', 'apprentice',
            'brute', 'lunatic', 'mutineer', 'arthur', 'trickster', 'revealer',
            'duke', 'galahad', 'percivale', 'guardian', 'boaster',
            'reluctant-leader', 'outsider', 'saboteur'
          ],
          notes: {
            6: '6 人基础局按基础配比表不放公爵（3 名忠臣）。要公爵就在可选角色里勾，勾了就顶掉一个忠臣，好人仍是 3 个。'
          },
          footnotes: [
            '摩根勒菲每局必出，不可被替换。',
            '可选好人换忠臣位、可选坏人换爪牙位；忠臣或爪牙被换完就再塞不进去。'
          ]
        },
        {
          id: 'recommended',
          name: '官方推荐',
          desc: '官方「Recommended Optional Characters」整包换人，人数与阵营总数按原表；这套是固定配置，不能勾选。',
          fixed: true,
          required: {
            4: { 'loyal-servant': 2, morgan: 1, 'blind-hunter': 1 },
            5: { 'loyal-servant': 3, morgan: 1, 'blind-hunter': 1 },
            6: { cleric: 1, duke: 1, youth: 1, minion: 1, morgan: 1, 'blind-hunter': 1 },
            7: { cleric: 1, duke: 1, youth: 1, troublemaker: 1, minion: 1, morgan: 1, 'blind-hunter': 1 },
            8: { 'loyal-servant': 1, cleric: 1, duke: 1, youth: 1, troublemaker: 1, minion: 1, morgan: 1, 'blind-hunter': 1 },
            9: { 'loyal-servant': 1, cleric: 1, duke: 1, youth: 1, troublemaker: 1, archduke: 1, minion: 1, morgan: 1, 'blind-hunter': 1 },
            10: { 'loyal-servant': 1, cleric: 1, duke: 1, youth: 1, troublemaker: 1, archduke: 1, minion: 2, morgan: 1, 'blind-hunter': 1 }
          },
          optional: [],
          footnotes: [
            '4/5 人局把这套里的坏人位给了盲眼猎手，去掉了王储；中文说明书与 rule-config.json 在这一格一致。',
            '6 人局这一套是 3 好 3 坏，但忠臣为 0（教士+公爵+侍从顶满好人位），与标准版 6 人局「3 忠臣」写法不同，属于官方换法，不是错。'
          ]
        },
        {
          id: 'directors-cut',
          name: '导演剪辑版',
          desc: '同一盒里的作者原案：6–10 人角色按人数固定、盲眼猎手必在场；4、5 人按官方规则从 3 张正义方角色牌里随机取 2 张，未用到的那张扣在版图下。正义方三胜直接获胜（不触发猎杀），邪恶方三败后才进最终任务。',
          dc: true,
          fixed: true,
          counts: [4, 5, 6, 7, 8, 9, 10],
          required: {
            4: { morgan: 1, 'blind-hunter': 1 },
            5: { minion: 1, morgan: 1, 'blind-hunter': 1 },
            6: { cleric: 1, duke: 1, minion: 1, morgan: 1, 'blind-hunter': 1 },
            7: { cleric: 1, duke: 1, minion: 2, morgan: 1, 'blind-hunter': 1 },
            8: { 'loyal-servant': 1, cleric: 1, duke: 1, minion: 2, morgan: 1, 'blind-hunter': 1 },
            9: { 'loyal-servant': 1, cleric: 1, archduke: 1, minion: 3, morgan: 1, 'blind-hunter': 1 },
            10: { 'loyal-servant': 1, cleric: 1, duke: 1, archduke: 1, minion: 3, morgan: 1, 'blind-hunter': 1 }
          },
          /* 版本上写「侍从 / 捣乱者」的位置：由玩家自己二选一，工具只记录，不替玩家定死；占一个好人位 */
          either: {
            6: ['youth', 'troublemaker'],
            7: ['youth', 'troublemaker'],
            8: ['youth', 'troublemaker'],
            9: ['youth', 'troublemaker'],
            10: ['youth', 'troublemaker']
          },
          /* 4/5 人官方发牌：3 张正义方角色牌随机取 2 张，与邪恶方角色牌洗匀发牌，未用到的那 1 张扣置。
           * 4 人 = 2 正 + 2 邪 + 1 扣置 = 官方表 5 张；5 人 = 2 正 + 3 邪 + 1 扣置 = 官方表 6 张。 */
          deal: {
            4: { goodPool: ['cleric', 'duke', 'youth'], take: 2 },
            5: { goodPool: ['cleric', 'duke', 'youth'], take: 2 }
          },
          optional: [],
          dcRules: [
            '6–10 人的角色按版本固定；版本上写「侍从 / 捣乱者」的位置由玩家自己二选一，工具只记录，不替玩家定死。',
            '盲眼猎手每局必在场（4–10 人档都在场）。',
            '4、5 人：从 3 张正义方角色牌（教士 / 公爵 / 侍从）里随机取 2 张，与邪恶方角色牌洗匀后随机发给每位玩家；未用到的那 1 张面朝下扣在版图下，猎杀时可由盲眼猎手识别。',
            '4、5 人档盲眼猎手按基础版竖大拇指，让邪恶方互认；6 人及以上不竖大拇指，邪恶方不知道他的身份。',
            '8 人及以上：任务 3 和任务 4 都需要 2 张失败牌；6、7 人档 1 张失败牌就算任务失败。',
            '正义方三次任务成功后直接获胜，不触发猎杀（官方 FAQ 明确：勘误里那条「三胜仍要猎杀」不适用导演剪辑版）。',
            '邪恶方三次任务失败后进最终任务（4 人局 2 次）：5 分钟讨论 → 盲眼猎手可宣布猎杀 → 不猎杀就进最后机会。',
            '猎杀要说中两名正义方玩家的角色名，本局有教士时教士必须是其中之一。',
            '10 人局是 5 正 5 邪，需要 3 张爪牙（盒内附导演剪辑版专用爪牙卡）。'
          ],
          notes: {
            4: '4 人档：正义方从 教士 / 公爵 / 侍从 里随机取 2 张；邪恶方 摩根勒菲 + 盲眼猎手 全发；未用到的那 1 张扣置。合计 5 张 = 4 人 + 1 张扣置。',
            5: '5 人档：正义方从 教士 / 公爵 / 侍从 里随机取 2 张；邪恶方 摩根勒菲 + 盲眼猎手 + 爪牙 全发；未用到的那 1 张扣置。合计 6 张 = 5 人 + 1 张扣置。',
            6: '6 人档 3 好 3 坏：教士 / 公爵 / 侍从或捣乱者（玩家二选一，1 名） 对 爪牙 / 摩根勒菲 / 盲眼猎手。',
            10: '10 人档 5 好 5 坏：忠臣 / 教士 / 公爵 ×2 / 侍从或捣乱者（玩家二选一，1 名） 对 爪牙×3 / 摩根勒菲 / 盲眼猎手。'
          },
          footnotes: [
            '4、5 人发牌按官方原文：从 3 张正义方角色牌（教士 / 公爵 / 侍从）里随机取 2 张，与邪恶方角色牌（4 人：摩根勒菲 + 盲眼猎手；5 人：再加 1 张爪牙）洗匀后随机发给每位玩家一张；未用到的那 1 张面朝下扣在版图下，猎杀时可由盲眼猎手识别。本工具按这条随机抽定并发牌，4 人 5 张、5 人 6 张，正好比人数多 1 张扣置牌。',
            '依据：用户 2026-12-22 给出的导演剪辑版官方规则原文（4/5 人随机发牌与扣置牌）；Quest（Indie Boards & Cards，2021）导演剪辑版官方人数表与规则原文（含「6 人以上盲眼猎手不竖大拇指」「8 人以上任务 3、任务 4 各需 2 张失败牌」）；RulesPal 收录的官方 FAQ（三胜直接获胜、猎杀只在三败后的最终任务）。',
            '6–10 人档版本上写「侍从 / 捣乱者」的位置由玩家自己二选一，工具只在角色表里记录选了谁、不改好坏人头，也不替玩家定死；4/5 人的「随机取 2 张 + 扣置 1 张」是规则决定的发牌，由工具随机抽定。'
          ]
        }
      ],
      /* 主持词不再用视频：33 段已预合成到 audio/，播放顺序见下方 audio.sequences 与页面逻辑 */
      videos: []
    },
    {
      id: 'xiabaiwang',
      name: '瞎掰王',
      en: 'Balderdash',
      meta: '3–9 人 · 口头解释 · 每人轮流当大聪明',
      flow: ['play'],
      counts: [3, 4, 5, 6, 7, 8, 9],
      boards: [],
      /* 瞎掰王（口头解释版）规则定档：
       *   官方支持 3–9 人，人数档位只保留 3–9 人。
       *   每局 1 位大聪明（公开）+ 1 位老实人（知道答案）+ 其余瞎掰人；身份牌与题卡都是实体牌，由主持人发/收。
       *   纯主持流程：发身份牌各自私下查看 → 大聪明口头宣布难度 → 放题卡看词语 → 老实人私下看答案（计时）→ 题卡翻回 → 依次解释（大聪明可追问）→ 大聪明在桌上指认老实人 / 递质疑牌（页面只念指令，不记录人选）→ 按计分口径口头结算。
       *   开局每人 3 分；指认与质疑牌计分按难度 N（1/2/3）加减。
       *   局数 = 人数 × 每人当大聪明次数：3–4 人每人 3 次，5–7 人每人 2 次，8–9 人每人 1 次；打满进最终结算。
       *   页面只用项目现有称呼：大聪明 / 老实人 / 瞎掰人 / 质疑牌。 */
      xia: {
        officialMin: 3, officialMax: 9,
        initScore: 3,
        perHost: { 3: 3, 4: 3, 5: 2, 6: 2, 7: 2, 8: 1, 9: 1 },
        roles: { smart: '大聪明', honest: '老实人', bluffer: '瞎掰人', doubt: '质疑牌' },
        difficulties: [
          { id: 1, name: '难度 1', desc: '提供一个真实的类别提示。' },
          { id: 2, name: '难度 2', desc: '提供三个类别提示，只有一个是真的。' },
          { id: 3, name: '难度 3', desc: '没有类别提示，只能看着词语发挥。' }
        ],
        cards: [
          { id: 'xk01', term: '姆潘巴现象', answer: '热水在某些条件下比冷水更快结冰的现象，和蒸发、对流、过冷水等一起作用有关。', cat: '物理', fake: ['生物', '天文'] },
          { id: 'xk02', term: '邓巴数', answer: '一个人能维持稳定社交关系的人数上限，大约是 150 人。', cat: '社会学', fake: ['数学', '地理'] },
          { id: 'xk03', term: '林迪效应', answer: '不随时间损坏的事物，已经存在得越久，预计还能继续存在得越久。', cat: '概率与预测', fake: ['植物学', '医学'] },
          { id: 'xk04', term: '曼德拉效应', answer: '很多人共同记错同一件事，并且记忆细节高度一致的现象。', cat: '心理学', fake: ['考古学', '物理'] },
          { id: 'xk05', term: '巴纳姆效应', answer: '人们容易把一段模糊、普遍适用的人格描述，当成是在精准说自己的现象。', cat: '心理学', fake: ['统计学', '医学'] },
          { id: 'xk06', term: '红皇后假说', answer: '在共同演化中，各方都必须不停进步，才能勉强维持原来的相对位置。', cat: '生物学', fake: ['经济学', '天体物理'] },
          { id: 'xk07', term: '本福特定律', answer: '许多自然产生的数据里，首位数字是 1 的情况占大约三成，远高于其他数字。', cat: '数学', fake: ['语言学', '美术'] },
          { id: 'xk08', term: '蔡格尼克效应', answer: '人们对还没完成的事情，往往比对已经做完的事情记得更清楚。', cat: '心理学', fake: ['化学', '建筑学'] },
          { id: 'xk09', term: '沉睡效应', answer: '人们过一段时间后，容易忘记信息来源是否可信，只记住内容本身从而更容易被说服。', cat: '心理学', fake: ['农学', '天文学'] },
          { id: 'xk10', term: '旁观者效应', answer: '紧急情况下，现场旁观的人越多，每个人实际出手帮助的可能性反而越低。', cat: '社会心理学', fake: ['光学', '音乐'] },
          { id: 'xk11', term: '富兰克林效应', answer: '一个人帮过你一次之后，往往会比被你帮助的人更喜欢你。', cat: '人际关系', fake: ['力学', '植物学'] },
          { id: 'xk12', term: '锚定效应', answer: '人们做判断时容易被最先看到的那个数字或信息牽着走，后面很难摆脫。', cat: '心理学', fake: ['海洋学', '物理'] },
          { id: 'xk13', term: '黑天鹅事件', answer: '极少发生、事先难以预测，但一旦发生就会带来巨大影响的事件。', cat: '风险与概率', fake: ['动物学', '气象学'] },
          { id: 'xk14', term: '灰犀牛事件', answer: '发生概率很高、影响也很大，却因为常见而被大家忽视的风险。', cat: '风险与概率', fake: ['动物学', '地理'] },
          { id: 'xk15', term: '路西法效应', answer: '好人在特定情境和角色压力下，也可能做出令人震惊的残忍行为。', cat: '社会心理学', fake: ['宗教学', '化学'] },
          { id: 'xk16', term: '霍桑效应', answer: '当人们知道自己正在被观察或研究时，行为和工作表现会暂时发生改变。', cat: '管理学', fake: ['建筑学', '植物学'] }
        ]
      },
      videos: []
    }
  ],

  /* ===== 预合成主持词音频（页面只播本地 mp3，不联网、不调接口、不放视频） =====
   * 生成：F:\ai\zhuoyou\.tmp\w007-tts-gen.mjs，接口 POST https://tts.xtp.cc.cd/v1/audio/speech
   * 明细（文件名 / 时长 / 字数 / 停顿设置 / SSML 原文）：audio/manifest.json
   * dur 为 ffprobe 实测秒数；phase 只用于界面上分组显示。
   */
  audio: {
    dir: 'audio/',
    manifest: 'audio/manifest.json',
    voice: 'zh-CN-XiaoyanNeural',
    voiceLabel: '晓颜（专业女声）',
    speed: 0.9,
    pitch: 1,
    /* 分段脚本：say = 念出来的句子（句间插 break），tip = 界面上的「规则提醒」条（也念在段尾，写成规则句、不说教）
     * 桌上没有主持人，全部台词对全桌说，不出现「我 / 主持人 / 告诉我」这类把信息交给某个人的句子。
     * 术语按中文说明书正文对齐：领袖 / 正义方 / 邪恶方 / 王储 / 盲眼猎手 / 魔法指示物 / 护身符 / 退伍领袖标记
     * 规则依据：阿瓦隆2亚瑟传奇_规则核准_20261220.md §二、§4、§6；说明书正文 .tmp/quest/quest_zh.txt 五～七
     */
    segments: [
      { id: 'T00', phase: 'open', label: '圆桌开局', act: '准备开局', brk: 1.5,
        say: ['圆桌已就位，灯火已点亮。', '亚瑟的传说，从今夜开始。'], p: [], auto: true, tip: '' },
      { id: 'T01', phase: 'open', label: '开局确认', act: '看身份牌', brk: 3,
        say: ['请大家看自己的角色牌，记住自己的阵营，只看自己那一张。',
              '教士和亚瑟这类角色，开局就会拿到一条信息，看清后记住，不用告诉任何人。',
              '都看清之后，所有人准备闭眼，进入揭露阶段。'],
        p: [8, 5], auto: true,
        tip: '请注意，角色牌只看自己那一张，不要摊在桌上。' },

      /* ===== 获胜条件（看完身份之后、揭露之前必播；按本局人数与有没有盲眼猎手自动选段） ===== */
      { id: 'T34', phase: 'open', label: '阵营与获胜条件', act: '听双方阵营与获胜条件', brk: 0, auto: true,
        say: ['先说这一局双方的阵营。',
              '亚瑟王与圆桌骑士这一边，是忠臣、教士、公爵、侍从这些守护者；他们的阵营牌与计分标志染着湖水的蓝色。',
              '莫德雷德与他的暗影同盟这边，藏着爪牙、摩根勒菲、幻形妖、盲眼猎手；他们的阵营牌与计分标志燃着暗红的火色。',
              '正义方完成三次任务成功，正义方获胜；如果进到最终任务，最后机会里全桌同时指认，指到所有邪恶方、又没有误指任何正义方，正义方也获胜。',
              '还有一个特例：如果每一个任务的领袖都是邪恶方，无论指认结果如何，正义方直接获胜。',
              '邪恶方让三次任务失败，就进入最终任务；最终任务里说中该说的角色，或者最后机会里正义方没有指到全部邪恶方，邪恶方获胜。'],
        p: [],
        tip: '' },
      { id: 'T35', phase: 'open', label: '获胜条件 · 有猎手', act: '听猎杀规则', brk: 0, auto: true, if: 'hunter',
        say: ['本局有盲眼猎手，正义方三次成功之后不直接结束，要先过猎杀。',
              '盲眼猎手公开身份，说中两名正义方的角色，邪恶方翻盘；说错一个，正义方获胜。'],
        p: [], tip: '' },
      { id: 'T36', phase: 'open', label: '获胜条件 · 无猎手', act: '听胜负条件', brk: 0, auto: true, if: 'nohunter',
        say: ['本局没有盲眼猎手，正义方三次成功就直接获胜，没有猎杀这一步。'],
        p: [], tip: '' },
      { id: 'T37', phase: 'open', label: '获胜条件 · 4 人少一轮', act: '听 4 人局差异', brk: 0, auto: true, if: 'count4',
        say: ['本局四个人，任务少一轮：邪恶方造成两次任务失败，就进入最终任务。'],
        p: [], tip: '' },
      { id: 'T38', phase: 'open', label: '获胜条件 · 7 人以上双失败', act: '听第 4 轮双失败', brk: 0, auto: true, if: 'doubleFail',
        say: ['本局七人以上，第四个任务要出现两张失败牌才算失败，只有一张失败牌仍然算成功。'],
        p: [], tip: '' },

      { id: 'T02', phase: 'reveal', label: '闭眼握拳', act: '闭眼 · 伸拳', brk: 0, auto: true,
        say: ['所有人闭眼，并伸出拳头。'], tip: '' },
      { id: 'T03', phase: 'reveal', label: '杀手竖拇指', act: '杀手竖拇指', brk: 0, auto: true, if: 'hunter',
        say: ['请盲眼猎手竖起大拇指，好让莫德雷德的爪牙知道你在这里。'],
        tip: '请注意，盲眼猎手只举拇指，不睁眼。' },
      { id: 'T04', phase: 'reveal', label: '爪牙睁眼', act: '爪牙 / 摩根 睁眼互认', brk: 2, auto: true, if: 'count6',
        say: ['请莫德雷德的爪牙和摩根勒菲睁开眼睛，确认彼此是谁。幻形妖不参与，别跟着睁眼。'],
        tip: '' },
      { id: 'T05', phase: 'reveal', label: '爪牙闭眼', act: '爪牙闭眼', brk: 0, auto: true, if: 'count6',
        say: ['请莫德雷德的爪牙和摩根勒菲闭上眼睛。'], tip: '' },
      { id: 'T06', phase: 'reveal', label: '收回拇指', act: '收回拇指', brk: 0, auto: true, if: 'hunter6',
        say: ['盲眼猎手把大拇指收回，重新握好拳头。'], tip: '' },
      { id: 'T07', phase: 'reveal', label: '王储竖拇指', act: '王储竖拇指', brk: 0, auto: true, if: 'count45',
        say: ['请王储竖起大拇指，好让摩根勒菲待会知道你是谁。'],
        tip: '请注意，只有 4 到 5 人局有王储这一步。' },
      { id: 'T08', phase: 'reveal', label: '摩根认王储', act: '摩根认王储', brk: 3, auto: true, if: 'count45',
        say: ['请摩根勒菲睁开眼睛，确认王储是谁。'],
        tip: '请注意，王储不知道其他邪恶方是谁。' },
      { id: 'T09', phase: 'reveal', label: '王储收拇指', act: '王储收拇指', brk: 0, auto: true, if: 'count45',
        say: ['请王储把大拇指收回，重新握好拳头。'], tip: '' },
      { id: 'T10', phase: 'reveal', label: '摩根闭眼', act: '摩根闭眼', brk: 0, auto: true, if: 'count45',
        say: ['请摩根勒菲闭上眼睛。'], tip: '' },
      { id: 'T11', phase: 'reveal', label: '全体睁眼', act: '全体睁眼', brk: 2, auto: true,
        say: ['请所有人睁开眼睛。'], tip: '' },

      { id: 'T12', phase: 'quest', label: '队伍编成', act: '编队 + 放指示物', brk: 1,
        say: ['现在进入队伍编成阶段。请领袖指定本轮任务的队员，可以把自己算进去。',
              '选完队伍，还要给一名玩家放魔法指示物，也可以给自己。'],
        p: [2],
        tip: '' },
      { id: 'T13', phase: 'quest', label: '魔法指示物', act: '确认魔法指示物', brk: 1,
        say: ['被放了魔法指示物的玩家，本轮不能打失败牌。摩根勒菲可以无视这条；青年刚好相反，被放了指示物必须打失败。'],
        tip: '请注意，持有魔法指示物的玩家只能打成功牌，摩根勒菲和青年例外。' },
      { id: 'T14', phase: 'quest', label: '出牌', act: '暗中出牌', brk: 1,
        say: ['请每位队员拿一张成功牌和一张失败牌，暗中选一张，扣在自己面前。',
              '正义方默认只能打成功；邪恶方可以自由选择成功或失败。'],
        p: [3],
        tip: '' },
      { id: 'T15', phase: 'quest', label: '收牌公开', act: '收牌 · 洗牌 · 翻开', brk: 0,
        say: ['请领袖收齐任务牌，交给两名不在队伍里的玩家洗匀，再当众翻开。'],
        tip: '' },
      { id: 'T16', phase: 'quest', label: '任务判定', act: '判定任务结果', brk: 1,
        say: ['全部都是成功牌，这个任务成功；出现一张失败牌，这个任务失败。'],
        tip: '请注意，任务成功放蓝色计分标志，任务失败放红色。' },
      { id: 'T17', phase: 'quest', label: '双失败（7+第4轮）', act: '第 4 轮：双失败', brk: 0, auto: true, if: 'doubleFail',
        say: ['本次是第四次任务，需要至少两张失败牌才算失败；只有一张失败牌，任务仍然算成功。'],
        tip: '请注意，这条只用于 7 人以上局的第 4 轮。' },
      { id: 'T18', phase: 'quest', label: '记分', act: '记分', brk: 3,
        say: ['请大家一起核对任务结果，然后把计分标志放到版图上对应的任务格。'],
        tip: '请注意，每次都要当众核对比分。' },
      { id: 'T19', phase: 'quest', label: '下任领袖', act: '指定下任领袖', brk: 1,
        say: ['请领袖指定下一位领袖。不能选已经有退伍领袖标记或护身符的玩家，每位玩家只能当一次领袖。',
              '新领袖拿走领袖指示物，同时拿一个退伍领袖标记。'],
        p: [4],
        tip: '请注意，换领袖时领袖指示物和退伍领袖标记要一起交出去。' },
      { id: 'T20', phase: 'quest', label: '护身符发放', act: '发护身符', brk: 1, if: 'amulet',
        say: ['本轮结束后要放护身符。请现任领袖选一名玩家拿护身符，不能选刚指定的下任领袖，也不能选已经有护身符或退伍标记的玩家。'],
        tip: '请注意，护身符数量按人数固定：6 人 1 个，7 人 2 个，8 人以上 3 个。' },
      { id: 'T21', phase: 'quest', label: '护身符查验', act: '护身符查验', brk: 1, if: 'amulet',
        say: ['护身符持有者在下一轮开始前，秘密查验一名没拿过护身符、也没被护身符查过的玩家的阵营。',
              '被查的人挑一张忠诚牌递过去，查看结果只记在护身符卡上，查过谁在桌上划掉，不公布结果。'],
        p: [15],
        tip: '请注意，被查验过的人放褪色护身符标记，同一个人不能被查第二次。' },
      { id: 'T22', phase: 'quest', label: '下一轮', act: '进下一轮', brk: 2, auto: true,
        say: ['过渡结束。请新领袖准备下一轮的队伍，从队伍编成重新开始。'],
        tip: '请注意，换领袖之前先把本轮的标记和护身符处理完。' },

      { id: 'T23', phase: 'final', label: '正义方三胜', act: '正义方三胜', brk: 3, auto: true, if: 'win3nohunter',
        say: ['正义方已经完成三个任务。请大家一起确认结果：正义方获胜，本局结束。'],
        tip: '请注意，没有盲眼猎手时，三次成功就是终局。' },
      { id: 'T24', phase: 'final', label: '三胜后猎杀', act: '三胜 → 猎杀', brk: 3, auto: true, if: 'win3hunter',
        say: ['正义方完成三个任务。本局有盲眼猎手，按官方勘误，直接进入猎杀，不讨论，也不进行最后机会。'],
        tip: '请注意，使用盲眼猎手时，三次成功后先进行猎杀。' },
      { id: 'T25', phase: 'final', label: '进入最终任务', act: '5 分钟自由讨论', brk: 3, if: 'evil3',
        say: ['邪恶方已经造成足够多的任务失败，本局进入最终任务阶段。',
              '所有人开始五分钟自由讨论，讨论莫德雷德的爪牙是谁，时间到立刻停。'],
        p: [],
        tip: '请注意，五分钟讨论时间到点立即停止。' },
      { id: 'T26', phase: 'final', label: '猎杀问句', act: '猎杀问句', brk: 0, if: 'evil3hunter',
        say: ['盲眼猎手，如果你想跳过正义方的最后机会并展开猎杀，现在就行动吧。'],
        tip: '请注意，盲眼猎手不行动就视为放弃猎杀。' },
      { id: 'T27', phase: 'final', label: '最后机会指认', act: '同时指认两人', brk: 1, if: 'lastchance',
        say: ['请所有人做好准备。数到三的时候，每个人同时用手指向两位你认为是邪恶方的玩家。一、二、三。'],
        tip: '' },
      { id: 'T28', phase: 'final', label: '爪牙放手', act: '爪牙放手', brk: 0, if: 'lastchance',
        say: ['莫德雷德的爪牙们，请把你们的手放下。现在只有正义方还举着手。'],
        tip: '请注意，降手之后不再更改指认。' },
      { id: 'T29', phase: 'final', label: '宣布胜利方', act: '核对指认', brk: 1, if: 'lastchance',
        say: ['请大家一起核对台上的指认：所有邪恶方都被指到，而且没有指向任何正义方，正义方获胜；否则邪恶方获胜。'],
        tip: '请注意，判定条件是指认覆盖全部邪恶方，且没有指向任何正义方。' },
      { id: 'T31', phase: 'hunt', label: '发动猎杀', act: '猎杀：说两名角色', brk: 1, if: 'hunt',
        say: ['盲眼猎手公开身份，现在说出两位正义方玩家的角色。',
              '本局有教士，教士必须是其中之一；公爵、学徒都按忠臣算。'],
        p: [2],
        tip: '请注意，猎杀要说角色名，不是说座位号。' },
      { id: 'T32', phase: 'hunt', label: '猎杀判定', act: '猎杀判定', brk: 3, if: 'hunt',
        say: ['两位都说对，邪恶方获胜；只要错一个，正义方获胜。猎杀结束后不再进行最后机会。'],
        tip: '请注意，猎杀期间只有盲眼猎手可以说话。' },
      { id: 'T33', phase: 'end', label: '收场', act: '收场', brk: 1.5, auto: true,
        say: ['圆桌的迷雾散去，圣剑与传说见证今夜的选择。', '愿下一次集结，仍有人记得这段故事。'], p: [], tip: '' },

      /* ===== 瞎掰王（两种口吻 × 多轮：X??T = 教学版，X??B = 播报版；翻题卡 X02E 两版共用）
       * hostAct = 页面「主持人要做」提示语；身份牌、答案、题卡都在实体桌上，屏幕不放牌面与答案。
       * 自动推进（2026-12-26）：X01 播完停 8 秒（大聪明口头定难度 + 换新题卡看词）→ X02 播完 1.5 秒进看答案计时
       * → 计时到 0 自动 X02E → X02E 播完 1.5 秒自动 X03；X03 播完自动进指认与质疑牌指令页。 ===== */
      { id: 'X01T', phase: 'xia', label: '身份确认 · 教学', act: '发身份牌 · 私下查看', brk: 2, kind: 'teach', auto: 8,
        say: ['请每个人确认自己的身份。大聪明请亮明身份，你是这一轮唯一负责判断的人。',
              '其余玩家中，有一位老实人，他知道正确答案；剩下的，都是瞎掰人。',
              '看清身份后，不要向任何人透露。'],
        p: [12, 4],
        tip: '请注意，身份牌只看自己那一张。',
        hostAct: '请把身份牌发下，各自私下查看后扣好；大聪明公开身份，其余人身份保密。' },
      { id: 'X01B', phase: 'xia', label: '身份确认 · 播报', act: '发身份牌 · 私下查看', brk: 0, kind: 'brief', auto: 8,
        say: ['请看自己的身份牌：大聪明亮明身份，老实人待会看答案，其余人负责编。',
              '看完不要说出来。'],
        p: [10],
        tip: '',
        hostAct: '请把身份牌发下，各自私下查看后扣好；大聪明公开身份，其余人身份保密。' },
      { id: 'X02T', phase: 'xia', label: '老实人看答案 · 教学', act: '老实人看答案', brk: 2, kind: 'teach', auto: true,
        say: ['现在请所有人闭眼。老实人，请睁开眼睛，查看题目背后的正确答案。记住它，然后闭眼。',
              '其他人保持闭眼，不要偷看。'],
        p: [0],
        tip: '请注意，只有老实人睁眼，答案不要念出来。',
        hostAct: '请把答案给老实人看一眼，看完收回；其他玩家保持闭眼。' },
      { id: 'X02B', phase: 'xia', label: '老实人看答案 · 播报', act: '老实人看答案', brk: 0, kind: 'brief', auto: true,
        say: ['所有人闭眼，老实人看答案。'],
        p: [],
        tip: '',
        hostAct: '请把答案给老实人看一眼，看完收回；其他玩家保持闭眼。' },
      /* 翻回题卡：教学与播报两版共用，播在倒计时结束、发言开始之前；播完 1.5 秒自动进 X03 */
      { id: 'X02E', phase: 'xia', label: '题卡翻回', act: '把题卡翻回去', brk: 0, auto: true,
        say: ['看完答案，请把题卡翻回去，正面朝上放回桌上。'],
        p: [], tip: '',
        hostAct: '请让老实人把题卡翻回正面放回桌上，确认答案已盖住。' },
      { id: 'X03T', phase: 'xtalk', label: '发言阶段 · 教学', act: '依次发言', brk: 2, kind: 'teach',
        say: ['所有人睁眼。现在进入发言阶段。请每位玩家依次描述这个词的含义。',
              '老实人，如实说出你看到的答案。瞎掰人，编一个听起来足够合理的解释。',
              '大聪明，听清楚每个人的说法，你可以提问，也可以使用你手里的质疑牌。'],
        p: [0, 0],
        tip: '请注意，瞎掰人的解释要像真的，不要太短。',
        hostAct: '按顺序请每位玩家解释词语；大聪明可以随时追问，需要时把质疑牌给一位玩家（最多一人）。' },
      { id: 'X03B', phase: 'xtalk', label: '发言阶段 · 播报', act: '依次发言', brk: 0, kind: 'brief',
        say: ['所有人睁眼，依次发言：老实人说真答案，其他人编一个。',
              '大聪明开始判断。'],
        p: [], tip: '',
        hostAct: '按顺序请每位玩家解释词语；大聪明可以随时追问，需要时把质疑牌给一位玩家（最多一人）。' },

      /* ===== 看答案倒计时（剩 5 秒开始念 5、4、3、2、1） ===== */
      { id: 'C5', phase: 'count', label: '五', act: '读秒', brk: 0, say: ['五'], tip: '' },
      { id: 'C4', phase: 'count', label: '四', act: '读秒', brk: 0, say: ['四'], tip: '' },
      { id: 'C3', phase: 'count', label: '三', act: '读秒', brk: 0, say: ['三'], tip: '' },
      { id: 'C2', phase: 'count', label: '二', act: '读秒', brk: 0, say: ['二'], tip: '' },
      { id: 'C1', phase: 'count', label: '一', act: '读秒', brk: 0, say: ['一'], tip: '' }
    ],
    /* 停顿（v5）：逐句停，只在玩家真要动手的地方停 —— p[i] = 第 i 句播完后的静默秒数，缺省 0 = 直接连读。
     * 段落收尾不自动往下走：一段播完就停在「下一步」，等人点（只有开场 T00 → T01 用 auto 秒自动衔接）。
     * brk 字段只作历史备注，生成脚本不再用它插 <break>。
     */
    phaseLabels: { open: '开局', reveal: '揭露', quest: '队伍与任务', final: '终局', hunt: '猎杀', end: '收场', xia: '瞎掰王', xtalk: '瞎掰王 · 发言', count: '倒数' },
    /* 瞎掰王口吻：新手＝全程教学 / 普通＝首轮教学、第 2 轮起播报 / 老手＝全程播报 */
    xiaModes: [
      { id: 'newbie', name: '新手', desc: '全程教学模式' },
      { id: 'normal', name: '普通', desc: '只有第 1 段教学' },
      { id: 'veteran', name: '老手', desc: '无教学全程播报模式' }
    ],
    /* 瞎掰王：看答案倒计时三档，默认 20 秒 */
    countdown: { choices: [10, 20, 30], def: 20 },
    /* ===== 分阶段背景音乐（BGM） =====
     * 真实曲目已就位：bgm/1-1.mp3（193.654s / 190.9kbps / 48kHz 立体声）、bgm/2-1.mp3（90.044s / 320kbps / 44.1kHz 立体声）。
     * 分工按用户口径：1-1 用于「开局一直到中期」（开场、闭眼揭露、任务循环、瞎掰王）；
     *                2-1 用于「后期」（终局、猎杀、收场）。
     * 换曲：同名文件覆盖 bgm/1-1.mp3 或 bgm/2-1.mp3 即生效，不用改代码。
     */
    bgm: {
      enabled: true,
      dir: 'bgm/',
      note: 'BGM：1-1.mp3 用于开局到中期（开场 / 闭眼 / 任务循环），2-1.mp3 用于后期（终局 / 猎杀 / 收场）；换同名文件即生效。',
      slots: {
        track1: {
          file: '1-1.mp3',
          short: '1-1',
          label: '1-1 · 开局到中期（开场 / 闭眼 / 任务循环）',
          placeholder: false
        },
        track2: {
          file: '2-1.mp3',
          short: '2-1',
          label: '2-1 · 后期（终局 / 猎杀 / 收场）',
          placeholder: false
        },
        track3: {
          file: 'xbw1.mp3',
          short: 'xbw1',
          label: 'xbw1 · 瞎掰王：身份确认 / 闭眼 / 看答案',
          placeholder: false
        },
        track4: {
          file: 'xbw2.mp3',
          short: 'xbw2',
          label: 'xbw2 · 瞎掰王：发言阶段',
          placeholder: false
        }
      },
      slotsByPhase: { open: 'track1', reveal: 'track1', quest: 'track1', final: 'track2', hunt: 'track2', end: 'track2', xia: 'track3', count: 'track3', xtalk: 'track4' },
      /* 音量口径（用户令）：闭眼阶段 BGM 不得超过播报人声，以人声为上限。
       * 人声 = <audio id="au"> 的 volume 1.00（页面从头到尾不压人声）；
       * BGM 基础音量按阶段取：开场/闭眼 0.75（= 人声的 75%），任务循环 0.35（= 人声 35%），后期 0.65，猎杀 0.50，收场 0.55，瞎掰王 0.35，读秒 0.25。
       * 有人声在播时再乘 duck 系数（人声 0.25 / 玩家动手 0.85 / 讨论与判分 0.60），所以人声响起时 BGM 实际只有 ~0.075–0.19。
       */
      voice: { el: 'au', volume: 1.00, note: '人声不降；BGM 任何阶段都 ≤ 0.75 × 人声' },
      gain: { open: 0.75, reveal: 0.75, quest: 0.35, final: 0.65, hunt: 0.50, end: 0.55, xia: 0.35, count: 0.25 },
      duck: { factor: 0.25, talkFactor: 0.60, actionFactor: 0.85 },
      crossfadeMs: 2500,
      rampMs: 900
    },
    /* 护身符发放轮次（6 人起才发；第二轮之后开始，按人数决定发几个） */
    amuletRounds: { 6: [2], 7: [2, 3], 8: [2, 3, 4], 9: [2, 3, 4], 10: [2, 3, 4] }
  }
};
