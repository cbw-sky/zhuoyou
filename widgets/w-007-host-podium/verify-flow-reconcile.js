// W-007 阿瓦隆流程定档 vs 页面实际行为 对账脚本（运行：node F:\\ai\\zhuoyou\\widgets\\w-007-host-podium\\verify-flow-reconcile.js）
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const { spawn } = require('child_process');
const ROOT = 'f:\\ai\\zhuoyou';
const WID = path.join(ROOT, 'widgets', 'w-007-host-podium');
const CDP_PORT = 9234, HTTP_PORT = 8942;
// 每次对账用全新 Chrome 配置目录：固定目录会残留旧 Service Worker 缓存，把旧版页面/数据喂给对账（假失败/假通过）
const CDP_PROFILE = path.join(ROOT, '.tmp', 'w007-recon-chrome-' + Date.now());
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
    `--user-data-dir=${CDP_PROFILE}`,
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
  try { await send('Network.enable'); await send('Network.setBypassServiceWorker', { bypass: true }); } catch (e) {}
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
  // 「按屏幕上的记分规则」是用户 2026-12-27 指定的公开记分规则提示语，不属于「看屏幕牌面」禁写
  const forbidden = /看屏幕|屏幕上的牌|屏幕上显示|屏幕显示|按屏幕(?!上的记分规则)/;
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

  // ===== 14. 瞎掰王（口头解释版 · 纯主持流程 · 2026-12-27 台词与节奏）定档 vs 页面 =====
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
  check('瞎掰王', '流程步骤与计分/私密红线定档', true, xs.steps.length === 8 && xs.steps.every(s => s.id !== 'difficulty' && s.id !== 'question') && /猜中老实人/.test(xs.scoring.accuseHonest) && /瞎掰人/.test(xs.scoring.accuseBluffer) && /大聪明 \+1/.test(xs.scoring.doubtBluffer) && /大聪明 -3/.test(xs.scoring.doubtHonest) && xs.privacy.identityPrompt === '现在请所有人闭眼。' && /^老实人请睁眼，并在指定时间内查看题目背后的说明/.test(xs.privacy.answerPrompt));
  const xHtml = fs.readFileSync(path.join(WID, 'design-host-podium.html'), 'utf8');
  check('瞎掰王', '页面源码已删难度选择/题卡页/身份确认页的 DOM、脚本与样式（非 disable/置灰）', 0, (xHtml.match(/xia-diff|xiaToDifficulty|xiaToQuestion|xiaToAnswer|xiaDiffHint|data-xia-to|xia-warn|overMaxHint|xiaValidCount/g) || []).length);
  check('瞎掰王', '页面源码不再出现「主持人要做」小字', 0, (xHtml.match(/主持人要做/g) || []).length);
  const pageXSeg = {};
  for (const s of D.audio.segments) if (/^X/.test(s.id)) pageXSeg[s.id] = s;
  for (const sid of Object.keys(xs.segments)) {
    const sp = xs.segments[sid], ps = pageXSeg[sid];
    if (!ps) { check('瞎掰王每段', sid + ' 段存在', true, false); continue; }
    const lns = LN.segments[sid] || { ids: [], tip: null };
    const expLines = sp.lines.map(l => ({ id: l.id, text: l.text, duration: l.duration, pauseAfter: l.pauseAfter }));
    const actLines = lns.ids.map((lid, i) => ({ id: lid, text: LN.lines[lid] && LN.lines[lid].t, duration: LN.lines[lid] && LN.lines[lid].d, pauseAfter: (ps.p && ps.p[i]) || 0 }));
    check('瞎掰王每段', sid + ' 全部台词原文/音频时长/句后停顿', expLines, actLines);
    check('瞎掰王每段', sid + ' 元信息(阶段/名称/动作/条件)', { phase: sp.phase, label: sp.label, act: sp.act, condition: sp.condition }, { phase: ps.phase, label: ps.label, act: ps.act, condition: ps.if || null });
    check('瞎掰王每段', sid + ' 规则提醒（新台词无额外规则句）', null, ps.tip || null);
    check('瞎掰王每段', sid + ' 不再用固定 auto 间隔', false, Object.prototype.hasOwnProperty.call(ps, 'auto'));
  }
  check('瞎掰王台词', 'X01T/X01B 身份阶段同一套 2 句 + 停顿 [3,0]', { t: ['现在请所有人闭眼。', '老实人请睁眼，并在指定时间内查看题目背后的说明，你需要用自己的话来如实描述这个词的意思，答案不要念出来。'], p: [3, 0], sameB: true }, { t: xcfg ? [ (LN.lines[(LN.segments.X01T.ids||[])[0]]||{}).t, (LN.lines[(LN.segments.X01T.ids||[])[1]]||{}).t ] : [], p: pageXSeg.X01T.p || [], sameB: JSON.stringify(pageXSeg.X01B.say) === JSON.stringify(pageXSeg.X01T.say) });
  check('瞎掰王台词', 'X02E 翻牌 1 句 + 停顿 5 秒', { t: ['请老实人把题卡翻回去放在桌面上。'], p: [5] }, { t: (LN.segments.X02E.ids || []).map(lid => (LN.lines[lid] || {}).t), p: pageXSeg.X02E.p || [] });
  check('瞎掰王台词', 'X03T 教学版 2 句（均无停顿）', { t: ['所有人睁眼。现在进入发言阶段。老实人如实说出你看到的答案。瞎掰人编一个看起来足够合理的解释。', '大聪明在听完所有发言后，指认出其中的老实人。发言中可以使用闭嘴卡打断发言。大聪明作出判断后，按屏幕上的记分规则进行记分。'], p: [0, 0] }, { t: (LN.segments.X03T.ids || []).map(lid => (LN.lines[lid] || {}).t), p: pageXSeg.X03T.p || [] });
  check('瞎掰王台词', 'X03B 播报版 1 句（无停顿）', { t: ['所有人睁眼，进入发言阶段。请大聪明决定发言顺序。'], p: [] }, { t: (LN.segments.X03B.ids || []).map(lid => (LN.lines[lid] || {}).t), p: pageXSeg.X03B.p || [] });
  check('瞎掰王台词', '已删除独立 X02T/X02B 看答案段（身份阶段已合并）', { X02T: false, X02B: false }, { X02T: !!pageXSeg.X02T, X02B: !!pageXSeg.X02B });
  await evalJS(`(function(){ window.__w007Api.enterGame('xiabaiwang'); return true; })()`); await sleep(250);
  const xEnter = JSON.parse(await evalJS(`JSON.stringify({ game:window.__w007.gameId, view:window.__w007.view, count:window.__w007.xiaCount, total:window.__w007.xiaTotalRounds, start:!!document.getElementById('xiaStart'), chips:[...document.querySelectorAll('#steps .chip[data-xiacount]')].map(function(b){return b.dataset.xiacount;}), tenChip:!!document.querySelector('#steps .chip[data-xiacount="10"]'), warnDom:document.querySelectorAll('.xia-warn').length, removedDom:document.querySelectorAll('.xia-diff,.xia-diffs,[data-xia-diff],[data-xia-to],#xiaToDifficulty,#xiaToQuestion,#xiaToAnswer').length })`));
  check('瞎掰王主持流程', '进入讲解台：瞎掰王、人数只列 3–9（7 颗、无 10 人、无超限提示）、默认 5 人 / 总局数 10 / 可开始', { game: 'xiabaiwang', view: 'console', count: 5, total: 10, start: true, chips: ['3', '4', '5', '6', '7', '8', '9'], tenChip: false, warnDom: 0, removedDom: 0 }, { game: xEnter.game, view: xEnter.view, count: xEnter.count, total: xEnter.total, start: xEnter.start, chips: xEnter.chips, tenChip: xEnter.tenChip, warnDom: xEnter.warnDom, removedDom: xEnter.removedDom });
  const xFlowBtns = async () => JSON.parse(await evalJS(`JSON.stringify([...document.querySelectorAll('#stage button')].filter(function(b){return b.id!=='bgmMute';}).map(function(b){return {id:b.id,text:(b.textContent||'').trim()};}))`));
  await evalJS(`document.getElementById('xiaStart').click()`); await sleep(200);
  const xStep1 = JSON.parse(await evalJS(`var S=window.__w007, st=document.getElementById('stage'), D=window.HOST_PODIUM_DATA; var xg=D.games.find(function(g){return g.id==='xiabaiwang'}); return JSON.stringify({ cur:S.curId, round:S.xiaRound, host:S.xiaHost, smart:S.xiaSmart, lineIdx:S.lineIdx, text:st?st.innerText:'', body:document.body.innerText, answers:xg.xia.cards.map(function(c){return c.answer;}), log:(window.__w007Log||[]).slice() })`));
  check('瞎掰王主持流程', 'X01 身份阶段第 1 句「现在请所有人闭眼。」：无「主持人要做」、无多余按钮、不显示答案', { cur: 'X01T', round: 1, host: 1, smart: 1, lineIdx: 0, line1: true, hostAct: false, btns: 0, leak: false }, { cur: xStep1.cur, round: xStep1.round, host: xStep1.host, smart: xStep1.smart, lineIdx: xStep1.lineIdx, line1: /现在请所有人闭眼。/.test(xStep1.text) && !/老实人请睁眼/.test(xStep1.text), hostAct: xStep1.text.indexOf('主持人要做') >= 0 || /身份牌发下|换一张本轮/.test(xStep1.text), btns: 0, leak: xiaAnswers.some(a => xStep1.body.indexOf(a) >= 0) });
  const xB1 = await xFlowBtns();
  check('瞎掰王主持流程', 'X01 播放中页面只有 BGM 控件、没有流程按钮（玩家不用点）', [], xB1);
  // 第 1 句标 3 秒：从本句开始起算（不等 2.232s 音频播完才起算），约 3.0 秒接第 2 句
  for (let i = 0; i < 50; i++) { await sleep(100); if (await evalJS(`window.__w007.lineIdx === 1`)) break; }
  const xLine2 = JSON.parse(await evalJS(`var S=window.__w007, st=document.getElementById('stage'), log=(window.__w007Log||[]).filter(function(e){return e.seg==='X01T';}); return JSON.stringify({ cur:S.curId, lineIdx:S.lineIdx, dt: log.length>=2 ? (log[1].at-log[0].at) : -1, text:st.innerText })`));
  check('瞎掰王主持流程', '身份阶段第 1 句（3 秒）到点自动接第 2 句「老实人请睁眼…」：约 +3.0s 起算于本句开始（音频 2.232s 先播完也不起算）', { cur: 'X01T', lineIdx: 1, ok: true, line2: true }, { cur: xLine2.cur, lineIdx: xLine2.lineIdx, ok: xLine2.dt >= 2800 && xLine2.dt <= 3400, line2: /老实人请睁眼，并在指定时间内查看题目背后的说明，你需要用自己的话来如实描述这个词的意思，答案不要念出来。/.test(xLine2.text) });
  await evalJS(`(function(){var S=window.__w007; S.lineIdx=S.lines.length-1; (function(){var a=document.getElementById('au'); a.pause(); a.dispatchEvent(new Event('ended'));})(); return true;})()`); await sleep(140);
  const xCd = JSON.parse(await evalJS(`var S=window.__w007, st=document.getElementById('stage'); var cd=st.querySelector('.cd-num'); function box(e){var r=e.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height};} function hit(a,b){return !(a.x+a.w<=b.x||b.x+b.w<=a.x||a.y+a.h<=b.y||b.y+b.h<=a.y);} var texts=[...st.querySelectorAll('.st-act,.st-seg,.st-no,.xia-cd-sub,.xia-line,.st-foot,.st-top')].filter(function(x){return x.offsetParent!==null;}).map(box); var cdR=cd?box(cd):null; var ov=cdR?texts.filter(function(t){return hit(cdR,t);}).length:-1; return JSON.stringify({ mode:S.mode, cdTotal:S.cdTotal, cdLeft:S.cdLeft, gap:!!S.gapCb, text:st.innerText, overlap:ov, body:document.body.innerText })`));
  const xCdBtns = await xFlowBtns();
  check('瞎掰王主持流程', 'X01 念完不等点击直接进看答案倒计时（无固定 8 秒间隔）：数字不压在文字上、无「主持人要做」、只剩必要按钮「提前结束」', { mode: 'cd', cdTotal: 20, cdLeft: 20, gap: false, overlap: 0, hostAct: false, btns: ['cdSkip'] }, { mode: xCd.mode, cdTotal: xCd.cdTotal, cdLeft: xCd.cdLeft, gap: xCd.gap, overlap: xCd.overlap, hostAct: xCd.text.indexOf('主持人要做') >= 0, btns: xCdBtns.map(b => b.id) });
  check('瞎掰王主持流程', '看答案倒计时页只显示秒数、进度条与提示，不显示正确答案', { prompt: true, leak: false }, { prompt: /老实人看答案/.test(xCd.text) && /本轮计时/.test(xCd.text), leak: xiaAnswers.some(a => xCd.text.indexOf(a) >= 0) });
  await sleep(1150);
  const xCd2 = JSON.parse(await evalJS(`JSON.stringify({ mode:window.__w007.mode, cdLeft:window.__w007.cdLeft })`));
  check('瞎掰王主持流程', '倒计时按秒递减（1 秒后少 1 秒）', true, xCd2.mode === 'cd' && xCd2.cdLeft < 20);
  await evalJS(`document.getElementById('cdSkip').click()`); await sleep(160);
  const xE = JSON.parse(await evalJS(`var S=window.__w007, st=document.getElementById('stage'); return JSON.stringify({ cur:S.curId, phase:S.xiaPhase, lineIdx:S.lineIdx, text:st.innerText, body:document.body.innerText })`));
  check('瞎掰王主持流程', '提前结束进入 X02E 翻牌：新台词「请老实人把题卡翻回去放在桌面上。」、无「主持人要做」、无多余按钮', { cur: 'X02E', phase: 'flip', line1: true, hostAct: false, leak: false }, { cur: xE.cur, phase: xE.phase, line1: /请老实人把题卡翻回去放在桌面上。/.test(xE.text), hostAct: xE.text.indexOf('主持人要做') >= 0, leak: xiaAnswers.some(a => xE.body.indexOf(a) >= 0) });
  check('瞎掰王主持流程', 'X02E 翻牌页播放中无流程按钮', [], await xFlowBtns());
  // 翻牌标 5 秒：从本句开始起算，到点自动进 X03T
  let xTalkSeen = false;
  for (let i = 0; i < 70; i++) { await sleep(100); if (await evalJS(`window.__w007.curId === 'X03T'`)) { xTalkSeen = true; break; } }
  const xT = JSON.parse(await evalJS(`var S=window.__w007, st=document.getElementById('stage'), log=(window.__w007Log||[]); var i=log.findIndex(function(e){return e.seg==='X02E';}); var j=log.findIndex(function(e){return e.seg==='X03T';}); return JSON.stringify({ cur:S.curId, lineIdx:S.lineIdx, dt:(i>=0&&j>=0)?(log[j].at-log[i].at):-1, text:st.innerText, body:document.body.innerText })`));
  check('瞎掰王主持流程', 'X02E（5 秒）到点自动进 X03T 发言阶段：约 +5.0s 起算于本句开始；显示教学版第 1 句、无多余按钮', { cur: 'X03T', lineIdx: 0, ok: true, line1: true, hostAct: false, leak: false }, { cur: xT.cur, lineIdx: xT.lineIdx, ok: xTalkSeen && xT.dt >= 4700 && xT.dt <= 5600, line1: /所有人睁眼。现在进入发言阶段。老实人如实说出你看到的答案。瞎掰人编一个看起来足够合理的解释。/.test(xT.text), hostAct: xT.text.indexOf('主持人要做') >= 0, leak: xiaAnswers.some(a => xT.body.indexOf(a) >= 0) });
  check('瞎掰王主持流程', 'X03T 发言播放中无流程按钮', [], await xFlowBtns());
  await evalJS(`(function(){var a=document.getElementById('au'); a.pause(); a.dispatchEvent(new Event('ended')); return true;})()`); await sleep(140);
  const xL2 = JSON.parse(await evalJS(`var S=window.__w007, st=document.getElementById('stage'); return JSON.stringify({ cur:S.curId, lineIdx:S.lineIdx, text:st.innerText })`));
  check('瞎掰王主持流程', 'X03T 第 2 句（无停顿）自动连读：「大聪明在听完所有发言后…按屏幕上的记分规则进行记分。」', { cur: 'X03T', lineIdx: 1, line2: true }, { cur: xL2.cur, lineIdx: xL2.lineIdx, line2: /大聪明在听完所有发言后，指认出其中的老实人。发言中可以使用闭嘴卡打断发言。大聪明作出判断后，按屏幕上的记分规则进行记分。/.test(xL2.text) });
  await evalJS(`(function(){var a=document.getElementById('au'); a.pause(); a.dispatchEvent(new Event('ended')); return true;})()`); await sleep(160);
  const xDone = JSON.parse(await evalJS(`var S=window.__w007, st=document.getElementById('stage'); return JSON.stringify({ cur:S.curId, done:S.doneSeg, phase:S.xiaPhase, text:st.innerText })`));
  const xDoneBtns = await xFlowBtns();
  check('瞎掰王主持流程', 'X03T 念完展示记分规则 + 下面只给一个「进行下一步」按钮（教学版）', { cur: 'X03T', done: true, phase: 'talk', rules: true, hostAct: false, btn: '进行下一步' }, { cur: xDone.cur, done: xDone.done, phase: xDone.phase, rules: /记分规则（难度 N 按大聪明口头宣布的难度）/.test(xDone.text) && /猜中老实人：大聪明与老实人（被指认者）各 \+难度 N。/.test(xDone.text) && /指到瞎掰人：被指认的瞎掰人 \+难度 N。/.test(xDone.text) && /质疑牌给到瞎掰人：大聪明 \+1、该瞎掰人 -1。/.test(xDone.text) && /质疑牌给到老实人：大聪明 -3、老实人不扣。/.test(xDone.text) && /不使用质疑牌：不加不减。/.test(xDone.text), hostAct: xDone.text.indexOf('主持人要做') >= 0, btn: xDoneBtns.length === 1 && xDoneBtns[0].id === 'xiaTalkNext' ? xDoneBtns[0].text : '' });
  await evalJS(`document.getElementById('xiaTalkNext').click()`); await sleep(160);
  const xAcc = JSON.parse(await evalJS(`var S=window.__w007, st=document.getElementById('stage'); return JSON.stringify({ phase:S.xiaPhase, cur:S.curId, text:st.innerText, seats:document.querySelectorAll('[data-xia-accuse],[data-xia-doubt],[data-xia-accuse-kind],[data-xia-doubt-kind],#stage .xia-seat,#stage .xia-cards,#stage .xia-diff,[data-xia-diff]').length, hasAcc:('xiaAccuse' in S), hasDoubt:('xiaDoubt' in S), body:document.body.innerText })`));
  const xAccBtns = await xFlowBtns();
  check('瞎掰王主持流程', '「进行下一步」→ 指认与质疑牌指令页：无 P 座位点选、无难度卡片、不记人选、不显示身份答案、只剩必要按钮', { phase: 'accuse', cur: 'X03T', seats: 0, hasAcc: false, hasDoubt: false, btns: ['xiaAccuseDone'], hostAct: false }, { phase: xAcc.phase, cur: xAcc.cur, seats: xAcc.seats, hasAcc: xAcc.hasAcc, hasDoubt: xAcc.hasDoubt, btns: xAccBtns.map(b => b.id), hostAct: xAcc.text.indexOf('主持人要做') >= 0 });
  check('瞎掰王主持流程', '指认与质疑牌文案：请让大聪明指认一位玩家 / 请把质疑牌交给某位玩家 + 现场核对说明，不显示本轮难度数字', { a: true, b: true, c: true, d: true, noN: true }, { a: /① 请让大聪明指认一位玩家（必选）/.test(xAcc.text), b: /② 请把质疑牌交给某位玩家（可不给）/.test(xAcc.text), c: /由主持人核对他是老实人还是瞎掰人/.test(xAcc.text) && /由主持人核对他是瞎掰人还是老实人/.test(xAcc.text), d: /大聪明 P1：请听完全部解释后，指认一位你认为是老实人的玩家/.test(xAcc.text), noN: !/本轮难度/.test(xAcc.text) });
  await evalJS(`document.getElementById('xiaAccuseDone').click()`); await sleep(160);
  const xRes1 = JSON.parse(await evalJS(`var S=window.__w007, st=document.getElementById('stage'); return JSON.stringify({ phase:S.xiaPhase, hasScores:('xiaScores' in S), hasHist:('xiaHistory' in S), scoreDom:document.querySelectorAll('.xia-scores,.xia-sc,.xia-rank,.xia-rk,.xia-hist,.xia-winner,.xia-answer,.xia-rolecard,.xia-term').length, text:st.innerText, body:document.body.innerText })`));
  const xResBtns = await xFlowBtns();
  check('瞎掰王主持流程', '本局结算：不记分、不公开答案；只展示记分规则 + 唯一推进按钮、无「主持人要做」', { phase: 'result', hasScores: false, hasHist: false, scoreDom: 0, rules: true, btns: ['xiaNextRound'], hostAct: false, leak: false }, { phase: xRes1.phase, hasScores: xRes1.hasScores, hasHist: xRes1.hasHist, scoreDom: xRes1.scoreDom, rules: /猜中老实人：大聪明与老实人（被指认者）各 \+难度 N。/.test(xRes1.text) && /不使用质疑牌：不加不减。/.test(xRes1.text), btns: xResBtns.map(b => b.id), hostAct: xRes1.text.indexOf('主持人要做') >= 0, leak: xiaAnswers.some(a => xRes1.body.indexOf(a) >= 0) });
  // 第 2 轮（播报版）：身份阶段同一套台词 → 倒计时 → 翻牌 → 发言 1 句 → 记分规则 + 进行下一步
  await evalJS(`document.getElementById('xiaNextRound').click()`); await sleep(140);
  const xR2 = JSON.parse(await evalJS(`var S=window.__w007, st=document.getElementById('stage'); return JSON.stringify({ round:S.xiaRound, host:S.xiaHost, smart:S.xiaSmart, cur:S.curId, phase:S.xiaPhase, modeRound:S.modeRound, line1:/现在请所有人闭眼。/.test(st.innerText), text:st.innerText, hasScores:('xiaScores' in S) })`));
  check('瞎掰王主持流程', '换人换题：大聪明传给左手边 P2、轮次+1、第 2 轮播报版 X01B 同样从「现在请所有人闭眼。」开始', { round: 2, host: 2, smart: 2, cur: 'X01B', phase: 'roles', modeRound: null, line1: true, hasScores: false }, { round: xR2.round, host: xR2.host, smart: xR2.smart, cur: xR2.cur, phase: xR2.phase, modeRound: xR2.modeRound, line1: xR2.line1, hasScores: xR2.hasScores });
  for (let i = 0; i < 50; i++) { await sleep(100); if (await evalJS(`window.__w007.lineIdx === 1`)) break; }
  const xR2L2 = JSON.parse(await evalJS(`var S=window.__w007, st=document.getElementById('stage'); return JSON.stringify({ lineIdx:S.lineIdx, text:st.innerText })`));
  check('瞎掰王主持流程', '第 2 轮 X01B 与 X01T 同一套：第 2 句也是「老实人请睁眼…」（教学 / 播报同一套）', { lineIdx: 1, line2: true }, { lineIdx: xR2L2.lineIdx, line2: /老实人请睁眼，并在指定时间内查看题目背后的说明/.test(xR2L2.text) });
  await evalJS(`(function(){var S=window.__w007; S.lineIdx=S.lines.length-1; (function(){var a=document.getElementById('au'); a.pause(); a.dispatchEvent(new Event('ended'));})(); return true;})()`); await sleep(140);
  await evalJS(`document.getElementById('cdSkip').click()`); await sleep(140);
  const xE2 = JSON.parse(await evalJS(`var S=window.__w007, st=document.getElementById('stage'); return JSON.stringify({ cur:S.curId, phase:S.xiaPhase, text:st.innerText })`));
  check('瞎掰王主持流程', '第 2 轮倒计时提前结束 → X02E 翻牌同一句', { cur: 'X02E', phase: 'flip', line1: true }, { cur: xE2.cur, phase: xE2.phase, line1: /请老实人把题卡翻回去放在桌面上。/.test(xE2.text) });
  let xBSeen = false;
  for (let i = 0; i < 70; i++) { await sleep(100); if (await evalJS(`window.__w007.curId === 'X03B'`)) { xBSeen = true; break; } }
  const xT2 = JSON.parse(await evalJS(`var S=window.__w007, st=document.getElementById('stage'); return JSON.stringify({ cur:S.curId, lineIdx:S.lineIdx, text:st.innerText })`));
  check('瞎掰王主持流程', '第 2 轮 X02E（5 秒）到点自动进 X03B 播报版：「所有人睁眼，进入发言阶段。请大聪明决定发言顺序。」', { cur: 'X03B', lineIdx: 0, line1: true }, { cur: xT2.cur, lineIdx: xT2.lineIdx, line1: xBSeen && /所有人睁眼，进入发言阶段。请大聪明决定发言顺序。/.test(xT2.text) });
  await evalJS(`(function(){var a=document.getElementById('au'); a.pause(); a.dispatchEvent(new Event('ended')); return true;})()`); await sleep(140);
  const xDone2 = JSON.parse(await evalJS(`var S=window.__w007, st=document.getElementById('stage'); return JSON.stringify({ cur:S.curId, done:S.doneSeg, phase:S.xiaPhase, text:st.innerText })`));
  const xDone2Btns = await xFlowBtns();
  check('瞎掰王主持流程', 'X03B 念完同样展示记分规则 + 唯一按钮「进行下一步」（播报版）', { cur: 'X03B', done: true, phase: 'talk', rules: true, btn: '进行下一步' }, { cur: xDone2.cur, done: xDone2.done, phase: xDone2.phase, rules: /记分规则（难度 N 按大聪明口头宣布的难度）/.test(xDone2.text) && /不使用质疑牌：不加不减。/.test(xDone2.text), btn: xDone2Btns.length === 1 && xDone2Btns[0].id === 'xiaTalkNext' ? xDone2Btns[0].text : '' });
  await evalJS(`document.getElementById('xiaTalkNext').click()`); await sleep(140);
  const xAcc2 = JSON.parse(await evalJS(`var S=window.__w007, st=document.getElementById('stage'); return JSON.stringify({ phase:S.xiaPhase, cur:S.curId, p2:/大聪明 P2：请听完全部解释后/.test(st.innerText) })`));
  check('瞎掰王主持流程', '第 2 轮点「进行下一步」进指认（X03B、大聪明 P2）', { phase: 'accuse', cur: 'X03B', p2: true }, xAcc2);
  await evalJS(`document.getElementById('xiaAccuseDone').click()`); await sleep(140);
  const xRes2 = JSON.parse(await evalJS(`var S=window.__w007; return JSON.stringify({ phase:S.xiaPhase, scoreDom:document.querySelectorAll('.xia-scores,.xia-sc,.xia-rank,.xia-rk,.xia-hist,.xia-winner').length, nextText:(function(){var b=document.getElementById('xiaNextRound'); return b?b.textContent:'';})(), hasNext:!!document.getElementById('xiaNextRound') })`));
  check('瞎掰王主持流程', '第 2 轮本局结算：记分规则 +「第 3 轮」唯一推进按钮，无分数 DOM', { phase: 'result', scoreDom: 0, hasNext: true, r3: true }, { phase: xRes2.phase, scoreDom: xRes2.scoreDom, hasNext: xRes2.hasNext, r3: /第 3 轮/.test(xRes2.nextText) });
  // 第 3–10 轮：逐轮换人换题、轮转大聪明、每轮走到本局结算（发言段用直接加载 X03B 加速，其余流程已在前两轮实测）
  const xRounds = [];
  for (let r = 3; r <= 10; r++) {
    await evalJS(`document.getElementById('xiaNextRound').click()`); await sleep(90);
    const st0 = JSON.parse(await evalJS(`var S=window.__w007; return JSON.stringify({ round:S.xiaRound, host:S.xiaHost, smart:S.xiaSmart, phase:S.xiaPhase })`));
    const expHost = ((r - 1) % 5) + 1;
    if (st0.round !== r || st0.host !== expHost || st0.smart !== expHost || st0.phase !== 'roles') { xRounds.push({ r, ok: false, st: st0 }); break; }
    await evalJS(`(function(){var a=window.__w007Api; a.loadSeg('X03B', true); return true;})()`); await sleep(80);
    await evalJS(`(function(){var a=document.getElementById('au'); a.pause(); a.dispatchEvent(new Event('ended')); return true;})()`); await sleep(90);
    const stDone = JSON.parse(await evalJS(`var S=window.__w007; return JSON.stringify({ done:!!S.doneSeg, cur:S.curId, hasNext:!!document.getElementById('xiaTalkNext') })`));
    if (!stDone.done || stDone.cur !== 'X03B' || !stDone.hasNext) { xRounds.push({ r, ok: false, done: stDone }); break; }
    await evalJS(`document.getElementById('xiaTalkNext').click()`); await sleep(80);
    const st1 = JSON.parse(await evalJS(`var S=window.__w007; var body=document.body.innerText; var D=window.HOST_PODIUM_DATA; var xg=D.games.find(function(g){return g.id==='xiabaiwang'}); return JSON.stringify({ phase:S.xiaPhase, cur:S.curId, pickN:document.querySelectorAll('[data-xia-accuse],[data-xia-doubt],[data-xia-diff],#stage .xia-seat,#stage .xia-cards,#stage .xia-diff').length, passBtns:[...document.querySelectorAll('#stage button')].map(function(x){return (x.innerText||'').trim();}).filter(function(t){return /^P[0-9]$/.test(t);}).length, leak:xg.xia.cards.some(function(c){return body.indexOf(c.answer)>=0;}) })`));
    if (st1.phase !== 'accuse' || st1.cur !== 'X03B' || st1.pickN !== 0 || st1.passBtns !== 0 || st1.leak) { xRounds.push({ r, ok: false, phase: st1.phase, cur: st1.cur, pickN: st1.pickN, passBtns: st1.passBtns, leak: st1.leak }); break; }
    await evalJS(`document.getElementById('xiaAccuseDone').click()`); await sleep(80);
    const st2 = JSON.parse(await evalJS(`var S=window.__w007; return JSON.stringify({ phase:S.xiaPhase })`));
    xRounds.push({ r, ok: st2.phase === 'result', phase: st2.phase });
    if (!xRounds[xRounds.length - 1].ok) break;
  }
  check('瞎掰王主持流程', '第 3–10 轮：逐轮大聪明左手边轮转、每轮走到本局结算、无点选控件、不出题', 8, xRounds.filter(x => x.ok).length);
  await evalJS(`document.getElementById('xiaSettle').click()`); await sleep(180);
  const xSet = JSON.parse(await evalJS(`var S=window.__w007, st=document.getElementById('stage'); return JSON.stringify({ phase:S.xiaPhase, finished:S.xiaFinished, scoreDom:document.querySelectorAll('.xia-scores,.xia-sc,.xia-rank,.xia-rk,.xia-hist,.xia-winner').length, text:st.innerText })`));
  const xSetBtns = await xFlowBtns();
  check('瞎掰王主持流程', '最终结算：打满 10 轮只出轮次汇总与重开一局（唯一按钮），无「主持人要做」与排名/记录/分数 DOM', { phase: 'settle', finished: true, scoreDom: 0, rounds: true, restart: true, btns: ['xiaRestart'], noRank: true, hostAct: false }, { phase: xSet.phase, finished: xSet.finished, scoreDom: xSet.scoreDom, rounds: /共打满 10 \/ 10 轮/.test(xSet.text), restart: /重开一局（清空轮次）/.test(xSet.text), btns: xSetBtns.map(b => b.id), noRank: !/总分排名/.test(xSet.text) && !/每局得分记录/.test(xSet.text), hostAct: xSet.text.indexOf('主持人要做') >= 0 });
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

