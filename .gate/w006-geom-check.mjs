// W-006 判据卡基线量测 + pass/fail 检查（只读：不改页面、不写仓库源码）
// 用法：node w006-geom-check.mjs [--base=http://127.0.0.1:8788] [--tag=baseline]
// 输出：F:\ai\zhuoyou\.tmp\w006-geom-check\result-<stamp>.json + verification\w006-geom-<stamp>-*.png
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire('F:/ai/zhuoyou/.tmp/');
const WebSocket = require('F:/ai/6bking/瞎掰王/game/node_modules/ws');

const argBase = process.argv.find((a) => a.startsWith('--base='));
const BASE = argBase ? argBase.slice(7) : 'http://127.0.0.1:8788';
const argTag = process.argv.find((a) => a.startsWith('--tag='));
const TAG = argTag ? argTag.slice(6) : 'run';
const TARGET = '/widgets/w-006-score-counter/design-score-counter.html';
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const WORK = 'F:/ai/zhuoyou/.tmp/w006-geom-check';
const SHOT_DIR = 'F:/ai/zhuoyou/verification';
const SCRATCH_TMP = 'F:/ai/temp_20261227_52/_scratch/tmp';
const PORT = 9821;
const VW = 1112;
const VH = 834;

const pad = (n) => String(n).padStart(2, '0');
const stamp = (d = new Date()) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
const nowStr = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const RUN = stamp();
fs.mkdirSync(WORK, { recursive: true });
fs.mkdirSync(SHOT_DIR, { recursive: true });
fs.mkdirSync(SCRATCH_TMP, { recursive: true });
const PROFILE = path.join(WORK, 'profile-' + TAG + '-' + RUN);
fs.mkdirSync(PROFILE, { recursive: true });

const chrome = spawn(CHROME, [
  '--headless=new', '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--mute-audio',
  '--disable-background-networking', '--disable-component-update', '--disable-sync', '--no-pings',
  '--remote-debugging-port=' + PORT, '--user-data-dir=' + PROFILE, '--window-size=' + VW + ',' + VH,
  '--disk-cache-dir=' + path.join(PROFILE, 'cache'), 'about:blank'
], { stdio: 'ignore', env: { ...process.env, TEMP: SCRATCH_TMP, TMP: SCRATCH_TMP } });

let msgId = 0;
const pending = new Map();
let ws = null;
let sid = null;
async function cdp(m, p = {}, s, timeoutMs = 25000) {
  const i = ++msgId;
  return new Promise((res, rej) => {
    const t = setTimeout(() => { pending.delete(i); rej(new Error(m + ' timeout')); }, timeoutMs);
    pending.set(i, (x) => { clearTimeout(t); x.error ? rej(new Error(JSON.stringify(x.error))) : res(x.result); });
    ws.send(JSON.stringify({ id: i, method: m, params: p, ...(s ? { sessionId: s } : {}) }));
  });
}
async function ev(expression, timeoutMs = 20000) {
  const r = await cdp('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true }, sid, timeoutMs);
  if (r.exceptionDetails) throw new Error('eval exception: ' + JSON.stringify(r.exceptionDetails).slice(0, 600));
  return r.result.value;
}

let ver = null;
for (let i = 0; i < 300; i++) {
  try { ver = await (await fetch('http://127.0.0.1:' + PORT + '/json/version')).json(); break; } catch { await sleep(200); }
}
if (!ver) { console.error('chrome debug port not ready'); process.exit(3); }
ws = new WebSocket(ver.webSocketDebuggerUrl);
await new Promise((r) => ws.on('open', r));
ws.on('message', (m) => { const x = JSON.parse(m); if (x.id && pending.has(x.id)) { pending.get(x.id)(x); pending.delete(x.id); } });
const { targetInfos } = await cdp('Target.getTargets');
const page = targetInfos.find((t) => t.type === 'page');
({ sessionId: sid } = await cdp('Target.attachToTarget', { targetId: page.targetId, flatten: true }));
await cdp('Page.enable', {}, sid);
await cdp('Runtime.enable', {}, sid);
await cdp('Network.enable', {}, sid);
await cdp('Network.setBypassServiceWorker', { bypass: true }, sid);
await cdp('Network.setCacheDisabled', { cacheDisabled: true }, sid);
// 屏蔽 8788 预览的 SSE 自动刷新，避免并行会话改 zhuoyou 文件把页面刷掉
await cdp('Network.setBlockedURLs', { urls: ['*__preview/events*'] }, sid);
const consoleErrors = [];
await cdp('Log.enable', {}, sid).catch(() => {});

const setViewport = async (w, h) => {
  await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false }, sid);
};
await setViewport(VW, VH);

const mkState = (count, game, scores, locked) => ({
  v: 1, count, step: game === 'lasvegas' ? 10000 : 1, stepBeforeVegas: 1, threshold: 0, game,
  locked: !!locked, scores: scores || [0, 0, 0, 0, 0, 0, 0, 0],
  seatOf: [1, 4, 7, 10, 0, 2, 6, 8],
  seatOfGame: [0, 2, 3, 5, 1, 4]
});

