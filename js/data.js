/* =========================================================
   水色偶像養成計畫 —— 兔兔 Debut Diary
   遊戲內容資料（劇情、行程、事件、結局）
   改台詞只要改這個檔案。注意：台詞的語音 ID 由「腳本ID_行號」產生，
   改動某段劇本的行數後，記得重新跑 tools/export_lines.js 並重錄語音。
   ========================================================= */

const GAME_DATA = {

  title: '水色偶像養成計畫',
  subtitle: '兔兔 Debut Diary',
  months: 12,          // 遊戲共 12 個月，每月 上旬/中旬/下旬 三個行程
  monthNames: ['4月','5月','6月','7月','8月','9月','10月','11月','12月','1月','2月','3月'],
  slotNames: ['上旬','中旬','下旬'],

  /* ---------- 角色 ---------- */
  chars: {
    tutu:   { name: '兔兔',   color: '#5fd3ff', exprs: ['normal','smile','happy','sad','angry','surprise','tired','shy','serious'], ic: 'heart' },
    p:      { name: '製作人', color: '#c9d6ff', voiced: false },
    boss:   { name: '宮本社長', color: '#ffc46b', exprs: ['normal','smile'], ic: 'crown' },
    rei:    { name: '玲老師',   color: '#b48cff', exprs: ['normal','smile'], ic: 'note' },
    otoha:  { name: '音羽老師', color: '#ff9fc8', exprs: ['normal','smile'], ic: 'mic' },
    hiyori: { name: '緋莉',     color: '#ff6b6b', exprs: ['normal','smile','angry'], ic: 'sparkle' },
    aoi:    { name: '小葵',     color: '#ffe066', exprs: ['normal','smile'], ic: 'star' },
  },

  /* ---------- 場景（圖片放 assets/bg/<id>.png；沒有圖時用漸層代替） ---------- */
  bgs: {
    title:      { name: '標題畫面',     grad: ['#bfeaff','#7fb8ff'], ic: 'star' },
    office:     { name: '星汐事務所',   grad: ['#dff6ff','#9fd8f5'], ic: 'home' },
    studio:     { name: '錄音室',       grad: ['#2b3a67','#5a6fb0'], ic: 'mic' },
    lesson:     { name: '舞蹈練習室',   grad: ['#e9f3ff','#b9d3f0'], ic: 'note' },
    stage:      { name: 'Live House 舞台', grad: ['#1a1240','#5b2a86'], ic: 'mic' },
    stage_big:  { name: '星海巨蛋',     grad: ['#0b1a3a','#1f6fb2'], ic: 'star' },
    backstage:  { name: '後台',         grad: ['#3a3348','#6b6080'], ic: 'sparkle' },
    street:     { name: '街道',         grad: ['#fef3e0','#bfe3f5'], ic: 'star' },
    street_night:{ name: '夜晚的街道',  grad: ['#141b3a','#3a4a8a'], ic: 'moon' },
    mall:       { name: '購物中心',     grad: ['#fff4fb','#ffd1e8'], ic: 'bag' },
    park:       { name: '公園',         grad: ['#e9fbe8','#9fdcae'], ic: 'leaf' },
    park_night: { name: '夜晚的公園',   grad: ['#101a33','#2c4a6e'], ic: 'moon' },
    restaurant: { name: '餐廳',         grad: ['#fff2e0','#f2c69b'], ic: 'fork' },
    fastfood:   { name: '速食店',       grad: ['#fff8d6','#ffc36b'], ic: 'cup' },
    room:       { name: '兔兔的房間',   grad: ['#f0fbff','#c7ecff'], ic: 'home' },
  },

  /* ---------- 初始數值 ---------- */
  start: {
    vocal: 18, dance: 15, expr: 12, charm: 20,
    stamina: 100, maxStamina: 100, stress: 10,
    fans: 0, money: 20000, trust: 20,
  },
  statNames: {
    vocal: '歌唱', dance: '舞蹈', expr: '表現', charm: '魅力',
    stamina: '體力', stress: '壓力', fans: '粉絲', money: '金錢', trust: '信賴',
  },
  monthlyAllowance: 6000,   // 社長每月給的活動經費
  fanSalaryRate: 0.8,       // 每位粉絲每月帶來的收入（周邊、會費）

  /* =========================================================
     行程（一個旬一個）
     cat: lesson 課程 / work 工作 / rest 休息外出
     gain: 數值成長範圍 [min,max]；fx: 固定變化
     need: 解鎖條件；lines: 兔兔的反應台詞（會配音）
     ========================================================= */
  actions: [
    // ---- 課程 ----
    { id: 'dance', name: '舞蹈課', cat: 'lesson', loc: 'lesson', cost: 3000,
      desc: '跟玲老師上嚴格的舞蹈課。舞蹈大幅提升。',
      gain: { dance: [10, 15] }, side: { charm: [0, 2] }, fx: { stamina: -16, stress: 9 },
      first: 'first_dance', boostItem: 'shoes',
      lines: {
        great: [['happy', '剛剛那個轉圈，玲老師說「還可以」耶！那是她最高的稱讚吧？']],
        ok:    [['smile', '一、二、三、四……兔兔的腳步越來越穩了！'], ['tired', '呼……腿在發抖，可是好開心。']],
        fail:  [['sad', '又跟不上拍子了……鏡子裡的兔兔好像一隻慌張的小兔子。']],
      } },
    { id: 'vocal', name: '聲樂課', cat: 'lesson', loc: 'studio', cost: 3000,
      desc: '跟音羽老師練發聲與歌唱技巧。歌唱大幅提升。',
      gain: { vocal: [10, 15] }, side: { expr: [0, 2] }, fx: { stamina: -10, stress: 8 },
      first: 'first_vocal', boostItem: 'candy',
      lines: {
        great: [['happy', '高音出來了！老師，剛剛那個是兔兔的聲音嗎？']],
        ok:    [['smile', '啊——啊——啊——♪ 喉嚨暖暖的，好舒服。'], ['normal', '用肚子唱歌……兔兔的肚子好像有一點點懂了。']],
        fail:  [['sad', '聲音一直破掉……對不起，明天兔兔會再努力的。']],
      } },
    { id: 'acting', name: '表演課', cat: 'lesson', loc: 'office', cost: 3500,
      desc: '練習表情、台詞與鏡頭感。表現力提升，魅力小幅提升。',
      gain: { expr: [9, 14] }, side: { charm: [2, 4] }, fx: { stamina: -9, stress: 8 },
      boostItem: 'book',
      lines: {
        great: [['shy', '對著鏡頭笑的時候，兔兔好像真的變成另一個人了。']],
        ok:    [['serious', '「我絕對不會放棄的！」……這樣有魄力嗎？'], ['smile', '生氣的臉、哭哭的臉、驚訝的臉……兔兔的臉好忙喔。']],
        fail:  [['surprise', '台詞全部忘光了！腦袋裡只剩下紅蘿蔔蛋糕……']],
      } },
    { id: 'image', name: '形象管理課', cat: 'lesson', loc: 'mall', cost: 3000,
      desc: '學穿搭、妝容和面對鏡頭的姿態。魅力大幅提升。',
      gain: { charm: [9, 14] }, side: { expr: [0, 2] }, fx: { stamina: -8, stress: 6 },
      boostItem: 'mirror',
      lines: {
        great: [['shy', '造型師說兔兔是「天生的水色」！這是稱讚對吧？']],
        ok:    [['smile', '水色配白色、水色配粉色……兔兔的衣櫃要變成彩虹了。'], ['normal', '走路要像有一條線拉著頭頂……一、二、一、二。']],
        fail:  [['surprise', '高跟鞋……兔兔跌倒了三次……']],
      } },
    { id: 'selfpractice', name: '自主練習', cat: 'lesson', loc: 'lesson', cost: 0,
      desc: '借練習室自己練。免費，歌唱和舞蹈小幅提升。',
      gain: { dance: [4, 7], vocal: [4, 6] }, fx: { stamina: -12, stress: 5 },
      lines: {
        great: [['happy', '一個人練習的時候，突然抓到感覺了！']],
        ok:    [['normal', '錄下來看看……嗯，右手要再高一點。'], ['smile', '練習室的地板，今天也被兔兔擦得亮亮的！']],
        fail:  [['tired', '一個人練習……好像有點寂寞。']],
      } },

    // ---- 工作 ----
    { id: 'flyer', name: '街頭宣傳', cat: 'work', loc: 'street', cost: 0,
      desc: '在車站前發傳單、喊口號。少量粉絲與收入。',
      income: 1500, fans: { base: 20, charm: 0.5 }, fx: { stamina: -10, stress: 6 }, side: { charm: [2, 3] },
      lines: {
        great: [['happy', '有好多人收下傳單！還有人說「加油」！']],
        ok:    [['smile', '星汐事務所的兔兔，請多多指教！……喊到喉嚨都啞了。'], ['normal', '剩下的傳單……明天再發完吧！']],
        fail:  [['sad', '大家都走得好快……傳單幾乎都沒發出去。']],
      } },
    { id: 'parttime', name: '速食店打工', cat: 'work', loc: 'fastfood', cost: 0,
      desc: '在速食店打工賺生活費。收入不錯，但會累積壓力。',
      income: 6000, fx: { stamina: -14, stress: 10 }, side: { charm: [0, 1] },
      lines: {
        great: [['happy', '店長說兔兔的「歡迎光臨」是全店最有精神的！']],
        ok:    [['smile', '薯條炸好了～！要加大嗎？'], ['tired', '打工的時候也在想舞步……差點把可樂倒滿出來。']],
        fail:  [['sad', '把漢堡跟雞塊的單弄錯了……被客人罵了。']],
      } },
    { id: 'live', name: '小型Live', cat: 'work', loc: 'stage', cost: 0, need: { month: 2 },
      desc: '在Live House演出。依歌唱、舞蹈、魅力獲得粉絲。',
      income: 4000, fans: { base: 30, perf: 1.6 }, fx: { stamina: -20, stress: 8 }, side: { expr: [1, 3] },
      lines: {
        great: [['happy', '台下的螢光棒全部變成水色了！兔兔……兔兔好想哭！']],
        ok:    [['smile', '謝謝大家！下次也要來看兔兔喔！'], ['normal', '雖然還有一點緊張，可是唱完的時候好開心。']],
        fail:  [['sad', '歌詞……唱錯了。台下好安靜……']],
      } },
    { id: 'photo', name: '雜誌拍攝', cat: 'work', loc: 'mall', cost: 0, need: { month: 3, charm: 40 },
      desc: '在購物中心拍時尚雜誌內頁。需要魅力40。',
      income: 8000, fans: { base: 50, charm: 2.0 }, fx: { stamina: -12, stress: 7 }, side: { charm: [3, 5] },
      lines: {
        great: [['shy', '攝影師說「就是這個表情！」……是什麼表情呀？']],
        ok:    [['smile', '咔嚓、咔嚓！換了五套衣服，好像在玩換裝遊戲。'], ['normal', '要一直維持笑容，臉頰有點酸酸的。']],
        fail:  [['tired', '一直眨眼……拍了好多張都不能用。']],
      } },
    { id: 'variety', name: '綜藝通告', cat: 'work', loc: 'office', cost: 0, need: { month: 5, expr: 50 },
      desc: '上電視綜藝節目。需要表現50。粉絲大量增加，但很累。',
      income: 12000, fans: { base: 80, exprCharm: 1.5 }, fx: { stamina: -18, stress: 12 }, side: { expr: [2, 3] },
      lines: {
        great: [['happy', '主持人一直笑！兔兔的天然發言好像大成功了！']],
        ok:    [['smile', '在攝影棚吃了好多好吃的……啊，是工作啦，工作！'], ['surprise', '被問到「兔兔是真的兔子嗎」……兔兔是人類喔！']],
        fail:  [['sad', '一緊張就講不出話……被剪掉了吧。']],
      } },

    // ---- 休息・外出 ----
    { id: 'rest', name: '在家休息', cat: 'rest', loc: 'room', cost: 0,
      desc: '在房間好好睡一覺。體力大幅恢復。',
      fx: { stamina: 40, stress: -12 },
      lines: {
        great: [['happy', '睡飽飽～兔兔滿血復活！']],
        ok:    [['smile', '抱著兔子玩偶睡午覺，是最幸福的事。'], ['normal', '偶爾什麼都不做，好像也不錯。']],
        fail:  [['tired', '一直在想工作的事，睡不太著……']],
      } },
    { id: 'park', name: '公園散步', cat: 'rest', loc: 'park', cost: 0,
      desc: '去公園吹吹風。壓力下降，體力小幅恢復。',
      fx: { stamina: 12, stress: -20 }, event: 'park',
      lines: {
        great: [['happy', '天空是水色的！兔兔最喜歡這種天氣了！']],
        ok:    [['smile', '鴿子們都圍過來了～兔兔沒有麵包喔。'], ['normal', '樹葉沙沙沙的聲音，好像在打拍子。']],
        fail:  [['sad', '本來想放鬆的，結果一直想著練習的事。']],
      } },
    { id: 'shopping', name: '商場逛街', cat: 'rest', loc: 'mall', cost: 2000,
      desc: '去購物中心逛逛，壓力大幅下降。之後可以順便買東西。',
      fx: { stamina: 5, stress: -26 }, event: 'mall', openShop: true,
      lines: {
        great: [['happy', '找到了超可愛的水色髮帶！今天是幸運日！']],
        ok:    [['smile', '看看衣服、看看飾品……光看就好開心。'], ['shy', '櫥窗裡的偶像海報……兔兔也想有一天在上面。']],
        fail:  [['tired', '人好多，被擠得頭暈暈的……']],
      } },
    { id: 'dinner', name: '餐廳聚餐', cat: 'rest', loc: 'restaurant', cost: 5000,
      desc: '和製作人一起吃頓好的。體力、壓力、信賴都會改善。',
      fx: { stamina: 25, stress: -18, trust: 5 }, event: 'restaurant',
      lines: {
        great: [['happy', '這個義大利麵！好吃到兔兔的耳朵都要豎起來了！']],
        ok:    [['smile', '跟製作人一起吃飯，會講好多平常不會講的話呢。'], ['shy', '甜點……可以再點一個嗎？']],
        fail:  [['normal', '好像吃太飽了……明天的舞蹈課怎麼辦。']],
      } },
    { id: 'burger', name: '速食店吃飯', cat: 'rest', loc: 'fastfood', cost: 800,
      desc: '便宜又大碗。體力恢復，壓力小幅下降。',
      fx: { stamina: 18, stress: -10 }, event: 'fastfood',
      lines: {
        great: [['happy', '抽到兒童餐的限定兔子玩具了！']],
        ok:    [['smile', '薯條沾冰淇淋，是兔兔的秘密吃法喔。'], ['normal', '偶像也是要吃漢堡的！']],
        fail:  [['tired', '吃太快，打嗝打不停……嗝。']],
      } },
    { id: 'walk', name: '街上閒逛', cat: 'rest', loc: 'street', cost: 0,
      desc: '在街上隨意走走，說不定會遇到什麼人。',
      fx: { stamina: 6, stress: -14 }, event: 'street',
      lines: {
        great: [['happy', '發現了一間新開的可麗餅店！記下來記下來！']],
        ok:    [['smile', '走過平常不會走的小巷，好像在冒險。'], ['normal', '車站前的大螢幕……總有一天兔兔也要上去。']],
        fail:  [['sad', '迷路了……製作人，救命——']],
      } },
  ],

  /* ---------- 商店 ---------- */
  shop: [
    { id: 'drink',  name: '能量飲料',     price: 800,   desc: '體力 +25',            use: { stamina: 25 } },
    { id: 'cake',   name: '紅蘿蔔蛋糕',   price: 1200,  desc: '壓力 -15，信賴 +2',   use: { stress: -15, trust: 2 } },
    { id: 'candle', name: '海洋香氛蠟燭', price: 3000,  desc: '壓力 -25',            use: { stress: -25 } },
    { id: 'clip',   name: '星星髮夾',     price: 12000, desc: '魅力 +12（限購一次）', use: { charm: 12 }, once: true },
    { id: 'shoes',  name: '水色舞鞋',     price: 15000, desc: '舞蹈課成長 +25%（永久）', equip: true },
    { id: 'candy',  name: '頂級喉糖禮盒', price: 9000,  desc: '聲樂課成長 +25%（永久）', equip: true },
    { id: 'book',   name: '演技教本',     price: 9000,  desc: '表演課成長 +25%（永久）', equip: true },
    { id: 'mirror', name: '星光化妝鏡',   price: 9000,  desc: '形象管理課成長 +25%（永久）', equip: true },
    { id: 'dress',  name: '舞台服「水色泡泡」', price: 30000, desc: '重大演出表現 +12%（永久）', equip: true },
  ],
  itemLines: {
    drink:  ['smile',  '咕嘟咕嘟……水色能量，充電完畢！'],
    cake:   ['happy',  '紅蘿蔔蛋糕！製作人最懂兔兔了！'],
    candle: ['smile',  '海洋的味道……好像在海邊睡午覺。'],
    clip:   ['shy',    '星星髮夾……好看嗎？嘿嘿。'],
    shoes:  ['happy',  '水色的舞鞋！穿上它，兔兔可以跳得更高！'],
    candy:  ['smile',  '喉糖禮盒～兔兔的喉嚨要好好保養才行。'],
    book:   ['serious','演技教本……兔兔會一頁一頁認真讀的！'],
    mirror: ['shy',    '鏡子裡的兔兔……好像在發光耶。'],
    dress:  ['surprise','這、這是兔兔的新舞台服？像泡泡一樣閃閃發亮……！'],
  },

  /* ---------- 主畫面點兔兔的閒聊（依狀態） ---------- */
  idle: {
    good: [
      ['happy', '製作人！今天要做什麼？兔兔準備好了！'],
      ['smile', '水色擔當的兔兔，今天也元氣滿滿！'],
      ['smile', '你知道嗎？兔子開心的時候會原地跳起來喔。像這樣——蹦！'],
      ['shy',   '一直看著兔兔……臉上有東西嗎？'],
    ],
    tired: [
      ['tired', '兔兔……有一點點想睡覺……'],
      ['tired', '腳好痠喔……可以休息一下嗎？'],
    ],
    stressed: [
      ['sad', '最近一直練習，心裡悶悶的……'],
      ['sad', '製作人，兔兔真的有在進步嗎……？'],
    ],
    star: [
      ['happy', '剛剛在路上被認出來了！還簽了名！'],
      ['smile', '粉絲寄來的信，兔兔每一封都有看喔。'],
    ],
  },

  /* =========================================================
     固定劇情事件
     when: { month, at: 'start'|'end' }   或  cond: 條件函式名（見 conditions）
     ========================================================= */
  storyEvents: [
    { id: 'prologue',     when: { month: 1, at: 'start' } },
    { id: 'meet_hiyori',  when: { month: 2, at: 'start' } },
    { id: 'first_live',   when: { month: 3, at: 'end' }, stage: { name: '出道公演', weight: 'basic', fansMul: 8, thresholds: [33, 22] } },
    { id: 'meet_aoi',     when: { month: 4, at: 'start' } },
    { id: 'summer_fest',  when: { month: 6, at: 'end' }, stage: { name: '夏日偶像祭', weight: 'basic', fansMul: 25, thresholds: [52, 34] } },
    { id: 'award_notice', when: { month: 7, at: 'start' } },
    { id: 'hiyori_mall',  when: { month: 8, at: 'start' } },
    { id: 'award_battle', when: { month: 9, at: 'end' }, stage: { name: '偶像大賞預選', weight: 'full', fansMul: 45, rival: 62 } },
    { id: 'aoi_gift',     when: { month: 10, at: 'start' } },
    { id: 'concert_notice', when: { month: 11, at: 'start' } },
    { id: 'final_concert',  when: { month: 12, at: 'end' }, stage: { name: '單獨演唱會', weight: 'full', fansMul: 70, thresholds: [85, 55] }, final: true },
    // 條件事件（每月底檢查，只發生一次）
    { id: 'slump',       cond: 'stressHigh' },
    { id: 'dream_talk',  cond: 'trustDream' },
    { id: 'rei_praise',  cond: 'danceHigh' },
    { id: 'otoha_praise',cond: 'vocalHigh' },
    { id: 'fan_letter',  cond: 'fans1000' },
  ],

  /* =========================================================
     劇本
     {bg}  換背景    {show, e}  角色登場/換表情   {hide}
     {s, e, t}  台詞（s=說話者）  {t} 旁白
     {choice:[{t, fx, go}]}  選項    {fx} 數值變化   {cg} 顯示CG（null 關閉）
     {stage:true}  在這裡進行舞台判定（只用於有 stage 的事件）
     {branch:{great,ok,bad}}  依舞台結果跳到不同腳本
     ========================================================= */
  scripts: {

    /* ===== 序章 ===== */
    prologue: [
      { bg: 'street' },
      { t: '春天。櫻花在風裡飛舞。' },
      { t: '我是剛進入「星汐事務所」的新人製作人。今天，社長要把第一個負責的偶像介紹給我。' },
      { bg: 'office' },
      { show: 'boss', e: 'smile' },
      { s: 'boss', t: '喔喔，你來啦！歡迎加入星汐事務所！雖然我們是間小事務所，但夢想可是很大的喔！' },
      { s: 'boss', t: '你要負責的孩子，已經在等你了。來，進來吧！' },
      { hide: 'boss' },
      { show: 'tutu', e: 'surprise' },
      { s: 'tutu', e: 'surprise', t: '啊、啊！您、您就是製作人嗎！' },
      { s: 'tutu', e: 'smile', t: '初次見面！我是水瀨兔兔！十六歲！最喜歡的顏色是水色，最喜歡的食物是紅蘿蔔蛋糕！' },
      { s: 'tutu', e: 'happy', t: '夢想是……成為讓大家看到就會笑出來的偶像！請多多指教！' },
      { choice: [
        { t: '「一起成為最棒的偶像吧！」', fx: { trust: 6, stress: -5 }, go: 'prologue_a' },
        { t: '「先從基礎開始，會很辛苦喔。」', fx: { trust: 3, dance: 2, vocal: 2 }, go: 'prologue_b' },
      ] },
      { show: 'boss', e: 'normal' },
      { s: 'boss', t: '好！一年後，我們要讓兔兔站上大舞台，開她的單獨演唱會！' },
      { s: 'boss', e: 'smile', t: '每個月的行程就交給製作人安排了。上課、工作、休息，平衡很重要喔！' },
      { hide: 'boss' },
      { s: 'tutu', e: 'serious', t: '單獨演唱會……！兔兔、兔兔會加油的！' },
      { s: 'tutu', e: 'happy', t: '水色能量，充電完畢！' },
    ],
    prologue_a: [
      { s: 'tutu', e: 'happy', t: '是！最棒的偶像！兔兔一定、一定會做到的！' },
    ],
    prologue_b: [
      { s: 'tutu', e: 'serious', t: '嗯！兔兔不怕辛苦！兔子的腿可是很有力的！' },
    ],

    /* ===== 老師登場 ===== */
    first_dance: [
      { bg: 'lesson' },
      { show: 'rei', e: 'normal' },
      { s: 'rei', t: '妳就是兔兔？我是玲，負責妳的舞蹈。先說好，我不會因為妳可愛就手下留情。' },
      { show: 'tutu', e: 'surprise' },
      { s: 'tutu', e: 'surprise', t: '是、是的！請不要手下留情！……啊，還是稍微留一點點情……' },
      { s: 'rei', t: '偶像的舞，不是跳得好看就好。是要讓最後一排的觀眾也看見妳在笑。' },
      { s: 'rei', e: 'smile', t: '好了，從暖身開始。八拍乘以二十組。' },
      { s: 'tutu', e: 'tired', t: '二、二十組……！' },
      { hide: 'rei' },
    ],
    first_vocal: [
      { bg: 'studio' },
      { show: 'otoha', e: 'smile' },
      { s: 'otoha', t: '妳好呀，兔兔。我是音羽，以後就由我陪妳練唱歌囉。' },
      { show: 'tutu', e: 'shy' },
      { s: 'tutu', e: 'shy', t: '音羽老師好……兔兔其實，唱歌的時候會很緊張……' },
      { s: 'otoha', t: '沒關係喔。歌聲就像水一樣，要先放鬆，才會自然地流出來。' },
      { s: 'otoha', e: 'smile', t: '來，閉上眼睛，想像一個讓妳最安心的地方，然後輕輕地「啊——」。' },
      { s: 'tutu', e: 'smile', t: '最安心的地方……啊————♪' },
      { s: 'otoha', t: '嗯，很溫柔的聲音呢。我很期待喔。' },
      { hide: 'otoha' },
    ],

    /* ===== 2月：對手登場 ===== */
    meet_hiyori: [
      { bg: 'street' },
      { show: 'tutu', e: 'smile' },
      { s: 'tutu', e: 'smile', t: '星汐事務所的兔兔，請多多指教～！請收下傳單～！' },
      { show: 'hiyori', e: 'normal' },
      { s: 'hiyori', t: '……妳，在這種地方發傳單？' },
      { s: 'tutu', e: 'surprise', t: '咦？啊！妳是……紅蓮製作的緋莉！電視上的那個！' },
      { s: 'hiyori', e: 'smile', t: '哼，認得我就好。我是赤色擔當的緋莉。妳就是那個……什麼水色的新人？' },
      { s: 'tutu', e: 'happy', t: '是兔兔！水色擔當的水瀨兔兔！' },
      { s: 'hiyori', e: 'angry', t: '我先說清楚。偶像的世界不是靠笑容就能活下去的。像妳這樣軟綿綿的，半年就會消失了。' },
      { s: 'tutu', e: 'sad', t: '……' },
      { choice: [
        { t: '「兔兔不會消失的。」（站在兔兔前面）', fx: { trust: 5 }, go: 'hiyori_a' },
        { t: '（讓兔兔自己回答）', fx: { expr: 3, stress: 4 }, go: 'hiyori_b' },
      ] },
      { s: 'hiyori', t: '……隨便妳們。秋天的偶像大賞，我會在最上面等著。如果妳爬得上來的話。' },
      { hide: 'hiyori' },
      { s: 'tutu', e: 'serious', t: '緋莉……好帥氣喔。兔兔也想變成那樣耀眼的人。' },
      { s: 'tutu', e: 'smile', t: '下次見面的時候，兔兔要讓她嚇一跳！' },
    ],
    hiyori_a: [
      { s: 'tutu', e: 'surprise', t: '製作人……' },
      { s: 'hiyori', e: 'angry', t: '哼，製作人倒是挺護短的嘛。' },
    ],
    hiyori_b: [
      { s: 'tutu', e: 'serious', t: '兔兔……兔兔確實還很弱。可是，兔兔是不會逃跑的！' },
      { s: 'hiyori', e: 'normal', t: '……嘴巴倒是挺硬的。' },
    ],

    /* ===== 3月底：出道公演 ===== */
    first_live: [
      { bg: 'backstage' },
      { show: 'tutu', e: 'tired' },
      { s: 'tutu', e: 'tired', t: '製作人……兔兔的手一直在抖……停不下來……' },
      { choice: [
        { t: '握住兔兔的手', fx: { trust: 5, stress: -8 }, go: 'first_live_a' },
        { t: '「緊張代表妳很認真。」', fx: { expr: 3, stress: -4 }, go: 'first_live_b' },
      ] },
      { s: 'tutu', e: 'serious', t: '……好！水色能量，充電完畢！兔兔去了！' },
      { bg: 'stage' },
      { cg: 'cg_first_live' },
      { t: '燈光亮起。小小的Live House裡，站著兔兔的身影。' },
      { stage: true },
      { branch: { great: 'first_live_great', ok: 'first_live_ok', bad: 'first_live_bad' } },
      { cg: null },
    ],
    first_live_a: [
      { s: 'tutu', e: 'shy', t: '製作人的手……好溫暖。抖抖停下來了。' },
    ],
    first_live_b: [
      { s: 'tutu', e: 'smile', t: '認真……嗯，兔兔是很認真的！' },
    ],
    first_live_great: [
      { t: '第一個音符一響，兔兔就像換了一個人。歌聲清亮，舞步輕盈，觀眾的歡呼一波接一波。' },
      { cg: null },
      { bg: 'backstage' },
      { show: 'tutu', e: 'happy' },
      { s: 'tutu', e: 'happy', t: '製作人！你有看到嗎！大家都在喊兔兔的名字！' },
      { s: 'tutu', e: 'shy', t: '兔兔……兔兔第一次覺得，自己真的是偶像了。' },
    ],
    first_live_ok: [
      { t: '有幾個小失誤，但兔兔一直笑著唱完了。台下的掌聲雖然不多，卻很溫暖。' },
      { cg: null },
      { bg: 'backstage' },
      { show: 'tutu', e: 'smile' },
      { s: 'tutu', e: 'smile', t: '雖然中間跳錯了一拍……可是有人一直在揮手喔！' },
      { s: 'tutu', e: 'serious', t: '下一次，兔兔要讓更多人揮手！' },
    ],
    first_live_bad: [
      { t: '緊張讓兔兔的聲音一直發抖，副歌的時候甚至忘了歌詞。台下傳來尷尬的安靜。' },
      { cg: null },
      { bg: 'backstage' },
      { show: 'tutu', e: 'sad' },
      { s: 'tutu', e: 'sad', t: '對不起……兔兔搞砸了……明明大家特地來看的……' },
      { s: 'tutu', e: 'serious', t: '……可是，兔兔不想就這樣結束。請再給兔兔一次機會！' },
    ],

    /* ===== 4月：小葵登場 ===== */
    meet_aoi: [
      { bg: 'fastfood' },
      { show: 'tutu', e: 'normal' },
      { s: 'tutu', e: 'normal', t: '一份兒童餐，要兔子玩具的那種……' },
      { show: 'aoi', e: 'smile' },
      { s: 'aoi', t: '好的，兒童餐一份——咦？咦咦咦！？妳、妳是兔兔！？' },
      { s: 'tutu', e: 'surprise', t: '是、是的？' },
      { s: 'aoi', e: 'smile', t: '我有去出道公演！我是小葵！最前排一直揮螢光棒的那個！' },
      { s: 'aoi', t: '那天我工作超不順，回家路上剛好經過Live House……聽到兔兔唱歌，我就整個好起來了！' },
      { s: 'tutu', e: 'happy', t: '真、真的嗎！兔兔的歌……讓妳好起來了？' },
      { s: 'aoi', e: 'smile', t: '嗯！所以我決定了，我要當兔兔的第一號粉絲！這個，請收下！' },
      { t: '小葵偷偷在兒童餐裡多放了一個兔子玩具。' },
      { s: 'tutu', e: 'shy', t: '第一號粉絲……兔兔，會好好珍惜的。' },
      { fx: { fans: 30, stress: -10 } },
      { hide: 'aoi' },
    ],

    /* ===== 6月底：夏日偶像祭 ===== */
    summer_fest: [
      { bg: 'office' },
      { show: 'boss', e: 'smile' },
      { s: 'boss', t: '夏日偶像祭到了！今年有三十組偶像參加，這是讓更多人認識兔兔的大好機會！' },
      { hide: 'boss' },
      { show: 'tutu', e: 'serious' },
      { s: 'tutu', e: 'serious', t: '三十組……緋莉也會來吧。兔兔不能輸給太陽！' },
      { bg: 'stage' },
      { cg: 'cg_summer_fest' },
      { t: '盛夏的戶外舞台。蟬聲、汗水、和一整片揮舞的螢光棒。' },
      { stage: true },
      { branch: { great: 'summer_fest_great', ok: 'summer_fest_ok', bad: 'summer_fest_bad' } },
      { cg: null },
    ],
    summer_fest_great: [
      { t: '兔兔的歌聲像一陣涼風，吹過炎熱的會場。到了最後一首，整片觀眾席都染成了水色。' },
      { cg: null },
      { bg: 'backstage' },
      { show: 'tutu', e: 'happy' },
      { s: 'tutu', e: 'happy', t: '水色的海！製作人，台下是一片水色的海！' },
      { show: 'hiyori', e: 'normal' },
      { s: 'hiyori', t: '……還不錯嘛。只是還不錯而已。' },
      { s: 'tutu', e: 'surprise', t: '緋莉！妳有看兔兔的表演！？' },
      { s: 'hiyori', e: 'angry', t: '只、只是剛好經過！' },
      { hide: 'hiyori' },
    ],
    summer_fest_ok: [
      { t: '在一群資深偶像中，兔兔努力撐住了。雖然不是最耀眼的，但有不少人記住了那抹水色。' },
      { cg: null },
      { bg: 'backstage' },
      { show: 'tutu', e: 'smile' },
      { s: 'tutu', e: 'smile', t: '好熱……可是好開心！有人說「那個水色的女生很可愛」耶！' },
    ],
    summer_fest_bad: [
      { t: '高溫和緊張讓兔兔體力不支，最後一首歌幾乎是勉強唱完的。' },
      { cg: null },
      { bg: 'backstage' },
      { show: 'tutu', e: 'tired' },
      { s: 'tutu', e: 'tired', t: '頭暈暈的……兔兔，是不是太弱了……' },
      { s: 'tutu', e: 'sad', t: '大家都好厲害。兔兔……還差得好遠。' },
    ],

    /* ===== 7月：偶像大賞通知 ===== */
    award_notice: [
      { bg: 'office' },
      { show: 'boss', e: 'normal' },
      { s: 'boss', t: '兩個好消息！第一，兔兔通過了「偶像大賞」的書面審查！' },
      { s: 'boss', e: 'smile', t: '第二……這個不知道算不算好消息。紅蓮製作的緋莉，也會參加同一場預選。' },
      { show: 'tutu', e: 'surprise' },
      { s: 'tutu', e: 'surprise', t: '跟緋莉同一場……！' },
      { s: 'boss', t: '預選在九月底。歌唱、舞蹈、表現、魅力，全部都會被看見。剩下兩個多月，加油吧！' },
      { hide: 'boss' },
      { s: 'tutu', e: 'serious', t: '……這次，兔兔要讓緋莉看見兔兔真正的樣子。' },
    ],

    /* ===== 8月：商場遇到緋莉 ===== */
    hiyori_mall: [
      { bg: 'mall' },
      { show: 'tutu', e: 'smile' },
      { s: 'tutu', e: 'smile', t: '冷氣好舒服～咦？那個戴帽子跟口罩的人……' },
      { show: 'hiyori', e: 'normal' },
      { s: 'tutu', e: 'surprise', t: '緋莉！？妳拿著好多……喉糖、貼布、護膝……' },
      { s: 'hiyori', e: 'angry', t: '噓！小聲一點！……被發現了真麻煩。' },
      { s: 'hiyori', t: '……我每天練到半夜兩點。膝蓋早就不行了。這些東西，是讓我站上舞台的武器。' },
      { s: 'tutu', e: 'sad', t: '緋莉……一直都這麼拚命嗎？' },
      { s: 'hiyori', t: '天才？才沒那種東西。我只是比誰都更不想輸而已。' },
      { choice: [
        { t: '讓兔兔請緋莉喝飲料', fx: { trust: 2, charm: 3, money: -600 }, go: 'hiyori_mall_a' },
        { t: '「預選的時候，我們不會手下留情。」', fx: { stress: 5, dance: 3, vocal: 3 }, go: 'hiyori_mall_b' },
      ] },
      { hide: 'hiyori' },
      { s: 'tutu', e: 'serious', t: '兔兔也……要更努力才行。' },
    ],
    hiyori_mall_a: [
      { s: 'tutu', e: 'smile', t: '這個，草莓牛奶！累的時候喝甜的最好了！' },
      { s: 'hiyori', e: 'smile', t: '……笨蛋。……謝了。' },
    ],
    hiyori_mall_b: [
      { s: 'hiyori', e: 'smile', t: '哼，這才像話。到時候別哭喔。' },
      { s: 'tutu', e: 'serious', t: '兔兔不會哭的！……大概。' },
    ],

    /* ===== 9月底：偶像大賞預選 ===== */
    award_battle: [
      { bg: 'backstage' },
      { show: 'hiyori', e: 'normal' },
      { s: 'hiyori', t: '終於來了啊，水色。' },
      { show: 'tutu', e: 'serious' },
      { s: 'tutu', e: 'serious', t: '緋莉。兔兔今天，是來贏的。' },
      { s: 'hiyori', e: 'smile', t: '……很好。這才是我認識的對手。' },
      { hide: 'hiyori' },
      { bg: 'stage' },
      { cg: 'cg_award' },
      { t: '評審席、攝影機、滿場的觀眾。赤色的火焰之後，輪到水色登場。' },
      { stage: true },
      { branch: { great: 'award_win', ok: 'award_lose', bad: 'award_lose' } },
      { cg: null },
    ],
    award_win: [
      { t: '最後一個音落下的瞬間，會場安靜了一秒，然後爆出了今晚最大的歡呼。' },
      { t: '「偶像大賞預選，第一名——星汐事務所，水瀨兔兔！」' },
      { cg: null },
      { bg: 'backstage' },
      { show: 'tutu', e: 'surprise' },
      { s: 'tutu', e: 'surprise', t: '兔兔……贏了？真的嗎？不是在做夢？' },
      { show: 'hiyori', e: 'normal' },
      { s: 'hiyori', t: '……是妳贏了。很不甘心，但是我承認。' },
      { s: 'hiyori', e: 'smile', t: '下次，我會贏回來的。所以妳不准停下來喔，兔兔。' },
      { s: 'tutu', e: 'happy', t: '緋莉第一次叫兔兔的名字了！' },
      { hide: 'hiyori' },
      { fx: { trust: 5 } },
    ],
    award_lose: [
      { t: '兔兔用盡全力唱完了。但那天晚上，站在最高處的，是赤色的緋莉。' },
      { cg: null },
      { bg: 'backstage' },
      { show: 'tutu', e: 'sad' },
      { s: 'tutu', e: 'sad', t: '……輸了。兔兔，輸了。' },
      { show: 'hiyori', e: 'normal' },
      { s: 'hiyori', t: '別擺出那種臉。妳的歌，我在後台聽到了。' },
      { s: 'hiyori', e: 'smile', t: '……很好聽。所以，下次再來挑戰我吧，兔兔。' },
      { s: 'tutu', e: 'serious', t: '……嗯！下次，兔兔一定會贏！' },
      { hide: 'hiyori' },
      { fx: { stress: 10 } },
    ],

    /* ===== 10月：小葵的禮物 ===== */
    aoi_gift: [
      { bg: 'park' },
      { show: 'tutu', e: 'smile' },
      { show: 'aoi', e: 'smile' },
      { s: 'aoi', t: '兔兔！我做了這個——手工的應援毛巾！上面繡了「水色最強」！' },
      { s: 'tutu', e: 'surprise', t: '好、好厲害！這是小葵自己繡的嗎？' },
      { s: 'aoi', t: '嗯……其實，我下個月要搬去別的城市工作了。' },
      { s: 'tutu', e: 'sad', t: '咦……' },
      { s: 'aoi', e: 'normal', t: '可是我一定會回來看單獨演唱會的！所以兔兔，要讓我在最後一排也看得見妳喔！' },
      { s: 'tutu', e: 'serious', t: '……兔兔答應妳。讓最後一排也看得見兔兔在笑。' },
      { fx: { stress: -10, charm: 3 } },
      { hide: 'aoi' },
    ],

    /* ===== 11月：演唱會通知 ===== */
    concert_notice: [
      { bg: 'office' },
      { show: 'boss', e: 'smile' },
      { s: 'boss', t: '定案了！明年三月，兔兔的單獨演唱會——會場是「星海巨蛋」！' },
      { show: 'tutu', e: 'surprise' },
      { s: 'tutu', e: 'surprise', t: '星、星海巨蛋！？那不是可以坐好幾萬人的地方嗎！？' },
      { s: 'boss', t: '能坐滿多少，就看接下來的努力了。製作人，最後的衝刺拜託你了！' },
      { hide: 'boss' },
      { s: 'tutu', e: 'serious', t: '製作人。一年前，兔兔說想成為讓大家笑出來的偶像。' },
      { s: 'tutu', e: 'happy', t: '那個夢想，兔兔要在那個舞台上實現！' },
    ],

    /* ===== 3月底：單獨演唱會 ===== */
    final_concert: [
      { bg: 'backstage' },
      { show: 'tutu', e: 'serious' },
      { s: 'tutu', e: 'serious', t: '製作人。這一年，謝謝你。' },
      { s: 'tutu', e: 'shy', t: '兔兔以前很膽小，連唱歌都會發抖。可是每次回頭，製作人都在那裡。' },
      { choice: [
        { t: '「去吧，讓全世界看見水色。」', fx: { trust: 5 }, go: 'final_a' },
        { t: '「我會在最好的位置看著妳。」', fx: { trust: 5 }, go: 'final_b' },
      ] },
      { s: 'tutu', e: 'happy', t: '水色能量……充電完畢！兔兔，出發了！' },
      { bg: 'stage_big' },
      { cg: 'cg_final' },
      { t: '巨蛋的燈全部熄滅。下一秒，一道水色的光，照亮了舞台中央。' },
      { stage: true },
      { cg: null },
    ],
    final_a: [
      { s: 'tutu', e: 'happy', t: '嗯！全世界！' },
    ],
    final_b: [
      { s: 'tutu', e: 'shy', t: '……那兔兔就唱給製作人一個人聽。……騙你的，是唱給大家聽！' },
    ],

    /* ===== 條件事件 ===== */
    slump: [
      { bg: 'park_night' },
      { show: 'tutu', e: 'sad' },
      { t: '練習結束後，兔兔沒有回家。我在夜晚的公園找到了她。' },
      { s: 'tutu', e: 'sad', t: '製作人……兔兔是不是，根本不適合當偶像？' },
      { s: 'tutu', e: 'sad', t: '每天都好累，可是一點都沒有變厲害……鏡子裡的兔兔，一直都是那個笨笨的兔兔。' },
      { choice: [
        { t: '「明天休息一天吧。」', fx: { stress: -25, trust: 4 }, go: 'slump_a' },
        { t: '翻出出道時的影片給她看', fx: { stress: -15, expr: 4, trust: 6 }, go: 'slump_b' },
        { t: '「這點程度就要放棄嗎？」', fx: { stress: 5, dance: 4, vocal: 4, trust: -4 }, go: 'slump_c' },
      ] },
      { s: 'tutu', e: 'smile', t: '……謝謝你，製作人。兔兔，再努力一下下。' },
    ],
    slump_a: [
      { s: 'tutu', e: 'surprise', t: '可以休息嗎……？兔兔以為，偶像是不能休息的。' },
      { s: 'tutu', e: 'shy', t: '……那，明天可以去吃紅蘿蔔蛋糕嗎？' },
    ],
    slump_b: [
      { s: 'tutu', e: 'surprise', t: '這是……出道的時候……兔兔，好僵硬喔。' },
      { s: 'tutu', e: 'smile', t: '原來……兔兔已經走了這麼遠了。' },
    ],
    slump_c: [
      { s: 'tutu', e: 'angry', t: '……才、才不要放棄！兔兔才沒有那麼弱！' },
      { s: 'tutu', e: 'serious', t: '……明天，兔兔會第一個到練習室的。' },
    ],

    dream_talk: [
      { bg: 'restaurant' },
      { show: 'tutu', e: 'smile' },
      { s: 'tutu', e: 'smile', t: '製作人，你知道兔兔為什麼最喜歡水色嗎？' },
      { s: 'tutu', e: 'normal', t: '小時候兔兔很愛哭。有一次哭了好久，等抬起頭的時候，雨停了，天空是好漂亮的水色。' },
      { s: 'tutu', e: 'shy', t: '那時候兔兔就想，如果可以變成「雨停之後的天空」就好了。' },
      { s: 'tutu', e: 'happy', t: '讓哭著的人抬起頭，然後笑出來。這就是兔兔想成為的偶像！' },
      { choice: [
        { t: '「妳已經是了。」', fx: { trust: 8, stress: -10 }, go: 'dream_a' },
        { t: '「那就讓更多人抬起頭吧。」', fx: { trust: 6, charm: 4 }, go: 'dream_b' },
      ] },
    ],
    dream_a: [
      { s: 'tutu', e: 'shy', t: '……製作人，突然講這種話，兔兔會不知道要怎麼辦啦。' },
    ],
    dream_b: [
      { s: 'tutu', e: 'serious', t: '嗯！越多越好！整片天空那麼多！' },
    ],

    rei_praise: [
      { bg: 'lesson' },
      { show: 'rei', e: 'normal' },
      { s: 'rei', t: '……停。剛剛那段，再跳一次。' },
      { show: 'tutu', e: 'surprise' },
      { s: 'tutu', e: 'surprise', t: '跳、跳錯了嗎！？' },
      { s: 'rei', e: 'smile', t: '不。是跳得很好。妳的舞裡，開始有「妳自己」了。' },
      { s: 'tutu', e: 'happy', t: '玲老師……稱讚兔兔了！！' },
      { s: 'rei', t: '別得意。明天加練十組。' },
      { fx: { dance: 5, stress: -8 } },
      { hide: 'rei' },
    ],

    otoha_praise: [
      { bg: 'studio' },
      { show: 'otoha', e: 'smile' },
      { s: 'otoha', t: '兔兔，我想讓妳唱一首新歌。是我年輕時寫的，一直沒有找到適合的人唱。' },
      { show: 'tutu', e: 'surprise' },
      { s: 'tutu', e: 'surprise', t: '老師寫的歌！？給兔兔唱？' },
      { s: 'otoha', t: '妳的聲音，有讓人想要再撐一下的力量。這首歌就叫〈雨過天青〉。' },
      { s: 'tutu', e: 'shy', t: '雨過天青……兔兔，會好好唱的。' },
      { fx: { vocal: 6, expr: 3 } },
      { hide: 'otoha' },
    ],

    fan_letter: [
      { bg: 'office' },
      { show: 'tutu', e: 'surprise' },
      { s: 'tutu', e: 'surprise', t: '製作人！這一整箱……都是給兔兔的信！？' },
      { t: '信裡有學生、有上班族、有住院中的小朋友。每一封都寫著：謝謝兔兔。' },
      { s: 'tutu', e: 'shy', t: '「看到兔兔笑，我也想再努力一下。」……' },
      { s: 'tutu', e: 'happy', t: '兔兔要全部回信！一封一封寫！' },
      { fx: { stress: -15, charm: 3, trust: 3 } },
    ],

    /* ===== 狀態事件 ===== */
    collapse: [
      { bg: 'room' },
      { show: 'tutu', e: 'tired' },
      { t: '兔兔在練習途中突然倒下了。醫生說是過度疲勞。' },
      { s: 'tutu', e: 'tired', t: '對不起……兔兔，還想再練一下的……' },
      { s: 'tutu', e: 'sad', t: '……讓製作人擔心了。' },
      { t: '接下來的行程被取消，兔兔被強制休養。' },
    ],
    skip_lesson: [
      { show: 'tutu', e: 'sad' },
      { t: '時間到了，兔兔卻沒有出現在練習室。' },
      { s: 'tutu', e: 'sad', t: '……對不起。兔兔今天，什麼都不想做。' },
    ],

    /* ===== 隨機事件：公園 ===== */
    ev_park_bunny: [
      { t: '草叢裡跑出了一隻白色的小兔子。' },
      { s: 'tutu', e: 'surprise', t: '兔子！是兔子！牠是不是走丟了？' },
      { choice: [
        { t: '陪兔兔找主人', fx: { stress: -8, trust: 3, stamina: -5 }, go: 'ev_park_bunny_a' },
        { t: '讓兔兔抱一下就好', fx: { stress: -12 }, go: 'ev_park_bunny_b' },
      ] },
    ],
    ev_park_bunny_a: [
      { t: '找了半小時，終於在噴水池旁找到了哭紅眼的小女孩。' },
      { s: 'tutu', e: 'happy', t: '小兔子回家了！兔兔今天做了一件好事！' },
    ],
    ev_park_bunny_b: [
      { s: 'tutu', e: 'shy', t: '軟綿綿的……兔兔跟兔子，誰比較可愛？' },
    ],
    ev_park_rei: [
      { show: 'rei', e: 'normal' },
      { s: 'rei', t: '……兔兔？妳也來晨跑？' },
      { s: 'tutu', e: 'surprise', t: '玲老師！老師穿運動服的樣子好不一樣！' },
      { s: 'rei', e: 'smile', t: '既然遇到了，一起跑三圈吧。順便練呼吸。' },
      { s: 'tutu', e: 'tired', t: '三、三圈……' },
      { fx: { dance: 4, stamina: -8 } },
      { hide: 'rei' },
    ],
    ev_park_kids: [
      { t: '一群在野餐的小朋友指著兔兔大叫。' },
      { s: 'tutu', e: 'surprise', t: '咦？你們知道兔兔？' },
      { t: '小朋友們拉著兔兔一起跳了她的出道曲。' },
      { s: 'tutu', e: 'happy', t: '大家跳得比兔兔還好耶！' },
      { fx: { fans: 40, charm: 2 } },
    ],
    ev_park_rain: [
      { t: '突然下起了大雨。兩個人躲在涼亭裡。' },
      { s: 'tutu', e: 'smile', t: '等一下雨停了，天空就會變成水色了喔。' },
      { t: '果然，雨停之後，出現了一道淡淡的彩虹。' },
      { fx: { stress: -10, trust: 2 } },
    ],

    /* ===== 隨機事件：商場 ===== */
    ev_mall_lottery: [
      { t: '商場正在舉辦抽獎活動。' },
      { s: 'tutu', e: 'serious', t: '兔兔要抽了！兔子的運氣……喝！' },
      { t: '叮噹叮噹！抽中了三獎——能量飲料一箱！' },
      { s: 'tutu', e: 'happy', t: '中了中了！這個月都不怕累了！' },
      { fx: { stamina: 20 } },
    ],
    ev_mall_poster: [
      { t: '商場的廣告看板上，貼著兔兔的海報。' },
      { s: 'tutu', e: 'surprise', t: '那、那是兔兔！？兔兔被貼在牆上了！' },
      { s: 'tutu', e: 'shy', t: '好害羞……可是，好想拍照。製作人，幫兔兔跟兔兔拍一張！' },
      { fx: { stress: -8, charm: 2 } },
    ],
    ev_mall_claw: [
      { t: '夾娃娃機裡，有一隻水色的兔子玩偶。' },
      { s: 'tutu', e: 'serious', t: '牠在呼喚兔兔……製作人，借兔兔一百塊！' },
      { choice: [
        { t: '幫她夾（¥500）', fx: { money: -500, stress: -10, trust: 3 }, go: 'ev_mall_claw_a' },
        { t: '「省錢買舞鞋吧。」', fx: { stress: 3 }, go: 'ev_mall_claw_b' },
      ] },
    ],
    ev_mall_claw_a: [
      { t: '第五次，玩偶終於掉了下來。' },
      { s: 'tutu', e: 'happy', t: '製作人好厲害！牠就叫「小水」吧！' },
    ],
    ev_mall_claw_b: [
      { s: 'tutu', e: 'sad', t: '……再見了，小水。' },
    ],

    /* ===== 隨機事件：街道 ===== */
    ev_street_busker: [
      { t: '路邊有個彈吉他的街頭藝人，正在唱一首老歌。' },
      { s: 'tutu', e: 'smile', t: '這首歌兔兔會唱！……可以一起唱嗎？' },
      { t: '兩人即興合唱，圍觀的人越來越多。' },
      { fx: { vocal: 3, fans: 25 } },
    ],
    ev_street_scout: [
      { t: '一個戴墨鏡的男人攔住了兔兔。' },
      { t: '「小姐，要不要來我們公司？保證讓妳明天就上電視喔！」' },
      { s: 'tutu', e: 'surprise', t: '明、明天就上電視？' },
      { choice: [
        { t: '「她已經有事務所了。」（拉走兔兔）', fx: { trust: 4 }, go: 'ev_street_scout_a' },
        { t: '讓兔兔自己拒絕', fx: { expr: 3 }, go: 'ev_street_scout_b' },
      ] },
    ],
    ev_street_scout_a: [
      { s: 'tutu', e: 'shy', t: '製作人剛剛……好可靠。' },
    ],
    ev_street_scout_b: [
      { s: 'tutu', e: 'serious', t: '不用了！兔兔是星汐事務所的偶像，要跟製作人一起努力！' },
    ],
    ev_street_hiyori: [
      { show: 'hiyori', e: 'normal' },
      { s: 'hiyori', t: '……又是妳。妳是住在街上嗎？' },
      { s: 'tutu', e: 'smile', t: '緋莉！要不要一起去吃可麗餅？' },
      { s: 'hiyori', e: 'angry', t: '誰、誰要跟妳……！……草莓口味的話，可以考慮。' },
      { fx: { stress: -8, charm: 2 } },
      { hide: 'hiyori' },
    ],

    /* ===== 隨機事件：餐廳 ===== */
    ev_rest_chef: [
      { t: '主廚親自端來了一盤甜點。' },
      { t: '「我女兒是妳的粉絲。這是招待的。」' },
      { s: 'tutu', e: 'happy', t: '紅蘿蔔慕斯！？這個世界上竟然有這麼棒的東西！' },
      { fx: { stress: -10, fans: 10 } },
    ],
    ev_rest_talk: [
      { s: 'tutu', e: 'normal', t: '製作人，為什麼想當製作人呢？' },
      { choice: [
        { t: '「因為想看見誰在舞台上發光。」', fx: { trust: 5 }, go: 'ev_rest_talk_a' },
        { t: '「秘密。」', fx: { trust: 2, stress: -3 }, go: 'ev_rest_talk_b' },
      ] },
    ],
    ev_rest_talk_a: [
      { s: 'tutu', e: 'shy', t: '那兔兔要發光發到製作人眼睛都睜不開！' },
    ],
    ev_rest_talk_b: [
      { s: 'tutu', e: 'angry', t: '好狡猾！兔兔的秘密都被你知道了！' },
    ],

    /* ===== 隨機事件：速食店 ===== */
    ev_ff_aoi: [
      { show: 'aoi', e: 'smile' },
      { s: 'aoi', t: '兔兔！今天也來了！偷偷告訴妳，新口味的奶昔超好喝！' },
      { s: 'tutu', e: 'happy', t: '小葵推薦的一定好喝！兔兔要大杯的！' },
      { s: 'aoi', t: '我們店裡的同事都在聽妳的歌喔，大家都說要去演唱會！' },
      { fx: { stress: -8, fans: 20 } },
      { hide: 'aoi' },
    ],
    ev_ff_newmenu: [
      { t: '速食店推出了新品——「水色蘇打漢堡」。' },
      { s: 'tutu', e: 'surprise', t: '漢堡是……藍色的！？' },
      { s: 'tutu', e: 'smile', t: '……意外地好吃！兔兔要推薦給粉絲們！' },
      { fx: { charm: 1, stress: -5 } },
    ],

    /* ===== 隨機事件：練習室・事務所 ===== */
    ev_lesson_mirror: [
      { t: '練習結束，兔兔一個人對著鏡子。' },
      { s: 'tutu', e: 'smile', t: '一個月前跳不好的地方……現在可以跳了。' },
      { s: 'tutu', e: 'happy', t: '兔兔，有在長大呢。' },
      { fx: { stress: -6, dance: 2 } },
    ],
    ev_lesson_ankle: [
      { t: '跳躍落地的瞬間，兔兔的腳踝扭了一下。' },
      { s: 'tutu', e: 'tired', t: '痛痛痛……沒、沒事的！' },
      { choice: [
        { t: '立刻冰敷，今天到此為止', fx: { stamina: 5, trust: 3 }, go: 'ev_lesson_ankle_a' },
        { t: '「還能跳嗎？」', fx: { stamina: -15, dance: 3, stress: 8 }, go: 'ev_lesson_ankle_b' },
      ] },
    ],
    ev_lesson_ankle_a: [
      { s: 'tutu', e: 'shy', t: '冰冰的……製作人好像很緊張耶，嘿嘿。' },
    ],
    ev_lesson_ankle_b: [
      { s: 'tutu', e: 'serious', t: '……可以！兔兔不會在這裡停下來！' },
    ],
    ev_office_joke: [
      { show: 'boss', e: 'smile' },
      { s: 'boss', t: '兔兔，考妳一題！什麼動物最會唱歌？……答案是「歌」鴿！哈哈哈哈！' },
      { s: 'tutu', e: 'normal', t: '……' },
      { s: 'tutu', e: 'smile', t: '……噗。哈哈哈！好冷喔！' },
      { fx: { stress: -6 } },
      { hide: 'boss' },
    ],
    ev_studio_otoha: [
      { show: 'otoha', e: 'smile' },
      { s: 'otoha', t: '兔兔，最近聲音很穩呢。來，今天試試看用「哭的感覺」唱。' },
      { s: 'tutu', e: 'serious', t: '哭的感覺……就像，雨快要停的時候。' },
      { fx: { vocal: 3, expr: 2 } },
      { hide: 'otoha' },
    ],
  },

  /* ---------- 隨機事件表（依行程地點） ---------- */
  randomEvents: {
    park:       [{ id: 'ev_park_bunny' }, { id: 'ev_park_rei' }, { id: 'ev_park_kids', need: { fans: 300 } }, { id: 'ev_park_rain' }],
    mall:       [{ id: 'ev_mall_lottery' }, { id: 'ev_mall_poster', need: { fans: 1500 } }, { id: 'ev_mall_claw' }],
    street:     [{ id: 'ev_street_busker' }, { id: 'ev_street_scout' }, { id: 'ev_street_hiyori', need: { month: 3 } }],
    restaurant: [{ id: 'ev_rest_chef', need: { fans: 500 } }, { id: 'ev_rest_talk' }],
    fastfood:   [{ id: 'ev_ff_aoi', need: { month: 4 } }, { id: 'ev_ff_newmenu' }],
    lesson:     [{ id: 'ev_lesson_mirror' }, { id: 'ev_lesson_ankle' }],
    office:     [{ id: 'ev_office_joke' }],
    studio:     [{ id: 'ev_studio_otoha' }],
  },
  randomChance: { rest: 0.45, lesson: 0.18, work: 0.15 },

  /* =========================================================
     結局（由上往下判定，第一個符合的就是結局）
     ========================================================= */
  endings: [
    { id: 'end_collapse', title: '回到平凡的日子', cg: 'cg_end_normal',
      check: s => s.collapses >= 3 || s.finalGrade === 'bad' && s.fans < 1500,
      lines: [
        { bg: 'park' },
        { t: '演唱會之後，兔兔宣布暫停偶像活動。' },
        { show: 'tutu', e: 'smile' },
        { s: 'tutu', e: 'smile', t: '製作人，兔兔決定先回去當普通的高中生了。' },
        { s: 'tutu', e: 'shy', t: '雖然沒能成為大明星……可是這一年，兔兔真的好開心。' },
        { s: 'tutu', e: 'happy', t: '如果哪天兔兔又想唱歌了，製作人還會在嗎？' },
        { t: '水色的天空下，兔兔笑得像雨停之後一樣。' },
      ] },
    { id: 'end_legend', title: '傳說的水色偶像', cg: 'cg_end_legend',
      check: s => s.fans >= 12000 && s.total >= 460 && s.finalGrade === 'great',
      lines: [
        { bg: 'stage_big' },
        { t: '星海巨蛋，滿場五萬人。安可的呼聲持續了整整十分鐘。' },
        { t: '那一夜之後，「水色」成了這個時代最閃耀的顏色。' },
        { show: 'tutu', e: 'happy' },
        { s: 'tutu', e: 'happy', t: '製作人！一整片……一整片都是水色的天空！' },
        { s: 'tutu', e: 'shy', t: '兔兔做到了。讓大家抬起頭，然後笑出來。' },
        { s: 'tutu', e: 'smile', t: '可是這不是終點喔。下一個舞台，也要跟製作人一起去！' },
      ] },
    { id: 'end_partner', title: '與製作人的約定', cg: 'cg_end_partner',
      check: s => s.trust >= 90 && s.finalGrade !== 'bad',
      lines: [
        { bg: 'street_night' },
        { t: '演唱會結束後，兩個人走在夜晚的街道上。' },
        { show: 'tutu', e: 'shy' },
        { s: 'tutu', e: 'shy', t: '製作人。兔兔有一個新的夢想。' },
        { s: 'tutu', e: 'smile', t: '十年後、二十年後，不管站在多大的舞台，回頭的時候，製作人都還在那裡。' },
        { s: 'tutu', e: 'happy', t: '這是約定喔！打勾勾！' },
        { t: '小指勾在一起的那一刻，街燈好像也變成了水色。' },
      ] },
    { id: 'end_diva', title: '天籟歌姬', cg: 'cg_end_diva',
      check: s => s.top === 'vocal' && s.vocal >= 140,
      lines: [
        { bg: 'studio' },
        { t: '兔兔的〈雨過天青〉登上了串流排行榜第一名，並連續霸榜三個月。' },
        { show: 'otoha', e: 'smile' },
        { s: 'otoha', t: '那首歌，終於找到了屬於它的聲音呢。' },
        { show: 'tutu', e: 'happy' },
        { s: 'tutu', e: 'happy', t: '兔兔要繼續唱！唱給所有在下雨的人聽！' },
      ] },
    { id: 'end_dancer', title: '舞台女王', cg: 'cg_end_dancer',
      check: s => s.top === 'dance' && s.dance >= 140,
      lines: [
        { bg: 'lesson' },
        { t: '兔兔的舞蹈影片在網路上突破了一億次觀看，連國外的舞團都發來邀請。' },
        { show: 'rei', e: 'smile' },
        { s: 'rei', t: '……妳已經跳得比我好了。去吧，世界的舞台在等妳。' },
        { show: 'tutu', e: 'happy' },
        { s: 'tutu', e: 'happy', t: '兔兔要跳到世界的最後一排都看得見！' },
      ] },
    { id: 'end_actress', title: '水色女主角', cg: 'cg_end_actress',
      check: s => s.top === 'expr' && s.expr >= 130,
      lines: [
        { bg: 'office' },
        { t: '兔兔被選為晨間劇的女主角。她演的角色，讓全國觀眾一起哭、一起笑。' },
        { show: 'tutu', e: 'serious' },
        { s: 'tutu', e: 'serious', t: '「就算下雨，我也會一直等到天晴。」' },
        { s: 'tutu', e: 'smile', t: '……怎麼樣，製作人？兔兔演得好嗎？' },
      ] },
    { id: 'end_variety', title: '國民妹妹', cg: 'cg_end_variety',
      check: s => s.top === 'charm' && s.charm >= 130,
      lines: [
        { bg: 'mall' },
        { t: '從廣告看板、電視節目到便利商店的聯名商品，到處都看得到兔兔的笑臉。' },
        { show: 'tutu', e: 'happy' },
        { s: 'tutu', e: 'happy', t: '製作人！便利商店出了兔兔的紅蘿蔔蛋糕！' },
        { s: 'tutu', e: 'smile', t: '大家一吃就會笑出來的話……兔兔的夢想，也算是實現了吧！' },
      ] },
    { id: 'end_rising', title: '正在升起的水色', cg: 'cg_end_rising',
      check: s => s.fans >= 5000,
      lines: [
        { bg: 'stage' },
        { t: '巨蛋沒有坐滿，但每一個座位上的人，都在大聲喊著兔兔的名字。' },
        { show: 'tutu', e: 'smile' },
        { s: 'tutu', e: 'smile', t: '還有好多空位呢。' },
        { s: 'tutu', e: 'serious', t: '明年，兔兔要讓它們全部變成水色。製作人，繼續陪兔兔走下去吧！' },
      ] },
    { id: 'end_underground', title: '小小舞台的光', cg: 'cg_end_underground',
      check: s => true,
      lines: [
        { bg: 'stage' },
        { t: '演唱會最終移到了小小的Live House。觀眾只有一百多人。' },
        { show: 'tutu', e: 'smile' },
        { s: 'tutu', e: 'smile', t: '一百個人……一年前，連一個人都沒有呢。' },
        { s: 'tutu', e: 'happy', t: '兔兔會繼續在這裡唱。直到有一天，這一百個人變成一百萬個人！' },
      ] },
  ],
};

if (typeof module !== 'undefined') module.exports = GAME_DATA;
