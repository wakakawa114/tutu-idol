/* =========================================================
   水色偶像養成計畫 — 遊戲引擎
   ========================================================= */
const D = GAME_DATA;
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const rand = (a, b) => a + Math.random() * (b - a);
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const fmt = n => Math.round(n).toLocaleString();


/* ---------- 按鈕圖示（SVG，白色線條） ---------- */
const ICON_PATHS = {
  sakura:   '<path d="M12 11.2c-1.6-2.3-2.4-4.4-1.2-6.4.5.8 1 1 1.2 1 .2 0 .7-.2 1.2-1 1.2 2 .4 4.1-1.2 6.4z" fill="currentColor"/><path d="M12 11.2c-1.6-2.3-2.4-4.4-1.2-6.4.5.8 1 1 1.2 1 .2 0 .7-.2 1.2-1 1.2 2 .4 4.1-1.2 6.4z" fill="currentColor" transform="rotate(72 12 12)"/><path d="M12 11.2c-1.6-2.3-2.4-4.4-1.2-6.4.5.8 1 1 1.2 1 .2 0 .7-.2 1.2-1 1.2 2 .4 4.1-1.2 6.4z" fill="currentColor" transform="rotate(144 12 12)"/><path d="M12 11.2c-1.6-2.3-2.4-4.4-1.2-6.4.5.8 1 1 1.2 1 .2 0 .7-.2 1.2-1 1.2 2 .4 4.1-1.2 6.4z" fill="currentColor" transform="rotate(216 12 12)"/><path d="M12 11.2c-1.6-2.3-2.4-4.4-1.2-6.4.5.8 1 1 1.2 1 .2 0 .7-.2 1.2-1 1.2 2 .4 4.1-1.2 6.4z" fill="currentColor" transform="rotate(288 12 12)"/><circle cx="12" cy="12" r="1.3" fill="#fff" stroke="none"/>',
  sun:      '<circle cx="12" cy="12" r="4.2" fill="currentColor"/><path d="M12 2.8v2.2M12 19v2.2M2.8 12h2.2M19 12h2.2M5.5 5.5l1.6 1.6M16.9 16.9l1.6 1.6M5.5 18.5l1.6-1.6M16.9 7.1l1.6-1.6"/>',
  leaf:     '<path d="M5 19C4.5 11 9 5 19.5 4.5 19.8 14 14 19.5 5 19z" fill="currentColor"/><path d="M5 19l9-9" stroke="#fff" stroke-width="1.6"/>',
  snow:     '<path d="M12 2.8v18.4M4 7.4l16 9.2M4 16.6l16-9.2"/><path d="M9.6 4.4L12 6.6l2.4-2.2M9.6 19.6L12 17.4l2.4 2.2M4.6 10.6l3.1-.9-.7-3.2M19.4 13.4l-3.1.9.7 3.2M4.6 13.4l3.1.9-.7 3.2M19.4 10.6l-3.1-.9.7-3.2"/>',
  star:     '<path d="M12 3.2l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.6 6.8 19.3l1-5.8L3.5 9.4l5.9-.8z"/>',
  book:     '<path d="M4 5.5C6.5 4.3 9.3 4.3 12 6c2.7-1.7 5.5-1.7 8-.5v13c-2.5-1.2-5.3-1.2-8 .5-2.7-1.7-5.5-1.7-8-.5z"/><path d="M12 6v13"/>',
  crown:    '<path d="M4 8l4 4 4-6 4 6 4-4-1.6 10H5.6z"/><path d="M6 20h12"/>',
  gear:     '<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/>',
  calendar: '<rect x="4" y="5.5" width="16" height="14.5" rx="3"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/><path d="M12 13.2l.9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2L9.1 15.3l2-.3z" fill="currentColor" stroke="none"/>',
  chev:     '<path d="M9 5.5l6.5 6.5L9 18.5"/>',
  bag:      '<path d="M5.5 8.5h13l-1 11.5h-11z"/><path d="M9 8.5V7a3 3 0 016 0v1.5"/>',
  save:     '<path d="M12 20s-7-4.4-7-9.6A3.9 3.9 0 0112 8a3.9 3.9 0 017 2.4C19 15.6 12 20 12 20z"/><path d="M12 4v6M9.5 7.8L12 10.3l2.5-2.5"/>',
  home:     '<path d="M4 11l8-6.5 8 6.5"/><path d="M6 9.8V20h12V9.8"/><path d="M12 17.5s-2.4-1.5-2.4-3.1a1.2 1.2 0 012.4-.4 1.2 1.2 0 012.4.4c0 1.6-2.4 3.1-2.4 3.1z" fill="currentColor" stroke="none"/>',
  note:     '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
  mic:      '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0013 0M12 17.5V21M8.5 21h7"/>',
  cup:      '<path d="M5 9h11v5a5 5 0 01-5 5h-1a5 5 0 01-5-5z"/><path d="M16 10.5h1.5a2.5 2.5 0 010 5H16"/><path d="M8.5 3.5c-.8 1 .8 2-.1 3M12 3.5c-.8 1 .8 2-.1 3"/>',
  back:     '<path d="M10 6l-6 6 6 6"/><path d="M4.5 12H15a5 5 0 010 10h-2"/>',
  sparkle:  '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>',
  check:    '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  close:    '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
  heart:    '<path d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0112 7.6 4.2 4.2 0 0119.5 10c0 5.4-7.5 10-7.5 10z" fill="currentColor" stroke="none"/>',
  log:      '<path d="M5 6.5h14M5 12h14M5 17.5h9"/>',
  play:     '<path d="M8 5.5v13l10-6.5z" fill="currentColor" stroke="none"/>',
  ff:       '<path d="M4.5 6v12l7.5-6zM12 6v12l7.5-6z" fill="currentColor" stroke="none"/>',
  coin:     '<circle cx="12" cy="12" r="8"/><path d="M14.6 9.2c-.5-.8-1.5-1.2-2.6-1.2-1.5 0-2.6.8-2.6 1.9 0 2.6 5.4 1.4 5.4 4.1 0 1.1-1.2 2-2.8 2-1.2 0-2.2-.5-2.7-1.3M12 6.5V8M12 16v1.5"/>',
  lock:     '<rect x="5.5" y="10.5" width="13" height="9.5" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5"/><circle cx="12" cy="15.2" r="1.3" fill="currentColor" stroke="none"/>',
  up:       '<path d="M12 19V6M6.5 11.5L12 6l5.5 5.5"/>',
  moon:     '<path d="M19 14.5A7.5 7.5 0 019.5 5a7.5 7.5 0 109.5 9.5z"/>',
  leaf:     '<path d="M5 19c0-8 5-13.5 14-14 .2 9-5 14-13 14z"/><path d="M5 19c3-4 6-6.5 9.5-8.5"/>',
  fork:     '<path d="M7 3.5v6a2.5 2.5 0 005 0v-6M9.5 3.5V21"/><path d="M17 21V3.5c-2 1-3 3.5-3 6.5 0 2 1 3 3 3"/>',
  bolt:     '<path d="M13 2.5L5 13.5h6l-1 8 8-11h-6z"/>',
  cloud:    '<path d="M7 18.5a4.5 4.5 0 01-.6-9 6 6 0 0111.4 1.5 3.8 3.8 0 01-.8 7.5z"/>',
  users:    '<circle cx="9" cy="8.5" r="3"/><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"/><circle cx="16.5" cy="9" r="2.4"/><path d="M16 14c2.4 0 4 1.6 4.5 4.5"/>',
  ribbon:   '<circle cx="12" cy="9" r="5"/><path d="M9 13.5L7.5 21l4.5-2.5 4.5 2.5-1.5-7.5"/><path d="M12 7.2l.7 1.3 1.4.2-1 1 .2 1.4-1.3-.7-1.3.7.2-1.4-1-1 1.4-.2z" fill="currentColor" stroke="none"/>',
  person:   '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.8 3.6-6 7-6s6.2 2.2 7 6"/>',
};
const hic = name => `<span class="ic h-ic">${icon(name)}</span>`;
const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${ICON_PATHS[name] || ICON_PATHS.star}</svg>`;
const TWINKLE = '<svg class="tw" viewBox="0 0 24 24"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" fill="currentColor"/></svg>';
function decorate(root = document) {
  root.querySelectorAll('[data-icon]:not(.deco)').forEach(el => { el.classList.add('deco'); el.innerHTML = icon(el.dataset.icon); });
  root.querySelectorAll('button[data-ic]:not(.deco)').forEach(b => {
    b.classList.add('deco');
    const label = b.textContent.trim();
    b.innerHTML = `<span class="ic">${icon(b.dataset.ic)}</span><span class="lb">${label}</span>${b.closest('#d-tools, .tabs') ? '' : TWINKLE}`;
  });
}
function decorateModal() {
  $$('#modal-box .btns button:not([data-ic])').forEach(b => b.dataset.ic = b.classList.contains('primary') ? 'check' : 'close');
  decorate($('#modal-box'));
}

/* ---------- 設定 ---------- */
const SETTINGS = Object.assign(
  { voice: true, volume: 0.9, speed: 30, bgm: 0.45, sfx: 0.6, mode: CONFIG.voice.mode, fallback: CONFIG.voice.browserFallback },
  JSON.parse(localStorage.getItem('tutu_settings') || '{}'));
function applySettings() {
  Voice.setEnabled(SETTINGS.voice); Voice.setVolume(SETTINGS.volume);
  Voice.setMode(SETTINGS.mode); Voice.setFallback(SETTINGS.fallback);
  localStorage.setItem('tutu_settings', JSON.stringify(SETTINGS));
}

/* ---------- 狀態 ---------- */
let S = null;
let logLines = [];
let busy = false;
const STATS = ['vocal', 'dance', 'expr', 'charm'];
const STAT_COLORS = { vocal: '#ff9fc8', dance: '#5fd3ff', expr: '#b48cff', charm: '#ffc46b' };

function newState() {
  return { ...D.start, month: 1, slot: 0, seen: {}, equip: [], bought: [], collapses: 0, forcedRest: 0, finalGrade: null, finalScore: 0 };
}
function clampState() {
  S.stamina = Math.max(0, Math.min(S.maxStamina, S.stamina));
  S.stress = Math.max(0, Math.min(100, S.stress));
  S.trust = Math.max(0, Math.min(100, S.trust));
  STATS.forEach(k => S[k] = Math.max(0, S[k]));
  S.fans = Math.max(0, S.fans);
}
const perf = w => w === 'full'
  ? (S.vocal + S.dance + S.expr + S.charm) / 4
  : (S.vocal + S.dance + S.charm) / 3;

const COND = {
  stressHigh: () => S.stress >= 70,
  trustDream: () => S.trust >= 55 && S.month >= 5,
  danceHigh: () => S.dance >= 90,
  vocalHigh: () => S.vocal >= 90,
  fans1000: () => S.fans >= 1000,
};

/* ---------- 畫面縮放 ---------- */
function fit() {
  const s = Math.min(innerWidth / 1280, innerHeight / 720);
  $('#game').style.transform = `translate(-50%, -50%) scale(${s})`;
}
addEventListener('resize', fit);

/* ---------- 圖片（自動找 png/jpg/webp，找不到就用佔位圖） ---------- */
const imgCache = {};
function resolveImg(base) {
  if (base in imgCache) return Promise.resolve(imgCache[base]);
  return new Promise(res => {
    const exts = CONFIG.imageExts; let i = 0;
    const next = () => {
      if (i >= exts.length) { imgCache[base] = null; return res(null); }
      const url = `${base}.${exts[i++]}`;
      const im = new Image();
      im.onload = () => { imgCache[base] = url; res(url); };
      im.onerror = next;
      im.src = url;
    };
    next();
  });
}

let curBg = null;
async function setBg(id) {
  if (curBg === id) return;
  curBg = id;
  const el = $('#bg');
  const b = D.bgs[id] || { grad: ['#d8f5ff', '#8fd0f5'], name: id, ic: 'sparkle' };
  const url = await resolveImg('assets/bg/' + id);
  if (curBg !== id) return;
  el.innerHTML = '';
  if (url) el.style.backgroundImage = `url("${url}")`;
  else {
    el.style.backgroundImage = `linear-gradient(160deg, ${b.grad[0]}, ${b.grad[1]})`;
    el.innerHTML = `<div class="ph-emoji">${icon(b.ic)}</div><div class="ph-label">【${b.name}】assets/bg/${id}.png</div>`;
  }
}

async function setCg(id) {
  const el = $('#cg');
  if (!id) { el.classList.add('hidden'); el.innerHTML = ''; return; }
  const url = await resolveImg('assets/cg/' + id);
  el.classList.remove('hidden');
  el.innerHTML = '';
  if (url) el.style.backgroundImage = `url("${url}")`;
  else { el.style.backgroundImage = ''; el.innerHTML = `<div class="ph-cg"><b>CG</b>assets/cg/${id}.png</div>`; }
}

/* ---------- 角色立繪 ---------- */
const onstage = [];
async function showChar(id, e = 'normal') {
  const ch = D.chars[id];
  if (!ch || !ch.exprs) return;
  let c = onstage.find(x => x.id === id);
  if (!c) {
    c = { id, e: null, el: document.createElement('div') };
    c.el.className = 'chara enter';
    $('#charas').appendChild(c.el);
    if (id === 'tutu') onstage.unshift(c); else onstage.push(c);
    if (onstage.length > 2) hideChar(onstage.find(x => x.id !== 'tutu' && x !== c).id);
    layoutChars();
  }
  if (c.e !== e) {
    c.e = e;
    const want = e;
    let ex = ch.exprs.includes(e) ? e : 'normal';
    const url = (await resolveImg(`assets/chara/${id}_${ex}`)) || (await resolveImg(`assets/chara/${id}_normal`));
    if (c.e !== want) return;
    c.el.innerHTML = url
      ? `<img src="${url}" alt="${ch.name}">`
      : `<div class="ph-chara" style="background:linear-gradient(180deg, ${ch.color}dd, ${ch.color}55)"><div class="e">${icon(ch.ic || 'person')}</div><div class="n">${ch.name}</div><div class="x">${ex}</div></div>`;
  }
}
function layoutChars(pos) {
  const n = onstage.length;
  onstage.forEach((c, i) => { c.el.style.left = (pos ?? (n === 1 ? 380 : (i === 0 ? 140 : 620))) + 'px'; });
}
function hideChar(id) {
  const i = onstage.findIndex(x => x.id === id);
  if (i < 0) return;
  onstage[i].el.remove(); onstage.splice(i, 1); layoutChars();
}
function clearChars() { onstage.slice().forEach(c => hideChar(c.id)); }
function bounce(id) {
  const c = onstage.find(x => x.id === id); if (!c) return;
  c.el.classList.remove('bounce', 'enter'); void c.el.offsetWidth; c.el.classList.add('bounce');
}

/* ---------- 背景音樂（assets/bgm/<名稱>.mp3，沒有就安靜） ---------- */
// 換曲時舊曲淡出、新曲淡入；每首快播完時從頭交叉淡入，循環聽不出接縫
let bgmName = null, bgmLayers = [], bgmTimer = null, bgmBlocked = false;
const BGM_XF = 3;            // 循環接縫交叉淡入秒數
function bgmLayer(name, fadeIn) {
  const el = new Audio(`${CONFIG.bgmDir}${name}.mp3`);
  const L = { el, name, f: 0, target: 1, rate: 1 / Math.max(0.05, fadeIn), spawned: false, dead: false };
  el.volume = 0; el.onerror = () => { L.dead = true; };
  el.play().catch(() => { bgmBlocked = true; });
  bgmLayers.push(L);
  if (!bgmTimer) bgmTimer = setInterval(bgmTick, 50);
  return L;
}
function bgmTick() {
  const dt = 0.05;
  for (const L of bgmLayers) {
    if (L.f < L.target) L.f = Math.min(L.target, L.f + L.rate * dt);
    else if (L.f > L.target) L.f = Math.max(L.target, L.f - L.rate * dt);
    L.el.volume = opOn ? 0 : Math.max(0, Math.min(1, Math.sin(L.f * Math.PI / 2) * SETTINGS.bgm));   // 等功率曲線，交叉時不凹陷
    const d = L.el.duration;
    if (!L.spawned && L.target > 0 && d && L.el.currentTime > d - BGM_XF) {
      L.spawned = true; L.target = 0; L.rate = 1 / BGM_XF;
      bgmLayer(L.name, BGM_XF);
    }
    if ((L.target === 0 && L.f === 0) || L.el.ended) { L.el.pause(); L.dead = true; }
  }
  bgmLayers = bgmLayers.filter(L => !L.dead);
  if (!bgmLayers.length) { clearInterval(bgmTimer); bgmTimer = null; }
}
function playBgm(name) {
  if (bgmName === name) return;
  bgmName = name;
  bgmLayers.forEach(L => { L.target = 0; L.rate = 1 / 0.8; L.spawned = true; });
  bgmLayer(name, 1.2);
}
// 瀏覽器禁止自動播放時，等玩家第一次點擊再開始
document.addEventListener('pointerdown', () => {
  if (!bgmBlocked) return;
  bgmBlocked = false;
  bgmLayers.forEach(L => L.el.play().catch(() => {}));
}, true);

/* ---------- 對話 ---------- */
let pendingClick = null;
let autoMode = false, skipMode = false;

function say(speaker, text, vid) {
  return new Promise(resolve => {
    const ch = speaker ? D.chars[speaker] : null;
    $('#dialog').classList.remove('hidden');
    $('#d-name').textContent = ch ? ch.name : '';
    $('#d-name').style.background = ch ? ch.color : '';
    const tEl = $('#d-text');
    tEl.className = ch ? '' : 'narr';
    logLines.push({ n: ch ? ch.name : '', t: text });
    if (logLines.length > 150) logLines.shift();
    if (ch && ch.voiced !== false && !skipMode) Voice.play(vid, speaker, text); else Voice.stop();
    if (speaker && speaker !== 'p') bounce(speaker);
    const talking = onstage.some(c => c.id === speaker);
    onstage.forEach(c => c.el.classList.toggle('dim', talking && onstage.length > 1 && c.id !== speaker));

    let i = 0, done = false, autoT = null;
    tEl.textContent = '';
    $('#d-next').style.visibility = 'hidden';
    const timer = setInterval(() => { i++; tEl.textContent = text.slice(0, i); if (i >= text.length) finish(); }, skipMode ? 1 : SETTINGS.speed);
    function finish() {
      if (done) return;
      done = true; clearInterval(timer); tEl.textContent = text;
      $('#d-next').style.visibility = 'visible';
      if (skipMode) autoT = setTimeout(advance, 60);
      else if (autoMode) autoT = setTimeout(advance, 1400 + text.length * 70);
    }
    function advance() { clearTimeout(autoT); pendingClick = null; resolve(); }
    pendingClick = () => { if (!done) finish(); else advance(); };
  });
}
function hideDialog() { $('#dialog').classList.add('hidden'); }

$('#game').addEventListener('click', e => {
  if (!pendingClick) return;
  if (e.target.closest('button, #modal, #choices, #scr-schedule, #scr-shop, #status-panel, #hub-menu, #hub-sys')) return;
  pendingClick();
});
document.addEventListener('keydown', e => {
  if (!pendingClick || !$('#modal').classList.contains('hidden')) return;
  if (['Enter', ' ', 'z'].includes(e.key)) { e.preventDefault(); pendingClick(); }
});
$('#d-tools').addEventListener('click', e => {
  const act = e.target.closest('button')?.dataset.act;
  if (act === 'log') showLog();
  if (act === 'auto') { autoMode = !autoMode; skipMode = false; }
  if (act === 'skip') { skipMode = !skipMode; autoMode = false; if (skipMode && pendingClick) pendingClick(); }
  $('#btn-auto').classList.toggle('on', autoMode);
  $('#btn-skip').classList.toggle('on', skipMode);
});

function choose(options) {
  return new Promise(resolve => {
    const box = $('#choices');
    box.innerHTML = '';
    skipMode = false; $('#btn-skip').classList.remove('on');
    options.forEach((t, k) => {
      const b = document.createElement('button');
      b.className = 'choice';
      b.innerHTML = `<span class="ic">${icon('heart')}</span><span class="lb">${t}</span><span class="chev">›</span>`;
      b.style.animationDelay = (k * 0.08) + 's';
      b.onclick = () => { SFX.play('ok'); const bp = gamePos(b); FX.burst(bp.x + 40, bp.y + bp.h / 2, { n: 14, speed: 5, colors: ['#ff8fbb', '#ffb3d1', '#fff'] }); box.classList.add('hidden'); resolve(k); };
      box.appendChild(b);
    });
    box.classList.remove('hidden');
  });
}

/* ---------- 數值變化 & 浮字 ---------- */
let popIdx = 0, popBurst = 0, popBurstT = null;
const STAT_IC = { vocal: 'mic', dance: 'note', expr: 'sparkle', charm: 'heart', stamina: 'bolt', stress: 'cloud', fans: 'users', money: 'coin', trust: 'ribbon' };
const STAT_CLR = { vocal: '#ff8fbb', dance: '#3cc4f5', expr: '#a37cf5', charm: '#ffb13d', stamina: '#2fc79a', stress: '#ff7a9c', fans: '#5fb8ff', money: '#f0a400', trust: '#ff9f43' };
const MILESTONES = { vocal: [50, 100, 150, 200], dance: [50, 100, 150, 200], expr: [50, 100, 150, 200], charm: [50, 100, 150, 200], fans: [1000, 3000, 5000, 10000, 20000] };
let milestoneQ = [];

function applyFx(fx, showPop = true) {
  Object.entries(fx).forEach(([k, v]) => {
    if (!v) return;
    const before = S[k] || 0;
    S[k] = before + v;
    (MILESTONES[k] || []).forEach(m => { if (before < m && S[k] >= m) milestoneQ.push([k, m]); });
    if (showPop) pop(k, v);
  });
  clampState(); updateTop();
}
// 數值浮字：彩色圖示膠囊，依序從右側彈出往上飄
function pop(k, v) {
  const n = popBurst++;
  clearTimeout(popBurstT); popBurstT = setTimeout(() => popBurst = 0, 400);
  setTimeout(() => {
    const good = k === 'stress' ? v < 0 : v > 0;
    const y = 150 + (popIdx++ % 7) * 50;
    const el = document.createElement('div');
    el.className = 'pop2' + (good ? '' : ' neg');
    el.style.top = y + 'px';
    el.innerHTML = `<i style="background:${STAT_CLR[k] || '#5fd3ff'}">${icon(STAT_IC[k] || 'star')}</i><b>${D.statNames[k] || k}</b><span>${v > 0 ? '+' : '-'}${k === 'money' ? '¥' : ''}${fmt(Math.abs(v))}</span>`;
    $('#game').appendChild(el);
    if (good) {
      FX.burst(1180, y + 20, { n: 7, speed: 4, colors: [STAT_CLR[k] || '#5fd3ff', '#fff'] });
      if (k === 'fans') { FX.hearts(1150, y + 10, 5); SFX.play('heart'); }
      else if (k === 'money') SFX.play('coin');
      else SFX.play('pop');
    }
    setTimeout(() => el.remove(), 2300);
  }, n * 140);
}
// 里程碑：「歌唱 突破 100！」
async function showMilestones() {
  while (milestoneQ.length) {
    const [k, m] = milestoneQ.shift();
    const box = document.createElement('div');
    box.className = 'mile';
    box.innerHTML = `<div class="rays"></div><i style="background:${STAT_CLR[k]}">${icon(STAT_IC[k])}</i><div class="mile-t"><small>${k === 'fans' ? 'FANS' : 'LEVEL UP'}</small><b></b></div>`;
    $('#game').appendChild(box);
    FX.letters(box.querySelector('b'), `${D.statNames[k]} 突破 ${fmt(m)}！`, { step: 45, delay: 200 });
    SFX.play('get'); FX.burst(640, 300, { n: 40, speed: 9, big: true }); FX.ring(640, 300, STAT_CLR[k], { grow: 300 });
    await sleep(skipMode ? 400 : 1900);
    box.classList.add('out'); await sleep(300); box.remove();
  }
}
function toast(msg, ms = 1800, ic = 'sparkle') {
  const t = $('#toast');
  t.innerHTML = `<i>${icon(ic)}</i><span>${msg}</span>`;
  t.classList.remove('hidden'); t.classList.remove('in'); void t.offsetWidth; t.classList.add('in');
  SFX.play('pop');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.add('hidden'), ms);
}
// 取得元素在 1280×720 遊戲座標中的位置
function gamePos(el) {
  const g = $('#game').getBoundingClientRect(), r = el.getBoundingClientRect(), sc = g.width / 1280;
  return { x: (r.left - g.left) / sc, y: (r.top - g.top) / sc, w: r.width / sc, h: r.height / sc };
}
async function flash() { $('#fade').classList.remove('hidden'); await sleep(400); setTimeout(() => $('#fade').classList.add('hidden'), 400); }

/* ---------- 劇本執行 ---------- */
async function runScript(id, ctx = {}) {
  const sc = D.scripts[id];
  if (!sc) { console.warn('找不到劇本', id); return; }
  S.seen[id] = true;
  await runLines(sc, id, ctx);
}
async function runLines(lines, prefix, ctx) {
  for (let i = 0; i < lines.length; i++) await execCmd(lines[i], `${prefix}_${i}`, ctx);
}
async function execCmd(c, vid, ctx) {
  if ('bg' in c) { hideDialog(); await setBg(c.bg); await sleep(skipMode ? 0 : 250); }
  else if (c.show) await showChar(c.show, c.e || 'normal');
  else if (c.hide) hideChar(c.hide);
  else if ('cg' in c) await setCg(c.cg);
  else if (c.fx) applyFx(c.fx);
  else if (c.choice) {
    const k = await choose(c.choice.map(o => o.t));
    const o = c.choice[k];
    logLines.push({ n: '製作人', t: o.t });
    if (o.fx) applyFx(o.fx);
    if (o.go) await runScript(o.go, ctx);
  }
  else if (c.stage) ctx.grade = await doStage(ctx.event);
  else if (c.branch) await runScript(c.branch[ctx.grade || 'ok'], ctx);
  else if ('t' in c) {
    if (c.s && D.chars[c.s] && D.chars[c.s].exprs) {
      const on = onstage.find(x => x.id === c.s);
      await showChar(c.s, c.e || (on && on.e) || 'normal');
    }
    await say(c.s, c.t, vid);
  }
}

/* ---------- 舞台判定 ---------- */
async function doStage(ev) {
  const st = ev.stage;
  hideDialog();
  const p = perf(st.weight);
  const cond = (1 - S.stress / 300) * (0.75 + 0.25 * S.stamina / S.maxStamina);
  const dress = S.equip.includes('dress') ? 1.12 : 1;
  const tb = 1 + S.trust / 500;
  const score = Math.round(p * cond * dress * tb * rand(0.93, 1.07));
  let grade, marks;
  if (st.rival) {
    grade = score >= st.rival ? 'great' : (score >= st.rival * 0.6 ? 'ok' : 'bad');
    marks = [{ v: st.rival, l: `緋莉 ${st.rival}` }];
  } else {
    grade = score >= st.thresholds[0] ? 'great' : score >= st.thresholds[1] ? 'ok' : 'bad';
    marks = [{ v: st.thresholds[1], l: '成功' }, { v: st.thresholds[0], l: '大成功' }];
  }
  const max = Math.max(score, ...marks.map(m => m.v)) * 1.2;
  $('#sm-title').innerHTML = `${hic('mic')}<span class="sm-name"></span>`;
  FX.letters($('#sm-title .sm-name'), st.name, { step: 70 });
  $('#sm-marks').innerHTML = marks.map(m => `<div class="mk" style="left:${m.v / max * 100}%"><span>${m.l}</span></div>`).join('');
  $('#sm-score').innerHTML = `<small>表演分數</small><b id="sm-num">0</b><em id="sm-fans"></em>`;
  const fill = $('#sm-fill');
  fill.style.transition = 'none'; fill.style.width = '0';
  $('#stage-meter').classList.remove('hidden');
  SFX.play('whoosh');
  await sleep(skipMode ? 100 : 700);

  // 分數條：數字跳動、經過門檻時點亮
  const dur = skipMode ? 300 : 3000, t0 = performance.now(), mkEls = $$('#sm-marks .mk');
  let lastTick = 0;
  await new Promise(res => {
    const tick = now => {
      const pr = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - pr, 2.6), cur = score * e;
      fill.style.width = (cur / max * 100) + '%';
      $('#sm-num').textContent = Math.round(cur);
      const fp = gamePos(fill);
      if (pr < 1 && Math.random() < 0.6) FX.trail(fp.x + fp.w, fp.y + fp.h / 2);
      if (now - lastTick > 60 && pr < 1) { lastTick = now; SFX.play('tick'); }
      marks.forEach((m, i) => {
        if (cur >= m.v && !mkEls[i].classList.contains('passed')) {
          mkEls[i].classList.add('passed');
          const mp = gamePos(mkEls[i]);
          FX.burst(mp.x, mp.y + 14, { n: 22, speed: 6 }); FX.ring(mp.x, mp.y + 14, '#fff', { grow: 90, width: 5, life: 30 });
          SFX.play('ok');
        }
      });
      if (pr < 1) requestAnimationFrame(tick); else res();
    };
    requestAnimationFrame(tick);
  });
  $('#sm-num').classList.add('final');
  await sleep(skipMode ? 100 : 500);

  const fansGain = Math.round(score * st.fansMul * { great: 1.3, ok: 1, bad: 0.5 }[grade]);
  const label = { great: st.rival ? '勝利！' : '大成功！', ok: st.rival ? '惜敗……' : '成功！', bad: st.rival ? '落敗……' : '失敗……' }[grade];
  const kind = grade === 'great' ? 'great' : (grade === 'ok' && !st.rival) ? 'ok' : 'fail';
  if (grade === 'great') { FX.confetti(170); setTimeout(() => SFX.play('win'), 200); }
  await FX.splash(label, kind, { y: 330, sub: grade === 'great' ? 'PERFECT STAGE' : grade === 'ok' && !st.rival ? 'GOOD STAGE' : 'NEXT TIME…' });
  $('#sm-fans').innerHTML = `<i>${icon('users')}</i><span>0</span>`;
  FX.countUp($('#sm-fans span'), fansGain, { sign: true, suffix: ' 粉絲', dur: 1200, tick: true });
  FX.hearts(640, 230, 12);
  applyFx({ fans: fansGain, money: Math.round(fansGain * 1.5), stamina: -20 });
  await sleep(skipMode ? 300 : 2000);
  $('#stage-meter').classList.add('hidden');
  if (ev.final) { S.finalGrade = grade; S.finalScore = score; }
  return grade;
}

/* ---------- 頂部列 ---------- */
// 遊戲月份 4月→3月 的季節
const SEASONS = [
  { k: 'spring', n: '春', en: 'SPRING', ic: 'sakura', ms: [1, 2, 12] },
  { k: 'summer', n: '夏', en: 'SUMMER', ic: 'sun',    ms: [3, 4, 5] },
  { k: 'autumn', n: '秋', en: 'AUTUMN', ic: 'leaf',   ms: [6, 7, 8] },
  { k: 'winter', n: '冬', en: 'WINTER', ic: 'snow',   ms: [9, 10, 11] },
];
const MONTH_EN = ['APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC','JAN','FEB','MAR'];
let calShown = 0;
function renderCal() {
  const el = $('#tb-cal'); if (!el) return;
  const m = S.month, se = SEASONS.find(x => x.ms.includes(m)) || SEASONS[0];
  const num = (D.monthNames[m - 1] || '').replace('月', '');
  if (calShown !== m || !el.dataset.built) {
    el.className = 'date cal s-' + se.k;
    let dots = '';
    for (let i = 1; i <= D.months; i++) {
      const sk = (SEASONS.find(x => x.ms.includes(i)) || SEASONS[0]).k;
      dots += `<i class="cd d-${sk}${i < m ? ' past' : ''}${i === m ? ' now' : ''}${i === D.months ? ' goal' : ''}"></i>`;
    }
    el.innerHTML = `<div class="cal-page"><span class="cal-ring"></span><span class="cal-ring r2"></span>
        <div class="cal-top">${MONTH_EN[m - 1]}</div><div class="cal-num"><b>${num}</b><small>月</small></div></div>
      <div class="cal-info">
        <div class="cal-row"><span class="cal-season"><span class="cal-sic">${icon(se.ic)}</span>${se.n}<em>${se.en}</em></span><span class="cal-slot" id="tb-slot"></span></div>
        <div class="cal-track">${dots}</div>
      </div>`;
    if (el.dataset.built && calShown && calShown !== m) { el.classList.add('flip'); setTimeout(() => el.classList.remove('flip'), 900); }
    el.dataset.built = 1; calShown = m;
  }
  const slot = $('#tb-slot');
  slot.textContent = S.running ? D.slotNames[S.slot] : `第 ${m} / ${D.months} 個月`;
  slot.classList.toggle('on', !!S.running);
}
function updateTop() {
  if (!S) return;
  renderCal();
  $('#tb-money').textContent = '¥' + fmt(S.money);
  $('#tb-money').style.color = S.money < 0 ? '#e0507a' : '';
  $('#tb-fans').textContent = fmt(S.fans);
  const left = D.months - S.month;
  $('#tb-left').textContent = left > 0 ? `距離單獨演唱會還有 ${left} 個月` : '演唱會就在這個月！';
}

/* ---------- 畫面切換 ---------- */
function showScreen(id) {
  $$('.screen').forEach(s => s.classList.add('hidden'));
  if (id) $('#' + id).classList.remove('hidden');
  $('#game').classList.toggle('on-hub', id === 'scr-hub');
  $('#game').classList.toggle('on-sched', id === 'scr-schedule');
}

/* ---------- 標題 ---------- */
async function enterTitle() {
  S = null; busy = false;
  showScreen('scr-title');
  $('#topbar').classList.add('hidden');
  hideDialog(); setCg(null); clearChars(); $$('.end-title').forEach(e => e.remove());
  await setBg('title');
  await showChar('tutu', 'happy');
  layoutChars(660);
  playBgm('title');
}

/* ---------- 主畫面 ---------- */
function hubExpr() {
  if (S.stamina < 30) return 'tired';
  if (S.stress >= 70) return 'sad';
  return 'smile';
}
async function enterHub() {
  S.running = false;
  showScreen('scr-hub');
  $('#topbar').classList.remove('hidden');
  hideDialog(); setCg(null); clearChars();
  updateTop(); renderStatus();
  await setBg('office');
  await showChar('tutu', hubExpr());
  playBgm('hub');
  busy = false;
}
function bar(label, v, max, color, shown) {
  return `<div class="stat"><span>${label}</span><div class="bar"><i style="width:${Math.min(100, v / max * 100)}%;background:${color}"></i></div><span class="v">${shown ?? fmt(v)}</span></div>`;
}
function renderStatus() {
  $('#stat-bars').innerHTML = STATS.map(k => bar(D.statNames[k], S[k], 200, STAT_COLORS[k])).join('');
  $('#cond-bars').innerHTML =
    bar('體力', S.stamina, S.maxStamina, 'linear-gradient(90deg,#7fe6c6,#3cc9a0)') +
    bar('壓力', S.stress, 100, S.stress >= 70 ? '#ff6b8f' : 'linear-gradient(90deg,#ffc0d4,#ff8fb1)') +
    bar('信賴', S.trust, 100, 'linear-gradient(90deg,#ffe08a,#ffb84d)');
  const eq = S.equip.map(id => D.shop.find(x => x.id === id)?.name).filter(Boolean);
  $('#equip-list').textContent = eq.length ? '裝備：' + eq.join('、') : '';
}
$('#hub-talk').addEventListener('click', async () => {
  if (busy || !S) return;
  busy = true;
  let pool = 'good';
  if (S.stamina < 30) pool = 'tired';
  else if (S.stress >= 70) pool = 'stressed';
  else if (S.fans >= 1500 && Math.random() < 0.5) pool = 'star';
  const lines = D.idle[pool];
  const k = Math.floor(Math.random() * lines.length);
  const [e, t] = lines[k];
  await showChar('tutu', e);
  await say('tutu', t, `idle_${pool}_${k}`);
  hideDialog();
  await showChar('tutu', hubExpr());
  busy = false;
});

/* ---------- 排行程 ---------- */
let plan = [null, null, null], curCat = 'lesson';
function unlocked(a) {
  const n = a.need; if (!n) return [true, ''];
  if (n.month && S.month < n.month) return [false, `${D.monthNames[n.month - 1]}解鎖`];
  for (const k of STATS) if (n[k] && S[k] < n[k]) return [false, `需要${D.statNames[k]} ${n[k]}`];
  return [true, ''];
}
function actionTags(a) {
  const tags = [];
  const range = (k, r) => tags.push(`<span class="tag">${D.statNames[k]} +${r[0]}~${r[1]}</span>`);
  Object.entries(a.gain || {}).forEach(([k, r]) => range(k, r));
  Object.entries(a.side || {}).forEach(([k, r]) => r[1] && range(k, r));
  if (a.fans) tags.push(`<span class="tag">粉絲 <i class="tag-ic">${icon('up')}</i></span>`);
  Object.entries(a.fx || {}).forEach(([k, v]) => {
    const good = k === 'stress' ? v < 0 : v > 0;
    tags.push(`<span class="tag ${good ? '' : 'neg'}">${D.statNames[k]} ${v > 0 ? '+' : ''}${v}</span>`);
  });
  if (a.income) tags.push(`<span class="tag cost">收入 ¥${fmt(a.income)}</span>`);
  if (a.cost) tags.push(`<span class="tag cost neg">花費 ¥${fmt(a.cost)}</span>`);
  return tags.join('');
}
function planCost() { return plan.reduce((s, id) => s + (id ? D.actions.find(a => a.id === id).cost : 0), 0); }
function openSchedule() {
  plan = [null, null, null];
  for (let i = 0; i < Math.min(3, S.forcedRest); i++) plan[i] = 'rest';
  showScreen('scr-schedule');
  clearChars();
  renderSchedule();
}
const CAT_IC = { lesson: 'note', work: 'mic', rest: 'cup' };
// 一個行程「普通結果」的平均變化，用在卡片與預測
function expectDelta(a) {
  const d = {}, boost = a.boostItem && S.equip.includes(a.boostItem) ? 1.25 : 1;
  Object.entries(a.gain || {}).forEach(([k, [lo, hi]]) => d[k] = (lo + hi) / 2 * boost);
  Object.entries(a.side || {}).forEach(([k, [lo, hi]]) => d[k] = (d[k] || 0) + (lo + hi) / 2);
  Object.entries(a.fx || {}).forEach(([k, v]) => d[k] = (d[k] || 0) + v);
  d.money = (a.income || 0) - a.cost;
  return d;
}
function chip(k, txt, cls = '') {
  return `<span class="chip ${cls}"><i style="background:${STAT_CLR[k]}">${icon(STAT_IC[k])}</i>${D.statNames[k]}<b>${txt}</b></span>`;
}
function actCard(a) {
  const [ok, why] = unlocked(a);
  const count = plan.filter(x => x === a.id).length;
  const good = [], bad = [];
  Object.entries(a.gain || {}).forEach(([k, r]) => good.push(chip(k, `+${r[0]}~${r[1]}`, 'main')));
  Object.entries(a.side || {}).forEach(([k, r]) => r[1] && good.push(chip(k, `+${r[0]}~${r[1]}`, 'sub')));
  if (a.fans) good.push(`<span class="chip main"><i style="background:${STAT_CLR.fans}">${icon('users')}</i>粉絲<b>${icon('up')}</b></span>`);
  if (a.income) good.push(`<span class="chip main"><i style="background:${STAT_CLR.money}">${icon('coin')}</i>收入<b>¥${fmt(a.income)}</b></span>`);
  Object.entries(a.fx || {}).forEach(([k, v]) => {
    const isGood = k === 'stress' ? v < 0 : v > 0;
    if (isGood) good.push(chip(k, `${v > 0 ? '+' : ''}${v}`, 'main'));
    else bad.push(`<span class="cost-i" title="${D.statNames[k]}"><i style="color:${STAT_CLR[k]}">${icon(STAT_IC[k])}</i>${D.statNames[k]} ${v > 0 ? '+' : ''}${v}</span>`);
  });
  const boosted = a.boostItem && S.equip.includes(a.boostItem);
  return `<div class="card act-card cat-${a.cat} ${ok ? '' : 'locked'}" data-id="${a.id}" title="${a.desc}">
    <div class="ac-thumb" data-bg="${a.loc}">
      <span class="ac-loc">${icon(D.bgs[a.loc].ic || 'home')}${D.bgs[a.loc].name}</span>
      ${count ? `<span class="ac-count">已排 ×${count}<button type="button" class="ac-minus" aria-label="取消一個" title="取消一個">−</button></span>` : ''}
      ${boosted ? `<span class="ac-boost">${icon('up')}道具加成</span>` : ''}
      <div class="ac-name"><span class="ac-cat">${icon(CAT_IC[a.cat])}</span>${a.name}</div>
    </div>
    <div class="ac-body">
      <p class="ac-desc">${a.desc}</p>
      <div class="ac-good">${good.join('')}</div>
      <div class="ac-foot"><div class="ac-bad">${bad.join('')}</div><span class="price ${a.cost ? '' : 'free'}">${a.cost ? '¥' + fmt(a.cost) : '免費'}</span></div>
    </div>
    ${ok ? '' : `<div class="ac-lock"><i>${icon('lock')}</i>${why}</div>`}
  </div>`;
}
async function fillThumbs(root) {
  for (const el of root.querySelectorAll('.ac-thumb[data-bg], .sl-thumb[data-bg]')) {
    const b = D.bgs[el.dataset.bg] || {};
    const url = await resolveImg('assets/bg/' + el.dataset.bg);
    el.style.backgroundImage = url ? `url("${url}")` : `linear-gradient(135deg,${(b.grad || ['#dff6ff', '#9fd8f5']).join(',')})`;
  }
}
function renderSchedule(popSlot = -1) {
  $('#sched-title').textContent = `${D.monthNames[S.month - 1]}的行程`;
  $('#sched-month').textContent = D.monthNames[S.month - 1].replace('月', '');
  $('#sched-left').textContent = $('#tb-left').textContent;
  const next = plan.indexOf(null);
  $('#sched-slots').innerHTML = plan.map((id, i) => {
    const a = id && D.actions.find(x => x.id === id);
    const locked = i < S.forcedRest;
    return `<div class="slot2 ${a ? 'filled cat-' + a.cat : ''} ${i === next ? 'next' : ''} ${locked ? 'forced' : ''} ${i === popSlot ? 'sl-pop' : ''}" data-i="${i}">
      <div class="sl-tag">${D.slotNames[i]}</div>
      ${a ? `<div class="sl-thumb" data-bg="${a.loc}"></div>
        <div class="sl-info"><small>${locked ? '強制休養' : D.bgs[a.loc].name}</small><b>${a.name}</b></div>
        ${locked ? `<span class="sl-x lock">${icon('lock')}</span>` : `<button type="button" class="sl-x" aria-label="取消這個行程">${icon('close')}</button>`}`
      : `<div class="sl-empty"><span class="sl-plus">+</span>${i === next ? '從右邊選一個行程' : '未安排'}</div>`}
    </div>`;
  }).join('');
  $$('#sched-tabs button').forEach(b => b.classList.toggle('on', b.dataset.cat === curCat));
  $('#sched-hint').textContent = next < 0 ? '三個旬都排好了！點左邊的行程可以取消' : `正在安排：${D.slotNames[next]}`;
  $('#sched-cards').innerHTML = D.actions.filter(a => a.cat === curCat).map(actCard).join('');
  fillThumbs($('#scr-schedule'));
  renderForecast();
  $('#sched-go').disabled = plan.includes(null);
}
function renderForecast() {
  let st = S.stamina, ss = S.stress;
  const g = {};
  let money = 0;
  plan.forEach(id => {
    if (!id) return;
    const d = expectDelta(D.actions.find(a => a.id === id));
    st = Math.max(0, Math.min(S.maxStamina, st + (d.stamina || 0)));
    ss = Math.max(0, Math.min(100, ss + (d.stress || 0)));
    money += d.money;
    ['vocal', 'dance', 'expr', 'charm', 'trust'].forEach(k => { if (d[k]) g[k] = (g[k] || 0) + d[k]; });
  });
  const bar = (k, now, after, max, warn) => {
    const a = Math.round(after), w = warn(a);
    const lo = Math.min(now, a) / max * 100, hi = Math.max(now, a) / max * 100;
    return `<div class="fc-row ${w ? 'warn' : ''}"><span class="fc-l"><i style="background:${STAT_CLR[k]}">${icon(STAT_IC[k])}</i>${D.statNames[k]}</span>
      <div class="fc-bar"><div class="fc-base" style="width:${lo}%;background:${STAT_CLR[k]}"></div><div class="fc-delta ${a < now ? 'down' : 'up'}" style="left:${lo}%;width:${hi - lo}%;--c:${STAT_CLR[k]}"></div></div>
      <span class="fc-v">${now}<em>→</em><b>${a}</b></span>${w ? `<span class="fc-warn">${w}</span>` : ''}</div>`;
  };
  const gains = Object.entries(g).sort((x, y) => y[1] - x[1]);
  const end = S.money + money;
  const ids = plan.filter(Boolean), cats = ids.map(id => D.actions.find(a => a.id === id).cat);
  const tip = !ids.length ? '製作人，這個月要做什麼呢？'
    : st <= 0 ? '這樣排……兔兔可能會撐不住喔……'
    : ss >= 85 ? '壓力好大……可以安排一點休息嗎？'
    : st < 25 ? '有點累……不過兔兔會加油的！'
    : cats.length === 3 && cats.every(c => c === 'rest') ? '欸嘿，整個月都在玩？玲老師會生氣的吧……'
    : cats.filter(c => c === 'lesson').length >= 2 ? '好！這個月要努力練習！'
    : cats.includes('work') ? '工作也要好好表現，交給兔兔吧！'
    : '嗯嗯，就這樣決定吧！';
  $('#sched-tip').innerHTML = `<span class="tip-face">${icon('heart')}</span><span class="tip-t">${tip}</span>`;
  $('#sched-forecast').innerHTML = `<div class="fc-title">${icon('sparkle')}排完之後的兔兔<small>（預估）</small></div>
    ${bar('stamina', S.stamina, st, S.maxStamina, v => v <= 0 ? '會累倒！' : v < 25 ? '很累' : '')}
    ${bar('stress', S.stress, ss, 100, v => v >= 85 ? '快崩潰了' : v >= 70 ? '壓力大' : '')}
    <div class="fc-gain">${gains.length ? gains.map(([k, v]) => `<span class="chip sub"><i style="background:${STAT_CLR[k]}">${icon(STAT_IC[k])}</i>${D.statNames[k]}<b>+${Math.round(v)}</b></span>`).join('') : '<span class="fc-none">還沒有安排行程</span>'}</div>
    <div class="fc-money"><span>${icon('coin')}持有 ¥${fmt(S.money)}</span><span class="${money < 0 ? 'neg' : 'pos'}">${money < 0 ? '-' : '+'}¥${fmt(Math.abs(money))}</span><span class="fc-end">月底約 <b>¥${fmt(end)}</b></span></div>`;
}
$('#sched-tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b?.dataset.cat) { curCat = b.dataset.cat; renderSchedule(); } });
function unplan(i) {
  if (i < S.forcedRest || !plan[i]) return;
  plan[i] = null; SFX.play('whoosh'); renderSchedule();
}
$('#sched-slots').addEventListener('click', e => {
  const s = e.target.closest('.slot2'); if (!s || !s.classList.contains('filled')) return;
  unplan(+s.dataset.i);
});
$('#sched-cards').addEventListener('click', e => {
  const c = e.target.closest('.card'); if (!c || c.classList.contains('locked')) return;
  if (e.target.closest('.ac-minus')) { // 取消這個行程排在最後的一個
    const i = plan.lastIndexOf(c.dataset.id);
    if (i >= S.forcedRest) unplan(i);
    return;
  }
  const a = D.actions.find(x => x.id === c.dataset.id);
  const i = plan.indexOf(null);
  if (i < 0) return toast('三個旬都排好了！點左邊的行程可以取消', 1800, 'calendar');
  if (planCost() + a.cost > S.money) return toast('錢不夠……先去打工吧', 1800, 'coin');
  plan[i] = a.id; SFX.play('pop');
  const cp = gamePos(c); FX.burst(cp.x + cp.w / 2, cp.y + 60, { n: 14, speed: 5 });
  renderSchedule(i);
  if (!plan.includes(null)) { SFX.play('ok'); const gp = gamePos($('#sched-go')); FX.burst(gp.x + gp.w / 2, gp.y + gp.h / 2, { n: 24, speed: 7 }); }
});

/* ---------- 執行一個月 ---------- */
async function runMonth() {
  busy = true;
  showScreen(null);
  S.running = true;
  for (let slot = 0; slot < 3; slot++) {
    S.slot = slot; updateTop();
    let id = plan[slot];
    if (S.forcedRest > 0) { id = 'rest'; S.forcedRest--; }
    await doAction(D.actions.find(a => a.id === id), slot);
  }
  S.running = false;
  await monthEnd();
}

function rollOutcome(a) {
  const fail = a.cat === 'rest' ? 0.06 : 0.06 + Math.max(0, S.stress - 40) / 110 + (S.stamina < 25 ? 0.2 : 0);
  const great = 0.12 + S.trust / 600;
  const r = Math.random();
  return r < fail ? 'fail' : r < fail + great ? 'great' : 'ok';
}
function computeDelta(a, out) {
  const d = {};
  const mul = { great: 1.5, ok: 1, fail: 0.35 }[out];
  const boost = a.boostItem && S.equip.includes(a.boostItem) ? 1.25 : 1;
  const stressPen = S.stress >= 70 ? 0.8 : 1;
  Object.entries(a.gain || {}).forEach(([k, [lo, hi]]) => d[k] = Math.round(rand(lo, hi) * mul * boost * stressPen));
  Object.entries(a.side || {}).forEach(([k, [lo, hi]]) => d[k] = (d[k] || 0) + Math.round(rand(lo, hi) * Math.min(mul, 1.2)));
  Object.entries(a.fx || {}).forEach(([k, v]) => {
    if (a.cat === 'rest' && ((k === 'stamina' && v > 0) || (k === 'stress' && v < 0)))
      v = Math.round(v * { great: 1.3, ok: 1, fail: 0.5 }[out]);
    d[k] = (d[k] || 0) + v;
  });
  if (out === 'fail' && a.cat !== 'rest') d.stress = (d.stress || 0) + 5;
  if (a.fans) {
    const f = a.fans;
    let n = (f.base || 0) + (f.charm || 0) * S.charm + (f.perf || 0) * perf('basic') + (f.exprCharm || 0) * (S.expr + S.charm);
    n *= { great: 1.4, ok: 1, fail: 0.4 }[out] * (1 + S.fans / 6000) * rand(0.9, 1.1);
    d.fans = Math.round(n);
  }
  const money = Math.round((a.income || 0) * { great: 1.3, ok: 1, fail: 0.5 }[out]) - a.cost;
  if (money) d.money = money;
  return d;
}

async function doAction(a, slot) {
  hideDialog(); clearChars();
  await setBg(a.loc);
  playBgm(a.loc === 'stage' ? 'stage' : a.cat === 'rest' ? 'daily' : 'lesson');
  if (a.first && !S.seen[a.first]) { await runScript(a.first); hideDialog(); clearChars(); }
  await showChar('tutu', a.cat === 'rest' ? 'smile' : 'serious');

  if (a.cat === 'lesson' && S.stress >= 85 && Math.random() < 0.5) {
    await runScript('skip_lesson'); applyFx({ stress: -10, trust: -2 }); hideDialog(); return;
  }

  // 行程橫幅
  SFX.play('whoosh');
  $('#b-slot').textContent = `${D.monthNames[S.month - 1]}・${D.slotNames[slot]}`;
  FX.letters($('#b-name'), a.name, { step: 70, delay: 150 });
  const fill = $('#b-fill');
  fill.style.transition = 'none'; fill.style.width = '0';
  $('#banner').classList.remove('hidden', 'out');
  await sleep(skipMode ? 50 : 350);
  const dur = skipMode ? 200 : 1400;
  fill.style.transition = `width ${dur}ms cubic-bezier(.4,0,.2,1)`; fill.style.width = '100%';
  const trailT = setInterval(() => { const fp = gamePos(fill); FX.trail(fp.x + fp.w, fp.y + fp.h / 2); }, 45);
  await sleep(dur + 100);
  clearInterval(trailT);
  $('#banner').classList.add('out');
  await sleep(250);
  $('#banner').classList.add('hidden');

  const out = rollOutcome(a);
  const d = computeDelta(a, out);
  applyFx(d, false);
  const LABELS = {
    lesson: { great: '大成功！', ok: '練習完成', fail: '失敗……' },
    work:   { great: '大好評！', ok: '工作完成', fail: '出包了……' },
    rest:   { great: '超療癒！', ok: '放鬆一下～', fail: '沒休息好……' },
  };
  const label = LABELS[a.cat][out];
  const variants = a.lines[out];
  const k = Math.floor(Math.random() * variants.length);
  const [e, t] = variants[k];
  showChar('tutu', e);
  await FX.splash(label, out === 'fail' ? 'fail' : out, { sub: { great: 'GREAT!', ok: 'CLEAR', fail: 'DON\'T MIND' }[out] });

  // 結果卡：每一行依序滑入、數字跳動
  const rows = Object.entries(d);
  $('#result').innerHTML = `<div class="res-head ${out}"><span>${a.name}</span><em>${label}</em></div>` +
    rows.map(([kk, v], i) => {
      const good = kk === 'stress' ? v < 0 : v > 0;
      return `<div class="res-row ${good ? 'up' : 'down'}" style="animation-delay:${i * 110}ms">
        <i style="background:${STAT_CLR[kk]}">${icon(STAT_IC[kk])}</i><span>${D.statNames[kk]}</span><b data-v="${v}" data-k="${kk}">0</b></div>`;
    }).join('');
  $('#result').classList.remove('hidden');
  $$('#result .res-row b').forEach((b, i) => setTimeout(() => {
    const v = +b.dataset.v;
    FX.countUp(b, v, { sign: true, prefix: b.dataset.k === 'money' ? '¥' : '', dur: 600 });
    const good = b.dataset.k === 'stress' ? v < 0 : v > 0;
    if (good) { const bp = gamePos(b); FX.burst(bp.x + bp.w, bp.y + bp.h / 2, { n: 6, speed: 3.5, colors: [STAT_CLR[b.dataset.k], '#fff'] }); SFX.play(b.dataset.k === 'money' ? 'coin' : b.dataset.k === 'fans' ? 'heart' : 'pop'); }
  }, 150 + i * 110));
  if (d.fans > 0) FX.hearts(1100, 300, 6);
  await say('tutu', t, `act_${a.id}_${out}_${k}`);
  $('#result').classList.add('hidden');
  hideDialog();
  await showMilestones();

  if (S.stamina <= 0) {
    clearChars();
    await runScript('collapse');
    S.stamina = 35; S.forcedRest = 1; S.collapses++;
    applyFx({ trust: -3 });
    hideDialog();
    return;
  }

  // 隨機事件
  if (Math.random() < (D.randomChance[a.cat] || 0)) {
    const key = a.event || a.loc;
    const pool = (D.randomEvents[key] || []).filter(ev => {
      const n = ev.need || {};
      return (!n.month || S.month >= n.month) && (!n.fans || S.fans >= n.fans);
    });
    if (pool.length) {
      const fresh = pool.filter(ev => !S.seen[ev.id]);
      const ev = pick(fresh.length ? fresh : pool);
      await runScript(ev.id);
      hideDialog();
    }
  }
  if (a.openShop) { hideDialog(); await openShop(); showScreen(null); }
}

/* ---------- 月底 / 月初 ---------- */
function modal(html, buttons = [{ t: '確定', v: true, primary: true }]) {
  return new Promise(resolve => {
    $('#modal-box').innerHTML = html + `<div class="btns">${buttons.map((b, i) => `<button data-i="${i}" class="${b.primary ? 'primary' : ''}">${b.t}</button>`).join('')}</div>`;
    $('#modal').classList.remove('hidden');
    decorateModal();
    $('#modal-box .btns').onclick = e => {
      const i = e.target.closest('button')?.dataset.i; if (i === undefined) return;
      $('#modal').classList.add('hidden');
      resolve(buttons[i].v);
    };
  });
}

async function playEvent(ev) {
  hideDialog(); clearChars();
  playBgm(ev.stage ? 'stage' : 'event');
  await runScript(ev.id, { event: ev });
  hideDialog(); await setCg(null); clearChars();
  await showMilestones();
}

async function monthEnd() {
  hideDialog(); clearChars();
  await setBg('room');
  const fanPay = Math.round(S.fans * D.fanSalaryRate);
  const mp = modal(`<h2>${hic('coin')}${D.monthNames[S.month - 1]} 結算</h2>
    <div class="set-row sum-row" style="animation-delay:.1s"><span>${hic('crown')}社長的活動經費</span><b id="ms-a">¥0</b></div>
    <div class="set-row sum-row" style="animation-delay:.25s"><span>${hic('users')}粉絲收入（周邊・會費）</span><b id="ms-b">¥0</b></div>
    <div class="set-row sum-row total" style="animation-delay:.4s"><span>${hic('coin')}本月入帳</span><b id="ms-c">¥0</b></div>
    <div class="set-row sum-row" style="animation-delay:.55s"><span>${hic('heart')}目前粉絲</span><b id="ms-d">0 人</b></div>`);
  setTimeout(async () => {
    FX.countUp($('#ms-a'), D.monthlyAllowance, { prefix: '¥', dur: 700 });
    await sleep(150); FX.countUp($('#ms-b'), fanPay, { prefix: '¥', dur: 800 });
    await sleep(300); await FX.countUp($('#ms-c'), D.monthlyAllowance + fanPay, { prefix: '¥', dur: 900, tick: true });
    SFX.play('coin'); const cp = gamePos($('#ms-c')); FX.burst(cp.x + cp.w, cp.y + 12, { n: 22, colors: ['#ffe28a', '#ffc93c', '#fff'] });
    FX.countUp($('#ms-d'), S.fans, { suffix: ' 人', dur: 700 });
  }, 250);
  await mp;
  applyFx({ money: D.monthlyAllowance + fanPay }, false);

  for (const ev of D.storyEvents.filter(e => e.when && e.when.month === S.month && e.when.at === 'end')) {
    await playEvent(ev);
    if (ev.final) return doEnding();
  }
  const ce = D.storyEvents.find(e => e.cond && !S.seen[e.id] && COND[e.cond]());
  if (ce) await playEvent(ce);

  S.month++; S.slot = 0;
  await startMonth();
}

async function startMonth() {
  busy = true;
  $('#topbar').classList.remove('hidden');
  updateTop();
  for (const ev of D.storyEvents.filter(e => e.when && e.when.month === S.month && e.when.at === 'start')) {
    if (!S.seen[ev.id]) await playEvent(ev);
  }
  saveGame('auto');
  await enterHub();
}

/* ---------- 結局 ---------- */
async function doEnding() {
  const s = { ...S, total: STATS.reduce((t, k) => t + S[k], 0), top: STATS.reduce((a, b) => S[a] >= S[b] ? a : b) };
  const end = D.endings.find(e => e.check(s));
  hideDialog(); clearChars();
  playBgm('ending');
  await flash();
  await runLines(end.lines, end.id, {});
  hideDialog(); clearChars();
  await setCg(end.cg);
  const t = document.createElement('div');
  t.className = 'end-title';
  t.innerHTML = `<div class="rays"></div><small></small><b></b><div class="end-line"></div>`;
  $('#game').appendChild(t);
  FX.letters(t.querySelector('small'), 'ENDING', { step: 90 });
  FX.letters(t.querySelector('b'), end.title, { step: 140, delay: 700, cls: 'big' });
  SFX.play('win'); FX.shower(90);
  setTimeout(() => { FX.ring(640, 600, '#ffffff', { grow: 500, width: 12, life: 60 }); FX.burst(640, 600, { n: 50, speed: 10, big: true }); }, 900);
  const got = JSON.parse(localStorage.getItem('tutu_endings') || '[]');
  if (!got.includes(end.id)) { got.push(end.id); localStorage.setItem('tutu_endings', JSON.stringify(got)); }
  await sleep(3800);
  await modal(`<h2>${hic('crown')}${end.title}</h2>
    ${STATS.map(k => `<div class="set-row"><span>${D.statNames[k]}</span><span>${S[k]}</span></div>`).join('')}
    <div class="set-row"><span>粉絲</span><span>${fmt(S.fans)} 人</span></div>
    <div class="set-row"><span>信賴</span><span>${S.trust}</span></div>
    <div class="set-row"><span>演唱會分數</span><span>${S.finalScore}</span></div>
    <div class="set-row"><span>已收集結局</span><span>${got.length} / ${D.endings.length}</span></div>`,
    [{ t: '回到標題', v: true, primary: true }]);
  t.remove();
  enterTitle();
}

/* ---------- 商店 ---------- */
function openShop() {
  return new Promise(resolve => {
    showScreen('scr-shop');
    const render = () => {
      $('#shop-money').textContent = fmt(S.money);
      $('#shop-cards').innerHTML = D.shop.map(it => {
        const owned = (it.equip && S.equip.includes(it.id)) || (it.once && S.bought.includes(it.id));
        return `<div class="card item-card ${owned ? 'locked' : ''}" data-id="${it.id}"><div class="it-img" data-item="${it.id}"></div>
          <div class="it-body"><h3>${it.name}<span class="loc">${it.equip ? '永久' : it.once ? '限購' : '消耗品'}</span></h3>
          <p>${it.desc}</p><div class="tags"><span class="tag cost">¥${fmt(it.price)}</span>${owned ? '<span class="tag">已擁有</span>' : ''}</div></div></div>`;
      }).join('');
      $$('#shop-cards .it-img').forEach(fillItemImg);
    };
    render();
    $('#shop-cards').onclick = async e => {
      const c = e.target.closest('.card'); if (!c || c.classList.contains('locked') || busyShop) return;
      const it = D.shop.find(x => x.id === c.dataset.id);
      if (S.money < it.price) return toast('錢不夠……', 1800, 'coin');
      busyShop = true;
      S.money -= it.price;
      if (it.use) applyFx(it.use);
      if (it.equip) S.equip.push(it.id);
      if (it.once) S.bought.push(it.id);
      updateTop(); render();
      const [ex, line] = D.itemLines[it.id];
      $('#scr-shop').classList.add('hidden');
      await showGet(it);
      await showChar('tutu', ex);
      await say('tutu', line, `item_${it.id}`);
      hideDialog();
      $('#scr-shop').classList.remove('hidden');
      busyShop = false;
    };
    $('#scr-shop [data-act=back]').onclick = () => { if (busyShop) return; resolve(); };
  });
}
let busyShop = false;
const ITEM_IC = { drink: 'bolt', cake: 'heart', candle: 'leaf', clip: 'star', shoes: 'note', candy: 'mic', book: 'book', mirror: 'sparkle', dress: 'crown' };
async function fillItemImg(el) {
  const id = el.dataset.item;
  const url = await resolveImg('assets/items/' + id);
  el.innerHTML = url ? `<img src="${url}" alt="">` : `<span class="ic">${icon(ITEM_IC[id] || 'star')}</span>`;
}
// 買到東西：GET! 卡片
function showGet(it) {
  return new Promise(async res => {
    const box = document.createElement('div');
    box.className = 'get-card';
    box.innerHTML = `<div class="rays"></div><div class="gc-in"><div class="it-img big" data-item="${it.id}"></div>
      <div class="gc-get"></div><div class="gc-name">${it.name}</div><div class="gc-desc">${it.desc}</div></div>`;
    $('#game').appendChild(box);
    await fillItemImg(box.querySelector('.it-img'));
    FX.letters(box.querySelector('.gc-get'), 'GET!', { step: 90, delay: 250 });
    SFX.play('get');
    setTimeout(() => { FX.ring(640, 300, '#ffffff', { grow: 320, width: 12 }); FX.burst(640, 300, { n: 55, speed: 11, big: true }); FX.hearts(640, 330, 8); }, 200);
    const close = () => { box.classList.add('out'); setTimeout(() => { box.remove(); res(); }, 300); };
    const tm = setTimeout(close, 2200);
    box.onclick = () => { clearTimeout(tm); close(); };
  });
}

/* ---------- 存讀檔 ---------- */
function saveGame(slot) {
  const data = { S, at: Date.now() };
  localStorage.setItem('tutu_save_' + slot, JSON.stringify(data));
}
function slotInfo(slot) {
  const raw = localStorage.getItem('tutu_save_' + slot);
  if (!raw) return null;
  const { S: s, at } = JSON.parse(raw);
  return { s, at, text: `${D.monthNames[s.month - 1]}　粉絲 ${fmt(s.fans)}　¥${fmt(s.money)}`, date: new Date(at).toLocaleString() };
}
function saveLoadModal(mode) {
  const slots = mode === 'load' ? ['auto', 1, 2, 3] : [1, 2, 3];
  return new Promise(resolve => {
    $('#modal-box').innerHTML = `<h2>${mode === 'save' ? hic('save') + '存檔' : hic('book') + '讀檔'}</h2>` +
      slots.map(sl => {
        const info = slotInfo(sl);
        return `<div class="save-slot" data-s="${sl}"><span>${sl === 'auto' ? '自動存檔' : '存檔 ' + sl}</span><span>${info ? info.text + ' <small>' + info.date + '</small>' : '<small>（空）</small>'}</span></div>`;
      }).join('') + `<div class="btns"><button data-x>取消</button></div>`;
    $('#modal').classList.remove('hidden');
    decorateModal();
    $('#modal-box').onclick = e => {
      if (e.target.closest('[data-x]')) { $('#modal').classList.add('hidden'); return resolve(); }
      const el = e.target.closest('.save-slot'); if (!el) return;
      const sl = el.dataset.s;
      if (mode === 'save') { saveGame(sl); toast('存檔完成！'); $('#modal').classList.add('hidden'); return resolve(); }
      const info = slotInfo(sl); if (!info) return;
      $('#modal').classList.add('hidden');
      S = info.s; logLines = [];
      $('#scr-title').classList.add('hidden');
      resolve(); enterHub();
    };
  });
}

/* ---------- 設定 / 紀錄 / 結局收集 ---------- */
function settingsModal() {
  $('#modal-box').innerHTML = `<h2>${hic('gear')}設定</h2>
    <div class="set-row"><span>語音</span><input type="checkbox" id="st-voice" ${SETTINGS.voice ? 'checked' : ''}></div>
    <div class="set-row"><span>語音來源</span><select id="st-mode">
      <option value="files">語音檔（assets/voice）</option><option value="api">即時 API</option>
      <option value="browser">瀏覽器語音（預覽用）</option><option value="off">關閉</option></select></div>
    <div class="set-row"><span>找不到語音檔時用瀏覽器語音頂替</span><input type="checkbox" id="st-fb" ${SETTINGS.fallback ? 'checked' : ''}></div>
    <div class="set-row"><span>語音音量</span><input type="range" id="st-vol" min="0" max="1" step="0.05" value="${SETTINGS.volume}"></div>
    <div class="set-row"><span>音效音量</span><input type="range" id="st-sfx" min="0" max="1" step="0.05" value="${SETTINGS.sfx}"></div>
    <div class="set-row"><span>音樂音量</span><input type="range" id="st-bgm" min="0" max="1" step="0.05" value="${SETTINGS.bgm}"></div>
    <div class="set-row"><span>文字速度</span><select id="st-speed">
      <option value="55">慢</option><option value="30">普通</option><option value="12">快</option><option value="1">瞬間</option></select></div>
    <div class="btns"><button class="primary" data-x>完成</button></div>`;
  decorateModal();
  $('#st-mode').value = SETTINGS.mode;
  $('#st-speed').value = String(SETTINGS.speed);
  $('#modal').classList.remove('hidden');
  $('#modal-box').onclick = e => {
    if (!e.target.closest('[data-x]')) return;
    SETTINGS.voice = $('#st-voice').checked;
    SETTINGS.mode = $('#st-mode').value;
    SETTINGS.fallback = $('#st-fb').checked;
    SETTINGS.volume = +$('#st-vol').value;
    SETTINGS.bgm = +$('#st-bgm').value;
    SETTINGS.sfx = +$('#st-sfx').value;
    SETTINGS.speed = +$('#st-speed').value;
    applySettings();
    $('#modal').classList.add('hidden');
  };
}
function showLog() {
  $('#modal-box').innerHTML = `<h2>${hic('log')}對話紀錄</h2>` +
    logLines.slice(-80).map(l => `<div class="log-line">${l.n ? `<b>${l.n}</b>` : ''}${l.t}</div>`).join('') +
    `<div class="btns"><button data-x>關閉</button></div>`;
  $('#modal').classList.remove('hidden');
  decorateModal();
  const box = $('#modal-box'); box.scrollTop = box.scrollHeight;
  box.onclick = e => { if (e.target.closest('[data-x]')) $('#modal').classList.add('hidden'); };
}
function galleryModal() {
  const got = JSON.parse(localStorage.getItem('tutu_endings') || '[]');
  modal(`<h2>${hic('crown')}結局收集 ${got.length} / ${D.endings.length}</h2><div class="gal">` +
    D.endings.map(e => got.includes(e.id) ? `<div>${e.title}</div>` : `<div class="no">？？？</div>`).join('') + '</div>');
}

/* ---------- 按鈕 ---------- */
document.addEventListener('click', async e => {
  const b = e.target.closest('button[data-act]'); if (!b) return;
  const act = b.dataset.act;
  if (b.closest('#d-tools') || b.closest('#scr-shop')) return;
  if (act === 'new') {
    S = newState(); logLines = [];
    showScreen(null); clearChars();
    await flash();
    startMonth();
  }
  if (act === 'load') saveLoadModal('load');
  if (act === 'save') saveLoadModal('save');
  if (act === 'settings') settingsModal();
  if (act === 'gallery') galleryModal();
  if (act === 'title') {
    if (await modal('<h2>回到標題？</h2><p>沒有存檔的進度會遺失（每月初有自動存檔）。</p>', [{ t: '取消', v: false }, { t: '回到標題', v: true, primary: true }])) enterTitle();
  }
  if (act === 'schedule' && !busy) openSchedule();
  if (act === 'shop' && !busy) { busy = true; await openShop(); busy = false; enterHub(); }
  if (b.closest('#scr-schedule')) {
    if (act === 'back') enterHub();
    if (act === 'go') runMonth();
  }
});

/* ---------- 開場 ---------- */
function makeSparkles() {
  const box = $('#sparkle');
  for (let i = 0; i < 26; i++) {
    const s = document.createElement('div');
    s.className = 'spk';
    s.style.left = Math.random() * 100 + '%';
    s.style.top = 60 + Math.random() * 50 + '%';
    s.style.animationDelay = (Math.random() * 6) + 's';
    s.style.transform = `scale(${rand(0.4, 1.2)})`;
    box.appendChild(s);
  }
}
/* ---------- 開場 OP ---------- */
let opOn = false;
const OP_KEY = 'tutu_op_seen';
function opSeen() { try { return localStorage.getItem(OP_KEY) === '1'; } catch { return true; } }
function openOp(autoplay) {
  const box = $('#op'), v = $('#op-video');
  opOn = true;
  bgmLayers.forEach(L => { L.el.volume = 0; });
  box.classList.remove('hidden', 'out', 'playing');
  $('#op-skip').classList.add('hidden');
  if (autoplay) startOp();
}
function startOp() {
  const box = $('#op'), v = $('#op-video');
  if (!v.src) v.src = 'assets/op/op.mp4';
  v.currentTime = 0;
  v.volume = Math.min(1, Math.max(SETTINGS.bgm * 1.6, 0.5));
  box.classList.add('playing');
  $('#op-skip').classList.remove('hidden');
  v.play().catch(() => closeOp());
}
function closeOp() {
  const box = $('#op'), v = $('#op-video');
  if (box.classList.contains('hidden') || box.classList.contains('out')) return;
  try { localStorage.setItem(OP_KEY, '1'); } catch {}
  v.pause();
  box.classList.add('out');
  opOn = false;
  if (bgmBlocked) { bgmBlocked = false; bgmLayers.forEach(L => L.el.play().catch(() => {})); }
  setTimeout(() => { box.classList.add('hidden'); box.classList.remove('out', 'playing'); }, 650);
}
$('#op .op-play').addEventListener('click', startOp);
$('#op .op-later').addEventListener('click', closeOp);
$('#op-skip').addEventListener('click', closeOp);
$('#op-video').addEventListener('ended', closeOp);
$('#op-video').addEventListener('error', () => { if (opOn) closeOp(); });
$('#btn-op').addEventListener('click', () => openOp(true));
document.addEventListener('keydown', e => { if (opOn && e.key === 'Escape') closeOp(); });

fit(); FX.init(); applySettings(); decorate(); makeSparkles(); enterTitle();
if (!opSeen()) openOp(false);
