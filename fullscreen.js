(function () {
  if (window.__fsToggleInit) return;
  window.__fsToggleInit = true;

  var STORAGE_KEY = 'wjs_fs_active';

  var style = document.createElement('style');
  style.textContent =
    '.fullscreen-toggle{position:fixed;top:24px;left:50%;transform:translateX(-50%);width:132px;height:44px;border-radius:10px;background:rgba(0,0,0,0.55);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(201,169,110,0.3);color:#C9A96E;cursor:pointer;z-index:99999;display:flex;align-items:center;justify-content:center;transition:opacity 0.25s ease, transform 0.3s cubic-bezier(0.2,0.8,0.2,1), background 0.3s, border-color 0.3s, box-shadow 0.3s;padding:0;font-family:"Noto Sans KR",sans-serif;opacity:0;pointer-events:auto;}' +
    '.fullscreen-toggle:hover{opacity:1;background:rgba(201,169,110,0.15);border-color:#C9A96E;transform:translateX(-50%) scale(1.08);box-shadow:0 0 24px rgba(201,169,110,0.4);}' +
    '.fullscreen-toggle svg{width:20px;height:20px;}' +
    '.fullscreen-toggle .icon-exit{display:none;}' +
    'body.is-fullscreen .fullscreen-toggle .icon-enter{display:none;}' +
    'body.is-fullscreen .fullscreen-toggle .icon-exit{display:block;}';

  function readState() {
    try { return sessionStorage.getItem(STORAGE_KEY) === '1'; } catch (e) { return false; }
  }
  function writeState(v) {
    try { sessionStorage.setItem(STORAGE_KEY, v ? '1' : '0'); } catch (e) {}
  }
  function isFs() {
    return !!(document.fullscreenElement || document.webkitFullscreenElement);
  }
  function enter() {
    var root = document.documentElement;
    var req = root.requestFullscreen || root.webkitRequestFullscreen;
    if (!req) return Promise.reject();
    var p = req.call(root);
    return p && p.then ? p : Promise.resolve();
  }
  function exit() {
    var ex = document.exitFullscreen || document.webkitExitFullscreen;
    if (!ex) return Promise.reject();
    var p = ex.call(document);
    return p && p.then ? p : Promise.resolve();
  }
  function toggle() {
    if (!isFs()) {
      writeState(true);
      enter().catch(function () {});
    } else {
      writeState(false);
      exit().catch(function () {});
    }
  }
  function updateUi() {
    var fs = isFs();
    document.body.classList.toggle('is-fullscreen', fs);
    writeState(fs);
  }

  function ensureButton() {
    if (document.getElementById('fullscreenToggle')) return;
    var btn = document.createElement('button');
    btn.className = 'fullscreen-toggle';
    btn.id = 'fullscreenToggle';
    btn.type = 'button';
    btn.setAttribute('aria-label', '전체화면 토글');
    btn.innerHTML =
      '<svg class="icon-enter" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V5a1 1 0 0 1 1-1h4M4 15v4a1 1 0 0 0 1 1h4M20 9V5a1 1 0 0 0-1-1h-4M20 15v4a1 1 0 0 1-1 1h-4"/></svg>' +
      '<svg class="icon-exit" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4v3a1 1 0 0 1-1 1H4M15 4v3a1 1 0 0 0 1 1h4M9 20v-3a1 1 0 0 0-1-1H4M15 20v-3a1 1 0 0 1 1-1h4"/></svg>';
    document.body.appendChild(btn);
    btn.addEventListener('click', toggle);
  }

  // 페이지 navigation 후 fullscreen이 풀린 상태에서 sessionStorage 플래그가 살아있으면
  // 첫 user gesture(클릭/키/터치)에 자동으로 다시 진입한다.
  function setupAutoRestore() {
    if (!readState() || isFs()) return;
    function tryRestore() {
      cleanup();
      enter().catch(function () {});
    }
    function cleanup() {
      document.removeEventListener('click', tryRestore, true);
      document.removeEventListener('keydown', tryRestore, true);
      document.removeEventListener('touchend', tryRestore, true);
    }
    document.addEventListener('click', tryRestore, true);
    document.addEventListener('keydown', tryRestore, true);
    document.addEventListener('touchend', tryRestore, true);
  }

  function init() {
    document.head.appendChild(style);
    ensureButton();
    updateUi();
    setupAutoRestore();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  document.addEventListener('fullscreenchange', updateUi);
  document.addEventListener('webkitfullscreenchange', updateUi);

  // SPA 내부 라우팅을 위해 간단히 노출
  window.WJSFullscreen = { enter: enter, exit: exit, toggle: toggle, isActive: isFs };
})();
