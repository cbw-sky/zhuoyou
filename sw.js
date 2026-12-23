/* 桌游小工具 Service Worker（作用域 /zhuoyou/）
 * 1）首屏（启动页）与 9 个入口页、各页引用到的切图 / 字体 / 音频走预缓存（清单见 pwa/precache.js）；
 * 2）所有同源 GET 请求一律「先给缓存、后台更新」（stale-while-revalidate）；
 * 3）版本号（pwa/precache.js 的 ZHUOYOU_VERSION）变更时，activate 阶段清掉旧版本缓存。
 * W-005 的 1.79GB 本地素材（assets/riichi-score）未入库，清单里没有，也不会被预缓存。
 */
importScripts('./pwa/precache.js');

var VERSION = self.ZHUOYOU_VERSION;
var CACHE_PREFIX = 'zhuoyou-pwa-';
var CACHE_NAME = CACHE_PREFIX + VERSION;
var PRECACHE = self.ZHUOYOU_PRECACHE || [];
var SCOPE = self.registration.scope;
var START_URL = new URL('./design/design-shell.html', SCOPE).href;
var INDEX_URL = new URL('./index.html', SCOPE).href;
var SCOPE_URL = new URL(SCOPE);
var FETCH_CONCURRENCY = 8;

self.addEventListener('install', function (event) {
  event.waitUntil((async function () {
    var cache = await caches.open(CACHE_NAME);
    var i = 0;
    async function worker() {
      while (i < PRECACHE.length) {
        var rel = PRECACHE[i++];
        var url = new URL(rel, SCOPE).href;
        var res = await fetch(new Request(url, { cache: 'reload' }));
        if (!res || !res.ok) throw new Error('precache failed ' + (res ? res.status : '?') + ' ' + url);
        await cache.put(url, res);
      }
    }
    await Promise.all(Array.from({ length: FETCH_CONCURRENCY }, worker));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    var keys = await caches.keys();
    await Promise.all(keys.map(function (k) {
      if (k.indexOf(CACHE_PREFIX) === 0 && k !== CACHE_NAME) return caches.delete(k);
    }));
    await self.clients.claim();
  })());
});

function inScope(url) {
  return url.origin === SCOPE_URL.origin && url.pathname.indexOf(SCOPE_URL.pathname) === 0;
}

async function putCache(cache, keyUrl, res) {
  if (!res || res.status !== 200 || res.type !== 'basic') return;
  try { await cache.put(keyUrl, res.clone()); } catch (e) { /* 配额或已取消，忽略 */ }
}

async function serve(req, event) {
  var isNav = req.mode === 'navigate';
  var cache = await caches.open(CACHE_NAME);
  var clean = new URL(req.url);
  clean.search = '';
  var keyUrl = isNav ? clean.href : req.url;
  var cached = await cache.match(keyUrl, isNav ? { ignoreSearch: true } : undefined);

  // 后台更新：拿到新内容就回写缓存；离线失败不报错
  var network = fetch(req).then(function (res) {
    return putCache(cache, keyUrl, res).then(function () { return res; });
  }).catch(function () { return null; });

  if (cached) {
    // 先给缓存，后台更新（页面下次打开即用上新版本）
    event.waitUntil(network);
    return cached;
  }
  var res = await network;
  if (res) return res;
  // 离线且未命中：导航兜底回启动页，其余返回 504（不制造控制台未捕获异常）
  if (isNav) {
    var fb = (await cache.match(START_URL)) || (await cache.match(INDEX_URL));
    if (fb) return fb;
  }
  return new Response('', { status: 504, statusText: 'Offline and not cached' });
}

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (!inScope(url)) return;
  event.respondWith(serve(req, event));
});
