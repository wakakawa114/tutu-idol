/* =========================================================
   特效引擎：粒子（閃光、彩帶、愛心、雨滴、光環）、文字動畫、合成音效
   ========================================================= */
const FX = (() => {
  const W = 1280, H = 720;
  let cv, ctx, parts = [], running = false;

  function init() {
    cv = document.createElement('canvas');
    cv.id = 'fxc'; cv.width = W; cv.height = H;
    document.getElementById('game').appendChild(cv);
    ctx = cv.getContext('2d');
  }
  function loop() {
    ctx.clearRect(0, 0, W, H);
    parts = parts.filter(p => p.t < p.life);
    for (const p of parts) { p.t++; step(p); draw(p); }
    if (parts.length) requestAnimationFrame(loop); else running = false;
  }
  function add(p) {
    parts.push(Object.assign({ t: 0, rot: 0, vr: 0, g: 0, drag: 0.985, a: 1 }, p));
    if (!running) { running = true; requestAnimationFrame(loop); }
  }
  function step(p) {
    p.vx *= p.drag; p.vy = p.vy * p.drag + p.g;
    p.x += p.vx; p.y += p.vy; p.rot += p.vr;
    if (p.sway) p.x += Math.sin((p.t + p.phase) / 12) * p.sway;
  }
  const k = p => p.t / p.life;
  function star4(c, r) {
    c.beginPath();
    for (let i = 0; i < 8; i++) {
      const rr = i % 2 ? r * 0.28 : r, ang = i * Math.PI / 4;
      c.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr);
    }
    c.closePath();
  }
  function heart(c, r) {
    c.beginPath();
    c.moveTo(0, r * 0.35);
    c.bezierCurveTo(r * 1.1, -r * 0.45, r * 0.45, -r * 1.15, 0, -r * 0.45);
    c.bezierCurveTo(-r * 0.45, -r * 1.15, -r * 1.1, -r * 0.45, 0, r * 0.35);
    c.closePath();
  }
  function draw(p) {
    const f = k(p);
    const fade = p.fadeIn ? Math.min(1, p.t / p.fadeIn) : 1;
    const alpha = p.a * fade * (f > 0.6 ? 1 - (f - 0.6) / 0.4 : 1);
    ctx.save();
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.translate(p.x, p.y); ctx.rotate(p.rot);
    if (p.type === 'sparkle') {
      const tw = 0.65 + 0.35 * Math.sin(p.t / 3 + p.phase);
      ctx.shadowColor = p.color; ctx.shadowBlur = 14;
      ctx.fillStyle = '#fff'; star4(ctx, p.size * tw); ctx.fill();
      ctx.fillStyle = p.color; ctx.globalAlpha *= 0.7; star4(ctx, p.size * tw * 0.7); ctx.fill();
    } else if (p.type === 'dot') {
      const r = p.size * (1 - f * 0.5);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
      g.addColorStop(0, '#fff'); g.addColorStop(0.4, p.color); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
    } else if (p.type === 'confetti') {
      ctx.scale(1, Math.cos(p.t / 6 + p.phase));
      ctx.fillStyle = p.color; ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    } else if (p.type === 'heart') {
      ctx.shadowColor = p.color; ctx.shadowBlur = 10;
      ctx.fillStyle = p.color; heart(ctx, p.size); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.beginPath(); ctx.arc(-p.size * 0.35, -p.size * 0.45, p.size * 0.18, 0, 7); ctx.fill();
    } else if (p.type === 'drop') {
      ctx.strokeStyle = p.color; ctx.lineWidth = 2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-p.vx * 2, -p.vy * 2); ctx.stroke();
    } else if (p.type === 'ring') {
      const r = p.size + f * p.grow;
      ctx.strokeStyle = p.color; ctx.lineWidth = p.width * (1 - f) + 0.5;
      ctx.shadowColor = p.color; ctx.shadowBlur = 20;
      ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke();
    }
    ctx.restore();
  }

  const AQUA = ['#7fe3ff', '#5fd3ff', '#b5f0ff', '#ffffff', '#ffb3d1', '#ffe28a'];
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pickc = a => a[Math.floor(Math.random() * a.length)];

  /* ---------- 公開的特效 ---------- */
  function burst(x, y, o = {}) {
    const n = o.n ?? 26, colors = o.colors || AQUA, sp = o.speed ?? 7;
    for (let i = 0; i < n; i++) {
      const ang = Math.random() * Math.PI * 2, v = rnd(sp * 0.35, sp);
      add({ type: Math.random() < 0.65 ? 'sparkle' : 'dot', x, y, vx: Math.cos(ang) * v, vy: Math.sin(ang) * v - (o.lift ?? 1),
        g: o.g ?? 0.08, drag: 0.94, size: rnd(5, o.big ? 15 : 11), color: pickc(colors), life: rnd(45, 80), phase: rnd(0, 9), vr: rnd(-0.1, 0.1) });
    }
  }
  function ring(x, y, color = '#9ff0ff', o = {}) {
    add({ type: 'ring', x, y, vx: 0, vy: 0, size: o.size ?? 20, grow: o.grow ?? 220, width: o.width ?? 10, color, life: o.life ?? 40 });
  }
  function confetti(n = 140) {
    const colors = ['#5fd3ff', '#9ff0ff', '#ff9fc8', '#ffe28a', '#ffffff', '#b48cff'];
    for (let i = 0; i < n; i++) {
      const left = i % 2 === 0;
      add({ type: 'confetti', x: left ? -10 : W + 10, y: rnd(H * 0.55, H * 0.9), vx: (left ? 1 : -1) * rnd(6, 16), vy: rnd(-17, -9),
        g: 0.28, drag: 0.985, size: rnd(9, 16), color: pickc(colors), life: rnd(120, 190), phase: rnd(0, 9), vr: rnd(-0.2, 0.2), sway: rnd(0.3, 1.1) });
    }
  }
  function hearts(x, y, n = 8, colors = ['#ff8fbb', '#ffb3d1', '#7fe3ff']) {
    for (let i = 0; i < n; i++)
      add({ type: 'heart', x: x + rnd(-30, 30), y: y + rnd(-10, 10), vx: rnd(-1, 1), vy: rnd(-3.2, -1.6), g: -0.01, drag: 0.99,
        size: rnd(7, 13), color: pickc(colors), life: rnd(70, 110), phase: rnd(0, 9), sway: rnd(0.4, 1), fadeIn: 6 });
  }
  function rain(n = 70) {
    for (let i = 0; i < n; i++)
      add({ type: 'drop', x: rnd(200, W - 100), y: rnd(-200, 0), vx: -1.5, vy: rnd(8, 12), g: 0.1, drag: 1, color: 'rgba(160,190,230,.8)', life: rnd(50, 80), a: 0.7 });
  }
  function shower(n = 60) {   // 從上往下飄落的閃光（結局、演唱會）
    for (let i = 0; i < n; i++)
      add({ type: Math.random() < 0.7 ? 'sparkle' : 'dot', x: rnd(0, W), y: rnd(-300, -10), vx: rnd(-0.4, 0.4), vy: rnd(1, 2.6), g: 0, drag: 1,
        size: rnd(4, 10), color: pickc(AQUA), life: rnd(200, 320), phase: rnd(0, 9), sway: rnd(0.2, 0.8), fadeIn: 20 });
  }
  function trail(x, y) {      // 進度條尾端的小閃光
    add({ type: 'sparkle', x: x + rnd(-4, 4), y: y + rnd(-6, 6), vx: rnd(-1.5, -0.3), vy: rnd(-1.2, 1.2), g: 0.02, drag: 0.96, size: rnd(3, 7), color: pickc(AQUA), life: rnd(25, 40), phase: rnd(0, 9) });
  }

  /* ---------- 文字逐字動畫 ---------- */
  function letters(el, text, o = {}) {
    el.innerHTML = '';
    [...text].forEach((ch, i) => {
      const s = document.createElement('span');
      s.className = 'ltr ' + (o.cls || '');
      s.textContent = ch === ' ' ? ' ' : ch;
      s.style.animationDelay = ((o.delay || 0) + i * (o.step ?? 55)) + 'ms';
      el.appendChild(s);
    });
  }

  /* ---------- 數字跳動 ---------- */
  function countUp(el, to, o = {}) {
    const from = o.from ?? 0, dur = o.dur ?? 800, t0 = performance.now();
    const f = v => (o.sign && v > 0 ? '+' : v < 0 ? '-' : '') + (o.prefix || '') + Math.abs(Math.round(v)).toLocaleString() + (o.suffix || '');
    return new Promise(res => {
      let lastTick = 0;
      const tick = now => {
        const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        el.textContent = f(from + (to - from) * e);
        if (o.tick && now - lastTick > 70 && p < 1) { lastTick = now; SFX.play('tick'); }
        if (p < 1) requestAnimationFrame(tick); else res();
      };
      requestAnimationFrame(tick);
    });
  }

  /* ---------- 大字結果（大成功／完成／失敗…） ---------- */
  function splash(text, kind = 'ok', o = {}) {
    const box = document.createElement('div');
    box.className = `splash ${kind}`;
    box.innerHTML = `<div class="rays"></div><div class="sp-band"><i></i></div><div class="sp-text"></div>${o.sub ? `<div class="sp-sub">${o.sub}</div>` : ''}`;
    document.getElementById('game').appendChild(box);
    letters(box.querySelector('.sp-text'), text, { step: kind === 'great' ? 70 : 55 });
    const cx = W / 2, cy = o.y ?? 420;
    box.style.top = (cy - 90) + 'px';
    setTimeout(() => {
      if (kind === 'great') { ring(cx, cy, '#ffffff', { grow: 380, width: 14 }); ring(cx, cy, '#9ff0ff', { grow: 260, life: 50 }); burst(cx, cy, { n: 60, speed: 12, big: true }); hearts(cx, cy + 20, 10); SFX.play('great'); }
      else if (kind === 'ok') { ring(cx, cy, '#bff4ff', { grow: 200, width: 8 }); burst(cx, cy, { n: 26, speed: 7 }); SFX.play('ok'); }
      else { rain(60); SFX.play('fail'); }
    }, kind === 'great' ? 120 : 60);
    const dur = o.dur ?? (kind === 'great' ? 1700 : 1300);
    return new Promise(res => setTimeout(() => {
      box.classList.add('out');
      setTimeout(() => { box.remove(); res(); }, 350);
    }, dur));
  }

  return { init, burst, ring, confetti, hearts, rain, shower, trail, letters, countUp, splash };
})();

