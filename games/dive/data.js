// 《潛伴》教學內容。想改台詞、手勢意思、結尾對照，改這個檔就好。
// 規則：said 是「你想說的」，heard 是「他讀到的」，兩邊對不上就加 miss: true，結尾的潛水日誌會標出來。
window.DIVE_DATA = {
  place: '小琉球', maxDepth: 12, tellAir: 70, stopDepth: 5,

  // 誰在說話
  names: { buddy: '阿浪', captain: '船長' },

  // 畫面上的字：標題、按鈕、提示。大括號 {n}、{x} 這類會換成數字或文字，要留著
  ui: {
    lang: 'zh-Hant-TW', title: '潛伴', sub: '水面下不能說話，只剩手。', tagUp: '讚', tagDown: '？',
    cam: '用鏡頭玩', camSub: '你的手就是手勢', btn: '用按鈕玩', btnSub: '不需要鏡頭', toBtn: '改用按鈕', skip: '都會了，直接下水',
    priv: '鏡頭只用來看手的位置，影像在這台電腦裡即時辨識，不錄影、不存檔、不上傳，畫面上也不會出現你的臉。',
    camAsk: '瀏覽器會問能不能用鏡頭，請按「允許」。', camLoad: '正在準備手勢辨識…', handUp: '把手舉到鏡頭前', rock: '左右晃一晃',
    camError: { NotAllowedError: '沒有拿到鏡頭的權限。可以按網址列的鏡頭圖示重新允許，或直接用按鈕玩。', NotFoundError: '這台電腦找不到鏡頭。請用按鈕玩，內容一樣完整。', NotReadableError: '鏡頭正被別的程式使用。關掉視訊會議再試，或用按鈕玩。', other: '手勢辨識沒有啟動。請用按鈕玩，內容一樣完整。' },
    noGL: '這台電腦的瀏覽器沒有開啟 3D 繪圖（WebGL），看不到海底。請改用 Chrome 或 Edge，並在設定裡打開「使用圖形加速」。',
    depth: '深度 m', air: '殘壓', airUnit: 'bar', stop: '停 5 m',
    slate: '手寫板', close: '收起來', cards: '你要比的手勢', theirHand: '潛伴的手：{x}', sound: '聲音', again: '重新開始', teacher: '給老師', home: '回遊樂場', homeShort: '離開',
  },

  // 手勢。key 不要改；shape 是「長相」（給看不到畫面的人聽，不能寫出意思）；short 用在結尾日誌
  signs: {
    ok: { shape: '拇指和食指圈起來', short: 'OK' }, down: { shape: '拇指朝下', short: '下潛' }, up: { shape: '拇指朝上', short: '上升' }, stop: { shape: '手掌豎起來', short: '停' },
    prob: { shape: '手掌放平，左右晃', short: '有狀況' }, air: { shape: '握拳，靠向胸前', short: '空氣不多了' }, mine: { shape: '你們約定的手勢', short: '海龜' },
    wave: { shape: '舉高手掌揮動', short: '揮手' }, bigok: { shape: '手舉到頭頂，圍成一個大圈', short: '大 OK' }, side: { shape: '拇指朝旁邊', short: '往那邊' }, ear: { shape: '食指指著耳朵', short: '耳朵？' }, gaugeP: { shape: '食指指著殘壓表', short: '殘壓？' }, legP: { shape: '食指指著腳', short: '我的腳' }, point: { shape: '食指', short: '指' }, look: { shape: '兩根手指指著眼睛', short: '看' },
  },
  // 按鈕模式裡，可以拿來當「海龜」的幾個手勢（都還沒有人用）
  blanks: ['horns', 'shaka', 'three', 'two'],
  blankShape: { horns: '拇指、食指、小指伸直', shaka: '拇指和小指伸直', three: '食指、中指、無名指伸直', two: '食指和中指伸直' },

  brief: {
    captainHi: '今天海況很好！', open: '水下講不了話，只能靠手。下水前，我們先對一遍。',
    lessons: [ // 順序可以換
      ['ok', '這是 OK。我比給你，是在問：你還好嗎？沒事就比一樣的回我。'], ['down', '下潛。我們往下。'], ['up', '上升。我們往上。'], ['stop', '停。先別動。'], ['prob', '有狀況。手掌放平，左右晃。'], ['air', '空氣不多了。拳頭往胸前靠。'],
    ],
    mine: '海龜沒有全世界通用的手勢。我們自己訂一個，你來比。', taken: '這個已經是「{x}」了，會搞混。換一個。', takenOther: '別的', again: '你是說這個嗎？可以就比 OK，想換就比別的。', agreed: '好，這個就是海龜。全世界只有我們兩個懂。',
    plan: '殘壓剩 70，主動告訴我。回到 5 公尺，停一停再上去。', captain: '浮上來，把手舉到頭頂，圍一個大的 OK。小手勢我看不到！', ready: '他戴上面鏡，看著你。', go: '最後一句話說完了。接下來只剩手。',
  },

  // 手寫板（按 H 或右上角的板子可以翻）。這是下水前「說好」的意思
  slate: [['ok', '你還好嗎？／我很好'], ['down', '下潛'], ['up', '上升'], ['stop', '停'], ['prob', '有狀況'], ['air', '空氣不多了'], ['mine', '海龜（只有我們懂）']], slatePlan: ['殘壓剩 70 要說', '5 公尺停一停', '浮上水面：大的 OK'],

  // 沒有特別寫的情況，潛伴照水下的約定讀
  read: { ok: ['好', '他很好'], down: ['往下', '我們下潛'], up: ['讚', '我們上升'], stop: ['等一下', '停，先別動'], prob: ['怪怪的', '他有狀況'], air: ['（握拳）', '他空氣不多了'], mine: ['海龜！', '有海龜'], wave: ['嗨', '他在揮手？'], bigok: ['OK', '他很好'] },

  // 結尾日誌裡，潛伴那幾句沒辦法只寫手勢名稱的話
  hisWords: { ask: '你還好嗎？', better: '好一點了嗎？', thanks: '好了，謝謝', notGo: '好，不去' },

  events: {
    enter: { think: '他的拇指朝下。', up: { said: '讚，走吧！', heard: '先不要下去，回水面', miss: true, then: '他愣了一下，又浮回水面。' }, stop: { said: '等我一下', heard: '停，先別動' }, ok: { said: '好', heard: '他準備好了' }, down: { said: '走吧，下去', heard: '一起下潛' } },
    ear: {
      feel: '右耳越來越脹。', ask: '他回頭看你。', worse: '好痛。他以為你沒事。', rescue: '他看你縮著不動，自己停了下來。', guess: '他在猜。', pop: '啵。耳朵通了。', stillUp: '耳朵通了，可是他還在往上。', wrong: '不是這個。他再猜一次。', calm: '這次，是真的沒事。',
      ok: { said: '嗯嗯，還好啦', heard: '他沒事，繼續往下', miss: true }, prob: { said: '我不舒服', heard: '他有狀況。哪裡？' }, stop: { said: '先等一下', heard: '停，先別動' }, up: { said: '我想上去一點', heard: '我們上升' }, down: { said: '（撐一下）', heard: '繼續往下', miss: true },
      yes: { said: '對，就是耳朵', heard: '耳朵不舒服' }, no: { said: '不是這個', heard: '不是這裡' }, yesWrong: { said: '嗯嗯', heard: '是殘壓的問題', miss: true }, okPop: { said: '我好了', heard: '他沒事，可以往下' },
    },
    turtle: {
      see: '海龜！就在他背後，他沒看到。', miss: '他沒有回頭。海龜繞了一圈。', near: '他自己瞄到影子，轉過去了。', joy: '他也看到了！太讚了！', rising: '他怎麼開始往上？', far: '海龜越來越小。', okUp: '你比了 OK，他更確定要上去。', stopped: '他停下來，等你說清楚。', hold: '他在 5 公尺停住，看著你。', back: '牠還在。', hero: '',
      mine: { said: '有海龜！', heard: '有海龜' }, prob: { said: '欸欸，後面！', heard: '他有狀況', miss: true, then: '他游過來，檢查你的裝備。' }, up: { said: '太讚了！', heard: '我們上升', miss: true }, upFirst: { said: '讚！有海龜！', heard: '我們上升', miss: true }, ok: { said: '你看後面！', heard: '他很好', miss: true, then: '他也回你一個 OK。' }, okJoy: { said: '好美！', heard: '他很好，慢慢看' }, stopJoy: { said: '別動，慢慢看', heard: '停，先別動' }, okRise: { said: '（怎麼上去了？）', heard: '對，繼續上升', miss: true },
    },
    net: {
      see: '他停下來，手掌晃了晃。', gone: '他沒有跟上來。', clank: '叮、叮、叮。有人在敲氣瓶。', leg: '他指著自己的腳。', caught: '廢棄漁網纏住他的蛙鞋。', free: '解開了。', aha: '原來那不是「還好啦」。',
      ok: { said: '還好喔？那走吧', heard: '他知道了，可是沒過來', miss: true }, stop: { said: '你先別動', heard: '他停下來了' }, prob: { said: '怎麼了？', heard: '他也有狀況？' }, up: { said: '沒事的，加油！', heard: '我們上升', miss: true, then: '他往上一蹬，整個人被扯回去。' }, okGo: { said: '看到了，我來', heard: '他看懂了' },
    },
    current: {
      see: '他要往那邊去。', hint: '那邊的海鞭全倒向外海。', swept: '一轉過去，整個人被沖走。', safe: '躲到礁石後面，流才停。', saw: '他也看到了，點點頭。',
      ok: { said: '好啊', heard: '走，往那邊', miss: true }, stop: { said: '先別去，有流', heard: '停，先別動' }, prob: { said: '前面怪怪的', heard: '他覺得不對勁' },
    },
    air: {
      see: '下面有一大群魚。他想再往下。', hint: '下水前說好的，剩多少要告訴他？', deep: '越深，空氣用得越快。', heavy: '每一口都比剛才重。', alarm: '電腦錶一直叫。他抓過你的殘壓表一看。', share: '他把備用的呼吸器塞給你。', got: '他看了你的殘壓表。', thumb: '他的拇指朝上。', buddy: '他握著拳，往胸前靠。', knows: '他不知道你為什麼要上去，但他跟著你。',
      air: { said: '我剩不多了', heard: '他空氣不多了' }, up: { said: '該上去了', heard: '我們上升' }, down: { said: '好，下去看看', heard: '再往下', miss: true }, ok: { said: '好', heard: '他很好，再往下', miss: true }, prob: { said: '有點不對', heard: '他有狀況。哪裡？' }, okLow: { said: '（應該還夠）', heard: '他很好', miss: true }, okBuddy: { said: '收到', heard: '他知道了' }, upBuddy: { said: '那我們上去', heard: '我們上升' }, downBuddy: { said: '下去？', heard: '還要往下？', miss: true },
    },
    stop5: { see: '他豎起手掌。快到水面了。', pull: '他拉住你的手臂，搖頭，又比了一次。', rest: '在這裡多待一會，讓身體把多的氮氣排掉。', ok: { said: '好', heard: '他知道要停' }, stop: { said: '停在這裡', heard: '停在這裡' }, up: { said: '快到了，走吧！', heard: '不停，直接上去', miss: true } },
    boat: {
      hum: '水裡嗡嗡響，越來越大聲。', near: '螺旋槳從頭上切過去。', safe: '船從頭上開過去。他這才抬頭看。', quiet: '安靜了。', go: '他又比了一次。',
      up: { said: '好，上去', heard: '一起上升', miss: true }, ok: { said: '好', heard: '好，上去', miss: true }, upSafe: { said: '好，上去', heard: '一起上升' }, okSafe: { said: '好', heard: '好，上去' }, stop: { said: '先別動，上面有船', heard: '停，先別動' }, down: { said: '往下躲', heard: '往下' },
    },
    surface: {
      see: '船長在找你們。太遠，喊不到。', small: '他瞇著眼往前傾。看不清楚。', rescue: '他以為有人溺水，丟了救生圈過來。', shout: '船長大喊：「到底有沒有事！」', done: '他也回了一個大的 OK。',
      ok: { said: '我們沒事', heard: '（太小，看不清楚）', miss: true }, up: { said: '讚！', heard: '（太小，看不清楚）', miss: true }, wave: { said: '嗨，我們在這裡！', heard: '有人求救！', miss: true }, bigok: { said: '我們都平安', heard: '他們平安' },
    },
  },

  // 結尾的潛水日誌
  log: {
    title: '潛水日誌', line: '第 {n} 潛，{place}　最深 {d} 公尺　剩 {air} bar', you: '你比的', him: '他比的', read: '他讀到的', off: '兩邊對不上',
    said: '「{x}」', his: '他：{x}', metre: '{n} 公尺', photo: '你們停下來，牠就游過來了。', photoBack: '你們又下來找牠，牠還在。', photoAlt: '這趟潛水的照片', strip: '整趟潛水的手勢對話，由左到右', level: '水面高低', again: '再潛一次',
  },

  // 結尾：同一隻手，水面上下兩個意思
  compare: [
    { sign: 'up', land: '很讚', water: '我們上升' }, { sign: 'down', land: '不好、差評', water: '我們下潛' }, { sign: 'prob', land: '還好啦、馬馬虎虎', water: '有狀況' }, { sign: 'wave', land: '嗨、再見', water: '（在水面上）救命' }, { sign: 'ok', land: '好、沒問題', water: '你還好嗎？要回答' }, { sign: 'mine', land: '別人看不懂', water: '海龜，因為你們說好了' },
  ],
  // 結尾的「再比一次」：手勢不變，一次只換一個條件。三組，每組三種情形。
  // read 是對方讀到的意思，miss: true 表示跟你想說的對不上；why 是三種都看過以後的說明。id、place、sign、act 是給程式看的，不要改。
  again: {
    lead: '手勢沒有變，對方讀到的卻不一樣。換一個條件，再比一次看看。', open: '再比一次', back: '回到日誌', home: '回到開頭', guess: '先猜', guessed: '你猜', more: '再換另外兩種，看看他怎麼做。', last: '還有一種沒看過。', whyAsk: '為什麼會這樣？', read: '讀到：{x}',
    sets: [
      { id: 'place', name: '換地方', ask: '你想說「很讚」，拇指朝上。三個地方都這樣比，在哪裡比，對方連看都看不清楚？',
        rows: [
          { name: '在船上', place: 'deck', text: '他笑著比回來：「對啊，海況超好！」船上講得了話，讚就是讚。', read: '很讚' },
          { name: '在水裡', place: 'sea', text: '他點點頭，開始往上升。在水裡，拇指朝上早就說好是「上升」。', read: '我們上升', miss: true },
          { name: '在水面，離船很遠', place: 'top', text: '船長瞇起眼睛，往前傾。太遠了，他分不出你比的是什麼。', read: '看不清楚', miss: true },
        ],
        why: '手沒有變，變的是地方。在船上，讚就是讚；水裡不能說話，大家約好它是「上升」；離得太遠，小手勢等於沒有比。要傳話，先想對方在哪裡、看不看得到，還有那裡的約定是什麼。' },
      { id: 'before', name: '換他上一句', ask: '三次你都只回 OK。他先比了什麼，你的 OK 會把自己帶到更深的地方？',
        rows: [
          { name: '他先問「你還好嗎？」', sign: 'ok', text: '他放心了，拇指朝下，帶你往更深的地方去。', read: '他沒事，往下' },
          { name: '他先指耳朵', sign: 'ear', text: '他馬上帶你往上一點，讓耳朵的壓力退掉。', read: '對，就是耳朵' },
          { name: '他先指另一邊', sign: 'side', text: '他轉身往那邊游過去。你剛才等於答應了。', read: '好，往那邊' },
        ],
        why: '你比的 OK 一模一樣。他是接著自己剛才問的那一句在讀，所以讀出三種意思。回答以前，先弄清楚他在問什麼。有一點不確定，就別只回 OK。' },
      { id: 'deal', name: '換約定', ask: '海龜就在他背後。你比同一個手勢，哪一種情形，他會馬上回頭？',
        rows: [
          { name: '沒有先說好', act: 'none', text: '他看看左邊，看看右邊，聳聳肩。海龜從他背後游走了。', read: '看不懂', miss: true },
          { name: '下水前說好了', act: 'said', text: '他馬上回頭，看見了！轉回來，也比了一次你們的手勢。', read: '有海龜' },
          { name: '說好了，他正低著頭', act: 'away', text: '他在看自己的殘壓表，沒看到你的手。海龜又游走了。', read: '沒有看到', miss: true },
        ],
        why: '手勢自己沒有意思，是你們先說好，它才有。說好了，還要對方正在看。班上的暗號、群組裡的貼圖和縮寫也一樣：先說好，再確認他看到了。' },
    ],
  },
  end: { zero: '每一句，他都讀成你要的意思。', some: '有 {n} 句，他讀到的不是你想說的。', many: '有 {n} 句變了意思。', note: '這是遊戲，不是潛水教學。真的要潛水，請找合格教練受訓。這些是潛水員講好的操作手勢；臺灣手語是另一回事，它是有自己文法的完整語言。' },
};
