/* 桌游小工具 PWA：Service Worker 注册（只加离线层，不动页面功能与视觉）。
 * 作用域固定为站点根 /zhuoyou/；file:// 下注册失败会静默跳过，不影响页面。 */
(function () {
  if (!('serviceWorker' in navigator)) return;
  var cur = document.currentScript;
  var base = cur && cur.src ? cur.src : location.href;
  var swUrl = new URL('../sw.js', base).href;
  var scope = new URL('../', base).href;
  navigator.serviceWorker.register(swUrl, { scope: scope }).then(function (reg) {
    // 回到前台时检查新版本：只有 sw.js / precache.js 的版本号变了才会触发更新
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible' && reg) reg.update().catch(function () {});
    });
  }).catch(function () {});
})();