let curScriptId = null;
async function loadState(state, opts = {}) {
  await setViewport(VW, VH);
  if (curScriptId) { try { await cdp('Page.removeScriptToEvaluateOnNewDocument', { identifier: curScriptId }, sid); } catch {} curScriptId = null; }
  if (state) {
    const r = await cdp('Page.addScriptToEvaluateOnNewDocument', { source: `try{localStorage.setItem('zhuoyou.w006.score.v1', ${JSON.stringify(JSON.stringify(state))});}catch(e){}` }, sid);
    curScriptId = r.identifier;
  }
  const token = String(Date.now()) + '-' + Math.random().toString(36).slice(2, 7);
  await cdp('Page.navigate', { url: BASE + TARGET + '?t=' + token }, sid);
  let ok = false;
  for (let i = 0; i < 120; i++) {
    try {
      ok = await ev(`location.search.indexOf(${JSON.stringify(token)})>=0 && document.readyState==='complete' && !!document.getElementById('table') && document.querySelectorAll('.seat-card').length===8 && document.querySelectorAll('.snap').length>0`);
      if (ok) break;
    } catch {}
    await sleep(100);
  }
  if (curScriptId) { try { await cdp('Page.removeScriptToEvaluateOnNewDocument', { identifier: curScriptId }, sid); } catch {} curScriptId = null; }
  if (!ok) throw new Error('loadState failed: ' + JSON.stringify(opts));
  await sleep(900);
  if (state) {
    const st = await ev(`({count:document.getElementById('table').dataset.count, game:document.getElementById('table').dataset.game})`);
    if (String(st.count) !== String(state.count) || st.game !== state.game) throw new Error('state mismatch ' + JSON.stringify(st) + ' vs ' + JSON.stringify({ c: state.count, g: state.game }));
  }
  if (opts.waitMs) await sleep(opts.waitMs);
}

const geomExpr = `(() => {
  const t = document.getElementById('table');
  const tr = t.getBoundingClientRect();
  const cs = getComputedStyle(t);
  const r3 = (x) => +x.toFixed(3);
  const mk = (el) => { const b = el.getBoundingClientRect(); return { l:r3(b.left-tr.left), t:r3(b.top-tr.top), r:r3(b.right-tr.left), b:r3(b.bottom-tr.top), w:r3(b.width), h:r3(b.height), cx:r3(b.left+b.width/2-tr.left), cy:r3(b.top+b.height/2-tr.top) }; };
  const snaps = [...document.querySelectorAll('.snap')].map((el,i)=>{ const b=el.getBoundingClientRect(); return { i, x:r3(b.left+b.width/2-tr.left), y:r3(b.top+b.height/2-tr.top) }; });
  const cards = [...document.querySelectorAll('.seat-card')].filter(e=>!e.hidden).map(el=>({ pid:+el.dataset.pid, ...mk(el) }));
  const btn = id => { const el=document.getElementById(id); return el ? { ...mk(el), hidden:!!el.hidden } : null; };
  const ctl = document.querySelector('.corner-top-right');
  const ccs = getComputedStyle(ctl);
  const card0 = [...document.querySelectorAll('.seat-card')].find(e=>!e.hidden);
  return {
    vw: innerWidth, vh: innerHeight, dpr: devicePixelRatio,
    table: { l:r3(tr.left), t:r3(tr.top), w:r3(tr.width), h:r3(tr.height), innerW:t.clientWidth, innerH:t.clientHeight, borderL:parseFloat(cs.borderLeftWidth), borderT:parseFloat(cs.borderTopWidth) },
    count: t.dataset.count, game: t.dataset.game, tableClass: t.className,
    cardWcss: card0 ? getComputedStyle(card0).width : null, cardHcss: card0 ? getComputedStyle(card0).height : null, cardOffsetH: card0 ? card0.offsetHeight : 0,
    snaps, cards,
    reset: btn('resetBtn'), lock: btn('lockBtn'), set: btn('settingBtn'), confirm: btn('resetConfirm'), ctl: mk(ctl),
    ctlStyle: { flexDirection: ccs.flexDirection, alignItems: ccs.alignItems, gap: ccs.gap, right: ccs.right, top: ccs.top },
    scores: [...document.querySelectorAll('.score')].slice(0,8).map(e=>e.value),
    locked: document.getElementById('lockBtn').getAttribute('aria-pressed'),
    tableLocked: t.classList.contains('locked'),
    settingOpen: !document.getElementById('settingPanel').hidden,
    disabledCount: [...document.querySelectorAll('#countSeg button')].filter(b=>b.disabled).map(b=>b.dataset.n),
    disabledStep: [...document.querySelectorAll('#stepChips button')].filter(b=>b.disabled).map(b=>b.dataset.step),
    disabledGame: [...document.querySelectorAll('#gameChips button')].filter(b=>b.disabled).map(b=>b.dataset.game),
    disabledInputs: [...document.querySelectorAll('#settingPanel input')].filter(i=>i.disabled || i.readOnly).map(i=>i.id),
    disabledScoreBtns: [...document.querySelectorAll('.score-step')].filter(b=>b.disabled).length,
    disabledQuickBtns: [...document.querySelectorAll('.quick-btn')].filter(b=>b.disabled).length,
    scoreReadonly: [...document.querySelectorAll('.score')].filter(i=>i.readOnly).length,
    stepNow: document.getElementById('stepNow').textContent,
    thresholdVal: document.getElementById('thresholdInput').value,
    visibleCards: [...document.querySelectorAll('.seat-card')].filter(e=>!e.hidden).length,
    resetExpanded: document.getElementById('resetBtn').getAttribute('aria-expanded'),
    confirmText: document.getElementById('resetConfirm').textContent.replace(/\\s+/g,' ').trim(),
    store: (()=>{ try { return JSON.parse(localStorage.getItem('zhuoyou.w006.score.v1')); } catch(e){ return null; } })()
  };
})()`;
const geom = () => ev(geomExpr);

