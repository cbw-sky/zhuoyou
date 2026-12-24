/* W-007 主持台 · 流程定档（阿瓦隆 + 瞎掰王，自动生成，勿手改；生成脚本 F:\ai\zhuoyou\.tmp\w007-gen-flowspec.js）
 * 依据只用项目内已核资料：规则核准、角色配置对照表、quest_zh.txt、host-podium-data.js、audio/lines.js。
 * 未记录条目见 unrecorded；对账脚本 F:\ai\zhuoyou\.tmp\w007-flow-reconcile.js。 */
window.HOST_PODIUM_FLOW_SPEC = {
 "meta": {
  "positioning": "它是线下桌游的辅助台，不是电子棋盘。玩家围桌玩实体牌；屏幕只做三件事——按流程提醒下一步动作、播报主持该说的话、记录并播报公开结果（第几轮、谁当队长、任务成败、比分、终局）。它看不到桌上的牌，也不知道谁手上是什么，不替玩家发牌、选牌、算牌，不把私密信息上屏。任何设计决定与这段冲突，以这段为准。",
  "title": "W-007 主持台 · 流程定档（阿瓦隆 + 瞎掰王）",
  "version": "2026-12-24-v2",
  "gameId": "quest",
  "gameName": "阿瓦隆2 · 亚瑟传奇",
  "sources": [
   "F:\\ai\\zhuoyou\\阿瓦隆2亚瑟传奇_规则核准_20261220.md",
   "F:\\ai\\zhuoyou\\阿瓦隆2亚瑟传奇_角色配置对照表_20261220.md",
   "F:\\ai\\zhuoyou\\.tmp\\quest\\quest_zh.txt",
   "F:\\ai\\zhuoyou\\widgets\\w-007-host-podium\\data\\host-podium-data.js",
   "F:\\ai\\zhuoyou\\widgets\\w-007-host-podium\\audio\\lines.js"
  ],
  "publicPrivateRule": {
   "public": "T34「阵营与获胜条件」只讲两大阵营的公开归类与卡牌/计分标志颜色，不点名任何玩家，可当众播报；计分标志蓝/红为公开信息（说明书 254–255 行）",
   "private": "各人角色牌全程不可展露、不可讨论牌面（说明书 38 行）；发牌后秘密查看自身角色与阵营、不可向他人透露（78–79 行）；教士/亚瑟/坏人互认等私有信息只在规则指定阶段由本人知晓（规则核准 §3.1）",
   "rewriteNote": "L008/L009 已按故事口吻重写并重配音频，仍只讲公开规则、不点名玩家",
   "screenRules": [
    "默认（有主持）：屏幕不提供任何翻牌入口，只显示文字提示「请各自查看手中的身份牌，不要给旁人看」",
    "无主持自助：单独入口、默认关闭、逐人单张、看完立即盖回、不能连续翻看多人",
    "扣置牌：屏幕只记录「已由盲眼猎手私下查看」，不显示牌面角色",
    "角色/阵营提示台词只讲公开规则归类与颜色，不点名玩家、不要求亮牌"
   ]
  },
  "bottomLines": {
   "physicalPrivateInfo": "线下桌游的物理私有信息（身份牌、手牌、牌堆内容）不得在共屏展示或提供翻看入口；屏幕只呈现公开信息、主持口令与流程指引。需要玩家知晓的私密内容，只以文字提示玩家查看自己手中的实体牌。",
   "reminderOnly": "台词一律提醒式（该发牌、该看自己那张、该投票、该提人、这轮成功/失败、现在第几轮、谁当队长）；不描述屏幕上的牌面，不让玩家按屏幕显示的牌去拿；页面不假设能读到实体牌内容，身份/手牌判断由主持口头报入、屏幕只记录；定档不出现「看屏幕上的牌再操作」的写法。",
   "selfServiceException": "仅「无主持自助看牌」单独入口（配置页开关，默认关闭）例外：按 P1→P2… 顺序逐人查看本人一张，看完立即点「盖回」，已盖回不能再翻，不能连续翻看多人；扣置牌屏幕不公开牌面。"
  }
 },
 "counts": [
  4,
  5,
  6,
  7,
  8,
  9,
  10
 ],
 "identities": {
  "standard": {
   "name": "标准版",
   "verified": true,
   "source": "F:\\ai\\zhuoyou\\阿瓦隆2亚瑟传奇_角色配置对照表_20261220.md 表A（[PDF] 第3页 / [核准] 一、三源一致）",
   "byCount": {
    "4": {
     "good": 2,
     "evil": 2,
     "unknown": 0,
     "roles": {
      "loyal-servant": 2,
      "morgan": 1,
      "scion": 1
     }
    },
    "5": {
     "good": 3,
     "evil": 2,
     "unknown": 0,
     "roles": {
      "loyal-servant": 3,
      "morgan": 1,
      "scion": 1
     }
    },
    "6": {
     "good": 3,
     "evil": 3,
     "unknown": 0,
     "roles": {
      "loyal-servant": 3,
      "minion": 1,
      "morgan": 1,
      "changeling": 1
     }
    },
    "7": {
     "good": 4,
     "evil": 3,
     "unknown": 0,
     "roles": {
      "loyal-servant": 3,
      "duke": 1,
      "minion": 1,
      "morgan": 1,
      "changeling": 1
     }
    },
    "8": {
     "good": 5,
     "evil": 3,
     "unknown": 0,
     "roles": {
      "loyal-servant": 4,
      "duke": 1,
      "minion": 1,
      "morgan": 1,
      "changeling": 1
     }
    },
    "9": {
     "good": 6,
     "evil": 3,
     "unknown": 0,
     "roles": {
      "loyal-servant": 4,
      "duke": 1,
      "archduke": 1,
      "minion": 1,
      "morgan": 1,
      "changeling": 1
     }
    },
    "10": {
     "good": 6,
     "evil": 4,
     "unknown": 0,
     "roles": {
      "loyal-servant": 4,
      "duke": 1,
      "archduke": 1,
      "minion": 2,
      "morgan": 1,
      "changeling": 1
     }
    }
   }
  },
  "recommended": {
   "name": "官方推荐",
   "verified": true,
   "source": "F:\\ai\\zhuoyou\\阿瓦隆2亚瑟传奇_角色配置对照表_20261220.md 表C 后「PDF 第8页建议可选配置表」（[Avalong] recommended 逐格相同）",
   "byCount": {
    "4": {
     "good": 2,
     "evil": 2,
     "unknown": 0,
     "roles": {
      "loyal-servant": 2,
      "morgan": 1,
      "blind-hunter": 1
     }
    },
    "5": {
     "good": 3,
     "evil": 2,
     "unknown": 0,
     "roles": {
      "loyal-servant": 3,
      "morgan": 1,
      "blind-hunter": 1
     }
    },
    "6": {
     "good": 3,
     "evil": 3,
     "unknown": 0,
     "roles": {
      "cleric": 1,
      "duke": 1,
      "youth": 1,
      "minion": 1,
      "morgan": 1,
      "blind-hunter": 1
     }
    },
    "7": {
     "good": 4,
     "evil": 3,
     "unknown": 0,
     "roles": {
      "cleric": 1,
      "duke": 1,
      "youth": 1,
      "troublemaker": 1,
      "minion": 1,
      "morgan": 1,
      "blind-hunter": 1
     }
    },
    "8": {
     "good": 5,
     "evil": 3,
     "unknown": 0,
     "roles": {
      "loyal-servant": 1,
      "cleric": 1,
      "duke": 1,
      "youth": 1,
      "troublemaker": 1,
      "minion": 1,
      "morgan": 1,
      "blind-hunter": 1
     }
    },
    "9": {
     "good": 6,
     "evil": 3,
     "unknown": 0,
     "roles": {
      "loyal-servant": 1,
      "cleric": 1,
      "duke": 1,
      "youth": 1,
      "troublemaker": 1,
      "archduke": 1,
      "minion": 1,
      "morgan": 1,
      "blind-hunter": 1
     }
    },
    "10": {
     "good": 6,
     "evil": 4,
     "unknown": 0,
     "roles": {
      "loyal-servant": 1,
      "cleric": 1,
      "duke": 1,
      "youth": 1,
      "troublemaker": 1,
      "archduke": 1,
      "minion": 2,
      "morgan": 1,
      "blind-hunter": 1
     }
    }
   }
  },
  "directors-cut": {
   "name": "导演剪辑版",
   "verified": false,
   "source": "未记录：F:\\ai\\zhuoyou\\阿瓦隆2亚瑟传奇_规则核准_20261220.md 八.2 明确「导演剪辑版公开资料没有完整文本」，下表只记录工具现有配置，待实物说明书核对",
   "byCount": {
    "4": {
     "good": 0,
     "evil": 2,
     "unknown": 0,
     "roles": {
      "morgan": 1,
      "blind-hunter": 1
     }
    },
    "5": {
     "good": 0,
     "evil": 3,
     "unknown": 0,
     "roles": {
      "minion": 1,
      "morgan": 1,
      "blind-hunter": 1
     }
    },
    "6": {
     "good": 2,
     "evil": 3,
     "unknown": 0,
     "roles": {
      "cleric": 1,
      "duke": 1,
      "minion": 1,
      "morgan": 1,
      "blind-hunter": 1
     }
    },
    "7": {
     "good": 2,
     "evil": 4,
     "unknown": 0,
     "roles": {
      "cleric": 1,
      "duke": 1,
      "minion": 2,
      "morgan": 1,
      "blind-hunter": 1
     }
    },
    "8": {
     "good": 3,
     "evil": 4,
     "unknown": 0,
     "roles": {
      "loyal-servant": 1,
      "cleric": 1,
      "duke": 1,
      "minion": 2,
      "morgan": 1,
      "blind-hunter": 1
     }
    },
    "9": {
     "good": 3,
     "evil": 5,
     "unknown": 0,
     "roles": {
      "loyal-servant": 1,
      "cleric": 1,
      "archduke": 1,
      "minion": 3,
      "morgan": 1,
      "blind-hunter": 1
     }
    },
    "10": {
     "good": 4,
     "evil": 5,
     "unknown": 0,
     "roles": {
      "loyal-servant": 1,
      "cleric": 1,
      "duke": 1,
      "archduke": 1,
      "minion": 3,
      "morgan": 1,
      "blind-hunter": 1
     }
    }
   }
  }
 },
 "roundRules": {
  "source": "角色配置对照表 表A/表B + 规则核准 二、§4 + 说明书正文；护身符发放轮取自 data.audio.amuletRounds（与规则核准 §2.8 一致）",
  "byCount": {
   "4": {
    "goodWinNeed": 3,
    "evilFailNeed": 2,
    "doubleFailRound": null,
    "amuletRounds": [],
    "teamSizes": [
     2,
     3,
     "3或2",
     "2或3"
    ],
    "maxRounds": 4
   },
   "5": {
    "goodWinNeed": 3,
    "evilFailNeed": 3,
    "doubleFailRound": null,
    "amuletRounds": [],
    "teamSizes": [
     2,
     3,
     2,
     4,
     3
    ],
    "maxRounds": 5
   },
   "6": {
    "goodWinNeed": 3,
    "evilFailNeed": 3,
    "doubleFailRound": null,
    "amuletRounds": [
     2
    ],
    "teamSizes": [
     2,
     3,
     4,
     3,
     4
    ],
    "maxRounds": 5
   },
   "7": {
    "goodWinNeed": 3,
    "evilFailNeed": 3,
    "doubleFailRound": 4,
    "amuletRounds": [
     2,
     3
    ],
    "teamSizes": [
     2,
     3,
     3,
     4,
     4
    ],
    "maxRounds": 5
   },
   "8": {
    "goodWinNeed": 3,
    "evilFailNeed": 3,
    "doubleFailRound": 4,
    "amuletRounds": [
     2,
     3,
     4
    ],
    "teamSizes": [
     3,
     4,
     4,
     5,
     5
    ],
    "maxRounds": 5
   },
   "9": {
    "goodWinNeed": 3,
    "evilFailNeed": 3,
    "doubleFailRound": 4,
    "amuletRounds": [
     2,
     3,
     4
    ],
    "teamSizes": [
     3,
     4,
     4,
     5,
     5
    ],
    "maxRounds": 5
   },
   "10": {
    "goodWinNeed": 3,
    "evilFailNeed": 3,
    "doubleFailRound": 4,
    "amuletRounds": [
     2,
     3,
     4
    ],
    "teamSizes": [
     3,
     4,
     4,
     5,
     5
    ],
    "maxRounds": 5
   }
  },
  "questLoop": [
   "T12",
   "T13",
   "T14",
   "T15",
   "T16",
   "（若 doubleFail 则插 T17）",
   "T18",
   "（judge 判定：任务成功/任务失败）",
   "T19",
   "（若 amuletRound 则 T20→T21）",
   "T22",
   "→ 下一轮 T12"
  ],
  "maxRoundsNote": "规则：每人最多当 1 次队长（拿退伍领袖标记后不能再当），一台最多 5 轮；4 人局两面版图为 2-3-3-2 或 2-3-2-3（4 轮）"
 },
 "flows": {
  "next": {
   "T00": "T01",
   "T01": "T34",
   "T34": "hunter && !dc ? T35 : (dc ? victoryTail : (hunter ? T35 : T36))",
   "T35": "victoryTail",
   "T36": "victoryTail",
   "T37": "count>=7 ? T38 : T02",
   "T38": "T02",
   "T11": "T12",
   "T12": "T13",
   "T13": "T14",
   "T14": "T15",
   "T15": "T16",
   "T16": "doubleFail ? T17 : T18",
   "T17": "T18",
   "T18": "judge",
   "T19": "amuletRound ? T20 : T22",
   "T20": "T21",
   "T21": "T22",
   "T22": "T12",
   "T23": "T33",
   "T24": "T31",
   "T25": "hunter ? T26 : T27",
   "T26": "hunt",
   "T27": "T28",
   "T28": "T29",
   "T29": "T33",
   "T31": "T32",
   "T32": "T33",
   "T33": "end"
  },
  "reveal": {
   "standard": {
    "4|nohunter": [
     "T02",
     "T07",
     "T08",
     "T09",
     "T10",
     "T11"
    ],
    "4|hunter": [
     "T02",
     "T07",
     "T08",
     "T09",
     "T10",
     "T11"
    ],
    "5|nohunter": [
     "T02",
     "T07",
     "T08",
     "T09",
     "T10",
     "T11"
    ],
    "5|hunter": [
     "T02",
     "T07",
     "T08",
     "T09",
     "T10",
     "T11"
    ],
    "6|nohunter": [
     "T02",
     "T04",
     "T05",
     "T11"
    ],
    "6|hunter": [
     "T02",
     "T03",
     "T04",
     "T05",
     "T06",
     "T11"
    ],
    "7|nohunter": [
     "T02",
     "T04",
     "T05",
     "T11"
    ],
    "7|hunter": [
     "T02",
     "T03",
     "T04",
     "T05",
     "T06",
     "T11"
    ],
    "8|nohunter": [
     "T02",
     "T04",
     "T05",
     "T11"
    ],
    "8|hunter": [
     "T02",
     "T03",
     "T04",
     "T05",
     "T06",
     "T11"
    ],
    "9|nohunter": [
     "T02",
     "T04",
     "T05",
     "T11"
    ],
    "9|hunter": [
     "T02",
     "T03",
     "T04",
     "T05",
     "T06",
     "T11"
    ],
    "10|nohunter": [
     "T02",
     "T04",
     "T05",
     "T11"
    ],
    "10|hunter": [
     "T02",
     "T03",
     "T04",
     "T05",
     "T06",
     "T11"
    ]
   },
   "directors-cut": {
    "note": "未记录规则依据，下表为工具现配置",
    "variants": {
     "4|hunter": [
      "T02",
      "T03",
      "T04",
      "T05",
      "T06",
      "T11"
     ],
     "5|hunter": [
      "T02",
      "T03",
      "T04",
      "T05",
      "T06",
      "T11"
     ],
     "6|hunter": [
      "T02",
      "T04",
      "T05",
      "T11"
     ],
     "7|hunter": [
      "T02",
      "T04",
      "T05",
      "T11"
     ],
     "8|hunter": [
      "T02",
      "T04",
      "T05",
      "T11"
     ],
     "9|hunter": [
      "T02",
      "T04",
      "T05",
      "T11"
     ],
     "10|hunter": [
      "T02",
      "T04",
      "T05",
      "T11"
     ]
    }
   }
  },
  "victoryTail": {
   "standard": "count===4 → T37；count>=7 → T38；否则 → T02",
   "directors-cut": "T02（未记录规则依据，工具现配置）"
  },
  "questByCountRound": {
   "4": {
    "1": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T18",
     "JUDGE",
     "T19",
     "T22"
    ],
    "2": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T18",
     "JUDGE",
     "T19",
     "T22"
    ],
    "3": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T18",
     "JUDGE",
     "T19",
     "T22"
    ],
    "4": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T18",
     "JUDGE",
     "T19",
     "T22"
    ]
   },
   "5": {
    "1": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T18",
     "JUDGE",
     "T19",
     "T22"
    ],
    "2": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T18",
     "JUDGE",
     "T19",
     "T22"
    ],
    "3": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T18",
     "JUDGE",
     "T19",
     "T22"
    ],
    "4": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T18",
     "JUDGE",
     "T19",
     "T22"
    ],
    "5": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T18",
     "JUDGE",
     "T19",
     "T22"
    ]
   },
   "6": {
    "1": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T18",
     "JUDGE",
     "T19",
     "T22"
    ],
    "2": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T18",
     "JUDGE",
     "T19",
     "T20",
     "T21",
     "T22"
    ],
    "3": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T18",
     "JUDGE",
     "T19",
     "T22"
    ],
    "4": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T18",
     "JUDGE",
     "T19",
     "T22"
    ],
    "5": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T18",
     "JUDGE",
     "T19",
     "T22"
    ]
   },
   "7": {
    "1": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T18",
     "JUDGE",
     "T19",
     "T22"
    ],
    "2": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T18",
     "JUDGE",
     "T19",
     "T20",
     "T21",
     "T22"
    ],
    "3": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T18",
     "JUDGE",
     "T19",
     "T20",
     "T21",
     "T22"
    ],
    "4": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T17",
     "T18",
     "JUDGE",
     "T19",
     "T22"
    ],
    "5": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T18",
     "JUDGE",
     "T19",
     "T22"
    ]
   },
   "8": {
    "1": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T18",
     "JUDGE",
     "T19",
     "T22"
    ],
    "2": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T18",
     "JUDGE",
     "T19",
     "T20",
     "T21",
     "T22"
    ],
    "3": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T18",
     "JUDGE",
     "T19",
     "T20",
     "T21",
     "T22"
    ],
    "4": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T17",
     "T18",
     "JUDGE",
     "T19",
     "T20",
     "T21",
     "T22"
    ],
    "5": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T18",
     "JUDGE",
     "T19",
     "T22"
    ]
   },
   "9": {
    "1": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T18",
     "JUDGE",
     "T19",
     "T22"
    ],
    "2": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T18",
     "JUDGE",
     "T19",
     "T20",
     "T21",
     "T22"
    ],
    "3": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T18",
     "JUDGE",
     "T19",
     "T20",
     "T21",
     "T22"
    ],
    "4": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T17",
     "T18",
     "JUDGE",
     "T19",
     "T20",
     "T21",
     "T22"
    ],
    "5": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T18",
     "JUDGE",
     "T19",
     "T22"
    ]
   },
   "10": {
    "1": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T18",
     "JUDGE",
     "T19",
     "T22"
    ],
    "2": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T18",
     "JUDGE",
     "T19",
     "T20",
     "T21",
     "T22"
    ],
    "3": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T18",
     "JUDGE",
     "T19",
     "T20",
     "T21",
     "T22"
    ],
    "4": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T17",
     "T18",
     "JUDGE",
     "T19",
     "T20",
     "T21",
     "T22"
    ],
    "5": [
     "T12",
     "T13",
     "T14",
     "T15",
     "T16",
     "T18",
     "JUDGE",
     "T19",
     "T22"
    ]
   }
  },
  "endConditions": {
   "goodWinNeed": 3,
   "evilFailNeed": {
    "4": 2,
    "default": 3
   },
   "goodWin3": "hunter && !dc ? T24（三胜后猎杀） : T23（正义方三胜）",
   "evilReachMax": "T25（进入最终任务；再走 T26/T27→T29 或 T31→T32 判最终赢家）",
   "notEnd": "未达 3 胜且未达失败阈值 → T19 继续下一段过渡",
   "doubleFail": {
    "standard": "count>=7 && round===4",
    "directors-cut": "count>=8 && round===4（未记录规则依据，工具现配置；屏幕另在 8 人以上第 3/4 轮提示双失败）"
   },
   "huntAfterWin": "hunter && !dc"
  },
  "winnerRules": {
   "autoGood": "三次任务成功且无猎杀（huntAfterWin=false）→ afterJudge 记 winner=good / winHow=三次任务成功 → T23 → T33 显示本局结果",
   "hunt": "T32 猎杀判定：播报后出「两位都说对→邪恶方获胜」「说错一个→正义方获胜」按钮，主持人口头报入后点选 → T33",
   "lastChance": "T29 宣布胜利方：播报后出「指到全部邪恶方且没误指→正义方获胜」「否则→邪恶方获胜」按钮，主持人口头报入后点选 → T33",
   "noCheat": "屏幕不替玩家算赢家，赢家由主持人口头报入后点按钮记录；T33 收场顶部显示「本局结果：正义方/邪恶方获胜（胜因）」"
  }
 },
 "identityHold": {
  "scope": "阿瓦隆「看身份」T01 开局确认（看身份牌）+「身份确认」揭露阶段 T02–T11（按本局实际出现的段生效）",
  "segments": [
   "T01",
   "T02",
   "T03",
   "T04",
   "T05",
   "T06",
   "T07",
   "T08",
   "T09",
   "T10",
   "T11"
  ],
  "trigger": "最后一句（含规则提醒）音频 ended 后由 finishSegment 调 setGap 开始计；播报放完前不计时、不跳走、不与音频抢",
  "baseSec": 3.5,
  "oldBaseSec": 1.5,
  "addedBaseSec": 2,
  "perExtraPlayerSec": 0.5,
  "minCount": 4,
  "byCount": {
   "4": 3.5,
   "5": 4,
   "6": 4.5,
   "7": 5,
   "8": 5.5,
   "9": 6,
   "10": 6.5
  },
  "nonIdentityHold": "其余自动段仍为 ended+1.5s（无播报按字数 4 字/秒、最低 8s）"
 },
 "segments": {
  "T00": {
   "phase": "open",
   "label": "圆桌开局",
   "act": "准备开局",
   "condition": null,
   "auto": true,
   "identityHold": false,
   "holdRule": "ended+1.5s",
   "p": [],
   "lines": [
    {
     "id": "L001",
     "text": "圆桌已就位，灯火已点亮。",
     "file": "L001.mp3",
     "duration": 3.432,
     "pauseAfter": 0
    },
    {
     "id": "L002",
     "text": "亚瑟的传说，从今夜开始。",
     "file": "L002.mp3",
     "duration": 3.672,
     "pauseAfter": 0
    }
   ],
   "tip": null
  },
  "T01": {
   "phase": "open",
   "label": "开局确认",
   "act": "看身份牌",
   "condition": null,
   "auto": true,
   "identityHold": true,
   "holdRule": "身份阶段：最后一句（含规则提醒）音频 ended 后开始计；基础 1.5s+2s=3.5s，再按人数每多 1 人 +0.5s（4人 3.5s / 5人 4s / 6人 4.5s / 7人 5s / 8人 5.5s / 9人 6s / 10人 6.5s）",
   "p": [
    8,
    5
   ],
   "lines": [
    {
     "id": "L003",
     "text": "请大家看自己的角色牌，记住自己的阵营，只看自己那一张。",
     "file": "L003.mp3",
     "duration": 6.384,
     "pauseAfter": 8
    },
    {
     "id": "L004",
     "text": "教士和亚瑟这类角色，开局就会拿到一条信息，看清后记住，不用告诉任何人。",
     "file": "L004.mp3",
     "duration": 8.424,
     "pauseAfter": 5
    },
    {
     "id": "L005",
     "text": "都看清之后，所有人准备闭眼，进入揭露阶段。",
     "file": "L005.mp3",
     "duration": 5.28,
     "pauseAfter": 0
    }
   ],
   "tip": {
    "id": "L006",
    "text": "请注意，角色牌只看自己那一张，不要摊在桌上。",
    "file": "L006.mp3",
    "duration": 5.592,
    "playWhen": "教学口吻（teachNow()）且非导演剪辑版 T23"
   }
  },
  "T34": {
   "phase": "open",
   "label": "阵营与获胜条件",
   "act": "听双方阵营与获胜条件",
   "condition": null,
   "auto": true,
   "identityHold": false,
   "holdRule": "ended+1.5s",
   "p": [],
   "lines": [
    {
     "id": "L007",
     "text": "先说这一局双方的阵营。",
     "file": "L007.mp3",
     "duration": 3.12,
     "pauseAfter": 0
    },
    {
     "id": "L008",
     "text": "亚瑟王与圆桌骑士这一边，是忠臣、教士、公爵、侍从这些守护者；他们的阵营牌与计分标志染着湖水的蓝色。",
     "file": "L008.mp3",
     "duration": 11.832,
     "pauseAfter": 0
    },
    {
     "id": "L009",
     "text": "莫德雷德与他的暗影同盟这边，藏着爪牙、摩根勒菲、幻形妖、盲眼猎手；他们的阵营牌与计分标志燃着暗红的火色。",
     "file": "L009.mp3",
     "duration": 12.72,
     "pauseAfter": 0
    },
    {
     "id": "L010",
     "text": "正义方完成三次任务成功，正义方获胜；如果进到最终任务，最后机会里全桌同时指认，指到所有邪恶方、又没有误指任何正义方，正义方也获胜。",
     "file": "L010.mp3",
     "duration": 14.904,
     "pauseAfter": 0
    },
    {
     "id": "L011",
     "text": "还有一个特例：如果每一个任务的领袖都是邪恶方，无论指认结果如何，正义方直接获胜。",
     "file": "L011.mp3",
     "duration": 9.072,
     "pauseAfter": 0
    },
    {
     "id": "L012",
     "text": "邪恶方让三次任务失败，就进入最终任务；最终任务里说中该说的角色，或者最后机会里正义方没有指到全部邪恶方，邪恶方获胜。",
     "file": "L012.mp3",
     "duration": 13.32,
     "pauseAfter": 0
    }
   ],
   "tip": null
  },
  "T35": {
   "phase": "open",
   "label": "获胜条件 · 有猎手",
   "act": "听猎杀规则",
   "condition": "hunter",
   "auto": true,
   "identityHold": false,
   "holdRule": "ended+1.5s",
   "p": [],
   "lines": [
    {
     "id": "L013",
     "text": "本局有盲眼猎手，正义方三次成功之后不直接结束，要先过猎杀。",
     "file": "L013.mp3",
     "duration": 7.656,
     "pauseAfter": 0
    },
    {
     "id": "L014",
     "text": "盲眼猎手公开身份，说中两名正义方的角色，邪恶方翻盘；说错一个，正义方获胜。",
     "file": "L014.mp3",
     "duration": 9.048,
     "pauseAfter": 0
    }
   ],
   "tip": null
  },
  "T36": {
   "phase": "open",
   "label": "获胜条件 · 无猎手",
   "act": "听胜负条件",
   "condition": "nohunter",
   "auto": true,
   "identityHold": false,
   "holdRule": "ended+1.5s",
   "p": [],
   "lines": [
    {
     "id": "L015",
     "text": "本局没有盲眼猎手，正义方三次成功就直接获胜，没有猎杀这一步。",
     "file": "L015.mp3",
     "duration": 7.44,
     "pauseAfter": 0
    }
   ],
   "tip": null
  },
  "T37": {
   "phase": "open",
   "label": "获胜条件 · 4 人少一轮",
   "act": "听 4 人局差异",
   "condition": "count4",
   "auto": true,
   "identityHold": false,
   "holdRule": "ended+1.5s",
   "p": [],
   "lines": [
    {
     "id": "L016",
     "text": "本局四个人，任务少一轮：邪恶方造成两次任务失败，就进入最终任务。",
     "file": "L016.mp3",
     "duration": 7.584,
     "pauseAfter": 0
    }
   ],
   "tip": null
  },
  "T38": {
   "phase": "open",
   "label": "获胜条件 · 7 人以上双失败",
   "act": "听第 4 轮双失败",
   "condition": "doubleFail",
   "auto": true,
   "identityHold": false,
   "holdRule": "ended+1.5s",
   "p": [],
   "lines": [
    {
     "id": "L017",
     "text": "本局七人以上，第四个任务要出现两张失败牌才算失败，只有一张失败牌仍然算成功。",
     "file": "L017.mp3",
     "duration": 9.408,
     "pauseAfter": 0
    }
   ],
   "tip": null
  },
  "T02": {
   "phase": "reveal",
   "label": "闭眼握拳",
   "act": "闭眼 · 伸拳",
   "condition": null,
   "auto": true,
   "identityHold": true,
   "holdRule": "身份阶段：最后一句（含规则提醒）音频 ended 后开始计；基础 1.5s+2s=3.5s，再按人数每多 1 人 +0.5s（4人 3.5s / 5人 4s / 6人 4.5s / 7人 5s / 8人 5.5s / 9人 6s / 10人 6.5s）",
   "p": [],
   "lines": [
    {
     "id": "L018",
     "text": "所有人闭眼，并伸出拳头。",
     "file": "L018.mp3",
     "duration": 3.528,
     "pauseAfter": 0
    }
   ],
   "tip": null
  },
  "T03": {
   "phase": "reveal",
   "label": "杀手竖拇指",
   "act": "杀手竖拇指",
   "condition": "hunter",
   "auto": true,
   "identityHold": true,
   "holdRule": "身份阶段：最后一句（含规则提醒）音频 ended 后开始计；基础 1.5s+2s=3.5s，再按人数每多 1 人 +0.5s（4人 3.5s / 5人 4s / 6人 4.5s / 7人 5s / 8人 5.5s / 9人 6s / 10人 6.5s）",
   "p": [],
   "lines": [
    {
     "id": "L019",
     "text": "请盲眼猎手竖起大拇指，好让莫德雷德的爪牙知道你在这里。",
     "file": "L019.mp3",
     "duration": 6.288,
     "pauseAfter": 0
    }
   ],
   "tip": {
    "id": "L020",
    "text": "请注意，盲眼猎手只举拇指，不睁眼。",
    "file": "L020.mp3",
    "duration": 4.752,
    "playWhen": "教学口吻（teachNow()）且非导演剪辑版 T23"
   }
  },
  "T04": {
   "phase": "reveal",
   "label": "爪牙睁眼",
   "act": "爪牙 / 摩根 睁眼互认",
   "condition": "count6",
   "auto": true,
   "identityHold": true,
   "holdRule": "身份阶段：最后一句（含规则提醒）音频 ended 后开始计；基础 1.5s+2s=3.5s，再按人数每多 1 人 +0.5s（4人 3.5s / 5人 4s / 6人 4.5s / 7人 5s / 8人 5.5s / 9人 6s / 10人 6.5s）",
   "p": [],
   "lines": [
    {
     "id": "L021",
     "text": "请莫德雷德的爪牙和摩根勒菲睁开眼睛，确认彼此是谁。幻形妖不参与，别跟着睁眼。",
     "file": "L021.mp3",
     "duration": 9.384,
     "pauseAfter": 0
    }
   ],
   "tip": null
  },
  "T05": {
   "phase": "reveal",
   "label": "爪牙闭眼",
   "act": "爪牙闭眼",
   "condition": "count6",
   "auto": true,
   "identityHold": true,
   "holdRule": "身份阶段：最后一句（含规则提醒）音频 ended 后开始计；基础 1.5s+2s=3.5s，再按人数每多 1 人 +0.5s（4人 3.5s / 5人 4s / 6人 4.5s / 7人 5s / 8人 5.5s / 9人 6s / 10人 6.5s）",
   "p": [],
   "lines": [
    {
     "id": "L022",
     "text": "请莫德雷德的爪牙和摩根勒菲闭上眼睛。",
     "file": "L022.mp3",
     "duration": 4.584,
     "pauseAfter": 0
    }
   ],
   "tip": null
  },
  "T06": {
   "phase": "reveal",
   "label": "收回拇指",
   "act": "收回拇指",
   "condition": "hunter6",
   "auto": true,
   "identityHold": true,
   "holdRule": "身份阶段：最后一句（含规则提醒）音频 ended 后开始计；基础 1.5s+2s=3.5s，再按人数每多 1 人 +0.5s（4人 3.5s / 5人 4s / 6人 4.5s / 7人 5s / 8人 5.5s / 9人 6s / 10人 6.5s）",
   "p": [],
   "lines": [
    {
     "id": "L023",
     "text": "盲眼猎手把大拇指收回，重新握好拳头。",
     "file": "L023.mp3",
     "duration": 4.848,
     "pauseAfter": 0
    }
   ],
   "tip": null
  },
  "T07": {
   "phase": "reveal",
   "label": "王储竖拇指",
   "act": "王储竖拇指",
   "condition": "count45",
   "auto": true,
   "identityHold": true,
   "holdRule": "身份阶段：最后一句（含规则提醒）音频 ended 后开始计；基础 1.5s+2s=3.5s，再按人数每多 1 人 +0.5s（4人 3.5s / 5人 4s / 6人 4.5s / 7人 5s / 8人 5.5s / 9人 6s / 10人 6.5s）",
   "p": [],
   "lines": [
    {
     "id": "L024",
     "text": "请王储竖起大拇指，好让摩根勒菲待会知道你是谁。",
     "file": "L024.mp3",
     "duration": 5.616,
     "pauseAfter": 0
    }
   ],
   "tip": {
    "id": "L025",
    "text": "请注意，只有 4 到 5 人局有王储这一步。",
    "file": "L025.mp3",
    "duration": 4.752,
    "playWhen": "教学口吻（teachNow()）且非导演剪辑版 T23"
   }
  },
  "T08": {
   "phase": "reveal",
   "label": "摩根认王储",
   "act": "摩根认王储",
   "condition": "count45",
   "auto": true,
   "identityHold": true,
   "holdRule": "身份阶段：最后一句（含规则提醒）音频 ended 后开始计；基础 1.5s+2s=3.5s，再按人数每多 1 人 +0.5s（4人 3.5s / 5人 4s / 6人 4.5s / 7人 5s / 8人 5.5s / 9人 6s / 10人 6.5s）",
   "p": [],
   "lines": [
    {
     "id": "L026",
     "text": "请摩根勒菲睁开眼睛，确认王储是谁。",
     "file": "L026.mp3",
     "duration": 4.56,
     "pauseAfter": 0
    }
   ],
   "tip": {
    "id": "L027",
    "text": "请注意，王储不知道其他邪恶方是谁。",
    "file": "L027.mp3",
    "duration": 4.848,
    "playWhen": "教学口吻（teachNow()）且非导演剪辑版 T23"
   }
  },
  "T09": {
   "phase": "reveal",
   "label": "王储收拇指",
   "act": "王储收拇指",
   "condition": "count45",
   "auto": true,
   "identityHold": true,
   "holdRule": "身份阶段：最后一句（含规则提醒）音频 ended 后开始计；基础 1.5s+2s=3.5s，再按人数每多 1 人 +0.5s（4人 3.5s / 5人 4s / 6人 4.5s / 7人 5s / 8人 5.5s / 9人 6s / 10人 6.5s）",
   "p": [],
   "lines": [
    {
     "id": "L028",
     "text": "请王储把大拇指收回，重新握好拳头。",
     "file": "L028.mp3",
     "duration": 4.608,
     "pauseAfter": 0
    }
   ],
   "tip": null
  },
  "T10": {
   "phase": "reveal",
   "label": "摩根闭眼",
   "act": "摩根闭眼",
   "condition": "count45",
   "auto": true,
   "identityHold": true,
   "holdRule": "身份阶段：最后一句（含规则提醒）音频 ended 后开始计；基础 1.5s+2s=3.5s，再按人数每多 1 人 +0.5s（4人 3.5s / 5人 4s / 6人 4.5s / 7人 5s / 8人 5.5s / 9人 6s / 10人 6.5s）",
   "p": [],
   "lines": [
    {
     "id": "L029",
     "text": "请摩根勒菲闭上眼睛。",
     "file": "L029.mp3",
     "duration": 2.928,
     "pauseAfter": 0
    }
   ],
   "tip": null
  },
  "T11": {
   "phase": "reveal",
   "label": "全体睁眼",
   "act": "全体睁眼",
   "condition": null,
   "auto": true,
   "identityHold": true,
   "holdRule": "身份阶段：最后一句（含规则提醒）音频 ended 后开始计；基础 1.5s+2s=3.5s，再按人数每多 1 人 +0.5s（4人 3.5s / 5人 4s / 6人 4.5s / 7人 5s / 8人 5.5s / 9人 6s / 10人 6.5s）",
   "p": [],
   "lines": [
    {
     "id": "L030",
     "text": "请所有人睁开眼睛。",
     "file": "L030.mp3",
     "duration": 2.736,
     "pauseAfter": 0
    }
   ],
   "tip": null
  },
  "T12": {
   "phase": "quest",
   "label": "队伍编成",
   "act": "编队 + 放指示物",
   "condition": null,
   "auto": false,
   "identityHold": false,
   "holdRule": "manual（等玩家点下一步/判定按钮）",
   "p": [
    2
   ],
   "lines": [
    {
     "id": "L031",
     "text": "现在进入队伍编成阶段。请领袖指定本轮任务的队员，可以把自己算进去。",
     "file": "L031.mp3",
     "duration": 7.968,
     "pauseAfter": 2
    },
    {
     "id": "L032",
     "text": "选完队伍，还要给一名玩家放魔法指示物，也可以给自己。",
     "file": "L032.mp3",
     "duration": 6.12,
     "pauseAfter": 0
    }
   ],
   "tip": null
  },
  "T13": {
   "phase": "quest",
   "label": "魔法指示物",
   "act": "确认魔法指示物",
   "condition": null,
   "auto": false,
   "identityHold": false,
   "holdRule": "manual（等玩家点下一步/判定按钮）",
   "p": [],
   "lines": [
    {
     "id": "L033",
     "text": "被放了魔法指示物的玩家，本轮不能打失败牌。摩根勒菲可以无视这条；青年刚好相反，被放了指示物必须打失败。",
     "file": "L033.mp3",
     "duration": 11.88,
     "pauseAfter": 0
    }
   ],
   "tip": {
    "id": "L034",
    "text": "请注意，持有魔法指示物的玩家只能打成功牌，摩根勒菲和青年例外。",
    "file": "L034.mp3",
    "duration": 7.8,
    "playWhen": "教学口吻（teachNow()）且非导演剪辑版 T23"
   }
  },
  "T14": {
   "phase": "quest",
   "label": "出牌",
   "act": "暗中出牌",
   "condition": null,
   "auto": false,
   "identityHold": false,
   "holdRule": "manual（等玩家点下一步/判定按钮）",
   "p": [
    3
   ],
   "lines": [
    {
     "id": "L035",
     "text": "请每位队员拿一张成功牌和一张失败牌，暗中选一张，扣在自己面前。",
     "file": "L035.mp3",
     "duration": 8.112,
     "pauseAfter": 3
    },
    {
     "id": "L036",
     "text": "正义方默认只能打成功；邪恶方可以自由选择成功或失败。",
     "file": "L036.mp3",
     "duration": 6.36,
     "pauseAfter": 0
    }
   ],
   "tip": null
  },
  "T15": {
   "phase": "quest",
   "label": "收牌公开",
   "act": "收牌 · 洗牌 · 翻开",
   "condition": null,
   "auto": false,
   "identityHold": false,
   "holdRule": "manual（等玩家点下一步/判定按钮）",
   "p": [],
   "lines": [
    {
     "id": "L037",
     "text": "请领袖收齐任务牌，交给两名不在队伍里的玩家洗匀，再当众翻开。",
     "file": "L037.mp3",
     "duration": 7.152,
     "pauseAfter": 0
    }
   ],
   "tip": null
  },
  "T16": {
   "phase": "quest",
   "label": "任务判定",
   "act": "判定任务结果",
   "condition": null,
   "auto": false,
   "identityHold": false,
   "holdRule": "manual（等玩家点下一步/判定按钮）",
   "p": [],
   "lines": [
    {
     "id": "L038",
     "text": "全部都是成功牌，这个任务成功；出现一张失败牌，这个任务失败。",
     "file": "L038.mp3",
     "duration": 7.296,
     "pauseAfter": 0
    }
   ],
   "tip": {
    "id": "L039",
    "text": "请注意，任务成功放蓝色计分标志，任务失败放红色。",
    "file": "L039.mp3",
    "duration": 6.24,
    "playWhen": "教学口吻（teachNow()）且非导演剪辑版 T23"
   }
  },
  "T17": {
   "phase": "quest",
   "label": "双失败（7+第4轮）",
   "act": "第 4 轮：双失败",
   "condition": "doubleFail",
   "auto": true,
   "identityHold": false,
   "holdRule": "ended+1.5s",
   "p": [],
   "lines": [
    {
     "id": "L040",
     "text": "本次是第四次任务，需要至少两张失败牌才算失败；只有一张失败牌，任务仍然算成功。",
     "file": "L040.mp3",
     "duration": 9.624,
     "pauseAfter": 0
    }
   ],
   "tip": {
    "id": "L041",
    "text": "请注意，这条只用于 7 人以上局的第 4 轮。",
    "file": "L041.mp3",
    "duration": 5.016,
    "playWhen": "教学口吻（teachNow()）且非导演剪辑版 T23"
   }
  },
  "T18": {
   "phase": "quest",
   "label": "记分",
   "act": "记分",
   "condition": null,
   "auto": false,
   "identityHold": false,
   "holdRule": "manual（等玩家点下一步/判定按钮）",
   "p": [],
   "lines": [
    {
     "id": "L042",
     "text": "请大家一起核对任务结果，然后把计分标志放到版图上对应的任务格。",
     "file": "L042.mp3",
     "duration": 7.08,
     "pauseAfter": 0
    }
   ],
   "tip": {
    "id": "L043",
    "text": "请注意，每次都要当众核对比分。",
    "file": "L043.mp3",
    "duration": 4.104,
    "playWhen": "教学口吻（teachNow()）且非导演剪辑版 T23"
   }
  },
  "T19": {
   "phase": "quest",
   "label": "下任领袖",
   "act": "指定下任领袖",
   "condition": null,
   "auto": false,
   "identityHold": false,
   "holdRule": "manual（等玩家点下一步/判定按钮）",
   "p": [
    4
   ],
   "lines": [
    {
     "id": "L044",
     "text": "请领袖指定下一位领袖。不能选已经有退伍领袖标记或护身符的玩家，每位玩家只能当一次领袖。",
     "file": "L044.mp3",
     "duration": 10.176,
     "pauseAfter": 4
    },
    {
     "id": "L045",
     "text": "新领袖拿走领袖指示物，同时拿一个退伍领袖标记。",
     "file": "L045.mp3",
     "duration": 5.76,
     "pauseAfter": 0
    }
   ],
   "tip": {
    "id": "L046",
    "text": "请注意，换领袖时领袖指示物和退伍领袖标记要一起交出去。",
    "file": "L046.mp3",
    "duration": 7.152,
    "playWhen": "教学口吻（teachNow()）且非导演剪辑版 T23"
   }
  },
  "T20": {
   "phase": "quest",
   "label": "护身符发放",
   "act": "发护身符",
   "condition": "amulet",
   "auto": false,
   "identityHold": false,
   "holdRule": "manual（等玩家点下一步/判定按钮）",
   "p": [],
   "lines": [
    {
     "id": "L047",
     "text": "本轮结束后要放护身符。请现任领袖选一名玩家拿护身符，不能选刚指定的下任领袖，也不能选已经有护身符或退伍标记的玩家。",
     "file": "L047.mp3",
     "duration": 13.344,
     "pauseAfter": 0
    }
   ],
   "tip": {
    "id": "L048",
    "text": "请注意，护身符数量按人数固定：6 人 1 个，7 人 2 个，8 人以上 3 个。",
    "file": "L048.mp3",
    "duration": 8.016,
    "playWhen": "教学口吻（teachNow()）且非导演剪辑版 T23"
   }
  },
  "T21": {
   "phase": "quest",
   "label": "护身符查验",
   "act": "护身符查验",
   "condition": "amulet",
   "auto": false,
   "identityHold": false,
   "holdRule": "manual（等玩家点下一步/判定按钮）",
   "p": [
    15
   ],
   "lines": [
    {
     "id": "L049",
     "text": "护身符持有者在下一轮开始前，秘密查验一名没拿过护身符、也没被护身符查过的玩家的阵营。",
     "file": "L049.mp3",
     "duration": 9.72,
     "pauseAfter": 15
    },
    {
     "id": "L050",
     "text": "被查的人挑一张忠诚牌递过去，查看结果只记在护身符卡上，查过谁在桌上划掉，不公布结果。",
     "file": "L050.mp3",
     "duration": 9.96,
     "pauseAfter": 0
    }
   ],
   "tip": {
    "id": "L051",
    "text": "请注意，被查验过的人放褪色护身符标记，同一个人不能被查第二次。",
    "file": "L051.mp3",
    "duration": 7.488,
    "playWhen": "教学口吻（teachNow()）且非导演剪辑版 T23"
   }
  },
  "T22": {
   "phase": "quest",
   "label": "下一轮",
   "act": "进下一轮",
   "condition": null,
   "auto": true,
   "identityHold": false,
   "holdRule": "ended+1.5s",
   "p": [],
   "lines": [
    {
     "id": "L052",
     "text": "过渡结束。请新领袖准备下一轮的队伍，从队伍编成重新开始。",
     "file": "L052.mp3",
     "duration": 7.536,
     "pauseAfter": 0
    }
   ],
   "tip": {
    "id": "L053",
    "text": "请注意，换领袖之前先把本轮的标记和护身符处理完。",
    "file": "L053.mp3",
    "duration": 6.096,
    "playWhen": "教学口吻（teachNow()）且非导演剪辑版 T23"
   }
  },
  "T23": {
   "phase": "final",
   "label": "正义方三胜",
   "act": "正义方三胜",
   "condition": "win3nohunter",
   "auto": true,
   "identityHold": false,
   "holdRule": "ended+1.5s",
   "p": [],
   "lines": [
    {
     "id": "L054",
     "text": "正义方已经完成三个任务。请大家一起确认结果：正义方获胜，本局结束。",
     "file": "L054.mp3",
     "duration": 8.136,
     "pauseAfter": 0
    }
   ],
   "tip": {
    "id": "L055",
    "text": "请注意，没有盲眼猎手时，三次成功就是终局。",
    "file": "L055.mp3",
    "duration": 5.688,
    "playWhen": "教学口吻（teachNow()）且非导演剪辑版 T23"
   }
  },
  "T24": {
   "phase": "final",
   "label": "三胜后猎杀",
   "act": "三胜 → 猎杀",
   "condition": "win3hunter",
   "auto": true,
   "identityHold": false,
   "holdRule": "ended+1.5s",
   "p": [],
   "lines": [
    {
     "id": "L056",
     "text": "正义方完成三个任务。本局有盲眼猎手，按官方勘误，直接进入猎杀，不讨论，也不进行最后机会。",
     "file": "L056.mp3",
     "duration": 10.536,
     "pauseAfter": 0
    }
   ],
   "tip": {
    "id": "L057",
    "text": "请注意，使用盲眼猎手时，三次成功后先进行猎杀。",
    "file": "L057.mp3",
    "duration": 6.168,
    "playWhen": "教学口吻（teachNow()）且非导演剪辑版 T23"
   }
  },
  "T25": {
   "phase": "final",
   "label": "进入最终任务",
   "act": "5 分钟自由讨论",
   "condition": "evil3",
   "auto": false,
   "identityHold": false,
   "holdRule": "manual（等玩家点下一步/判定按钮）",
   "p": [],
   "lines": [
    {
     "id": "L058",
     "text": "邪恶方已经造成足够多的任务失败，本局进入最终任务阶段。",
     "file": "L058.mp3",
     "duration": 6.096,
     "pauseAfter": 0
    },
    {
     "id": "L059",
     "text": "所有人开始五分钟自由讨论，讨论莫德雷德的爪牙是谁，时间到立刻停。",
     "file": "L059.mp3",
     "duration": 7.584,
     "pauseAfter": 0
    }
   ],
   "tip": {
    "id": "L060",
    "text": "请注意，五分钟讨论时间到点立即停止。",
    "file": "L060.mp3",
    "duration": 4.968,
    "playWhen": "教学口吻（teachNow()）且非导演剪辑版 T23"
   }
  },
  "T26": {
   "phase": "final",
   "label": "猎杀问句",
   "act": "猎杀问句",
   "condition": "evil3hunter",
   "auto": false,
   "identityHold": false,
   "holdRule": "manual（等玩家点下一步/判定按钮）",
   "p": [],
   "lines": [
    {
     "id": "L061",
     "text": "盲眼猎手，如果你想跳过正义方的最后机会并展开猎杀，现在就行动吧。",
     "file": "L061.mp3",
     "duration": 7.68,
     "pauseAfter": 0
    }
   ],
   "tip": {
    "id": "L062",
    "text": "请注意，盲眼猎手不行动就视为放弃猎杀。",
    "file": "L062.mp3",
    "duration": 5.112,
    "playWhen": "教学口吻（teachNow()）且非导演剪辑版 T23"
   }
  },
  "T27": {
   "phase": "final",
   "label": "最后机会指认",
   "act": "同时指认两人",
   "condition": "lastchance",
   "auto": false,
   "identityHold": false,
   "holdRule": "manual（等玩家点下一步/判定按钮）",
   "p": [],
   "lines": [
    {
     "id": "L063",
     "text": "请所有人做好准备。数到三的时候，每个人同时用手指向两位你认为是邪恶方的玩家。一、二、三。",
     "file": "L063.mp3",
     "duration": 11.568,
     "pauseAfter": 0
    }
   ],
   "tip": null
  },
  "T28": {
   "phase": "final",
   "label": "爪牙放手",
   "act": "爪牙放手",
   "condition": "lastchance",
   "auto": false,
   "identityHold": false,
   "holdRule": "manual（等玩家点下一步/判定按钮）",
   "p": [],
   "lines": [
    {
     "id": "L064",
     "text": "莫德雷德的爪牙们，请把你们的手放下。现在只有正义方还举着手。",
     "file": "L064.mp3",
     "duration": 7.416,
     "pauseAfter": 0
    }
   ],
   "tip": {
    "id": "L065",
    "text": "请注意，降手之后不再更改指认。",
    "file": "L065.mp3",
    "duration": 4.272,
    "playWhen": "教学口吻（teachNow()）且非导演剪辑版 T23"
   }
  },
  "T29": {
   "phase": "final",
   "label": "宣布胜利方",
   "act": "核对指认",
   "condition": "lastchance",
   "auto": false,
   "identityHold": false,
   "holdRule": "manual（播报后等主持按桌面结果点选赢家）",
   "resultInput": "主持人口头报入赢家后点 finalGood/finalEvil 记录，选完进 T33 收场并显示本局结果",
   "p": [],
   "lines": [
    {
     "id": "L066",
     "text": "请大家一起核对台上的指认：所有邪恶方都被指到，而且没有指向任何正义方，正义方获胜；否则邪恶方获胜。",
     "file": "L066.mp3",
     "duration": 11.04,
     "pauseAfter": 0
    }
   ],
   "tip": {
    "id": "L067",
    "text": "请注意，判定条件是指认覆盖全部邪恶方，且没有指向任何正义方。",
    "file": "L067.mp3",
    "duration": 7.296,
    "playWhen": "教学口吻（teachNow()）且非导演剪辑版 T23"
   }
  },
  "T31": {
   "phase": "hunt",
   "label": "发动猎杀",
   "act": "猎杀：说两名角色",
   "condition": "hunt",
   "auto": false,
   "identityHold": false,
   "holdRule": "manual（等玩家点下一步/判定按钮）",
   "p": [
    2
   ],
   "lines": [
    {
     "id": "L068",
     "text": "盲眼猎手公开身份，现在说出两位正义方玩家的角色。",
     "file": "L068.mp3",
     "duration": 5.856,
     "pauseAfter": 2
    },
    {
     "id": "L069",
     "text": "本局有教士，教士必须是其中之一；公爵、学徒都按忠臣算。",
     "file": "L069.mp3",
     "duration": 7.536,
     "pauseAfter": 0
    }
   ],
   "tip": {
    "id": "L070",
    "text": "请注意，猎杀要说角色名，不是说座位号。",
    "file": "L070.mp3",
    "duration": 5.136,
    "playWhen": "教学口吻（teachNow()）且非导演剪辑版 T23"
   }
  },
  "T32": {
   "phase": "hunt",
   "label": "猎杀判定",
   "act": "猎杀判定",
   "condition": "hunt",
   "auto": false,
   "identityHold": false,
   "holdRule": "manual（播报后等主持按桌面结果点选赢家）",
   "resultInput": "主持人口头报入赢家后点 finalGood/finalEvil 记录，选完进 T33 收场并显示本局结果",
   "p": [],
   "lines": [
    {
     "id": "L071",
     "text": "两位都说对，邪恶方获胜；只要错一个，正义方获胜。猎杀结束后不再进行最后机会。",
     "file": "L071.mp3",
     "duration": 9.552,
     "pauseAfter": 0
    }
   ],
   "tip": {
    "id": "L072",
    "text": "请注意，猎杀期间只有盲眼猎手可以说话。",
    "file": "L072.mp3",
    "duration": 4.968,
    "playWhen": "教学口吻（teachNow()）且非导演剪辑版 T23"
   }
  },
  "T33": {
   "phase": "end",
   "label": "收场",
   "act": "收场",
   "condition": null,
   "auto": true,
   "identityHold": false,
   "holdRule": "ended+1.5s",
   "p": [],
   "lines": [
    {
     "id": "L073",
     "text": "圆桌的迷雾散去，圣剑与传说见证今夜的选择。",
     "file": "L073.mp3",
     "duration": 5.496,
     "pauseAfter": 0
    },
    {
     "id": "L074",
     "text": "愿下一次集结，仍有人记得这段故事。",
     "file": "L074.mp3",
     "duration": 4.32,
     "pauseAfter": 0
    }
   ],
   "tip": null
  }
 },
 "unrecorded": [
  {
   "item": "导演剪辑版 4–10 人身份配比",
   "detail": "规则稿 八.2：导演剪辑版公开资料没有完整文本；当前仅工具配置（data.boards.directors-cut），待实物说明书核对",
   "where": "identities.directors-cut"
  },
  {
   "item": "导演剪辑版双失败轮与终局收尾",
   "detail": "工具现配置：count>=8 且第 4 轮双失败、第 3/4 轮屏幕提示；三胜/胜利条件链走 victoryTail() → T02；规则稿无依据",
   "where": "flows.endConditions.doubleFail / flows.victoryTail"
  },
  {
   "item": "可选角色任意组合配置",
   "detail": "规则只给「基础配比表」与「官方推荐整包」；工具允许玩家自行勾选任意可选角色组合，非规则定档内容，未逐一记录",
   "where": "页面配置自由度"
  },
  {
   "item": "部分可选角色最低人数 / 名称冲突",
   "detail": "角色配置对照表 C1/C3/C4/C10/C11：6 人局公爵、侍从/青年名称、盲眼猎手最低人数、捣乱者最低人数、兰斯洛特是否存在，三方来源不一致，未替任何一方填平",
   "where": "角色配置对照表 第四节"
  },
  {
   "item": "4 人局两面版图选择",
   "detail": "规则：4 人局有 2-3-3-2 或 2-3-2-3 两面版图；工具未实现版图切换，仅记录在 roundRules.byCount[4].teamSizes",
   "where": "roundRules.byCount.4.teamSizes"
  }
 ],
 "variants": {
  "standard": {
   "id": "standard",
   "name": "标准版 · 官方人数表",
   "verified": true,
   "source": "角色配置对照表 表A/表B + 规则核准 四 + 说明书正文",
   "counts": [
    4,
    5,
    6,
    7,
    8,
    9,
    10
   ],
   "identities": {
    "4": {
     "good": 2,
     "evil": 2,
     "unknown": 0,
     "roles": {
      "loyal-servant": 2,
      "morgan": 1,
      "scion": 1
     }
    },
    "5": {
     "good": 3,
     "evil": 2,
     "unknown": 0,
     "roles": {
      "loyal-servant": 3,
      "morgan": 1,
      "scion": 1
     }
    },
    "6": {
     "good": 3,
     "evil": 3,
     "unknown": 0,
     "roles": {
      "loyal-servant": 3,
      "minion": 1,
      "morgan": 1,
      "changeling": 1
     }
    },
    "7": {
     "good": 4,
     "evil": 3,
     "unknown": 0,
     "roles": {
      "loyal-servant": 3,
      "duke": 1,
      "minion": 1,
      "morgan": 1,
      "changeling": 1
     }
    },
    "8": {
     "good": 5,
     "evil": 3,
     "unknown": 0,
     "roles": {
      "loyal-servant": 4,
      "duke": 1,
      "minion": 1,
      "morgan": 1,
      "changeling": 1
     }
    },
    "9": {
     "good": 6,
     "evil": 3,
     "unknown": 0,
     "roles": {
      "loyal-servant": 4,
      "duke": 1,
      "archduke": 1,
      "minion": 1,
      "morgan": 1,
      "changeling": 1
     }
    },
    "10": {
     "good": 6,
     "evil": 4,
     "unknown": 0,
     "roles": {
      "loyal-servant": 4,
      "duke": 1,
      "archduke": 1,
      "minion": 2,
      "morgan": 1,
      "changeling": 1
     }
    }
   },
   "roundRules": {
    "4": {
     "goodWinNeed": 3,
     "evilFailNeed": 2,
     "doubleFailRound": null,
     "amuletRounds": [],
     "teamSizes": [
      2,
      3,
      "3或2",
      "2或3"
     ],
     "maxRounds": 4
    },
    "5": {
     "goodWinNeed": 3,
     "evilFailNeed": 3,
     "doubleFailRound": null,
     "amuletRounds": [],
     "teamSizes": [
      2,
      3,
      2,
      4,
      3
     ],
     "maxRounds": 5
    },
    "6": {
     "goodWinNeed": 3,
     "evilFailNeed": 3,
     "doubleFailRound": null,
     "amuletRounds": [
      2
     ],
     "teamSizes": [
      2,
      3,
      4,
      3,
      4
     ],
     "maxRounds": 5
    },
    "7": {
     "goodWinNeed": 3,
     "evilFailNeed": 3,
     "doubleFailRound": 4,
     "amuletRounds": [
      2,
      3
     ],
     "teamSizes": [
      2,
      3,
      3,
      4,
      4
     ],
     "maxRounds": 5
    },
    "8": {
     "goodWinNeed": 3,
     "evilFailNeed": 3,
     "doubleFailRound": 4,
     "amuletRounds": [
      2,
      3,
      4
     ],
     "teamSizes": [
      3,
      4,
      4,
      5,
      5
     ],
     "maxRounds": 5
    },
    "9": {
     "goodWinNeed": 3,
     "evilFailNeed": 3,
     "doubleFailRound": 4,
     "amuletRounds": [
      2,
      3,
      4
     ],
     "teamSizes": [
      3,
      4,
      4,
      5,
      5
     ],
     "maxRounds": 5
    },
    "10": {
     "goodWinNeed": 3,
     "evilFailNeed": 3,
     "doubleFailRound": 4,
     "amuletRounds": [
      2,
      3,
      4
     ],
     "teamSizes": [
      3,
      4,
      4,
      5,
      5
     ],
     "maxRounds": 5
    }
   },
   "flows": {
    "next": {
     "T00": "T01",
     "T01": "T34",
     "T34": "hunter ? T35 : T36",
     "T35": "victoryTail()",
     "T36": "victoryTail()",
     "T37": "count>=7 ? T38 : T02",
     "T38": "T02",
     "T11": "T12",
     "T12": "T13",
     "T13": "T14",
     "T14": "T15",
     "T15": "T16",
     "T16": "doubleFail ? T17 : T18",
     "T17": "T18",
     "T18": "judge",
     "T19": "amuletRound ? T20 : T22",
     "T20": "T21",
     "T21": "T22",
     "T22": "T12",
     "T23": "T33",
     "T24": "T31",
     "T25": "hunter ? T26 : T27",
     "T26": "hunt",
     "T27": "T28",
     "T28": "T29",
     "T29": "T33",
     "T31": "T32",
     "T32": "T33",
     "T33": "end"
    },
    "reveal": {
     "4|nohunter": [
      "T02",
      "T07",
      "T08",
      "T09",
      "T10",
      "T11"
     ],
     "4|hunter": [
      "T02",
      "T07",
      "T08",
      "T09",
      "T10",
      "T11"
     ],
     "5|nohunter": [
      "T02",
      "T07",
      "T08",
      "T09",
      "T10",
      "T11"
     ],
     "5|hunter": [
      "T02",
      "T07",
      "T08",
      "T09",
      "T10",
      "T11"
     ],
     "6|nohunter": [
      "T02",
      "T04",
      "T05",
      "T11"
     ],
     "6|hunter": [
      "T02",
      "T03",
      "T04",
      "T05",
      "T06",
      "T11"
     ],
     "7|nohunter": [
      "T02",
      "T04",
      "T05",
      "T11"
     ],
     "7|hunter": [
      "T02",
      "T03",
      "T04",
      "T05",
      "T06",
      "T11"
     ],
     "8|nohunter": [
      "T02",
      "T04",
      "T05",
      "T11"
     ],
     "8|hunter": [
      "T02",
      "T03",
      "T04",
      "T05",
      "T06",
      "T11"
     ],
     "9|nohunter": [
      "T02",
      "T04",
      "T05",
      "T11"
     ],
     "9|hunter": [
      "T02",
      "T03",
      "T04",
      "T05",
      "T06",
      "T11"
     ],
     "10|nohunter": [
      "T02",
      "T04",
      "T05",
      "T11"
     ],
     "10|hunter": [
      "T02",
      "T03",
      "T04",
      "T05",
      "T06",
      "T11"
     ]
    },
    "questByCountRound": {
     "4": {
      "1": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "2": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "3": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "4": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ]
     },
     "5": {
      "1": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "2": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "3": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "4": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "5": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ]
     },
     "6": {
      "1": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "2": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "3": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "4": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "5": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ]
     },
     "7": {
      "1": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "2": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "3": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "4": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T17",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "5": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ]
     },
     "8": {
      "1": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "2": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "3": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "4": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T17",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "5": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ]
     },
     "9": {
      "1": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "2": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "3": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "4": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T17",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "5": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ]
     },
     "10": {
      "1": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "2": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "3": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "4": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T17",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "5": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ]
     }
    },
    "settlement": {
     "goodWinNeed": 3,
     "evilFailNeed": "count===4 ? 2 : 3",
     "goodWin3": "hunter ? T24（三胜后猎杀） : T23（正义方三胜）",
     "evilReachMax": "T25（进入最终任务）",
     "notEnd": "T19（继续下一段过渡）",
     "doubleFail": "count>=7 && round===4",
     "huntAfterWin": "hunter",
     "victoryTail": "count===4 ? T37 : (count>=7 ? T38 : T02)"
    }
   }
  },
  "recommended": {
   "id": "recommended",
   "name": "官方推荐可选角色包（整包替换）",
   "verified": true,
   "source": "角色配置对照表 表C 后「PDF 第8页建议可选配置表」；流程骨架同标准版，4–10 人固定带盲眼猎手（hunter=true）",
   "hunterAlways": true,
   "counts": [
    4,
    5,
    6,
    7,
    8,
    9,
    10
   ],
   "identities": {
    "4": {
     "good": 2,
     "evil": 2,
     "unknown": 0,
     "roles": {
      "loyal-servant": 2,
      "morgan": 1,
      "blind-hunter": 1
     }
    },
    "5": {
     "good": 3,
     "evil": 2,
     "unknown": 0,
     "roles": {
      "loyal-servant": 3,
      "morgan": 1,
      "blind-hunter": 1
     }
    },
    "6": {
     "good": 3,
     "evil": 3,
     "unknown": 0,
     "roles": {
      "cleric": 1,
      "duke": 1,
      "youth": 1,
      "minion": 1,
      "morgan": 1,
      "blind-hunter": 1
     }
    },
    "7": {
     "good": 4,
     "evil": 3,
     "unknown": 0,
     "roles": {
      "cleric": 1,
      "duke": 1,
      "youth": 1,
      "troublemaker": 1,
      "minion": 1,
      "morgan": 1,
      "blind-hunter": 1
     }
    },
    "8": {
     "good": 5,
     "evil": 3,
     "unknown": 0,
     "roles": {
      "loyal-servant": 1,
      "cleric": 1,
      "duke": 1,
      "youth": 1,
      "troublemaker": 1,
      "minion": 1,
      "morgan": 1,
      "blind-hunter": 1
     }
    },
    "9": {
     "good": 6,
     "evil": 3,
     "unknown": 0,
     "roles": {
      "loyal-servant": 1,
      "cleric": 1,
      "duke": 1,
      "youth": 1,
      "troublemaker": 1,
      "archduke": 1,
      "minion": 1,
      "morgan": 1,
      "blind-hunter": 1
     }
    },
    "10": {
     "good": 6,
     "evil": 4,
     "unknown": 0,
     "roles": {
      "loyal-servant": 1,
      "cleric": 1,
      "duke": 1,
      "youth": 1,
      "troublemaker": 1,
      "archduke": 1,
      "minion": 2,
      "morgan": 1,
      "blind-hunter": 1
     }
    }
   },
   "roundRules": {
    "4": {
     "goodWinNeed": 3,
     "evilFailNeed": 2,
     "doubleFailRound": null,
     "amuletRounds": [],
     "teamSizes": [
      2,
      3,
      "3或2",
      "2或3"
     ],
     "maxRounds": 4
    },
    "5": {
     "goodWinNeed": 3,
     "evilFailNeed": 3,
     "doubleFailRound": null,
     "amuletRounds": [],
     "teamSizes": [
      2,
      3,
      2,
      4,
      3
     ],
     "maxRounds": 5
    },
    "6": {
     "goodWinNeed": 3,
     "evilFailNeed": 3,
     "doubleFailRound": null,
     "amuletRounds": [
      2
     ],
     "teamSizes": [
      2,
      3,
      4,
      3,
      4
     ],
     "maxRounds": 5
    },
    "7": {
     "goodWinNeed": 3,
     "evilFailNeed": 3,
     "doubleFailRound": 4,
     "amuletRounds": [
      2,
      3
     ],
     "teamSizes": [
      2,
      3,
      3,
      4,
      4
     ],
     "maxRounds": 5
    },
    "8": {
     "goodWinNeed": 3,
     "evilFailNeed": 3,
     "doubleFailRound": 4,
     "amuletRounds": [
      2,
      3,
      4
     ],
     "teamSizes": [
      3,
      4,
      4,
      5,
      5
     ],
     "maxRounds": 5
    },
    "9": {
     "goodWinNeed": 3,
     "evilFailNeed": 3,
     "doubleFailRound": 4,
     "amuletRounds": [
      2,
      3,
      4
     ],
     "teamSizes": [
      3,
      4,
      4,
      5,
      5
     ],
     "maxRounds": 5
    },
    "10": {
     "goodWinNeed": 3,
     "evilFailNeed": 3,
     "doubleFailRound": 4,
     "amuletRounds": [
      2,
      3,
      4
     ],
     "teamSizes": [
      3,
      4,
      4,
      5,
      5
     ],
     "maxRounds": 5
    }
   },
   "flows": {
    "next": {
     "T00": "T01",
     "T01": "T34",
     "T34": "hunter ? T35 : T36",
     "T35": "victoryTail()",
     "T36": "victoryTail()",
     "T37": "count>=7 ? T38 : T02",
     "T38": "T02",
     "T11": "T12",
     "T12": "T13",
     "T13": "T14",
     "T14": "T15",
     "T15": "T16",
     "T16": "doubleFail ? T17 : T18",
     "T17": "T18",
     "T18": "judge",
     "T19": "amuletRound ? T20 : T22",
     "T20": "T21",
     "T21": "T22",
     "T22": "T12",
     "T23": "T33",
     "T24": "T31",
     "T25": "hunter ? T26 : T27",
     "T26": "hunt",
     "T27": "T28",
     "T28": "T29",
     "T29": "T33",
     "T31": "T32",
     "T32": "T33",
     "T33": "end"
    },
    "reveal": {
     "4": [
      "T02",
      "T07",
      "T08",
      "T09",
      "T10",
      "T11"
     ],
     "5": [
      "T02",
      "T07",
      "T08",
      "T09",
      "T10",
      "T11"
     ],
     "6": [
      "T02",
      "T03",
      "T04",
      "T05",
      "T06",
      "T11"
     ],
     "7": [
      "T02",
      "T03",
      "T04",
      "T05",
      "T06",
      "T11"
     ],
     "8": [
      "T02",
      "T03",
      "T04",
      "T05",
      "T06",
      "T11"
     ],
     "9": [
      "T02",
      "T03",
      "T04",
      "T05",
      "T06",
      "T11"
     ],
     "10": [
      "T02",
      "T03",
      "T04",
      "T05",
      "T06",
      "T11"
     ]
    },
    "questByCountRound": {
     "4": {
      "1": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "2": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "3": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "4": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ]
     },
     "5": {
      "1": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "2": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "3": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "4": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "5": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ]
     },
     "6": {
      "1": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "2": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "3": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "4": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "5": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ]
     },
     "7": {
      "1": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "2": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "3": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "4": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T17",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "5": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ]
     },
     "8": {
      "1": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "2": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "3": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "4": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T17",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "5": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ]
     },
     "9": {
      "1": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "2": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "3": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "4": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T17",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "5": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ]
     },
     "10": {
      "1": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "2": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "3": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "4": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T17",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "5": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ]
     }
    },
    "settlement": {
     "goodWinNeed": 3,
     "evilFailNeed": "count===4 ? 2 : 3",
     "goodWin3": "hunter ? T24（三胜后猎杀） : T23（正义方三胜）",
     "evilReachMax": "T25（进入最终任务）",
     "notEnd": "T19（继续下一段过渡）",
     "doubleFail": "count>=7 && round===4",
     "huntAfterWin": "hunter",
     "victoryTail": "count===4 ? T37 : (count>=7 ? T38 : T02)",
     "hunter": "固定 true（4–10 人配比均含盲眼猎手）"
    }
   }
  },
  "directors-cut": {
   "id": "directors-cut",
   "name": "导演剪辑版",
   "verified": false,
   "source": "未记录：规则核准 八.2 明确公开资料无完整文本；下列身份/流程/结算均为工具现配置，待实物说明书核对",
   "hunterAlways": true,
   "counts": [
    4,
    5,
    6,
    7,
    8,
    9,
    10
   ],
   "identities": {
    "4": {
     "good": 0,
     "evil": 2,
     "unknown": 0,
     "roles": {
      "morgan": 1,
      "blind-hunter": 1
     }
    },
    "5": {
     "good": 0,
     "evil": 3,
     "unknown": 0,
     "roles": {
      "minion": 1,
      "morgan": 1,
      "blind-hunter": 1
     }
    },
    "6": {
     "good": 2,
     "evil": 3,
     "unknown": 0,
     "roles": {
      "cleric": 1,
      "duke": 1,
      "minion": 1,
      "morgan": 1,
      "blind-hunter": 1
     }
    },
    "7": {
     "good": 2,
     "evil": 4,
     "unknown": 0,
     "roles": {
      "cleric": 1,
      "duke": 1,
      "minion": 2,
      "morgan": 1,
      "blind-hunter": 1
     }
    },
    "8": {
     "good": 3,
     "evil": 4,
     "unknown": 0,
     "roles": {
      "loyal-servant": 1,
      "cleric": 1,
      "duke": 1,
      "minion": 2,
      "morgan": 1,
      "blind-hunter": 1
     }
    },
    "9": {
     "good": 3,
     "evil": 5,
     "unknown": 0,
     "roles": {
      "loyal-servant": 1,
      "cleric": 1,
      "archduke": 1,
      "minion": 3,
      "morgan": 1,
      "blind-hunter": 1
     }
    },
    "10": {
     "good": 4,
     "evil": 5,
     "unknown": 0,
     "roles": {
      "loyal-servant": 1,
      "cleric": 1,
      "duke": 1,
      "archduke": 1,
      "minion": 3,
      "morgan": 1,
      "blind-hunter": 1
     }
    }
   },
   "roundRules": {
    "4": {
     "goodWinNeed": 3,
     "evilFailNeed": 2,
     "doubleFailRound": "count>=8 且第 4 轮（未记录规则依据，工具配置）",
     "amuletRounds": [],
     "teamSizes": [
      2,
      3,
      "3或2",
      "2或3"
     ],
     "maxRounds": 4
    },
    "5": {
     "goodWinNeed": 3,
     "evilFailNeed": 3,
     "doubleFailRound": "count>=8 且第 4 轮（未记录规则依据，工具配置）",
     "amuletRounds": [],
     "teamSizes": [
      2,
      3,
      2,
      4,
      3
     ],
     "maxRounds": 5
    },
    "6": {
     "goodWinNeed": 3,
     "evilFailNeed": 3,
     "doubleFailRound": "count>=8 且第 4 轮（未记录规则依据，工具配置）",
     "amuletRounds": [
      2
     ],
     "teamSizes": [
      2,
      3,
      4,
      3,
      4
     ],
     "maxRounds": 5
    },
    "7": {
     "goodWinNeed": 3,
     "evilFailNeed": 3,
     "doubleFailRound": "count>=8 且第 4 轮（未记录规则依据，工具配置）",
     "amuletRounds": [
      2,
      3
     ],
     "teamSizes": [
      2,
      3,
      3,
      4,
      4
     ],
     "maxRounds": 5
    },
    "8": {
     "goodWinNeed": 3,
     "evilFailNeed": 3,
     "doubleFailRound": "count>=8 且第 4 轮（未记录规则依据，工具配置）",
     "amuletRounds": [
      2,
      3,
      4
     ],
     "teamSizes": [
      3,
      4,
      4,
      5,
      5
     ],
     "maxRounds": 5
    },
    "9": {
     "goodWinNeed": 3,
     "evilFailNeed": 3,
     "doubleFailRound": "count>=8 且第 4 轮（未记录规则依据，工具配置）",
     "amuletRounds": [
      2,
      3,
      4
     ],
     "teamSizes": [
      3,
      4,
      4,
      5,
      5
     ],
     "maxRounds": 5
    },
    "10": {
     "goodWinNeed": 3,
     "evilFailNeed": 3,
     "doubleFailRound": "count>=8 且第 4 轮（未记录规则依据，工具配置）",
     "amuletRounds": [
      2,
      3,
      4
     ],
     "teamSizes": [
      3,
      4,
      4,
      5,
      5
     ],
     "maxRounds": 5
    }
   },
   "flows": {
    "next": {
     "T00": "T01",
     "T01": "T34",
     "T34": "victoryTail()（DC：直接收尾，不播 T35/T36/T37/T38）",
     "T35": "victoryTail()",
     "T36": "victoryTail()",
     "T37": "count>=7 ? T38 : T02",
     "T38": "T02",
     "T11": "T12",
     "T12": "T13",
     "T13": "T14",
     "T14": "T15",
     "T15": "T16",
     "T16": "doubleFail(DC: count>=8 && round===4) ? T17 : T18",
     "T17": "T18",
     "T18": "judge",
     "T19": "amuletRound ? T20 : T22",
     "T20": "T21",
     "T21": "T22",
     "T22": "T12",
     "T23": "T33",
     "T24": "T31",
     "T25": "hunter ? T26 : T27",
     "T26": "hunt",
     "T27": "T28",
     "T28": "T29",
     "T29": "T33",
     "T31": "T32",
     "T32": "T33",
     "T33": "end"
    },
    "reveal": {
     "4|hunter": [
      "T02",
      "T03",
      "T04",
      "T05",
      "T06",
      "T11"
     ],
     "5|hunter": [
      "T02",
      "T03",
      "T04",
      "T05",
      "T06",
      "T11"
     ],
     "6|hunter": [
      "T02",
      "T04",
      "T05",
      "T11"
     ],
     "7|hunter": [
      "T02",
      "T04",
      "T05",
      "T11"
     ],
     "8|hunter": [
      "T02",
      "T04",
      "T05",
      "T11"
     ],
     "9|hunter": [
      "T02",
      "T04",
      "T05",
      "T11"
     ],
     "10|hunter": [
      "T02",
      "T04",
      "T05",
      "T11"
     ]
    },
    "questByCountRound": {
     "4": {
      "1": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "2": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "3": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "4": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ]
     },
     "5": {
      "1": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "2": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "3": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "4": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "5": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ]
     },
     "6": {
      "1": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "2": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "3": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "4": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "5": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ]
     },
     "7": {
      "1": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "2": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "3": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "4": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "5": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ]
     },
     "8": {
      "1": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "2": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "3": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "4": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T17",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "5": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ]
     },
     "9": {
      "1": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "2": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "3": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "4": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T17",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "5": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ]
     },
     "10": {
      "1": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ],
      "2": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "3": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "4": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T17",
       "T18",
       "JUDGE",
       "T19",
       "T20",
       "T21",
       "T22"
      ],
      "5": [
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T18",
       "JUDGE",
       "T19",
       "T22"
      ]
     }
    },
    "settlement": {
     "goodWinNeed": 3,
     "evilFailNeed": "count===4 ? 2 : 3",
     "goodWin3": "T23（DC 不走三胜后猎杀：huntAfterWin=false）",
     "evilReachMax": "T25（进入最终任务）",
     "notEnd": "T19（继续下一段过渡）",
     "doubleFail": "count>=8 && round===4（未记录规则依据，工具配置；屏幕在 8 人以上第 3/4 轮另提示双失败）",
     "huntAfterWin": "false（DC 固定带盲眼猎手但三胜后不猎杀，直接 T23）",
     "victoryTail": "T02（未记录规则依据，工具配置）"
    }
   }
  }
 },
 "xia": {
  "gameId": "xiabaiwang",
  "name": "瞎掰王",
  "officialMin": 3,
  "officialMax": 9,
  "counts": [
   3,
   4,
   5,
   6,
   7,
   8,
   9,
   10
  ],
  "validCounts": [
   3,
   4,
   5,
   6,
   7,
   8,
   9
  ],
  "overMaxHint": "官方支持 3–9 人；10 人无法开局，请把人数改成 3–9 人。",
  "initScore": 3,
  "perHost": {
   "3": 3,
   "4": 3,
   "5": 2,
   "6": 2,
   "7": 2,
   "8": 1,
   "9": 1
  },
  "totalRounds": {
   "3": 9,
   "4": 12,
   "5": 10,
   "6": 12,
   "7": 14,
   "8": 8,
   "9": 9
  },
  "roles": {
   "smart": "大聪明",
   "honest": "老实人",
   "bluffer": "瞎掰人",
   "doubt": "质疑牌"
  },
  "difficulties": [
   {
    "id": 1,
    "name": "难度 1",
    "desc": "提供一个真实的类别提示。"
   },
   {
    "id": 2,
    "name": "难度 2",
    "desc": "提供三个类别提示，只有一个是真的。"
   },
   {
    "id": 3,
    "name": "难度 3",
    "desc": "没有类别提示，只能看着词语发挥。"
   }
  ],
  "countdown": {
   "choices": [
    10,
    20,
    30
   ],
   "def": 20,
   "tickSegments": [
    "C5",
    "C4",
    "C3",
    "C2",
    "C1"
   ]
  },
  "steps": [
   {
    "order": 1,
    "id": "roles",
    "name": "发身份牌 · 私下查看",
    "segs": [
     "X01T",
     "X01B"
    ],
    "hostAct": "请把身份牌发下，各自私下查看后扣好；大聪明公开身份，其余人身份保密。",
    "advance": "主持人点按钮 → 选题目难度",
    "screenRule": "只出主持提示；无逐个查看/盖回入口，不显示任何身份牌面"
   },
   {
    "order": 2,
    "id": "difficulty",
    "name": "大聪明选难度",
    "options": [
     {
      "id": 1,
      "name": "难度 1",
      "desc": "提供一个真实的类别提示。"
     },
     {
      "id": 2,
      "name": "难度 2",
      "desc": "提供三个类别提示，只有一个是真的。"
     },
     {
      "id": 3,
      "name": "难度 3",
      "desc": "没有类别提示，只能看着词语发挥。"
     }
    ],
    "advance": "主持人点选 1/2/3 → 题卡与提示",
    "screenRule": "只显示三档难度说明，不显示题面与答案"
   },
   {
    "order": 3,
    "id": "question",
    "name": "题卡与提示",
    "hostAct": "请换一张本轮之前没用过的新题卡，正面朝上放到桌上；按所选难度给出类别提示，不要露出答案面",
    "advance": "主持人点按钮 → X02 老实人看答案",
    "screenRule": "只显示主持提示；不显示题面与答案"
   },
   {
    "order": 4,
    "id": "answer",
    "name": "老实人看答案",
    "segs": [
     "X02T",
     "X02B"
    ],
    "hostAct": "请把答案给老实人看一眼，看完收回；其他玩家保持闭眼。",
    "advance": "主持人点下一步 → 看答案计时",
    "screenRule": "只出主持提示「请把答案给老实人看一眼，看完收回」，不显示正确答案"
   },
   {
    "order": 5,
    "id": "count",
    "name": "看答案计时",
    "countdown": {
     "choices": [
      10,
      20,
      30
     ],
     "def": 20
    },
    "hostAct": "请把答案给老实人看一眼，看完收回；其他玩家保持闭眼。",
    "advance": "倒计时到 0 或点提前结束 → X02E 题卡翻回",
    "screenRule": "只显示秒数与主持提示，不显示正确答案"
   },
   {
    "order": 6,
    "id": "flip",
    "name": "题卡翻回",
    "segs": [
     "X02E"
    ],
    "hostAct": "请让老实人把题卡翻回正面放回桌上，确认答案已盖住。",
    "advance": "主持人点下一步 → X03 发言",
    "screenRule": "只出主持提示；X02E 为手动段，播完不自动跳"
   },
   {
    "order": 7,
    "id": "talk",
    "name": "轮流解释与追问",
    "segs": [
     "X03T",
     "X03B"
    ],
    "hostAct": "按顺序请每位玩家解释词语；大聪明可以随时追问，需要时把质疑牌给一位玩家（最多一人）。",
    "advance": "主持人点下一步 → 指认老实人与质疑牌",
    "screenRule": "按大聪明左手边排发言顺序，提示可随时追问与质疑牌；不显示答案"
   },
   {
    "order": 8,
    "id": "accuse",
    "name": "指认老实人与质疑牌",
    "inputs": [
     "data-xia-accuse",
     "data-xia-accuse-kind(honest|bluffer)",
     "data-xia-doubt(0|seat)",
     "data-xia-doubt-kind(bluffer|honest)"
    ],
    "advance": "主持人核对实体身份牌后点确认 → 本局结算",
    "screenRule": "只记录主持报入的指认与质疑牌结果；不显示身份牌面与答案"
   },
   {
    "order": 9,
    "id": "result",
    "name": "本局结算",
    "advance": "下一轮（换身份牌与题卡）或打满看最终结算",
    "screenRule": "只显示分数变动与主持口头公布答案提示；不显示身份牌面与答案"
   },
   {
    "order": 10,
    "id": "next",
    "name": "换人换题",
    "rule": "大聪明传给左手边（P1→P2→…→Pn→P1），清难度/指认/质疑牌/单轮口吻，轮次+1，换身份牌与新题卡",
    "advance": "回到 X01 发身份牌"
   },
   {
    "order": 11,
    "id": "settle",
    "name": "最终结算",
    "rule": "打满总局数：总分排名、唯一/并列赢家、每局得分记录、重开一局清空分数/轮次/历史",
    "advance": "重开一局"
   }
  ],
  "scoring": {
   "initScore": 3,
   "accuseHonest": "猜中老实人：大聪明与老实人（被指认者）各 +难度 N",
   "accuseBluffer": "指到瞎掰人：被指认的瞎掰人 +难度 N",
   "doubtBluffer": "质疑牌给到瞎掰人：大聪明 +1、该瞎掰人 -1",
   "doubtHonest": "质疑牌给到老实人：大聪明 -3、老实人不扣",
   "noDoubt": "不使用质疑牌：不加不减"
  },
  "privacy": {
   "identityPrompt": "请把身份牌发下，各自私下查看后扣好",
   "answerPrompt": "请把答案给老实人看一眼，看完收回",
   "rules": [
    "屏幕不出现身份牌面、逐个点开查看身份、盖回等翻牌入口与步骤",
    "屏幕不显示正确答案（看答案计时页也不显示）",
    "指认与质疑牌结果由主持人核对实体身份牌后点选报入，计分口径不变"
   ]
  },
  "segments": {
   "X01T": {
    "phase": "xia",
    "label": "身份确认 · 教学",
    "act": "发身份牌 · 私下查看",
    "hostAct": "请把身份牌发下，各自私下查看后扣好；大聪明公开身份，其余人身份保密。",
    "condition": null,
    "auto": false,
    "p": [
     12,
     4
    ],
    "lines": [
     {
      "id": "L075",
      "text": "请每个人确认自己的身份。大聪明请亮明身份，你是这一轮唯一负责判断的人。",
      "file": "L075.mp3",
      "duration": 7.632,
      "pauseAfter": 12
     },
     {
      "id": "L076",
      "text": "其余玩家中，有一位老实人，他知道正确答案；剩下的，都是瞎掰人。",
      "file": "L076.mp3",
      "duration": 6.6,
      "pauseAfter": 4
     },
     {
      "id": "L077",
      "text": "看清身份后，不要向任何人透露。",
      "file": "L077.mp3",
      "duration": 3.36,
      "pauseAfter": 0
     }
    ],
    "tip": {
     "id": "L078",
     "text": "请注意，身份牌只看自己那一张。",
     "file": "L078.mp3",
     "duration": 3.552,
     "playWhen": "教学口吻（teachNow()）"
    }
   },
   "X01B": {
    "phase": "xia",
    "label": "身份确认 · 播报",
    "act": "发身份牌 · 私下查看",
    "hostAct": "请把身份牌发下，各自私下查看后扣好；大聪明公开身份，其余人身份保密。",
    "condition": null,
    "auto": false,
    "p": [
     10
    ],
    "lines": [
     {
      "id": "L079",
      "text": "请看自己的身份牌：大聪明亮明身份，老实人待会看答案，其余人负责编。",
      "file": "L079.mp3",
      "duration": 7.152,
      "pauseAfter": 10
     },
     {
      "id": "L080",
      "text": "看完不要说出来。",
      "file": "L080.mp3",
      "duration": 1.968,
      "pauseAfter": 0
     }
    ],
    "tip": null
   },
   "X02T": {
    "phase": "xia",
    "label": "老实人看答案 · 教学",
    "act": "老实人看答案",
    "hostAct": "请把答案给老实人看一眼，看完收回；其他玩家保持闭眼。",
    "condition": null,
    "auto": false,
    "p": [
     0
    ],
    "lines": [
     {
      "id": "L081",
      "text": "现在请所有人闭眼。老实人，请睁开眼睛，查看题目背后的正确答案。记住它，然后闭眼。",
      "file": "L081.mp3",
      "duration": 9.168,
      "pauseAfter": 0
     },
     {
      "id": "L082",
      "text": "其他人保持闭眼，不要偷看。",
      "file": "L082.mp3",
      "duration": 3.024,
      "pauseAfter": 0
     }
    ],
    "tip": {
     "id": "L083",
     "text": "请注意，只有老实人睁眼，答案不要念出来。",
     "file": "L083.mp3",
     "duration": 4.248,
     "playWhen": "教学口吻（teachNow()）"
    }
   },
   "X02B": {
    "phase": "xia",
    "label": "老实人看答案 · 播报",
    "act": "老实人看答案",
    "hostAct": "请把答案给老实人看一眼，看完收回；其他玩家保持闭眼。",
    "condition": null,
    "auto": false,
    "p": [],
    "lines": [
     {
      "id": "L084",
      "text": "所有人闭眼，老实人看答案。",
      "file": "L084.mp3",
      "duration": 3.024,
      "pauseAfter": 0
     }
    ],
    "tip": null
   },
   "X02E": {
    "phase": "xia",
    "label": "题卡翻回",
    "act": "把题卡翻回去",
    "hostAct": "请让老实人把题卡翻回正面放回桌上，确认答案已盖住。",
    "condition": null,
    "auto": false,
    "p": [],
    "lines": [
     {
      "id": "L085",
      "text": "看完答案，请把题卡翻回去，正面朝上放回桌上。",
      "file": "L085.mp3",
      "duration": 4.944,
      "pauseAfter": 0
     }
    ],
    "tip": null
   },
   "X03T": {
    "phase": "xtalk",
    "label": "发言阶段 · 教学",
    "act": "依次发言",
    "hostAct": "按顺序请每位玩家解释词语；大聪明可以随时追问，需要时把质疑牌给一位玩家（最多一人）。",
    "condition": null,
    "auto": false,
    "p": [
     0,
     0
    ],
    "lines": [
     {
      "id": "L086",
      "text": "所有人睁眼。现在进入发言阶段。请每位玩家依次描述这个词的含义。",
      "file": "L086.mp3",
      "duration": 7.416,
      "pauseAfter": 0
     },
     {
      "id": "L087",
      "text": "老实人，如实说出你看到的答案。瞎掰人，编一个听起来足够合理的解释。",
      "file": "L087.mp3",
      "duration": 7.2,
      "pauseAfter": 0
     },
     {
      "id": "L088",
      "text": "大聪明，听清楚每个人的说法，你可以提问，也可以使用你手里的质疑牌。",
      "file": "L088.mp3",
      "duration": 6.576,
      "pauseAfter": 0
     }
    ],
    "tip": {
     "id": "L089",
     "text": "请注意，瞎掰人的解释要像真的，不要太短。",
     "file": "L089.mp3",
     "duration": 4.704,
     "playWhen": "教学口吻（teachNow()）"
    }
   },
   "X03B": {
    "phase": "xtalk",
    "label": "发言阶段 · 播报",
    "act": "依次发言",
    "hostAct": "按顺序请每位玩家解释词语；大聪明可以随时追问，需要时把质疑牌给一位玩家（最多一人）。",
    "condition": null,
    "auto": false,
    "p": [],
    "lines": [
     {
      "id": "L090",
      "text": "所有人睁眼，依次发言：老实人说真答案，其他人编一个。",
      "file": "L090.mp3",
      "duration": 5.712,
      "pauseAfter": 0
     },
     {
      "id": "L091",
      "text": "大聪明开始判断。",
      "file": "L091.mp3",
      "duration": 2.208,
      "pauseAfter": 0
     }
    ],
    "tip": null
   }
  }
 }
};
