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
  const evalJS = async expr => { const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }); if (r.result.exceptionDetails) return 'ERR ' + JSON.stringify(r.result.exceptionDetails); return r.result.result.value; };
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

