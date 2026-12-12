/* 放在部落格營地（/camp-tutu/）時才啟用：匿名遊玩統計 + 標題畫面「回到營地」按鈕。其他地方（GitHub Pages、本機）不做任何事。 */
(() => {
  if (!location.pathname.startsWith('/camp-tutu')) return;
  const id = 'tutu';
  let seconds = 0;
  const send = (event, n = 0) => fetch('/metrics/game', {
    method: 'POST', credentials: 'omit', keepalive: true,
    headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, event, seconds: n }),
  }).catch(() => {});
  const flush = () => { if (seconds) { send('play', seconds); seconds = 0; } };
  send('view');
  document.addEventListener('click', e => {
    const b = e.target.closest('#scr-title [data-act="new"], #scr-title [data-act="load"]');
    if (b && b.dataset.act === 'new') send('start');
  }, true);
  // 不在標題畫面、頁面可見時才算遊玩時間
  setInterval(() => {
    const title = document.getElementById('scr-title');
    if (!document.hidden && title && title.classList.contains('hidden')) { seconds++; if (seconds >= 30) flush(); }
  }, 1000);
  document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); });
  window.addEventListener('pagehide', flush);
  // 標題選單加一顆「回到營地」
  const menu = document.querySelector('#scr-title .menu');
  if (menu) {
    const a = document.createElement('button');
    a.textContent = '回到營地'; a.dataset.ic = 'home';
    a.addEventListener('click', () => { location.href = '/camp'; });
    menu.append(a);
    if (typeof decorate === 'function') decorate(menu);
  }
})();
