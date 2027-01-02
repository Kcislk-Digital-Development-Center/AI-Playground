/* 「給老師」面板與入口網站共用的教學卡 */
(window.PG_CARDS = window.PG_CARDS || {})['airdrop'] = {
  title: '斷橋之後',
  tagline: '橋斷了，部落用弓箭把線射到對岸。學生要在箭還沒落地以前，先說出它會掉在哪裡。',
  tool: 'Matter.js（物理引擎）',
  toolSays: 'Matter.js 每秒算 120 次重力和碰撞。箭的路徑、撞到大樹、藥箱在繩子下面怎麼晃，都是算出來的，換一個角度，落點就真的不一樣。山谷和人物是用 Three.js 做的 3D 場景。',
  subjects: ['理化', '數學'],
  grade: '國中八年級到高中',
  concept: '拋出去的東西同時做兩件事：往前一直等速，往上往下一直被重力拉。把兩個方向分開看，就能從前半段推出後半段。同一條溪後面還用到相似三角形和力的分解。',
  see: '兩支箭同時射，比比看',
  mechanic: '每一段都要先說出判斷，再看結果。先用一張 45 度的紙板量溪寬。箭飛到一半時間會停，學生把「下一次閃燈」的位置拖出來，看橘色（往前）和藍色（往上）兩排數字。起霧以後只看得到前半段，要報落點給對岸。大樹卡在半路，弓已經拉滿，只能換角度，紀錄表從 45 度對摺會看到 29 度和 61 度疊在一起。最後兩段是繩子：拉多緊才不會斷也不會碰水，以及藥箱為什麼會晃。結局以後可以兩支箭同時射，一次只差一個地方，先猜再看。',
  ask: [
    '霧遮住後半段的時候，你怎麼決定旗子要插在哪裡？請指出你用了前半段的哪些數字。',
    '29 度會撞到樹，為什麼換成 61 度還是落在同一塊帆布上？兩支箭哪裡不一樣？',
    '主繩明明只掛 60 公斤，為什麼拉得越平，兩邊反而要出越大的力？',
  ],
  check: '給學生一張沒看過的閃光照片，只露出前半段。懂的學生會先找出最高點，量它離起點多遠，再往後推一樣長，標出落點，也說得出為什麼水平每格一樣寬、垂直每格不一樣。只記得「45 度最遠」的學生，遇到有障礙物的題目會卡住。',
  remix: [
    { name: '體育課：傳球要丟多高', prompt: `請把這個資料夾裡的遊戲改成棒球版的文字，主題是「傳球要丟多高才到得了」。

先把 data.js 從頭到尾讀一遍，畫面上的字都在裡面。場景還是颱風後的山谷、斷橋和對岸，故事要說得通，例如：山上學校的棒球隊把發球機推到溪邊，隊友在對岸鋪帆布接球，球上綁著線。請替「為什麼要傳球過溪」想一個理由。

只改 data.js，其他檔案不要動。
1. title 的 intro、question、start、from，parts 六段的 name 和 sub，cast 三個人的名字。
2. guide、say、ask、big、tag、endings、sum、compare 裡提到箭和弓的句子，改成球和發球機。每一句的意思要留著，do 不超過 30 個字，why 不超過 90 個字。
3. 大括號的字，像 {a}、{x}、{t}，要原樣保留。ask 的 pick 順序、compare 的 a、b、ans 和所有數字都不要動。
4. real 整段重寫：哪些是設定、哪裡算得比較簡單。不要寫成真實的比賽紀錄，也不要寫投手板、壘包這類有固定規定的距離。

畫面上的東西還是弓和箭，請在最後提醒我，並說明如果要換成球，要改 製作來源/遊戲原始碼/airdrop/src/props.js 的哪兩個函式。

改完請用瀏覽器打開 index.html，從頭玩到結局，故意失敗幾次，再搜尋 data.js，列出還有哪幾行出現「箭」或「弓」。` },
    { name: '歷史課：尼加拉峽谷的風箏', prompt: `請把這個資料夾裡的遊戲改成 1848 年尼加拉峽谷架吊橋的故事，主題是「第一條線怎麼過峽谷」。

先查證再動手：放風箏的少年是誰、獎金多少、從哪一岸放、線斷過幾次、後來怎麼換成粗繩。可以從 discoverniagara.org 和 history.nebraska.gov 的文章開始查。各家記載不同的地方，請並列，不要自己挑一個當成事實。查到的每一條附來源網址。

只改 data.js，其他檔案不要動。
1. title、parts、cast、say、endings、real 換成這個故事。遊戲裡是用箭帶線，請寫成「如果當時改用弓箭來試」，不要讓學生以為史實就是射箭。
2. guide 只換稱呼，物理的說明留著。大括號的字和所有數字都不要動。
3. 不要編造真實人物說過的話。角色對話用虛構的工人來講。
4. 新字如果粗細不一樣，在 style.css 最上面把 --b 和 --t 裡的 Label、Title 拿掉，統一用微軟正黑體。

改完請從頭玩到結局，再分開列出哪些是史實（附網址）、哪些是虛構。` },
    { name: '數學課：二次函數的對稱軸', prompt: `請把這個資料夾裡的遊戲改成數學課用的版本，主題是「二次函數圖形的對稱軸和頂點」。故事和畫面都維持原樣，只換說明。

只改 data.js，其他檔案不要動。
1. guide 的 next、next2、pattern：引導學生列出每一格的高度差，發現「差的差」都是同一個數，這就是二次函數。
2. guide 的 call、half：改成找對稱軸。最高點在哪裡，對稱軸就在哪裡，落點和出發點離它一樣遠。
3. guide 的 pair、boxes：說明紀錄表也是一條左右對稱的曲線，對稱軸在 45 度。
4. ask 的 why2 換成一題跟對稱軸有關的選擇題，三個選項，正確答案放在第一個。
5. 飛行路線的對稱軸（最高點）和紀錄表的對稱軸（45 度）是兩張不同的圖，文字不要混在一起。
6. do 不超過 30 個字，why 不超過 90 個字。大括號的字和所有數字都不要動。

改完請單獨玩第二、三、四段，第三段故意報錯一次，確認文字和畫面講的是同一件事，再告訴我改了哪些欄位。` },
  ],
  facts: [
    { claim: '2026 年 7 月巴威颱風過後，苗栗南庄石壁橋受損，約一百位居民受困。部落沒有拋繩槍，族人用弓箭綁細線射到對岸，再把物資拉過來。受訪的居民說，只有弓箭射得到 30 公尺以上。', source: '公視新聞網，2026/7/13', url: 'https://news.pts.org.tw/article/817346' },
    { claim: '溪水暴漲、人過不去的時候，消防隊會用拋繩槍把繩索射到對岸。', source: '聯合新聞網，2026/5/15', url: 'https://udn.com/news/story/7320/9504803' },
    { claim: '高雄桃源的橋毀壞以後，也設過緊急流籠運送物資。', source: '公視新聞網', url: 'https://news.pts.org.tw/article/607138' },
    { claim: '1848 年尼加拉瀑布吊橋動工時，少年霍曼．沃爾什用風箏把第一條線帶過峽谷，再換成粗繩和鋼纜。', source: 'Discover Niagara', url: 'https://www.discoverniagara.org/homan-walsh-and-his-kite' },
    { claim: '拋體運動可以拆成水平等速和垂直加速兩個獨立的運動。伽利略在《兩種新科學》（1638）第四天的定理一，就用這個方法證明軌跡是半條拋物線。', source: '維吉尼亞大學，Two New Sciences 英譯', url: 'https://galileoandeinstein.phys.virginia.edu/tns244.htm' },
    { claim: '不計空氣阻力、落點等高時，45 度最遠；兩個相加等於 90 度的角度，落在同一個距離。', source: 'OpenStax，University Physics Volume 1，4.3 Projectile Motion', url: 'https://openstax.org/books/university-physics-volume-1/pages/4-3-projectile-motion' },
    { claim: '東西掛在繩子正中間，下垂越少，繩子受力越大。下垂量是跨距一成的時候，受力大約是東西重量的 2.5 倍。', source: 'Rigging Lab Academy', url: 'https://rigginglabacademy.com/ideal-sag-in-tensioned-track-systems-for-rope-rescue/' },
    { claim: '火星表面重力約 3.73 公尺／平方秒。', source: 'NASA，Mars Fact Sheet', url: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html' },
    { claim: '等時間間隔閃光、把一個動作拍成一串殘影的照片，艾傑頓（Harold Edgerton）1951 年就拿來拍高爾夫球彈跳，每秒閃 60 次。', source: 'Science Museum Group', url: 'https://collection.sciencemuseumgroup.org.uk/objects/co16859/forty-six-black-and-white-high-speed-photographs-by-harold-edgerton' },
  ],
  simplified: '人物、對話、溪寬、箭的速度（每秒 20 公尺）和腳架上限（250 公斤重）都是遊戲設定，新聞沒有寫射了幾次，也沒有寫怎麼換粗繩。主線不算空氣阻力和釣魚線的重量，真的箭會落得近一些；比較模式的空氣阻力是概算。繩子受力用「東西掛在正中間、繩子不計重量」的算法。換繩子那一段的拉力條是遊戲手感，不對應真實的公斤數。弓箭和拉緊的繩索都會傷人，請不要讓學生模仿。',
};
