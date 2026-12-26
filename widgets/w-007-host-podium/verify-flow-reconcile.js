// W-007 阿瓦隆流程定档 vs 页面实际行为 对账脚本（运行：node F:\\ai\\zhuoyou\\widgets\\w-007-host-podium\\verify-flow-reconcile.js）
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const { spawn } = require('child_process');
const ROOT = 'f:\\ai\\zhuoyou';
const WID = path.join(ROOT, 'widgets', 'w-007-host-podium');
const CDP_PORT = 9234, HTTP_PORT = 8942;
const URL = `http://127.0.0.1:${HTTP_PORT}/widgets/w-007-host-podium/design-host-podium.html`;
const sleep = ms => new Promise(r => setTimeout(r, ms));

function loadSpec() {
  const ctx = { window: {} }; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(WID, 'data', 'host-podium-flow-spec.js'), 'utf8'), ctx);
  return ctx.window.HOST_PODIUM_FLOW_SPEC;
}
const rows = [];
let pass = 0, fail = 0;
function check(cat, item, expected, actual) {
  const ok = JSON.stringify(expected) === JSON.stringify(actual);
  if (ok) pass++; else fail++;
  rows.push({ ok, cat, item, expected, actual });
}
const J = v => JSON.stringify(v);

async function main() {
  const spec = loadSpec();
  const srv = spawn('python', ['-m', 'http.server', String(HTTP_PORT), '--bind', '127.0.0.1'], { cwd: ROOT, stdio: 'ignore' });
  const chr = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
    '--headless=new', `--remote-debugging-port=${CDP_PORT}`,
    `--user-data-dir=${path.join(ROOT, '.screenshots', '.tmp-cdp-w007recon')}`,
    '--window-size=1440,900', '--hide-scrollbars', '--disable-gpu', '--no-first-run', '--autoplay-policy=no-user-gesture-required', 'about:blank'
  ], { stdio: 'ignore' });
  const killAll = () => { try { chr.kill(); } catch (e) {} try { srv.kill(); } catch (e) {} };
  process.on('exit', killAll);
  let list;
  for (let i = 0; i < 40; i++) { try { list = await (await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`)).json(); if (list.length) break; } catch (e) {} await sleep(300); }
  const page = list.find(t => t.type === 'page') || list[0];
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  let id = 0; const pending = new Map(); const exc = [];
  ws.onmessage = ev => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } if (m.method === 'Runtime.exceptionThrown') exc.push(JSON.stringify(m.params.exceptionDetails)); };
  await new Promise(r => ws.onopen = r);
  const send = (method, params = {}) => new Promise(res => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
  await send('Page.enable'); await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: URL });
  await sleep(3500);
  const evalJS = async expr => {
    let code = expr;
    const t = String(expr).trim();
    if (/^(var|const|let)\s/.test(t) && t.indexOf('return') >= 0 && t.indexOf('(function') !== 0) code = '(function(){' + t + '})()';
    const r = await send('Runtime.evaluate', { expression: code, returnByValue: true, awaitPromise: true });
    if (r.result.exceptionDetails) return 'ERR ' + JSON.stringify(r.result.exceptionDetails);
    return r.result.result.value;
  };
  const pageData = JSON.parse(await evalJS(`JSON.stringify({D:window.HOST_PODIUM_DATA, LN:window.W007_LINES})`));
  const D = pageData.D, LN = pageData.LN;
  const quest = D.games.find(g => g.id === 'quest');
  const board = bid => quest.boards.find(b => b.id === bid);
  const camp = rid => (D.roleMeta[rid] && D.roleMeta[rid].camp) || 'pending';

  // ===== 1. 档位（人数） =====
  check('身份配置', '支持人数档位', spec.counts, quest.counts);
  check('身份配置', '档位列表(boards)', ['standard', 'recommended', 'directors-cut'], quest.boards.map(b => b.id));

  // ===== 2. 身份配置（各板 × 各人数） =====
  for (const bid of ['standard', 'recommended', 'directors-cut']) {
    for (const c of spec.counts) {
      const exp = spec.identities[bid].byCount[c];
      const req = board(bid).required[c] || {};
      const actualRoles = {};
      let g = 0, e = 0;
      for (const k of Object.keys(req).sort()) { actualRoles[k] = req[k]; if (camp(k) === 'good') g += req[k]; else if (camp(k) === 'evil') e += req[k]; }
      const expRoles = {}; for (const k of Object.keys(exp.roles).sort()) expRoles[k] = exp.roles[k];
      check('身份配置', bid + ' / ' + c + ' 人 身份与数量', { good: exp.good, evil: exp.evil, roles: expRoles }, { good: g, evil: e, roles: actualRoles });
    }
  }

  // ===== 3. 每轮规则 =====
  for (const c of spec.counts) {
    const rr = spec.roundRules.byCount[c];
    const actualAmulet = (D.audio.amuletRounds[c] || []);
    check('每轮规则', c + ' 人 护身符发放轮', rr.amuletRounds, actualAmulet);
    // doubleFail 行为（standard）
    for (let r = 1; r <= 5; r++) {
      const got = await evalJS(`(function(){var s=window.__w007; s.boardId='standard'; s.picked={}; s.count=${c}; s.round=${r}; return window.__w007Api.doubleFail();})()`);
      const exp = c >= 7 && r === 4;
      check('每轮规则', c + ' 人 第' + r + '轮 doubleFail(standard)', exp, got);
    }
  }

  // ===== 4. 逐步：台词 / 停顿 / 自动-手动 / 停留时长 / 条件 =====
  const pageSegs = {};
  for (const s of D.audio.segments) if (/^T/.test(s.id)) pageSegs[s.id] = s;
  for (const sid of Object.keys(spec.segments)) {
    const sp = spec.segments[sid], ps = pageSegs[sid];
    if (!ps) { check('每句台词', sid + ' 段存在', true, false); continue; }
    const lns = LN.segments[sid] || { ids: [], tip: null };
    const expLines = sp.lines.map(l => ({ id: l.id, text: l.text, duration: l.duration, pauseAfter: l.pauseAfter }));
    const actLines = lns.ids.map((lid, i) => ({ id: lid, text: LN.lines[lid] && LN.lines[lid].t, duration: LN.lines[lid] && LN.lines[lid].d, pauseAfter: (ps.p && ps.p[i]) || 0 }));
    check('每句台词', sid + ' 全部台词原文/音频时长/句后停顿', expLines, actLines);
    check('每句台词', sid + ' 元信息(阶段/名称/动作/条件)', { phase: sp.phase, label: sp.label, act: sp.act, condition: sp.condition }, { phase: ps.phase, label: ps.label, act: ps.act, condition: ps.if || null });
    check('每句台词', sid + ' 规则提醒', sp.tip ? { id: sp.tip.id, text: sp.tip.text } : null, ps.tip ? { id: lns.tip, text: ps.tip } : null);
    // 自动/手动
    const actAuto = !!ps.auto;
    check('自动/手动', sid + ' 自动推进?', sp.auto, actAuto);
    if (sp.auto) {
      if (!sp.identityHold && sp.lines.length) {
        const hold = await evalJS(`(function(){var s=window.__w007; s.count=5; return window.__w007Api.autoHoldSec('${sid}');})()`);
        check('停留时长', sid + ' 有播报停留(ended+1.5s)', 1.5, hold);
      }
    }
  }
  // 身份阶段范围与公式（对账脚本显式核对：T01 + reveal T02–T11，每档 4–10 人）
  for (const sid of spec.identityHold.segments) {
    for (const c of spec.counts) {
      const actual = await evalJS(`(function(){var s=window.__w007; s.count=${c}; return JSON.stringify({ id: window.__w007Api.isIdentityHoldSeg('${sid}'), hold: window.__w007Api.identityHoldSec(${c}), auto: window.__w007Api.autoHoldSec('${sid}') });})()`);
      const a = JSON.parse(actual);
      check('停留时长', '身份阶段公式 ' + sid + ' ' + c + '人 = 3.5+(人数-4)*0.5', { id: true, hold: spec.identityHold.byCount[c], auto: spec.identityHold.byCount[c] }, a);
    }
  }
  for (const sid of ['T00', 'T34', 'T17', 'T22', 'T33']) {
    const hold = await evalJS(`(function(){var s=window.__w007; s.count=10; return JSON.stringify({ id: window.__w007Api.isIdentityHoldSeg('${sid}'), hold: window.__w007Api.autoHoldSec('${sid}') });})()`);
    check('停留时长', sid + ' 非身份阶段保持 ended+1.5s（10 人也不加）', { id: false, hold: 1.5 }, JSON.parse(hold));
  }
  // 无播报段按字数估算最低 8 秒（用非身份的 T00 临时清空音频行模拟）
  const unvoiced = await evalJS(`(function(){var s=window.__w007,a=window.__w007Api,L=window.W007_LINES; var bak=L.segments.T00.ids; L.segments.T00.ids=[]; s.lines=[]; s.count=10; var v=a.autoHoldSec('T00'); L.segments.T00.ids=bak; s.lines=null; return v;})()`);
  check('停留时长', '非身份无播报段按字数估算最低 8s（T00 模拟无音频）', 8, unvoiced);

  // ===== 5. 流程链：nextFrom =====
  function victoryTailExp(count, hunter, dc) {
    if (count === 4) return 'T37';
    if (dc) return 'T02';
    return count >= 7 ? 'T38' : 'T02';
  }
  function nextExp(id, st) {
    const { count, round, hunter, dc } = st;
    const amulet = spec.roundRules.byCount[count].amuletRounds.indexOf(round) >= 0;
    const df = dc ? (count >= 8 && round === 4) : (count >= 7 && round === 4);
    switch (id) {
      case 'T00': return 'T01';
      case 'T01': return 'T34';
      case 'T34': return dc ? victoryTailExp(count, hunter, dc) : (hunter ? 'T35' : 'T36');
      case 'T35': case 'T36': return victoryTailExp(count, hunter, dc);
      case 'T37': return count >= 7 ? 'T38' : 'T02';
      case 'T38': return 'T02';
      case 'T11': return 'T12';
      case 'T12': return 'T13'; case 'T13': return 'T14'; case 'T14': return 'T15'; case 'T15': return 'T16';
      case 'T16': return df ? 'T17' : 'T18';
      case 'T17': return 'T18'; case 'T18': return 'judge';
      case 'T19': return amulet ? 'T20' : 'T22';
      case 'T20': return 'T21'; case 'T21': return 'T22'; case 'T22': return 'T12';
      case 'T23': return 'T33'; case 'T24': return 'T31';
      case 'T25': return hunter ? 'T26' : 'T27';
      case 'T26': return 'hunt';
      case 'T27': return 'T28'; case 'T28': return 'T29'; case 'T29': return 'T33';
      case 'T31': return 'T32'; case 'T32': return 'T33'; case 'T33': return 'end';
    }
    return null;
  }
  const nextIds = Object.keys(spec.flows.next);
  for (const count of [4, 5, 6, 7, 8, 10]) {
    for (const hunter of [false, true]) {
      for (const dc of [false, true]) {
        if (dc && !hunter) continue; // DC 配置都带 blind-hunter
        for (const round of [1, 4]) {
          const st = { count, round, hunter, dc };
          const bid = dc ? 'directors-cut' : (hunter ? 'recommended' : 'standard');
          const expAll = {}; const actAll = {};
          for (const sid of nextIds) {
            expAll[sid] = nextExp(sid, st);
            actAll[sid] = await evalJS(`(function(){var s=window.__w007; s.boardId='${bid}'; s.picked=${hunter ? "{'blind-hunter':true}" : '{}'}; s.count=${count}; s.round=${round}; return window.__w007Api.nextFrom('${sid}');})()`);
          }
          check('每轮段序', `nextFrom 全表 ${count}人/${hunter ? '有猎手' : '无猎手'}/${dc ? 'DC' : '标准'}/第${round}轮`, expAll, actAll);
        }
      }
    }
  }

  // ===== 6. 揭露段序 revealSeq =====
  for (const c of spec.counts) {
    for (const hunter of [false, true]) {
      const exp = spec.flows.reveal.standard[c + '|' + (hunter ? 'hunter' : 'nohunter')];
      const got = await evalJS(`(function(){var s=window.__w007; s.boardId='standard'; s.picked=${hunter ? "{'blind-hunter':true}" : '{}'}; s.count=${c}; return window.__w007Api.revealSeq();})()`);
      check('每轮段序', '揭露段序 ' + c + '人 ' + (hunter ? '有猎手' : '无猎手'), exp, got);
    }
  }
  for (const c of spec.counts) {
    const exp = spec.flows.reveal['directors-cut'].variants[c + '|hunter'];
    const got = await evalJS(`(function(){var s=window.__w007; s.boardId='directors-cut'; s.picked={}; s.count=${c}; return window.__w007Api.revealSeq();})()`);
    check('每轮段序', '揭露段序 ' + c + '人 DC（未记录规则依据，按工具配置）', exp, got);
  }

  // ===== 7. 每轮段序（T12→…→T22） =====
  for (const c of spec.counts) {
    for (const r of Object.keys(spec.flows.questByCountRound[c])) {
      const exp = spec.flows.questByCountRound[c][r];
      const got = [];
      let cur = 'T12', guard = 0;
      while (cur && guard < 30) {
        if (cur === 'judge') { got.push('JUDGE'); cur = 'T19'; guard++; continue; }
        got.push(cur);
        if (cur === 'T22') break;
        cur = await evalJS(`(function(){var s=window.__w007; s.boardId='standard'; s.picked={}; s.count=${c}; s.round=${r}; return window.__w007Api.nextFrom('${cur}');})()`);
        guard++;
      }
      check('每轮段序', c + ' 人 第' + r + '轮 段序', exp, got);
    }
  }

  // ===== 8. 终局条件 =====
  // 3 胜 → T23 / T24
  const goodNoHunter = await evalJS(`(function(){var s=window.__w007,a=window.__w007Api; a.resetNewGame(); s.boardId='standard'; s.picked={}; s.count=6; s.good=2; s.bad=0; a.afterJudge(true); return JSON.stringify({cur:s.curId,good:s.good});})()`);
  check('终局条件', '无猎手 第3次成功 → T23 正义方三胜', { cur: 'T23', good: 3 }, JSON.parse(goodNoHunter));
  const goodHunter = await evalJS(`(function(){var s=window.__w007,a=window.__w007Api; a.resetNewGame(); s.boardId='recommended'; s.picked={}; s.count=6; s.good=2; s.bad=0; a.afterJudge(true); return JSON.stringify({cur:s.curId,good:s.good});})()`);
  check('终局条件', '有猎手 第3次成功 → T24 三胜后猎杀', { cur: 'T24', good: 3 }, JSON.parse(goodHunter));
  const goodOne = await evalJS(`(function(){var s=window.__w007,a=window.__w007Api; a.resetNewGame(); s.boardId='standard'; s.picked={}; s.count=6; s.good=0; s.bad=0; a.afterJudge(true); return JSON.stringify({cur:s.curId,good:s.good});})()`);
  check('终局条件', '1 次成功 → 不终局，继续 T19', { cur: 'T19', good: 1 }, JSON.parse(goodOne));
  const goodTwo = await evalJS(`(function(){var s=window.__w007,a=window.__w007Api; a.resetNewGame(); s.boardId='standard'; s.picked={}; s.count=6; s.good=1; s.bad=0; a.afterJudge(true); return JSON.stringify({cur:s.curId,good:s.good});})()`);
  check('终局条件', '2 次成功 → 不终局，继续 T19', { cur: 'T19', good: 2 }, JSON.parse(goodTwo));
  const badOne6 = await evalJS(`(function(){var s=window.__w007,a=window.__w007Api; a.resetNewGame(); s.boardId='standard'; s.picked={}; s.count=6; s.good=0; s.bad=0; a.afterJudge(false); return JSON.stringify({cur:s.curId,bad:s.bad});})()`);
  check('终局条件', '6 人 1 次失败 → 不终局，继续 T19', { cur: 'T19', bad: 1 }, JSON.parse(badOne6));
  const badTwo6 = await evalJS(`(function(){var s=window.__w007,a=window.__w007Api; a.resetNewGame(); s.boardId='standard'; s.picked={}; s.count=6; s.good=0; s.bad=1; a.afterJudge(false); return JSON.stringify({cur:s.curId,bad:s.bad});})()`);
  check('终局条件', '6 人 2 次失败 → 不终局，继续 T19', { cur: 'T19', bad: 2 }, JSON.parse(badTwo6));
  const badThree6 = await evalJS(`(function(){var s=window.__w007,a=window.__w007Api; a.resetNewGame(); s.boardId='standard'; s.picked={}; s.count=6; s.good=0; s.bad=2; a.afterJudge(false); return JSON.stringify({cur:s.curId,bad:s.bad});})()`);
  check('终局条件', '6 人 3 次失败 → T25 进入最终任务', { cur: 'T25', bad: 3 }, JSON.parse(badThree6));
  const badTwo4 = await evalJS(`(function(){var s=window.__w007,a=window.__w007Api; a.resetNewGame(); s.boardId='standard'; s.picked={}; s.count=4; s.good=0; s.bad=1; a.afterJudge(false); return JSON.stringify({cur:s.curId,bad:s.bad});})()`);
  check('终局条件', '4 人 2 次失败 → T25 进入最终任务', { cur: 'T25', bad: 2 }, JSON.parse(badTwo4));
  const badOne4 = await evalJS(`(function(){var s=window.__w007,a=window.__w007Api; a.resetNewGame(); s.boardId='standard'; s.picked={}; s.count=4; s.good=0; s.bad=0; a.afterJudge(false); return JSON.stringify({cur:s.curId,bad:s.bad});})()`);
  check('终局条件', '4 人 1 次失败 → 不终局，继续 T19', { cur: 'T19', bad: 1 }, JSON.parse(badOne4));

  // ===== 9. 身份/阵营提示改写后的台词（T34 L008/L009） =====
  const t34 = spec.segments.T34;
  check('身份/阵营提示', 'T34 L008 故事口吻改写文本（页面 lines.js）', t34.lines[1].text, LN.lines.L008 && LN.lines.L008.t);
  check('身份/阵营提示', 'T34 L009 故事口吻改写文本（页面 lines.js）', t34.lines[2].text, LN.lines.L009 && LN.lines.L009.t);
  check('身份/阵营提示', 'T34 数据 say 与 lines.js 一致', [t34.lines[1].text, t34.lines[2].text], [pageSegs.T34.say[1], pageSegs.T34.say[2]]);
  for (const lid of ['L008', 'L009']) {
    const f = path.join(WID, 'audio', lid + '.mp3');
    const sz = fs.existsSync(f) ? fs.statSync(f).size : 0;
    check('身份/阵营提示', lid + ' 音频文件存在且非空', true, sz > 10000);
  }


  // ===== 10. 变体分组（标准版 / 官方推荐可选角色包 / 导演剪辑版 各自独立） =====
  check('变体分组', '定档 variants 分组键', ['standard', 'recommended', 'directors-cut'], Object.keys(spec.variants));
  for (const vid of ['standard', 'recommended', 'directors-cut']) {
    const v = spec.variants[vid];
    const bid = vid;
    check('变体分组', vid + ' 人数覆盖', spec.counts, v.counts);
    check('变体分组', vid + ' 身份配比（定档 vs 页面板子）', Object.keys(v.identities).map(c => { const r = v.identities[c]; return c + ':' + r.good + '/' + r.evil + ':' + Object.keys(r.roles).sort().map(k => k + 'x' + r.roles[k]).join(','); }).join('|'),
      spec.counts.map(c => { const req = board(bid).required[c] || {}; let g = 0, e = 0; for (const k in req) { if (camp(k) === 'good') g += req[k]; else if (camp(k) === 'evil') e += req[k]; } return c + ':' + g + '/' + e + ':' + Object.keys(req).sort().map(k => k + 'x' + req[k]).join(','); }).join('|'));
    // 每轮段序（按变体板子）
    for (const c of spec.counts) {
      for (const r of Object.keys(v.flows.questByCountRound[c])) {
        const exp = v.flows.questByCountRound[c][r];
        const got = [];
        let cur = 'T12', guard = 0;
        while (cur && guard < 30) {
          if (cur === 'judge') { got.push('JUDGE'); cur = 'T19'; guard++; continue; }
          got.push(cur);
          if (cur === 'T22') break;
          cur = await evalJS(`(function(){var s=window.__w007; s.boardId='${bid}'; s.picked={}; s.count=${c}; s.round=${r}; return window.__w007Api.nextFrom('${cur}');})()`);
          guard++;
        }
        check('变体分组', vid + ' ' + c + '人 第' + r + '轮 段序', exp, got);
      }
    }
    // 结算：3 胜 / 失败阈值 / 继续 / 双失败
    const goodTarget = (vid === 'directors-cut') ? 'T23' : (vid === 'recommended' ? 'T24' : 'T23');
    const g3 = await evalJS(`(function(){var s=window.__w007,a=window.__w007Api; a.resetNewGame(); s.boardId='${bid}'; s.picked={}; s.count=6; s.good=2; s.bad=0; a.afterJudge(true); return JSON.stringify({cur:s.curId,good:s.good});})()`);
    check('变体分组', vid + ' 三次成功结算', { cur: goodTarget, good: 3 }, JSON.parse(g3));
    const b3 = await evalJS(`(function(){var s=window.__w007,a=window.__w007Api; a.resetNewGame(); s.boardId='${bid}'; s.picked={}; s.count=6; s.good=0; s.bad=2; a.afterJudge(false); return JSON.stringify({cur:s.curId,bad:s.bad});})()`);
    check('变体分组', vid + ' 六人三次失败结算', { cur: 'T25', bad: 3 }, JSON.parse(b3));
    const b2_4 = await evalJS(`(function(){var s=window.__w007,a=window.__w007Api; a.resetNewGame(); s.boardId='${bid}'; s.picked={}; s.count=4; s.good=0; s.bad=1; a.afterJudge(false); return JSON.stringify({cur:s.curId,bad:s.bad});})()`);
    check('变体分组', vid + ' 四人两次失败结算', { cur: 'T25', bad: 2 }, JSON.parse(b2_4));
    for (const c of spec.counts) for (let r = 1; r <= 5; r++) {
      const got = await evalJS(`(function(){var s=window.__w007; s.boardId='${bid}'; s.picked={}; s.count=${c}; s.round=${r}; return window.__w007Api.doubleFail();})()`);
      const exp = vid === 'directors-cut' ? (c >= 8 && r === 4) : (c >= 7 && r === 4);
      check('变体分组', vid + ' ' + c + '人 第' + r + '轮 doubleFail', exp, got);
    }
  }
  check('变体分组', '定档标准/推荐已核、导演剪辑版标记未记录', { standard: true, recommended: true, 'directors-cut': false }, { standard: spec.variants.standard.verified, recommended: spec.variants.recommended.verified, 'directors-cut': spec.variants['directors-cut'].verified });
  const mdHead = fs.readFileSync(path.join(WID, 'host-podium-flow-spec.md'), 'utf8').split('\n').slice(0, 6).join('\n');
  check('工具定位', '定档 md 最前面含「工具定位」前置约束', true, /## 工具定位（全篇前置约束）/.test(mdHead) && /不是电子棋盘/.test(mdHead));

  // ===== 11. 私密信息不上屏（默认有主持 / 无主持自助单独入口默认关闭 / 扣置牌不公开牌面） =====
  await evalJS(`(function(){var s=window.__w007,a=window.__w007Api; s.boardId='directors-cut'; s.count=4; s.picked={}; a.resetNewGame(); s.selfSeatMode=false; a.loadSeg('T34', false); return true;})()`);
  await sleep(200);
  const defStage = JSON.parse(await evalJS(`JSON.stringify({seatBtns:document.querySelectorAll('#stage [data-seat]').length, selfBtns:document.querySelectorAll('#stage [data-selfseat]').length, cardface:document.querySelectorAll('#stage .cardface').length, redeal:!!document.getElementById('redealBtn'), text:(document.getElementById('stage')||{}).textContent||''})`));
  check('私密信息', '默认有主持 T34 无翻牌入口/无牌面/无重新发牌', { seatBtns: 0, selfBtns: 0, cardface: 0, redeal: false }, { seatBtns: defStage.seatBtns, selfBtns: defStage.selfBtns, cardface: defStage.cardface, redeal: defStage.redeal });
  check('私密信息', '默认有主持 T34 仅文字提示「请各自查看手中的身份牌，不要给旁人看」', true, /请各自查看手中的身份牌，不要给旁人看/.test(defStage.text));
  await evalJS(`document.getElementById('backBtn').click()`); await sleep(250);
  const toggle0 = await evalJS(`(function(){var t=document.getElementById('selfSeatToggle'); return t?JSON.stringify({pressed:t.getAttribute('aria-pressed'), text:t.textContent, mode:window.__w007.selfSeatMode}):'missing';})()`);
  check('私密信息', '配置页存在无主持自助开关且默认关闭', true, toggle0 !== 'missing' && JSON.parse(toggle0).pressed === 'false' && JSON.parse(toggle0).mode === false);
  await evalJS(`document.getElementById('selfSeatToggle').click()`); await sleep(200);
  await evalJS(`(function(){var s=window.__w007; s.boardId='directors-cut'; s.count=4; s.picked={}; window.__w007Api.loadSeg('T34', false); return true;})()`); await sleep(200);
  const ss1 = JSON.parse(await evalJS(`JSON.stringify({selfBtns:document.querySelectorAll('#stage [data-selfseat]').length, first:(document.querySelector('#stage [data-selfseat]')||{}).dataset||null, cardface:document.querySelectorAll('#stage .cardface').length, text:(document.getElementById('stage')||{}).textContent||'', mode:window.__w007.selfSeatMode, cur:window.__w007.curId, seen:window.__w007.deal&&window.__w007.deal.seen, openSeat:window.__w007.deal&&window.__w007.deal.openSeat})`));
  check('私密信息', '无主持自助：一次只显示当前 P1 一张入口', { selfBtns: 1, seat: '0', cardface: 0 }, { selfBtns: ss1.selfBtns, seat: ss1.first ? ss1.first.selfseat : null, cardface: ss1.cardface });
  await evalJS(`document.getElementById('selfSeatOpen').click()`); await sleep(200);
  const ss2 = JSON.parse(await evalJS(`JSON.stringify({selfBtns:document.querySelectorAll('#stage [data-selfseat]').length, cover:!!document.getElementById('seatCoverBtn'), shown:(document.querySelector('#stage .cardface')||document.querySelector('#stage .st-tip')||{}).textContent||'', openSeat:window.__w007.deal.openSeat})`));
  check('私密信息', '无主持自助：点开只显示本人一张 + 立即盖回按钮', { selfBtns: 0, cover: true, openSeat: 0 }, { selfBtns: ss2.selfBtns, cover: ss2.cover, openSeat: ss2.openSeat });
  await evalJS(`document.getElementById('seatCoverBtn').click()`); await sleep(200);
  const ss3 = JSON.parse(await evalJS(`JSON.stringify({selfBtns:document.querySelectorAll('#stage [data-selfseat]').length, next:(document.querySelector('#stage [data-selfseat]')||{}).dataset||null, cardface:document.querySelectorAll('#stage .cardface').length, seen:window.__w007.deal.seen, openSeat:window.__w007.deal.openSeat})`));
  check('私密信息', '无主持自助：盖回后转下一位，P1 不能再翻', { selfBtns: 1, nextSeat: '1', cardface: 0, seen0: true, openSeat: null }, { selfBtns: ss3.selfBtns, nextSeat: ss3.next ? ss3.next.selfseat : null, cardface: ss3.cardface, seen0: !!(ss3.seen && ss3.seen[0]), openSeat: ss3.openSeat });
  for (let k = 0; k < 3; k++) { await evalJS(`(document.getElementById('selfSeatOpen')||{click:function(){}}).click()`); await sleep(80); await evalJS(`(document.getElementById('seatCoverBtn')||{click:function(){}}).click()`); await sleep(80); }
  const ss4 = await evalJS(`(document.getElementById('stage')||{}).textContent||''`);
  check('私密信息', '无主持自助：全部看完后不再给翻牌入口', true, /所有座位都已看完并盖回/.test(ss4) && (await evalJS(`document.querySelectorAll('#stage [data-selfseat]').length`)) === 0);
  // 扣置牌不公开牌面
  const asideLeak = await evalJS(`(function(){var s=window.__w007,a=window.__w007Api; a.resetNewGame(); s.boardId='directors-cut'; s.count=4; s.picked={}; var d=a.ensureDeal(); s.mode='run'; d.revealed=true; a.loadSeg('T31', false); var zh=(window.HOST_PODIUM_DATA.roleMeta[d.aside]||{}).zh||''; var tips=[...document.querySelectorAll('#stage .st-tip')].filter(function(x){return /扣置牌/.test(x.textContent) && /私下查看|不公开|面朝下 1 张/.test(x.textContent) && !/不在场/.test(x.textContent);}); var asideTxt=tips.map(function(x){return x.textContent;}).join(' '); var ledTxt=(document.getElementById('ledger')||{}).textContent||''; return JSON.stringify({asideZh:zh, asideTxt:asideTxt, leaked: asideTxt.indexOf(zh)>=0 || ledTxt.indexOf(zh)>=0, privateHint: /私下查看|不公开/.test(asideTxt+ledTxt)});})()`);
  const al = JSON.parse(asideLeak);
  check('私密信息', '扣置牌已查看时不显示牌面角色，只记「私下查看/不公开」', { leaked: false, privateHint: true }, { leaked: al.leaked, privateHint: al.privateHint });

  // ===== 12. 底线：提醒式台词、无「看屏幕牌面再操作」写法 =====
  const forbidden = /看屏幕|屏幕上的牌|按屏幕|屏幕上显示|屏幕显示/;
  let badLines = [];
  for (const sid of Object.keys(spec.segments)) {
    const sg = spec.segments[sid];
    for (const l of sg.lines) if (forbidden.test(l.text)) badLines.push(sid + ':' + l.id);
    if (sg.tip && forbidden.test(sg.tip.text)) badLines.push(sid + ':tip');
  }
  check('提醒式台词', '定档全部台词无「看屏幕牌面再操作」写法', [], badLines);
  let badPage = [];
  for (const lid of Object.keys(LN.lines)) { const t = LN.lines[lid].t || ''; if (/^L0/.test(lid) && forbidden.test(t)) badPage.push(lid); }
  check('提醒式台词', '页面 lines.js 全部台词无「看屏幕牌面再操作」写法', [], badPage);
  check('提醒式台词', '定档含底线条款（物理私有信息/提醒式/工具定位）', true, !!(spec.meta.positioning && spec.meta.bottomLines && spec.meta.bottomLines.physicalPrivateInfo && spec.meta.bottomLines.reminderOnly));

  // ===== 13. 玩家视角卡点修复：判定提示 / 猎杀问句直出按钮 / 终局赢家记录与收场结果 =====
  await evalJS(`(function(){var s=window.__w007,a=window.__w007Api; a.resetNewGame(); s.boardId='standard'; s.count=6; s.picked={}; a.loadSeg('T18', false); return true;})()`); await sleep(150);
  await evalJS(`(function(){var b=document.getElementById('nextBtn'); if(b) b.click(); return true;})()`); await sleep(200);
  const judgeUi = JSON.parse(await evalJS(`JSON.stringify({text:(document.getElementById('stage')||{}).textContent||'', next:(document.querySelector('#stage .st-next')||{}).textContent||'', ok:!!document.getElementById('judgeOk'), bad:!!document.getElementById('judgeBad')})`));
  check('玩家视角', '任务判定按钮出现时提示主持人口头报入，不再显示「点下一步」/「流程结束」', { ok: true, bad: true, prompt: true, idle: false, nextEnd: false },
    { ok: judgeUi.ok, bad: judgeUi.bad, prompt: /主持人口头报入/.test(judgeUi.text), idle: /本段播完，点「下一步」继续/.test(judgeUi.text), nextEnd: /流程结束/.test(judgeUi.next) });
  // 猎杀问句播完直接出按钮
  await evalJS(`(function(){var s=window.__w007,a=window.__w007Api; a.resetNewGame(); s.boardId='directors-cut'; s.count=5; s.picked={}; a.loadSeg('T26', true); return true;})()`);
  await evalJS(`(function(){var a=document.getElementById('au'); if(a) a.playbackRate=16; return true;})()`);
  let huntAuto = false;
  for (let i = 0; i < 80; i++) { if (await evalJS(`!!document.getElementById('huntYes')`)) { huntAuto = true; break; } await sleep(100); }
  const huntUi = JSON.parse(await evalJS(`JSON.stringify({text:(document.getElementById('stage')||{}).textContent||'', yes:!!document.getElementById('huntYes'), no:!!document.getElementById('huntNo'), nextBtn:!!document.getElementById('nextBtn')})`));
  check('玩家视角', 'T26 播完自动出「发动猎杀/放弃猎杀」并提示，不再多按一次下一步', { huntAuto: true, yes: true, no: true, prompt: true, idle: false },
    { huntAuto: huntAuto, yes: huntUi.yes, no: huntUi.no, prompt: /盲眼猎手的选择由本人当众说明/.test(huntUi.text), idle: /本段播完，点「下一步」继续/.test(huntUi.text) });
  // T32 猎杀判定：按钮记录赢家 → T33 显示结果
  await evalJS(`(function(){var s=window.__w007,a=window.__w007Api; a.resetNewGame(); s.boardId='directors-cut'; s.count=5; s.picked={}; a.loadSeg('T32', true); return true;})()`);
  await evalJS(`(function(){var a=document.getElementById('au'); if(a) a.playbackRate=16; return true;})()`);
  for (let i = 0; i < 80; i++) { if (await evalJS(`!!document.getElementById('finalEvil') && window.__w007.doneSeg`)) break; await sleep(100); }
  const t32Ui = JSON.parse(await evalJS(`JSON.stringify({good:!!document.getElementById('finalGood'), evil:!!document.getElementById('finalEvil'), text:(document.getElementById('stage')||{}).textContent||''})`));
  check('玩家视角', 'T32 猎杀判定出赢家按钮并提示主持人口头报入', { good: true, evil: true, prompt: true }, { good: t32Ui.good, evil: t32Ui.evil, prompt: /本局赢家由主持人口头报入/.test(t32Ui.text) });
  await evalJS(`document.getElementById('finalEvil').click()`); await sleep(250);
  const t32End = JSON.parse(await evalJS(`JSON.stringify({cur:window.__w007.curId,winner:window.__w007.winner,winHow:window.__w007.winHow,text:(document.getElementById('stage')||{}).textContent||''})`));
  check('玩家视角', 'T32 选邪恶方获胜 → 收场 T33 显示本局结果', { cur: 'T33', winner: 'evil', winHow: '猎杀判定', result: true }, { cur: t32End.cur, winner: t32End.winner, winHow: t32End.winHow, result: /本局结果/.test(t32End.text) && /邪恶方获胜/.test(t32End.text) && /猎杀判定/.test(t32End.text) });
  // T29 宣布胜利方：按钮记录赢家 → T33 显示结果
  await evalJS(`(function(){var s=window.__w007,a=window.__w007Api; a.resetNewGame(); s.boardId='standard'; s.count=5; s.picked={}; a.loadSeg('T29', true); return true;})()`);
  await evalJS(`(function(){var a=document.getElementById('au'); if(a) a.playbackRate=16; return true;})()`);
  for (let i = 0; i < 80; i++) { if (await evalJS(`!!document.getElementById('finalGood')`)) break; await sleep(100); }
  await evalJS(`document.getElementById('finalGood').click()`); await sleep(250);
  const t29End = JSON.parse(await evalJS(`JSON.stringify({cur:window.__w007.curId,winner:window.__w007.winner,winHow:window.__w007.winHow,text:(document.getElementById('stage')||{}).textContent||''})`));
  check('玩家视角', 'T29 选正义方获胜 → 收场 T33 显示本局结果', { cur: 'T33', winner: 'good', winHow: '最后机会指认', result: true }, { cur: t29End.cur, winner: t29End.winner, winHow: t29End.winHow, result: /本局结果/.test(t29End.text) && /正义方获胜/.test(t29End.text) && /最后机会指认/.test(t29End.text) });
  // 三胜无猎手：自动记赢家；三胜有猎手：不提前记赢家
  const winNoHunter = await evalJS(`(function(){var s=window.__w007,a=window.__w007Api; a.resetNewGame(); s.boardId='standard'; s.picked={}; s.count=6; s.good=2; a.afterJudge(true); return JSON.stringify({cur:s.curId,winner:s.winner,winHow:s.winHow});})()`);
  check('玩家视角', '三次任务成功（无猎手）自动记赢家=正义方（三次任务成功）', { cur: 'T23', winner: 'good', winHow: '三次任务成功' }, JSON.parse(winNoHunter));
  const winHunter = await evalJS(`(function(){var s=window.__w007,a=window.__w007Api; a.resetNewGame(); s.boardId='recommended'; s.picked={}; s.count=6; s.good=2; a.afterJudge(true); return JSON.stringify({cur:s.curId,winner:s.winner});})()`);
  check('玩家视角', '三次任务成功（有猎手）先不记赢家，等猎杀判定', { cur: 'T24', winner: null }, JSON.parse(winHunter));

  // ===== 14. 瞎掰王（口头解释版 · 纯主持流程 · 自动推进）定档 vs 页面 =====
  const xs = spec.xia;
  const xg = D.games.find(g => g.id === 'xiabaiwang');
  const xcfg = xg.xia;
  const xiaAnswers = (xcfg.cards || []).map(c => c.answer);
  check('瞎掰王', '人数档位 3–9（已删 10 人档）', { counts: [3, 4, 5, 6, 7, 8, 9], officialMin: 3, officialMax: 9 }, { counts: xg.counts, officialMin: xcfg.officialMin, officialMax: xcfg.officialMax });
  check('瞎掰王', '数据里不再有 10 人超限提示', false, ('overMaxHint' in xcfg));
  check('瞎掰王', '每人当大聪明次数', xs.perHost, xcfg.perHost);
  const xiaTotalExp = {}; for (const c of xs.validCounts) xiaTotalExp[c] = c * xcfg.perHost[c];
  check('瞎掰王', '总局数按人数算', xs.totalRounds, xiaTotalExp);
  check('瞎掰王', '初始分与称呼', { initScore: xs.initScore, roles: xs.roles }, { initScore: xcfg.initScore, roles: xcfg.roles });
  check('瞎掰王', '难度三档（规则参考，页面不渲染）', xs.difficulties, xcfg.difficulties);
  check('瞎掰王', '看答案计时档位与默认', { choices: xs.countdown.choices, def: xs.countdown.def }, { choices: D.audio.countdown.choices, def: D.audio.countdown.def });
  check('瞎掰王', '流程步骤与计分/私密红线定档', true, xs.steps.length === 9 && xs.steps.every(s => s.id !== 'difficulty' && s.id !== 'question') && /猜中老实人/.test(xs.scoring.accuseHonest) && /瞎掰人/.test(xs.scoring.accuseBluffer) && /大聪明 \+1/.test(xs.scoring.doubtBluffer) && /大聪明 -3/.test(xs.scoring.doubtHonest) && xs.privacy.identityPrompt === '请把身份牌发下，各自私下查看后扣好' && xs.privacy.answerPrompt === '请把答案给老实人看一眼，看完收回');
  const xHtml = fs.readFileSync(path.join(WID, 'design-host-podium.html'), 'utf8');
  check('瞎掰王', '页面源码已删难度选择/题卡页/身份确认页的 DOM、脚本与样式（非 disable/置灰）', 0, (xHtml.match(/xia-diff|xiaToDifficulty|xiaToQuestion|xiaToAnswer|xiaDiffHint|data-xia-to|xia-warn|overMaxHint|xiaValidCount/g) || []).length);
  const pageXSeg = {};
  for (const s of D.audio.segments) if (/^X/.test(s.id)) pageXSeg[s.id] = s;
  for (const sid of Object.keys(xs.segments)) {
    const sp = xs.segments[sid], ps = pageXSeg[sid];
    if (!ps) { check('瞎掰王每段', sid + ' 段存在', true, false); continue; }
    const lns = LN.segments[sid] || { ids: [], tip: null };
    const expLines = sp.lines.map(l => ({ id: l.id, text: l.text, duration: l.duration, pauseAfter: l.pauseAfter }));
    const actLines = lns.ids.map((lid, i) => ({ id: lid, text: LN.lines[lid] && LN.lines[lid].t, duration: LN.lines[lid] && LN.lines[lid].d, pauseAfter: (ps.p && ps.p[i]) || 0 }));
    check('瞎掰王每段', sid + ' 全部台词原文/音频时长/句后停顿', expLines, actLines);
    check('瞎掰王每段', sid + ' 元信息(阶段/名称/动作/条件/主持人要做)', { phase: sp.phase, label: sp.label, act: sp.act, condition: sp.condition, hostAct: sp.hostAct }, { phase: ps.phase, label: ps.label, act: ps.act, condition: ps.if || null, hostAct: ps.hostAct || null });
    check('瞎掰王每段', sid + ' 规则提醒', sp.tip ? { id: sp.tip.id, text: sp.tip.text } : null, ps.tip ? { id: lns.tip, text: ps.tip } : null);
    check('瞎掰王每段', sid + ' 自动/手动推进与定档一致', sp.auto, ps.auto || false);
  }
  await evalJS(`(function(){ window.__w007Api.enterGame('xiabaiwang'); return true; })()`); await sleep(250);
  const xEnter = JSON.parse(await evalJS(`JSON.stringify({ game:window.__w007.gameId, view:window.__w007.view, count:window.__w007.xiaCount, total:window.__w007.xiaTotalRounds, start:!!document.getElementById('xiaStart'), chips:[...document.querySelectorAll('#steps .chip[data-xiacount]')].map(function(b){return b.dataset.xiacount;}), tenChip:!!document.querySelector('#steps .chip[data-xiacount="10"]'), warnDom:document.querySelectorAll('.xia-warn').length, removedDom:document.querySelectorAll('.xia-diff,.xia-diffs,[data-xia-diff],[data-xia-to],#xiaToDifficulty,#xiaToQuestion,#xiaToAnswer').length, panelText:document.getElementById('playbox').innerText })`));
  check('瞎掰王主持流程', '进入讲解台：瞎掰王、人数只列 3–9（7 颗、无 10 人、无超限提示）、默认 5 人 / 总局数 10 / 可开始', { game: 'xiabaiwang', view: 'console', count: 5, total: 10, start: true, chips: ['3', '4', '5', '6', '7', '8', '9'], tenChip: false, warnDom: 0, removedDom: 0 }, { game: xEnter.game, view: xEnter.view, count: xEnter.count, total: xEnter.total, start: xEnter.start, chips: xEnter.chips, tenChip: xEnter.tenChip, warnDom: xEnter.warnDom, removedDom: xEnter.removedDom });
  await evalJS(`document.getElementById('xiaStart').click()`); await sleep(200);
  const xStep1 = JSON.parse(await evalJS(`var S=window.__w007, st=document.getElementById('stage'), D=window.HOST_PODIUM_DATA; var xg=D.games.find(function(g){return g.id==='xiabaiwang'}); return JSON.stringify({ cur:S.curId, round:S.xiaRound, host:S.xiaHost, smart:S.xiaSmart, peek:document.querySelectorAll('[data-xia-peek]').length, badCls:document.querySelectorAll('.xia-peek,.xia-answer,.xia-rolecard,.xia-card-box').length, text:st?st.innerText:'', body:document.body.innerText, answers:xg.xia.cards.map(function(c){return c.answer;}) })`));
  check('瞎掰王主持流程', 'X01 身份确认：只提示「请把身份牌发下，各自私下查看后扣好」+ 换新题卡与按难度给提示，无逐个查看身份/盖回入口与牌面', { cur: 'X01T', round: 1, host: 1, smart: 1, peek: 0, badCls: 0, prompt: true, card: true, leak: false }, { cur: xStep1.cur, round: xStep1.round, host: xStep1.host, smart: xStep1.smart, peek: xStep1.peek, badCls: xStep1.badCls, prompt: /请把身份牌发下，各自私下查看后扣好/.test(xStep1.text), card: /请换一张本轮之前没用过的新题卡/.test(xStep1.text) && /按大聪明口头宣布的难度给类别提示/.test(xStep1.text), leak: xStep1.badCls > 0 || xStep1.answers.some(a => xStep1.body.indexOf(a) >= 0) });
  const xHold1 = JSON.parse(await evalJS(`var S=window.__w007; S.lineIdx=S.lines.length-1; (function(){var a=document.getElementById('au'); a.pause(); a.dispatchEvent(new Event('ended'));})(); var nb=document.getElementById('nextBtn'); return JSON.stringify({ cur:S.curId, gap:!!S.gapCb, total:S.gapTotal, nextText:nb?nb.textContent:'', stage:document.getElementById('stage').innerText })`));
  check('瞎掰王主持流程', 'X01 播完自动停 8 秒（显示倒计时与「跳过停顿」按钮），不再停在身份确认页/选难度页', { cur: 'X01T', gap: true, total: 8, skip: true, noDiff: true }, { cur: xHold1.cur, gap: xHold1.gap, total: xHold1.total, skip: /跳过停顿（8 秒）/.test(xHold1.nextText), noDiff: !/选题目难度|难度宣布完|身份都看好了/.test(xHold1.stage) });
  await sleep(8300);
  const xAuto1 = JSON.parse(await evalJS(`var S=window.__w007, st=document.getElementById('stage'); return JSON.stringify({ cur:S.curId, mode:S.mode, phase:S.xiaPhase, gap:!!S.gapCb, badCls:document.querySelectorAll('.xia-answer,.xia-card-box,.xia-term,.xia-peek').length, text:st.innerText })`));
  check('瞎掰王主持流程', '8 秒到点自动进入 X02 看答案段（无需点击）：只显示主持提示、不显示正确答案', { cur: 'X02T', mode: 'run', phase: 'answer', gap: false, badCls: 0, prompt: true, leak: false }, { cur: xAuto1.cur, mode: xAuto1.mode, phase: xAuto1.phase, gap: xAuto1.gap, badCls: xAuto1.badCls, prompt: /请把答案给老实人看一眼，看完收回/.test(xAuto1.text), leak: xiaAnswers.some(a => xAuto1.text.indexOf(a) >= 0) });
  const xHold2 = JSON.parse(await evalJS(`var S=window.__w007; S.lineIdx=S.lines.length-1; (function(){var a=document.getElementById('au'); a.pause(); a.dispatchEvent(new Event('ended'));})(); return JSON.stringify({ gap:!!S.gapCb, total:S.gapTotal });`));
  check('瞎掰王主持流程', 'X02 播完自动停 1.5 秒再进计时', { gap: true, total: 1.5 }, xHold2);
  await sleep(1750);
  const xCd = JSON.parse(await evalJS(`var S=window.__w007, st=document.getElementById('stage'); return JSON.stringify({ mode:S.mode, cdTotal:S.cdTotal, cdLeft:S.cdLeft, badCls:document.querySelectorAll('.xia-answer,.xia-card-box,.xia-term').length, text:st.innerText })`));
  check('瞎掰王主持流程', '1.5 秒到点自动进入看答案计时；倒计时页只有秒数与主持提示，不显示正确答案', { mode: 'cd', cdTotal: 20, cdLeft: 20, badCls: 0, prompt: true, leak: false }, { mode: xCd.mode, cdTotal: xCd.cdTotal, cdLeft: xCd.cdLeft, badCls: xCd.badCls, prompt: /请把答案给老实人看一眼，看完收回/.test(xCd.text) && /本轮计时/.test(xCd.text), leak: xiaAnswers.some(a => xCd.text.indexOf(a) >= 0) });
  await sleep(1150);
  const xCd2 = JSON.parse(await evalJS(`JSON.stringify({ mode:window.__w007.mode, cdLeft:window.__w007.cdLeft })`));
  check('瞎掰王主持流程', '倒计时按秒递减（1 秒后少 1 秒）', true, xCd2.mode === 'cd' && xCd2.cdLeft < 20);
  await evalJS(`document.getElementById('cdSkip').click()`); await sleep(180);
  const xE = JSON.parse(await evalJS(`var S=window.__w007, st=document.getElementById('stage'); return JSON.stringify({ cur:S.curId, phase:S.xiaPhase, text:st.innerText, badCls:document.querySelectorAll('.xia-answer,.xia-card-box,.xia-term').length })`));
  check('瞎掰王主持流程', '提前结束进入 X02E 题卡翻回：提示收回题卡/确认答案盖住，不显示答案', { cur: 'X02E', phase: 'flip', prompt: true, badCls: 0 }, { cur: xE.cur, phase: xE.phase, prompt: /请让老实人把题卡翻回正面放回桌上，确认答案已盖住/.test(xE.text), badCls: xE.badCls });
  const xHold3 = JSON.parse(await evalJS(`var S=window.__w007; S.lineIdx=S.lines.length-1; (function(){var a=document.getElementById('au'); a.pause(); a.dispatchEvent(new Event('ended'));})(); return JSON.stringify({ gap:!!S.gapCb, total:S.gapTotal });`));
  check('瞎掰王主持流程', 'X02E 播完自动停 1.5 秒再进发言', { gap: true, total: 1.5 }, xHold3);
  await sleep(1750);
  const xT = JSON.parse(await evalJS(`var S=window.__w007, st=document.getElementById('stage'); return JSON.stringify({ cur:S.curId, text:st.innerText, badCls:document.querySelectorAll('.xia-answer,.xia-card-box,.xia-term').length })`));
  check('瞎掰王主持流程', '1.5 秒到点自动进入 X03 轮流解释与追问：从大聪明左手边排发言顺序，提示可追问与质疑牌，不显示答案', { cur: 'X03T', order: true, prompt: true, badCls: 0, leak: false }, { cur: xT.cur, order: /发言顺序（从大聪明左手边开始）：P2 → P3 → P4 → P5/.test(xT.text), prompt: /大聪明可以随时追问/.test(xT.text) && /按顺序请每位玩家解释词语/.test(xT.text), badCls: xT.badCls, leak: xiaAnswers.some(a => xT.text.indexOf(a) >= 0) });
  await evalJS(`var S=window.__w007; S.lineIdx=S.lines.length-1; (function(){var a=document.getElementById('au'); a.pause(); a.dispatchEvent(new Event('ended'));})();`); await sleep(160);
  const xAcc = JSON.parse(await evalJS(`var S=window.__w007, st=document.getElementById('stage'), b=document.getElementById('xiaAccuseDone'); return JSON.stringify({ phase:S.xiaPhase, cur:S.curId, disabled:b?b.disabled:null, pbtns:[...document.querySelectorAll('#stage button')].map(function(x){return (x.innerText||'').trim();}).filter(function(t){return /^P[0-9]$/.test(t) || /质疑牌|给谁|指认了一|是老实人|是瞎掰人/.test(t);}), seats:document.querySelectorAll('[data-xia-accuse],[data-xia-doubt],[data-xia-accuse-kind],[data-xia-doubt-kind],#stage .xia-seat,#stage .xia-cards,#stage .xia-diff,[data-xia-diff]').length, hasAcc:('xiaAccuse' in S), hasDoubt:('xiaDoubt' in S), badCls:document.querySelectorAll('.xia-answer,.xia-rolecard,.xia-term').length, text:st.innerText })`));
  check('瞎掰王主持流程', 'X03 播完自动进入指认与质疑牌指令页：无 P 座位点选、无难度卡片、不记人选、不显示身份答案', { phase: 'accuse', cur: 'X03T', disabled: false, pbtns: 0, seats: 0, hasAcc: false, hasDoubt: false, badCls: 0 }, { phase: xAcc.phase, cur: xAcc.cur, disabled: xAcc.disabled, pbtns: xAcc.pbtns.length, seats: xAcc.seats, hasAcc: xAcc.hasAcc, hasDoubt: xAcc.hasDoubt, badCls: xAcc.badCls });
  check('瞎掰王主持流程', '指认与质疑牌文案：请让大聪明指认一位玩家 / 请把质疑牌交给某位玩家 + 现场核对说明，不显示本轮难度数字', { a: true, b: true, c: true, d: true, noN: true }, { a: /① 请让大聪明指认一位玩家（必选）/.test(xAcc.text), b: /② 请把质疑牌交给某位玩家（可不给）/.test(xAcc.text), c: /由主持人核对他是老实人还是瞎掰人/.test(xAcc.text) && /由主持人核对他是瞎掰人还是老实人/.test(xAcc.text), d: /大聪明 P1：请听完全部解释后，指认一位你认为是老实人的玩家/.test(xAcc.text), noN: !/本轮难度/.test(xAcc.text) });
  await evalJS(`document.getElementById('xiaAccuseDone').click()`); await sleep(160);
  const xRes1 = JSON.parse(await evalJS(`var S=window.__w007, st=document.getElementById('stage'); return JSON.stringify({ phase:S.xiaPhase, hasScores:('xiaScores' in S), hasHist:('xiaHistory' in S), scoreDom:document.querySelectorAll('.xia-scores,.xia-sc,.xia-rank,.xia-rk,.xia-hist,.xia-winner').length, text:st.innerText, badCls:document.querySelectorAll('.xia-answer,.xia-rolecard,.xia-term').length, body:document.body.innerText })`));
  check('瞎掰王主持流程', '本局结算：页面不记分（无分数/历史状态与分数 DOM），只出公布答案与计分口径提示', { phase: 'result', hasScores: false, hasHist: false, scoreDom: 0, badCls: 0, leak: false }, { phase: xRes1.phase, hasScores: xRes1.hasScores, hasHist: xRes1.hasHist, scoreDom: xRes1.scoreDom, badCls: xRes1.badCls, leak: xRes1.badCls > 0 || xiaAnswers.some(a => xRes1.body.indexOf(a) >= 0) });
  check('瞎掰王主持流程', '本局结算口径齐全：主持口头公布答案 + 五条计分口径，不公开身份牌面与答案', { do1: true, k1: true, k2: true, k3: true, k4: true, k5: true, leak: false }, { do1: /请按实体题卡口头公布正确答案，并按计分口径结算本局分数/.test(xRes1.text), k1: /猜中老实人：大聪明与老实人（被指认者）各 \+难度 N/.test(xRes1.text), k2: /指到瞎掰人：被指认的瞎掰人 \+难度 N/.test(xRes1.text), k3: /质疑牌给到瞎掰人：大聪明 \+1、该瞎掰人 -1/.test(xRes1.text), k4: /质疑牌给到老实人：大聪明 -3、老实人不扣/.test(xRes1.text), k5: /不使用质疑牌：不加不减/.test(xRes1.text), leak: xiaAnswers.some(a => xRes1.text.indexOf(a) >= 0) });
  // 第 2 轮：换人换题（X01B）后同样自动推进，验证「跳过停顿」按钮可用
  await evalJS(`document.getElementById('xiaNextRound').click()`); await sleep(150);
  const xR2 = JSON.parse(await evalJS(`var S=window.__w007; return JSON.stringify({ round:S.xiaRound, host:S.xiaHost, smart:S.xiaSmart, cur:S.curId, phase:S.xiaPhase, modeRound:S.modeRound, hasDiff:('xiaDifficulty' in S), hasAcc:('xiaAccuse' in S), hasDoubt:('xiaDoubt' in S), hasScores:('xiaScores' in S) })`));
  check('瞎掰王主持流程', '换人换题：大聪明传给左手边 P2、轮次+1、清单轮口吻，状态里无难度/指认/质疑牌/分数记录', { round: 2, host: 2, smart: 2, cur: 'X01B', phase: 'roles', modeRound: null, hasDiff: false, hasAcc: false, hasDoubt: false, hasScores: false }, xR2);
  await evalJS(`(function(){var S=window.__w007; S.lineIdx=S.lines.length-1; (function(){var a=document.getElementById('au'); a.pause(); a.dispatchEvent(new Event('ended'));})(); return true;})()`); await sleep(120);
  await evalJS(`document.getElementById('nextBtn').click()`); await sleep(120);
  const xA2 = JSON.parse(await evalJS(`var S=window.__w007, st=document.getElementById('stage'); return JSON.stringify({ cur:S.curId, phase:S.xiaPhase, text:st.innerText })`));
  check('瞎掰王主持流程', '第 2 轮跳过停顿进入 X02B：大聪明 P2 看答案段只出主持提示', { cur: 'X02B', phase: 'answer', prompt: true }, { cur: xA2.cur, phase: xA2.phase, prompt: /请把答案给老实人看一眼，看完收回/.test(xA2.text) });
  await evalJS(`(function(){var S=window.__w007; S.lineIdx=S.lines.length-1; (function(){var a=document.getElementById('au'); a.pause(); a.dispatchEvent(new Event('ended'));})(); return true;})()`); await sleep(120);
  await evalJS(`document.getElementById('nextBtn').click()`); await sleep(140);
  await evalJS(`document.getElementById('cdSkip').click()`); await sleep(140);
  await evalJS(`(function(){var S=window.__w007; S.lineIdx=S.lines.length-1; (function(){var a=document.getElementById('au'); a.pause(); a.dispatchEvent(new Event('ended'));})(); return true;})()`); await sleep(120);
  await evalJS(`document.getElementById('nextBtn').click()`); await sleep(120);
  const xT2 = JSON.parse(await evalJS(`var S=window.__w007; return JSON.stringify({ cur:S.curId, phase:S.xiaPhase })`));
  check('瞎掰王主持流程', '第 2 轮跳过停顿进入 X03B 发言（大聪明 P2）', { cur: 'X03B', phase: 'talk' }, xT2);
  await evalJS(`(function(){var S=window.__w007; S.lineIdx=S.lines.length-1; (function(){var a=document.getElementById('au'); a.pause(); a.dispatchEvent(new Event('ended'));})(); return true;})()`); await sleep(140);
  const xAcc2 = JSON.parse(await evalJS(`var S=window.__w007, st=document.getElementById('stage'); return JSON.stringify({ phase:S.xiaPhase, cur:S.curId, p2:/大聪明 P2：请听完全部解释后/.test(st.innerText), pickN:document.querySelectorAll('[data-xia-accuse],[data-xia-doubt],[data-xia-diff],#stage .xia-seat,#stage .xia-cards,#stage .xia-diff').length })`));
  check('瞎掰王主持流程', '第 2 轮发言后进入指认（X03B、无点选控件、大聪明 P2）', { phase: 'accuse', cur: 'X03B', p2: true, pickN: 0 }, xAcc2);
  await evalJS(`document.getElementById('xiaAccuseDone').click()`); await sleep(140);
  const xRes2 = JSON.parse(await evalJS(`var S=window.__w007; return JSON.stringify({ phase:S.xiaPhase, scoreDom:document.querySelectorAll('.xia-scores,.xia-sc,.xia-rank,.xia-rk,.xia-hist,.xia-winner').length, nextText:(function(){var b=document.getElementById('xiaNextRound'); return b?b.textContent:'';})(), hasNext:!!document.getElementById('xiaNextRound') })`));
  check('瞎掰王主持流程', '第 2 轮本局结算：仍只出口径与「第 3 轮」推进按钮，无分数 DOM', { phase: 'result', scoreDom: 0, hasNext: true, r3: true }, { phase: xRes2.phase, scoreDom: xRes2.scoreDom, hasNext: xRes2.hasNext, r3: /第 3 轮/.test(xRes2.nextText) });
  // 第 3–10 轮：逐轮换人换题推进到最终结算（全程无点选、不出题、无选难度/题卡页）
  const xRounds = [];
  for (let r = 3; r <= 10; r++) {
    await evalJS(`document.getElementById('xiaNextRound').click()`); await sleep(90);
    const st0 = JSON.parse(await evalJS(`var S=window.__w007; return JSON.stringify({ round:S.xiaRound, host:S.xiaHost, smart:S.xiaSmart, phase:S.xiaPhase })`));
    const expHost = ((r - 1) % 5) + 1;
    if (st0.round !== r || st0.host !== expHost || st0.smart !== expHost || st0.phase !== 'roles') { xRounds.push({ r, ok: false, st: st0 }); break; }
    await evalJS(`(function(){var S=window.__w007; S.lineIdx=S.lines.length-1; (function(){var a=document.getElementById('au'); a.pause(); a.dispatchEvent(new Event('ended'));})(); return true;})()`); await sleep(70);
    await evalJS(`document.getElementById('nextBtn').click()`); await sleep(70);
    await evalJS(`(function(){var S=window.__w007; S.lineIdx=S.lines.length-1; (function(){var a=document.getElementById('au'); a.pause(); a.dispatchEvent(new Event('ended'));})(); return true;})()`); await sleep(70);
    await evalJS(`document.getElementById('nextBtn').click()`); await sleep(110);
    await evalJS(`document.getElementById('cdSkip').click()`); await sleep(90);
    await evalJS(`(function(){var S=window.__w007; S.lineIdx=S.lines.length-1; (function(){var a=document.getElementById('au'); a.pause(); a.dispatchEvent(new Event('ended'));})(); return true;})()`); await sleep(70);
    await evalJS(`document.getElementById('nextBtn').click()`); await sleep(70);
    await evalJS(`(function(){var S=window.__w007; S.lineIdx=S.lines.length-1; (function(){var a=document.getElementById('au'); a.pause(); a.dispatchEvent(new Event('ended'));})(); return true;})()`); await sleep(90);
    const st1 = JSON.parse(await evalJS(`var S=window.__w007; var body=document.body.innerText; var D=window.HOST_PODIUM_DATA; var xg=D.games.find(function(g){return g.id==='xiabaiwang'}); return JSON.stringify({ phase:S.xiaPhase, cur:S.curId, pickN:document.querySelectorAll('[data-xia-accuse],[data-xia-doubt],[data-xia-diff],#stage .xia-seat,#stage .xia-cards,#stage .xia-diff').length, passBtns:[...document.querySelectorAll('#stage button')].map(function(x){return (x.innerText||'').trim();}).filter(function(t){return /^P[0-9]$/.test(t);}).length, leak:xg.xia.cards.some(function(c){return body.indexOf(c.answer)>=0;}) })`));
    if (st1.phase !== 'accuse' || st1.cur !== 'X03B' || st1.pickN !== 0 || st1.passBtns !== 0 || st1.leak) { xRounds.push({ r, ok: false, phase: st1.phase, cur: st1.cur, pickN: st1.pickN, passBtns: st1.passBtns, leak: st1.leak }); break; }
    await evalJS(`document.getElementById('xiaAccuseDone').click()`); await sleep(80);
    const st2 = JSON.parse(await evalJS(`var S=window.__w007; return JSON.stringify({ phase:S.xiaPhase })`));
    xRounds.push({ r, ok: st2.phase === 'result', phase: st2.phase });
    if (!xRounds[xRounds.length - 1].ok) break;
  }
  check('瞎掰王主持流程', '第 3–10 轮：逐轮大聪明左手边轮转、每轮自动推进到本局结算、无点选控件、不出题', 8, xRounds.filter(x => x.ok).length);
  await evalJS(`document.getElementById('xiaSettle').click()`); await sleep(180);
  const xSet = JSON.parse(await evalJS(`var S=window.__w007, st=document.getElementById('stage'); return JSON.stringify({ phase:S.xiaPhase, finished:S.xiaFinished, scoreDom:document.querySelectorAll('.xia-scores,.xia-sc,.xia-rank,.xia-rk,.xia-hist,.xia-winner').length, text:st.innerText })`));
  check('瞎掰王主持流程', '最终结算：打满 10 轮只出轮次汇总、主持提示与重开一局，无排名/记录/分数 DOM', { phase: 'settle', finished: true, scoreDom: 0, rounds: true, restart: true, noRank: true }, { phase: xSet.phase, finished: xSet.finished, scoreDom: xSet.scoreDom, rounds: /共打满 10 \/ 10 轮/.test(xSet.text), restart: /重开一局（清空轮次）/.test(xSet.text), noRank: !/总分排名/.test(xSet.text) && !/每局得分记录/.test(xSet.text) });
  await evalJS(`document.getElementById('xiaRestart').click()`); await sleep(180);
  const xReset = JSON.parse(await evalJS(`var S=window.__w007; return JSON.stringify({ finished:S.xiaFinished, round:S.xiaRound, host:S.xiaHost, total:S.xiaTotalRounds, phase:S.xiaPhase, cur:S.curId, modeRound:S.modeRound, hasScores:('xiaScores' in S) })`));
  check('瞎掰王主持流程', '重开一局：清空轮次回到第 1 轮 X01，状态仍无分数记录', { finished: false, round: 1, host: 1, total: 10, phase: 'roles', cur: 'X01T', modeRound: null, hasScores: false }, xReset);

  // ===== 输出 =====
  const lines = [];
  lines.push('| 结果 | 类别 | 条目 | 定档 | 实际 |');
  lines.push('|---|---|---|---|---|');
  for (const r of rows) {
    const fmt = v => String(typeof v === 'string' ? v : JSON.stringify(v)).replace(/\|/g, '\\|').slice(0, 160);
    lines.push('| ' + (r.ok ? '过' : '不过') + ' | ' + r.cat + ' | ' + r.item + ' | ' + fmt(r.expected) + ' | ' + fmt(r.actual) + ' |');
  }
  const out = lines.join('\n') + '\n\n总数 ' + rows.length + '，通过 ' + pass + '，不过 ' + fail + '；未记录条目 ' + spec.unrecorded.length + ' 条（不计入对账）\n';
  fs.writeFileSync(path.join(WID, 'host-podium-flow-reconcile.md'), out, 'utf8');
  fs.writeFileSync(path.join(ROOT, '.tmp', 'w007-flow-reconcile-result.json'), JSON.stringify({ total: rows.length, pass, fail, rows, unrecorded: spec.unrecorded }, null, 1), 'utf8');
  console.log('总数 ' + rows.length + '，通过 ' + pass + '，不过 ' + fail + '；未记录 ' + spec.unrecorded.length);
  if (fail) rows.filter(r => !r.ok).forEach(r => console.log('FAIL | ' + r.cat + ' | ' + r.item + ' | exp=' + JSON.stringify(r.expected).slice(0, 200) + ' | act=' + JSON.stringify(r.actual).slice(0, 200)));
  if (exc.length) console.log('EXC', exc.slice(0, 3).join('\n'));
  ws.close(); killAll(); await sleep(400);
  process.exit(fail ? 2 : 0);
}
main().catch(e => { console.error(e); process.exit(1); });