/* =========================================================
   合成音效（不需要音檔）
   ========================================================= */
const SFX = (() => {
  let ac = null, master = null;
  function ctx() {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      master = ac.createGain(); master.connect(ac.destination);
    }
    master.gain.value = (typeof SETTINGS !== 'undefined' ? SETTINGS.sfx : 0.6) ?? 0.6;
    if (ac.state === 'suspended') ac.resume();
    return ac;
  }
  function tone(freq, t, dur, { type = 'sine', gain = 0.18, to = null, attack = 0.005 } = {}) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.02);
  }
  function noise(t, dur, { gain = 0.15, freq = 1200, q = 1, to = null } = {}) {
    const b = ac.createBuffer(1, ac.sampleRate * dur, ac.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const s = ac.createBufferSource(); s.buffer = b;
    const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
    if (to) f.frequency.exponentialRampToValueAtTime(to, t + dur);
    const g = ac.createGain(); g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(master); s.start(t);
  }
  const N = n => 440 * Math.pow(2, (n - 69) / 12);
  const SOUNDS = {
    great: t => { [72, 76, 79, 84, 88].forEach((n, i) => tone(N(n), t + i * 0.07, 0.5, { type: 'triangle', gain: 0.16 })); [96, 100, 103].forEach((n, i) => tone(N(n), t + 0.4 + i * 0.05, 0.4, { gain: 0.05 })); noise(t + 0.35, 0.6, { gain: 0.04, freq: 8000, q: 0.7 }); },
    ok:    t => { tone(N(76), t, 0.3, { type: 'triangle', gain: 0.14 }); tone(N(81), t + 0.09, 0.45, { type: 'triangle', gain: 0.14 }); },
    fail:  t => { tone(N(67), t, 0.35, { type: 'sine', gain: 0.13, to: N(62) }); tone(N(60), t + 0.25, 0.55, { type: 'sine', gain: 0.12, to: N(55) }); },
    pop:   t => tone(N(84), t, 0.12, { gain: 0.12, to: N(91) }),
    tick:  t => tone(N(96), t, 0.04, { type: 'square', gain: 0.025 }),
    coin:  t => { tone(N(83), t, 0.08, { type: 'square', gain: 0.06 }); tone(N(88), t + 0.07, 0.35, { type: 'square', gain: 0.06 }); },
    get:   t => { [79, 83, 86, 91, 95].forEach((n, i) => tone(N(n), t + i * 0.055, 0.35, { type: 'triangle', gain: 0.12 })); noise(t + 0.2, 0.5, { gain: 0.04, freq: 9000 }); },
    whoosh:t => noise(t, 0.35, { gain: 0.08, freq: 400, to: 3000, q: 0.8 }),
    stamp: t => { tone(N(45), t, 0.25, { type: 'sine', gain: 0.3, to: N(33) }); noise(t, 0.12, { gain: 0.12, freq: 900 }); },
    win:   t => { [[72, 0], [76, 0.12], [79, 0.24], [84, 0.42]].forEach(([n, d]) => { tone(N(n), t + d, 0.6, { type: 'triangle', gain: 0.15 }); tone(N(n - 12), t + d, 0.6, { type: 'sine', gain: 0.08 }); }); noise(t + 0.4, 1, { gain: 0.05, freq: 7000 }); },
    heart: t => { tone(N(88), t, 0.15, { gain: 0.07 }); tone(N(93), t + 0.08, 0.25, { gain: 0.07 }); },
  };
  return {
    play(name) {
      try {
        if (typeof SETTINGS !== 'undefined' && SETTINGS.sfx === 0) return;
        const c = ctx(); SOUNDS[name] && SOUNDS[name](c.currentTime + 0.01);
      } catch (e) {}
    },
  };
})();
