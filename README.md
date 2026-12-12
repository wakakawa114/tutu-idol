# 水色偶像養成計畫 — 兔兔 Debut Diary

一年 12 個月、每月 3 個行程的偶像養成遊戲。主角：水色擔當的偶像「水瀨兔兔」。

## 怎麼玩
直接用瀏覽器打開 `index.html` 就能玩（不需要安裝）。
- 主畫面：點兔兔會跟你聊天；「排行程」幫她排上旬／中旬／下旬
- 課程提升能力、工作賺錢和粉絲、休息外出降壓力（外出常會遇到隨機事件）
- 3、6、9、12 月底有大型演出，依能力與狀態判定
- 9 種結局：傳說的水色偶像／與製作人的約定／天籟歌姬／舞台女王／水色女主角／國民妹妹／正在升起的水色／小小舞台的光／回到平凡的日子
- 對話框：點擊或按 Enter/空白鍵前進，LOG 看紀錄，AUTO 自動，SKIP 快轉

## 檔案
| 檔案 | 內容 |
|---|---|
| `js/data.js` | **全部遊戲內容**：角色、場景、行程、商店、劇情、隨機事件、結局。改台詞改這裡 |
| `js/game.js` | 遊戲引擎 |
| `js/voice.js` / `js/config.js` | 語音模組與設定 |
| `PROMPTS.md` | GPT 生圖清單（檔名＋提示詞） |
| `tools/export_lines.js` | 匯出所有要配音的台詞 |

## 圖片
照 `PROMPTS.md` 生成，存成對應檔名放進 `assets/bg`、`assets/chara`、`assets/cg`。
沒放圖的地方會自動顯示漸層佔位圖，畫面上也會標出缺的檔名。

## 語音
每一句台詞都有固定 ID，語音檔放 `assets/voice/<ID>.mp3` 就會自動播放。
```
node tools/export_lines.js
```
會產生 `tools/voice_lines.json` 和 `voice_lines.csv`（目前 280 多句，ID／角色／表情／台詞）。
修改了某段劇本的行數後要重新匯出，該段的 ID 可能會變。

### 用 Gemini 自動生成語音
金鑰放在 `tools/.env`（已加進 .gitignore，不會出現在遊戲網頁裡）。
```
node tools/gen_voice.js --audition
```
每個角色的候選聲音各生成一句試聽，放在 `tools/audition/`。聽完後到 `tools/gen_voice.js` 最上面的 `CAST` 改 `voice`。
```
node tools/gen_voice.js
```
生成全部語音。已經有的會跳過；每句生成後都會轉回文字檢查，有唸錯或多唸的會自動重做。
- Gemini 語音模型每天只能呼叫 100 次。額度用完腳本會自己停下，隔天再跑同一個指令就會接著做（全部約需 3–4 天）
- `--speaker=tutu` 只生成兔兔，`--only=prologue` 只生成某段，`--force` 重做已有的
- 讀音不對可以在 `PRON` 加修正（例如 水瀨→水賴），只影響語音、不影響畫面文字