const ptOf = (sel) => ev(`(()=>{const el=document.querySelector(${JSON.stringify(sel)});if(!el)return null;const b=el.getBoundingClientRect();return {x:b.left+b.width/2,y:b.top+b.height/2,w:b.width,h:b.height};})()`);
const clickSel = async (sel, waitMs = 140) => {
  const p = await ptOf(sel);
  if (!p) throw new Error('missing ' + sel);
  await cdp('Input.dispatchMouseEvent', { type: 'mousePressed', x: p.x, y: p.y, button: 'left', buttons: 1, clickCount: 1 }, sid);
  await cdp('Input.dispatchMouseEvent', { type: 'mouseReleased', x: p.x, y: p.y, button: 'left', buttons: 0, clickCount: 1 }, sid);
  await sleep(waitMs);
};
const pressEsc = async () => {
  await cdp('Input.dispatchKeyEvent', { type: 'rawKeyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27 }, sid);
  await cdp('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27 }, sid);
  await sleep(140);
};
const dragFromTo = async (x1, y1, x2, y2, steps = 14) => {
  await cdp('Input.dispatchMouseEvent', { type: 'mousePressed', x: x1, y: y1, button: 'left', buttons: 1, clickCount: 1 }, sid);
  for (let i = 1; i <= steps; i++) {
    await cdp('Input.dispatchMouseEvent', { type: 'mouseMoved', x: x1 + (x2 - x1) * i / steps, y: y1 + (y2 - y1) * i / steps, button: 'left', buttons: 1 }, sid);
    await sleep(18);
  }
  await sleep(90);
  await cdp('Input.dispatchMouseEvent', { type: 'mouseReleased', x: x2, y: y2, button: 'left', buttons: 0, clickCount: 1 }, sid);
  await sleep(650);
};
const shot = async (name) => {
  await sleep(250);
  const r = await cdp('Page.captureScreenshot', { format: 'png' }, sid);
  const fp = path.join(SHOT_DIR, name + '.png');
  fs.writeFileSync(fp, Buffer.from(r.data, 'base64'));
  return fp;
};

const report = {
  run: { startedAt: nowStr(), tag: TAG, base: BASE, target: BASE + TARGET, viewport: VW + 'x' + VH, chrome: ver.Browser, profile: PROFILE },
  geometry: {},
  functional: {},
  checks: [],
  screenshots: [],
  consoleErrors
};
const CHECKS = report.checks;
function addCheck(id, item, expected, actual, tol, pass, note) {
  const rec = { id, item, expected, actual, tol, pass: !!pass, note: note || '' };
  CHECKS.push(rec);
  console.log((rec.pass ? 'PASS' : 'FAIL') + ' ' + id + ' | ' + item + ' | 实测=' + JSON.stringify(actual) + (rec.pass ? '' : ' | 期望=' + JSON.stringify(expected) + ' | 容差=' + tol));
  return rec;
}
const close = (a, b, tol) => Math.abs(a - b) <= tol + 1e-9;
const GEO = 0.5;
const PIX = 0.05;
const nearPt = (p, x, y, tol) => close(p.x, x, tol) && close(p.y, y, tol);

// ============ 1. 几何量测：默认人数（4 人不选游戏）+ 4–6 人加按钮版（三款游戏） ============
await loadState(mkState(4, 'none'));
const gD = await geom();
report.geometry['1112x834-4p-none'] = gD;
report.screenshots.push(await shot(`w006-geom-${RUN}-4p-none`));
report.geometry.env = { vw: gD.vw, vh: gD.vh, dpr: gD.dpr, table: gD.table, url: await ev('location.href') };
addCheck('ENV-01', '视口固定 1112×834 / DPR 1', { vw: 1112, vh: 834, dpr: 1 }, { vw: gD.vw, vh: gD.vh, dpr: gD.dpr }, 0, gD.vw === 1112 && gD.vh === 834 && gD.dpr === 1);
addCheck('GEO-01', '桌面框（.table border-box）位置与尺寸', { l: 10, t: 20, w: 1092, h: 796 }, { l: gD.table.l, t: gD.table.t, w: gD.table.w, h: gD.table.h }, GEO,
  close(gD.table.l, 10, GEO) && close(gD.table.t, 20, GEO) && close(gD.table.w, 1092, GEO) && close(gD.table.h, 796, GEO));

const topCardD = gD.cards.reduce((a, b) => (a.t < b.t ? a : b));
const botCardD = gD.cards.reduce((a, b) => (a.t > b.t ? a : b));
const leftCardD = gD.cards.reduce((a, b) => (a.cx < b.cx ? a : b));
const rightCardD = gD.cards.reduce((a, b) => (a.cx > b.cx ? a : b));
const snapD = (i) => gD.snaps[i];

// 默认套：卡框上下边与高度
addCheck('G-D1', '默认套 卡框上下边与高度（上排 t/b/h、下排 t/b/h、整组外框上/下边）',
  { topCard: { t: 39.58, b: 152.98, h: 113.4 }, botCard: { t: 643.02, b: 756.42, h: 113.4 }, groupTop: 39.58, groupBottom: 756.42 },
  { topCard: { t: topCardD.t, b: topCardD.b, h: topCardD.h, pid: topCardD.pid }, botCard: { t: botCardD.t, b: botCardD.b, h: botCardD.h, pid: botCardD.pid }, groupTop: topCardD.t, groupBottom: botCardD.b },
  GEO,
  close(topCardD.t, 39.58, GEO) && close(topCardD.b, 152.98, GEO) && close(topCardD.h, 113.4, GEO) && close(botCardD.t, 643.02, GEO) && close(botCardD.b, 756.42, GEO) && close(botCardD.h, 113.4, GEO));

// 默认套：四个吸附点应有坐标（下中/右中/上中/左中）
const expD = { 1: { x: 546, y: 699.72, name: '下中' }, 4: { x: 982, y: 398, name: '右中' }, 7: { x: 546, y: 96.28, name: '上中' }, 10: { x: 110, y: 398, name: '左中' } };
const actD = {}; let passD = true;
for (const k of Object.keys(expD)) { const s = snapD(+k); actD[k] = { x: s.x, y: s.y }; if (!nearPt(s, expD[k].x, expD[k].y, PIX)) passD = false; }
addCheck('G-D2', '默认套 四个吸附点应有坐标（idx1 下中 / idx4 右中 / idx7 上中 / idx10 左中）', expD, actD, PIX, passD);

// 默认套：吸附点到上下边框距离一致（桌面上下边框）
const dTopGap = snapD(7).y;
const dBotGap = gD.table.h - snapD(1).y;
addCheck('G-D3', '默认套 吸附点到桌面上下边框距离一致', { topGap: 96.28, bottomGap: 96.28, diff: 0 }, { topGap: +dTopGap.toFixed(3), bottomGap: +dBotGap.toFixed(3), diff: +Math.abs(dTopGap - dBotGap).toFixed(3) }, PIX, close(dTopGap, dBotGap, PIX));

// 默认套：左右对称
const dLeftGap = snapD(10).x;
const dRightGap = gD.table.w - snapD(4).x;
const dMidX = { top: snapD(7).x, bottom: snapD(1).x, center: gD.table.w / 2 };
addCheck('G-D4', '默认套 左右对称（左中/右中到左右边框、上中/下中 x=桌宽一半）', { leftGap: 110, rightGap: 110, midX: 546 }, { leftGap: +dLeftGap.toFixed(3), rightGap: +dRightGap.toFixed(3), diff: +Math.abs(dLeftGap - dRightGap).toFixed(3), midX: { top: dMidX.top, bottom: dMidX.bottom, center: dMidX.center } }, PIX,
  close(dLeftGap, dRightGap, PIX) && close(dMidX.top, gD.table.w / 2, PIX) && close(dMidX.bottom, gD.table.w / 2, PIX));

// 默认套：吸附点=所在卡框中心（到卡框上下/左右边等距）
const dFrame = {
  top: { snapY: snapD(7).y, t: topCardD.t, b: topCardD.b, dA: +(snapD(7).y - topCardD.t).toFixed(3), dB: +(topCardD.b - snapD(7).y).toFixed(3) },
  bottom: { snapY: snapD(1).y, t: botCardD.t, b: botCardD.b, dA: +(snapD(1).y - botCardD.t).toFixed(3), dB: +(botCardD.b - snapD(1).y).toFixed(3) },
  left: { snapX: snapD(10).x, l: leftCardD.l, r: leftCardD.r, dA: +(snapD(10).x - leftCardD.l).toFixed(3), dB: +(leftCardD.r - snapD(10).x).toFixed(3) },
  right: { snapX: snapD(4).x, l: rightCardD.l, r: rightCardD.r, dA: +(snapD(4).x - rightCardD.l).toFixed(3), dB: +(rightCardD.r - snapD(4).x).toFixed(3) }
};
const dFrameDiffs = [Math.abs(dFrame.top.dA - dFrame.top.dB), Math.abs(dFrame.bottom.dA - dFrame.bottom.dB), Math.abs(dFrame.left.dA - dFrame.left.dB), Math.abs(dFrame.right.dA - dFrame.right.dB)];
addCheck('G-D5', '默认套 吸附点与所在卡框中心重合（到卡框上下边等距）', { maxDiff: 0.05 }, { ...dFrame, diffs: dFrameDiffs.map((v) => +v.toFixed(3)), maxDiff: +Math.max(...dFrameDiffs).toFixed(3) }, PIX, Math.max(...dFrameDiffs) <= PIX + 1e-9);

// 加按钮套：4–6 人 × 三款游戏
const GAME_STATES = [];
for (const game of ['lasvegas', 'carcassonne', 'azul']) for (const count of [4, 5, 6]) GAME_STATES.push([count, game]);
const gameRows = [];
let gTopCardSample = null, gBotCardSample = null;
for (const [count, game] of GAME_STATES) {
  await loadState(mkState(count, game));
  const g = await geom();
  const key = `1112x834-${count}p-${game}`;
  report.geometry[key] = g;
  if ((count === 4 && game === 'lasvegas') || (count === 6 && game === 'lasvegas')) report.screenshots.push(await shot(`w006-geom-${RUN}-${count}p-${game}`));
  const topC = g.cards.reduce((a, b) => (a.t < b.t ? a : b));
  const botC = g.cards.reduce((a, b) => (a.t > b.t ? a : b));
  if (!gTopCardSample) { gTopCardSample = { count, game, top: topC, bot: botC, snaps: g.snaps.map((s) => ({ i: s.i, x: s.x, y: s.y })), table: g.table, cards: g.cards }; }
  const row = {
    key, count, game,
    cardOffsetH: g.cardOffsetH, cardWcss: g.cardWcss, cardHcss: g.cardHcss,
    topCard: { pid: topC.pid, t: topC.t, b: topC.b, h: topC.h },
    botCard: { pid: botC.pid, t: botC.t, b: botC.b, h: botC.h },
    groupTop: topC.t, groupBottom: botC.b,
    snaps: g.snaps.map((s) => ({ i: s.i, x: s.x, y: s.y }))
  };
  gameRows.push(row);
  // G-G1 卡框上下边与高度（每个状态）
  const okBox = close(topC.t, 123.4, GEO) && close(topC.b, 279.6, GEO) && close(topC.h, 156.2, GEO)
    && close(botC.t, 516.4, GEO) && close(botC.b, 672.6, GEO) && close(botC.h, 156.2, GEO)
    && g.cards.every((c) => close(c.w, 311.4, GEO) && close(c.h, 156.2, GEO) && (close(c.t, 123.4, GEO) || close(c.t, 516.4, GEO)));
  addCheck('G-G1-' + key, `${key} 卡框上下边与高度（上排 t=123.4/b=279.6/h=156.2，下排 t=516.4/b=672.6/h=156.2，宽 311.4）`,
    { top: { t: 123.4, b: 279.6, h: 156.2 }, bot: { t: 516.4, b: 672.6, h: 156.2 }, w: 311.4 },
    { top: row.topCard, bot: row.botCard, w: g.cards[0].w, ws: [...new Set(g.cards.map((c) => c.w))], hs: [...new Set(g.cards.map((c) => c.h))] },
    GEO, okBox);

  // G-G2 吸附点应有坐标（6 点环：x=219/546/873；上排 y=201.484→201.50，下排 y=594.50）
  const expG = { 0: { x: 219, y: 594.5 }, 1: { x: 546, y: 594.5 }, 2: { x: 873, y: 594.5 }, 3: { x: 219, y: 201.5 }, 4: { x: 546, y: 201.5 }, 5: { x: 873, y: 201.5 } };
  let okPts = g.snaps.length === 6;
  const actG = {};
  for (const s of g.snaps) { actG[s.i] = { x: s.x, y: s.y }; if (!nearPt(s, expG[s.i].x, expG[s.i].y, PIX)) okPts = false; }
  addCheck('G-G2-' + key, `${key} 6 点环吸附点应有坐标（x=219/546/873；下排 y=594.50；上排 y=201.50）`, expG, actG, PIX, okPts);

  // G-G3 吸附点到上下边框距离一致（桌面上下边框）
  const topY = g.snaps[3].y, botY = g.snaps[0].y;
  const tGap = topY, bGap = g.table.h - botY;
  addCheck('G-G3-' + key, `${key} 吸附点到桌面上下边框距离一致`, { topGap: 201.49, bottomGap: 201.49, diff: 0 }, { topGap: +tGap.toFixed(3), bottomGap: +bGap.toFixed(3), diff: +Math.abs(tGap - bGap).toFixed(3) }, PIX, close(tGap, bGap, PIX), '上排=控件预留+卡高/2+10，下排=100−top 镜像（上下边距相等）');

  // G-G4 左右对称
  const lGap = g.snaps[0].x, rGap = g.table.w - g.snaps[2].x;
  addCheck('G-G4-' + key, `${key} 左右对称（左列 x=219 / 右列到右边框 219 / 中列 x=546）`, { leftGap: 219, rightGap: 219, midX: 546 }, { leftGap: +lGap.toFixed(3), rightGap: +rGap.toFixed(3), diff: +Math.abs(lGap - rGap).toFixed(3), midX: g.snaps[1].x }, PIX,
    close(lGap, rGap, PIX) && close(g.snaps[1].x, g.table.w / 2, PIX) && close(g.snaps[4].x, g.table.w / 2, PIX));

  // G-G5 吸附点与所在卡框中心重合（到卡框上下边等距；只查有卡的已占吸附点）
  let maxDiff = 0;
  let matched = 0;
  const pairs = [];
  for (const s of g.snaps) {
    const c = g.cards.find((cc) => Math.abs(cc.cx - s.x) < 0.9 && Math.abs(cc.cy - s.y) < 0.9);
    if (!c) { pairs.push({ snap: s.i, card: null }); continue; }
    matched++;
    const dA = s.y - c.t, dB = c.b - s.y;
    const d = Math.abs(dA - dB);
    maxDiff = Math.max(maxDiff, d);
    pairs.push({ snap: s.i, pid: c.pid, snapY: s.y, t: c.t, b: c.b, dA: +dA.toFixed(3), dB: +dB.toFixed(3), diff: +d.toFixed(3) });
  }
  const allOn = matched === g.cards.length;
  addCheck('G-G5-' + key, `${key} 吸附点与所在卡框中心重合（到卡框上下边等距）`, { maxDiff: 0.05, matched: g.cards.length }, { maxDiff: +maxDiff.toFixed(3), matched, pairs }, PIX, allOn && maxDiff <= PIX + 1e-9);

  // G-G6 卡片不出桌
  const out = g.cards.filter((c) => c.l < -0.5 || c.t < -0.5 || c.r > g.table.w + 0.5 || c.b > g.table.h + 0.5);
  addCheck('G-G6-' + key, `${key} 卡片不出桌`, [], out.map((c) => ({ pid: c.pid, l: c.l, t: c.t, r: c.r, b: c.b })), GEO, out.length === 0);
}
report.geometry.gameRows = gameRows;
report.geometry.sampleGame = gTopCardSample;

// 参考：5/6 人默认套（不在两套必检范围，记录以说明 12 点环动态 topInset）
report.geometry.refDefault = {};
for (const count of [5, 6]) {
  await loadState(mkState(count, 'none'));
  const g = await geom();
  report.geometry['1112x834-' + count + 'p-none'] = g;
  report.geometry.refDefault[count] = { topY: g.snaps[7].y, bottomY: g.snaps[1].y, topGap: g.snaps[7].y, bottomGap: +(g.table.h - g.snaps[1].y).toFixed(3), cardH: g.cardOffsetH };
}

// ============ 2. 右上三键同轴与间距（4p-none 与 4p-lasvegas 各测一次，取 4p-none 为主） ============
{
  const g = gD;
  const btns = { reset: g.reset, lock: g.lock, set: g.set };
  const dys = [btns.reset.cy, btns.lock.cy, btns.set.cy];
  const ts = [btns.reset.t, btns.lock.t, btns.set.t];
  const hs = [btns.reset.h, btns.lock.h, btns.set.h];
  const sameAxis = Math.max(...dys) - Math.min(...dys) <= PIX && Math.max(...ts) - Math.min(...ts) <= PIX && Math.max(...hs) - Math.min(...hs) <= PIX;
  addCheck('B-01', '右上三键同轴（重置/锁定/设定 顶边、高、垂直中心一致）', { top: 17, h: 44, cy: 39 }, { tops: ts, heights: hs, centers: dys, flexDirection: g.ctlStyle.flexDirection, alignItems: g.ctlStyle.alignItems, gap: g.ctlStyle.gap }, PIX, sameAxis && g.ctlStyle.flexDirection === 'row');
  const gap1 = g.lock.l - g.reset.r, gap2 = g.set.l - g.lock.r;
  addCheck('B-02', '右上三键间距（重置→锁定、锁定→设定 各 8px）', { gap1: 8, gap2: 8 }, { gap1: +gap1.toFixed(3), gap2: +gap2.toFixed(3), resetR: g.reset.r, lockL: g.lock.l, lockR: g.lock.r, setL: g.set.l }, PIX, close(gap1, 8, PIX) && close(gap2, 8, PIX));
  const rightGapInner = (g.table.w - (g.table.borderL || 1)) - g.set.r;
  addCheck('B-03', '设定键贴右 16px（相对桌面内沿；border-box 计 17px）', { rightGapInner: 16, rightGapBorderBox: 17 }, { rightGapInner: +rightGapInner.toFixed(3), rightGapBorderBox: +(g.table.w - g.set.r).toFixed(3), settingRight: g.set.r, tableW: g.table.w, borderL: g.table.borderL }, PIX, close(rightGapInner, 16, PIX) && close(g.table.w - g.set.r, 17, PIX));
}

// ============ 3. 重置二次确认（功能，真鼠标/键盘事件） ============
{
  const results = {};
  await loadState(mkState(4, 'none', [10, 20, 30, 40, 0, 0, 0, 0]));
  let u = await geom();
  results.before = { scores: u.scores.slice(0, 4), confirmHidden: u.confirm.hidden };
  await clickSel('#resetBtn');
  u = await geom();
  results.afterResetClick = { confirmHidden: u.confirm.hidden, resetExpanded: u.resetExpanded, scores: u.scores.slice(0, 4), confirmText: u.confirmText };
  addCheck('R-01', '重置二次确认：点右上重置键弹出确认条，分数不变', { confirmHidden: false, scores: ['10', '20', '30', '40'] }, results.afterResetClick, 0,
    u.confirm.hidden === false && u.resetExpanded === 'true' && JSON.stringify(u.scores.slice(0, 4)) === JSON.stringify(['10', '20', '30', '40']) && /清零/.test(u.confirmText) && /取消/.test(u.confirmText));
  report.functional.reset = results;
  report.screenshots.push(await shot(`w006-geom-${RUN}-reset-confirm`));

  await clickSel('#resetCancel');
  u = await geom();
  results.afterCancel = { confirmHidden: u.confirm.hidden, scores: u.scores.slice(0, 4) };
  addCheck('R-02', '重置二次确认：点「取消」确认条收起，分数不变', { confirmHidden: true, scores: ['10', '20', '30', '40'] }, results.afterCancel, 0,
    u.confirm.hidden === true && JSON.stringify(u.scores.slice(0, 4)) === JSON.stringify(['10', '20', '30', '40']));

  await clickSel('#resetBtn');
  await pressEsc();
  u = await geom();
  results.afterEsc = { confirmHidden: u.confirm.hidden, scores: u.scores.slice(0, 4) };
  addCheck('R-03', '重置二次确认：按 Esc 确认条收起，分数不变', { confirmHidden: true, scores: ['10', '20', '30', '40'] }, results.afterEsc, 0,
    u.confirm.hidden === true && JSON.stringify(u.scores.slice(0, 4)) === JSON.stringify(['10', '20', '30', '40']));

  await clickSel('#resetBtn');
  await clickSel('#settingBtn');
  u = await geom();
  results.afterOpenSetting = { confirmHidden: u.confirm.hidden, settingOpen: u.settingOpen };
  addCheck('R-05', '重置二次确认：打开设定面板时确认条自动收起', { confirmHidden: true, settingOpen: true }, results.afterOpenSetting, 0,
    u.confirm.hidden === true && u.settingOpen === true);
  await clickSel('#settingBtn');

  await clickSel('#resetBtn');
  await clickSel('#resetOk');
  u = await geom();
  results.afterOk = { confirmHidden: u.confirm.hidden, scores: u.scores.slice(0, 4), storeScores: u.store ? u.store.scores.slice(0, 4) : null };
  addCheck('R-04', '重置二次确认：点「清零」全部归 0、确认条收起、写存档', { confirmHidden: true, scores: ['0', '0', '0', '0'], storeScores: [0, 0, 0, 0] }, results.afterOk, 0,
    u.confirm.hidden === true && JSON.stringify(u.scores.slice(0, 4)) === JSON.stringify(['0', '0', '0', '0']) && u.store && JSON.stringify(u.store.scores.slice(0, 4)) === JSON.stringify([0, 0, 0, 0]));
  report.functional.reset = results;
}

// ============ 4. 锁定只锁位置（功能，真鼠标事件） ============
{
  const results = {};
  await loadState(mkState(4, 'lasvegas', [0, 0, 0, 0, 0, 0, 0, 0]));
  let g0 = await geom();
  const beforeCard0 = g0.cards.find((c) => c.pid === 0);
  const seatBefore = g0.store.seatOfGame.slice();

  await clickSel('#lockBtn');
  let u = await geom();
  results.afterLock = {
    ariaPressed: u.locked, tableLocked: u.tableLocked,
    disabledCount: u.disabledCount, disabledStep: u.disabledStep, disabledGame: u.disabledGame, disabledInputs: u.disabledInputs,
    disabledScoreBtns: u.disabledScoreBtns, disabledQuickBtns: u.disabledQuickBtns, scoreReadonly: u.scoreReadonly
  };
  addCheck('L-01', '锁定只锁位置：点锁定后处于锁定态，分数/快捷/设定控件均未被禁用', { ariaPressed: 'true', tableLocked: true, disabledCount: [], disabledStep: [], disabledGame: [], disabledInputs: [], disabledScoreBtns: 0, disabledQuickBtns: 0, scoreReadonly: 0 },
    results.afterLock, 0,
    u.locked === 'true' && u.tableLocked === true && u.disabledCount.length === 0 && u.disabledStep.length === 0 && u.disabledGame.length === 0 && u.disabledInputs.length === 0 && u.disabledScoreBtns === 0 && u.disabledQuickBtns === 0 && u.scoreReadonly === 0);

  await clickSel('.seat-card[data-pid="0"] .score-line > button:nth-of-type(2)');
  u = await geom();
  results.afterPlus = { score0: u.scores[0], storeScore0: u.store ? u.store.scores[0] : null, stepNow: u.stepNow };
  addCheck('L-02', '锁定只锁位置：锁定后加分键仍生效（拉斯维加斯步长 10000：0→10000）', { score0: '10000', storeScore0: 10000 }, results.afterPlus, 0,
    u.scores[0] === '10000' && u.store && u.store.scores[0] === 10000);

  await clickSel('.seat-card[data-pid="0"] .quick-btn');
  u = await geom();
  results.afterQuick = { score0: u.scores[0], storeScore0: u.store ? u.store.scores[0] : null };
  addCheck('L-03', '锁定只锁位置：锁定后快捷加分按钮仍生效（+3万：10000→40000）', { score0: '40000', storeScore0: 40000 }, results.afterQuick, 0,
    u.scores[0] === '40000' && u.store && u.store.scores[0] === 40000);

  // 锁定后重置也照常可用
  await clickSel('#resetBtn');
  await clickSel('#resetOk');
  u = await geom();
  results.afterLockedReset = { scores: u.scores.slice(0, 4), storeScores: u.store ? u.store.scores.slice(0, 4) : null };
  addCheck('L-08', '锁定只锁位置：锁定后重置二次确认照常可用（清零）', { scores: ['0', '0', '0', '0'], storeScores: [0, 0, 0, 0] }, results.afterLockedReset, 0,
    JSON.stringify(u.scores.slice(0, 4)) === JSON.stringify(['0', '0', '0', '0']) && u.store && JSON.stringify(u.store.scores.slice(0, 4)) === JSON.stringify([0, 0, 0, 0]));

  // 锁定后拖动被拦
  const grab = await ev(`(()=>{const el=document.querySelector('.seat-card[data-pid="0"]');const b=el.getBoundingClientRect();const t=document.getElementById('table').getBoundingClientRect();return {x:b.left+b.width/2,y:b.top+26,tl:t.left,tt:t.top};})()`);
  await dragFromTo(grab.x, grab.y, grab.x + 120, grab.y - 220);
  const g1 = await geom();
  const afterCard0 = g1.cards.find((c) => c.pid === 0);
  results.afterLockedDrag = { before: { cx: beforeCard0.cx, cy: beforeCard0.cy }, after: { cx: afterCard0.cx, cy: afterCard0.cy }, seatBefore, seatAfter: g1.store.seatOfGame.slice() };
  addCheck('L-04', '锁定只锁位置：锁定后拖动座位卡被拦（落点=原吸附点，座位不变）', { center: { x: 219, y: 594.5 }, seat: seatBefore }, { center: { x: afterCard0.cx, y: afterCard0.cy }, seat: g1.store.seatOfGame.slice(), dx: +(afterCard0.cx - beforeCard0.cx).toFixed(3), dy: +(afterCard0.cy - beforeCard0.cy).toFixed(3) }, GEO,
    close(afterCard0.cx, beforeCard0.cx, GEO) && close(afterCard0.cy, beforeCard0.cy, GEO) && JSON.stringify(g1.store.seatOfGame.slice()) === JSON.stringify(seatBefore));

  // 锁定后设定面板全可编辑并生效
  await clickSel('#settingBtn');
  await clickSel('#gameChips button[data-game="azul"]');
  await clickSel('#countSeg button[data-n="5"]');
  await clickSel('#stepChips button[data-step="100"]');
  await ev(`(()=>{const el=document.getElementById('thresholdInput'); el.focus(); el.select(); return true;})()`);
  await cdp('Input.insertText', { text: '500' }, sid);
  await sleep(160);
  u = await geom();
  results.afterSettings = {
    count: u.count, visibleCards: u.visibleCards, stepNow: u.stepNow, game: u.game, thresholdVal: u.thresholdVal,
    store: u.store ? { count: u.store.count, step: u.store.step, game: u.store.game, threshold: u.store.threshold } : null,
    disabledCount: u.disabledCount, disabledStep: u.disabledStep, disabledGame: u.disabledGame, disabledInputs: u.disabledInputs
  };
  addCheck('L-05', '锁定只锁位置：锁定后设定面板全部可编辑并生效（人数→5、步长→100、游戏→花砖、阈值→500）', { count: '5', visibleCards: 5, stepNow: '+100', game: 'azul', thresholdVal: '500', store: { count: 5, step: 100, game: 'azul', threshold: 500 } },
    results.afterSettings, 0,
    u.count === '5' && u.visibleCards === 5 && u.stepNow === '+100' && u.game === 'azul' && u.thresholdVal === '500' && u.store && u.store.count === 5 && u.store.step === 100 && u.store.game === 'azul' && u.store.threshold === 500 && u.disabledCount.length === 0 && u.disabledStep.length === 0 && u.disabledGame.length === 0 && u.disabledInputs.length === 0);
  report.screenshots.push(await shot(`w006-geom-${RUN}-locked-panel`));
  await clickSel('#settingBtn');

  // 锁定态刷新后仍锁
  await cdp('Page.reload', {}, sid);
  for (let i = 0; i < 80; i++) { try { const ok = await ev(`document.readyState==='complete' && !!document.getElementById('table') && document.querySelectorAll('.seat-card').length===8`); if (ok) break; } catch {} await sleep(100); }
  await sleep(450);
  u = await geom();
  results.afterReload = { ariaPressed: u.locked, tableLocked: u.tableLocked, count: u.count, game: u.game, stepNow: u.stepNow };
  addCheck('L-06', '锁定只锁位置：锁定态刷新后仍锁（存档恢复 locked=true）', { ariaPressed: 'true', tableLocked: true, count: '5', game: 'azul', stepNow: '+100' }, results.afterReload, 0,
    u.locked === 'true' && u.tableLocked === true && u.count === '5' && u.game === 'azul' && u.stepNow === '+100');

  // 解锁后拖动恢复
  await clickSel('#lockBtn');
  u = await geom();
  const unlockedState = { ariaPressed: u.locked, tableLocked: u.tableLocked };
  const grab2 = await ev(`(()=>{const el=document.querySelector('.seat-card[data-pid="0"]');const b=el.getBoundingClientRect();const t=document.getElementById('table').getBoundingClientRect();return {x:b.left+b.width/2,y:b.top+26,tl:t.left,tt:t.top,cx:b.left+b.width/2-t.left,cy:b.top+b.height/2-t.top,seatList:(()=>{try{return JSON.parse(localStorage.getItem('zhuoyou.w006.score.v1')).seatOfGame.slice();}catch(e){return null;}})()};})()`);
  // 当前 5 人 azul：seatOfGame = [0,2,3,5,1]；pid0 在 idx0（下左 219,594.50），拖到 idx3（上左 219,201.48）
  const targetY = grab2.tt + 201.5;
  await dragFromTo(grab2.x, grab2.y, grab2.x, targetY);
  const g2 = await geom();
  const card0After = g2.cards.find((c) => c.pid === 0);
  results.afterUnlockDrag = { unlocked: unlockedState, before: { cx: grab2.cx, cy: grab2.cy }, after: { cx: card0After.cx, cy: card0After.cy }, seatBefore: grab2.seatList, seatAfter: g2.store.seatOfGame.slice() };
  addCheck('L-07', '锁定只锁位置：解锁后拖动恢复（pid0 由 idx0 下左 拖到 idx3 上左）', { center: { x: 219, y: 201.5 }, seatChanged: true }, results.afterUnlockDrag, GEO,
    u.locked === 'false' && u.tableLocked === false && close(card0After.cx, 219, GEO) && close(card0After.cy, 201.5, GEO) && JSON.stringify(g2.store.seatOfGame.slice()) !== JSON.stringify(grab2.seatList));
  report.functional.lock = results;
}

// ============ 5. 汇总 ============
const passed = CHECKS.filter((c) => c.pass).length;
const failed = CHECKS.filter((c) => !c.pass);
report.summary = { total: CHECKS.length, pass: passed, fail: failed.length, failed: failed.map((c) => c.id + ' ' + c.item) };
report.run.finishedAt = nowStr();
console.log('\n=== SUMMARY ' + passed + '/' + CHECKS.length + ' PASS, ' + failed.length + ' FAIL ===');
if (failed.length) failed.forEach((c) => console.log('FAIL ' + c.id + ' | ' + c.item + ' | ' + c.note));
const outFile = path.join(WORK, `result-${TAG}-${RUN}.json`);
fs.writeFileSync(outFile, JSON.stringify(report, null, 2));
console.log('result -> ' + outFile);
console.log('screenshots -> ' + JSON.stringify(report.screenshots));
try { ws.close(); } catch {}
try { chrome.kill(); } catch {}
process.exit(0);
