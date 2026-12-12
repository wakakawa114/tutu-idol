/* =========================================================
   語音模組
   Voice.play(id, speaker, text)  —— 每一句台詞都有固定 ID
   ========================================================= */
const Voice = (() => {
  const cfg = CONFIG.voice;
  let current = null;
  let volume = 0.9;
  let enabled = true;
  const missing = new Set();
  const apiCache = new Map();

  function stop() {
    if (current) { current.pause(); current = null; }
    if (window.speechSynthesis) speechSynthesis.cancel();
  }

  function playUrl(url, onError) {
    const a = new Audio(url);
    a.volume = volume;
    a.onerror = onError || null;
    a.play().catch(() => onError && onError());
    current = a;
    return a;
  }

  function browserSpeak(speaker, text) {
    if (!window.speechSynthesis) return;
    const u = new SpeechSynthesisUtterance(text.replace(/[「」…—]/g, ' '));
    u.lang = 'zh-TW';
    const v = cfg.browserVoice[speaker] || {};
    u.pitch = v.pitch ?? 1; u.rate = v.rate ?? 1; u.volume = volume;
    const zh = speechSynthesis.getVoices().find(x => /zh[-_](TW|HK)/i.test(x.lang)) ||
               speechSynthesis.getVoices().find(x => /^zh/i.test(x.lang));
    if (zh) u.voice = zh;
    speechSynthesis.speak(u);
  }

  /* 即時 API 模式：拿到 API 文件後在這裡實作，回傳音檔 URL（或 blob URL） */
  async function apiSynthesize(text, speaker) {
    if (!cfg.api.endpoint) throw new Error('API 尚未設定');
    const res = await fetch(cfg.api.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + cfg.api.key },
      body: JSON.stringify({ text, voice: cfg.api.voices[speaker] }),
    });
    if (!res.ok) throw new Error('API ' + res.status);
    return URL.createObjectURL(await res.blob());
  }

  async function play(id, speaker, text) {
    stop();
    if (!enabled || cfg.mode === 'off' || !speaker || speaker === 'p') return;
    if (cfg.mode === 'browser') return browserSpeak(speaker, text);
    if (cfg.mode === 'api') {
      try {
        let url = apiCache.get(id);
        if (!url) { url = await apiSynthesize(text, speaker); apiCache.set(id, url); }
        playUrl(url);
      } catch (e) { console.warn('[voice]', e.message); }
      return;
    }
    // files 模式
    if (missing.has(id)) { if (cfg.browserFallback) browserSpeak(speaker, text); return; }
    playUrl(`${cfg.dir}${id}.${cfg.ext}${cfg.ver ? '?v=' + cfg.ver : ''}`, () => {
      missing.add(id);
      if (cfg.browserFallback) browserSpeak(speaker, text);
    });
  }

  return {
    play, stop,
    setVolume(v) { volume = v; if (current) current.volume = v; },
    getVolume() { return volume; },
    setEnabled(b) { enabled = b; if (!b) stop(); },
    isEnabled() { return enabled; },
    setMode(m) { cfg.mode = m; },
    getMode() { return cfg.mode; },
    setFallback(b) { cfg.browserFallback = b; },
  };
})();
