/* =========================================================
   設定檔：語音、圖片
   ========================================================= */
const CONFIG = {
  voice: {
    // 'files'   = 播放 assets/voice/<台詞ID>.mp3（推薦：用 tools/ 的腳本一次生成全部語音）
    // 'api'     = 遊戲中即時呼叫語音 API（需要在 voice.js 的 apiSynthesize 填好）
    // 'browser' = 暫時用瀏覽器內建語音預覽
    // 'off'     = 不播語音
    mode: 'files',
    dir: 'assets/voice/',
    ext: 'mp3',
    ver: 2,                   // 重做語音後 +1，讓瀏覽器和 Cloudflare 的舊快取失效
    browserFallback: false,   // files 模式找不到檔案時，是否用瀏覽器語音頂替
    // 即時 API 模式的設定（拿到你的 API 文件後再填）
    api: {
      endpoint: '',
      key: '',
      voices: { tutu: '', boss: '', rei: '', otoha: '', hiyori: '', aoi: '' },
    },
    // 瀏覽器預覽語音的音高/語速（每個角色不同）
    browserVoice: {
      tutu:   { pitch: 1.6, rate: 1.05 },
      boss:   { pitch: 0.7, rate: 0.95 },
      rei:    { pitch: 1.0, rate: 1.0 },
      otoha:  { pitch: 1.2, rate: 0.9 },
      hiyori: { pitch: 1.3, rate: 1.1 },
      aoi:    { pitch: 1.5, rate: 1.15 },
    },
  },
  // 圖片會依序嘗試這些副檔名
  imageExts: ['png', 'jpg', 'webp'],
  bgmDir: 'assets/bgm/',
};
