/* 「給老師」面板與入口網站共用的教學卡 */
(window.PG_CARDS = window.PG_CARDS || {})['airdrop'] = {
  title: '斷橋之後',
  tagline: '橋斷了。先猜它會落在哪裡，再放手。',
  tool: 'Matter.js（物理引擎）',
  toolSays: 'Matter.js 在瀏覽器裡算重力、碰撞和翻滾，每秒算 120 次。箱子的路徑是算出來的，換一個角度，落點就真的不一樣。',
  subjects: ['物理', '數學'],
  grade: '國中八年級到高中',
  concept: '拋出去的東西同時在做兩件事：水平方向一直等速，垂直方向一直被重力加速。角度、速度和落點高度，決定它落在哪裡。',
  see: '怎麼會落在那裡',
  mechanic: '得分看的是「猜得準不準」。每次發射前要先插旗，村民會到旗子底下張網。箱子飛過後留下等時間間隔的殘影，學生從殘影的兩個影子和自己累積的紀錄表找規律，最後一箱只剩紀錄表可以用。結局以後的「怎麼會落在那裡」讓兩箱同時飛，一次只換角度、力道或空氣，先猜再看。畫面下方的長方形，寬是橫向速度，高是在空中的時間，面積就是飛了多遠。',
  ask: [
    '霧遮住後半段的時候，你怎麼知道旗子要插在哪裡？請指出你用了哪一個影子。',
    '29 度會撞到檜木，為什麼換成 61 度就送得到？紀錄表對摺以後，你看到什麼？',
    '送藥那一關，為什麼不能只把力道調小？你最後選的角度，跟第二箱有什麼關係？',
  ],
  check: '給學生一張沒看過的閃頻照片，只露出前半段。真的懂的學生會先量水平的間隔，數出上升用了幾格，再往後推同樣的格數，標出落點，並說得出為什麼水平間隔一樣、垂直間隔不一樣。只記得「45 度最遠」的學生，遇到落點比較高的題目就會答錯。',
  remix: [
    { name: '體育課：傳球要丟多高', prompt: `請把這個資料夾裡的物理遊戲改成棒球版，主題是「傳球要丟多高才到得了」。

先讀 data.js 最上面的說明，裡面寫了畫面上有什麼。畫面仍然是雨後的山谷、斷橋和對岸的村子，故事要說得通：山上學校的棒球隊把發球機推到溪邊，隊友在對岸張網接球；每接到一球，村子就多亮幾盞燈，請替這件事想一個理由。

可以改兩個檔案，其他都不要動。

一、data.js 的文字
1. title（最多六個字）、seal（兩個字）、picture、intro（三句，每句不超過 20 個字）、free、ends 三個結局的 title 和 text、formula。
2. talk 整塊、fails 整塊，每一句都要換成棒球的說法。why 整塊是結局以後的比較，把「箱」換成「球」，句子其他部分不變。why 裡的 shots、ok、more 和數字不要動，pick 的順序也不要換。
3. levels 每一關的 name、goods、say、sub、hints、win、next；第二項另外有 freeze、freezeSub，最後一項另外有 finale。name 用「第一球」「第二球」這類。
4. breaks 改成 false，cross 和 engine 也改成 false，球不會散出木片，也不需要十字和發電機。
5. 不要動 runs、planets，也不要動 levels 裡的 site、angle、start、speed、goal、half、height、limit、fog、once、test、dusk、rain。大括號的字，像 {goal}、{a}、{x}，要原樣保留。關卡不要增減。

二、actors.js 的 crate()
把箱子畫成棒球，只改這個函式裡面的畫法。大小、參數和 ghost（殘影）的分支都要留著。

遊戲裡的距離是 28 到 41 公尺，不要寫成投手板、壘包這類有固定規定的距離，也不要寫成真實的比賽紀錄。標題字型只收了原本用到的字，沒收的字會自動換成電腦裡的字型，不用處理。「給老師」面板的內容在 teacher.js，這次不用改。

改完請用瀏覽器打開 index.html，從頭玩到結局，中間每一種失敗都故意試一次。再搜尋 data.js（註解不算），確認沒有剩下「箱」「村民」「藥」「檜木」「瓶子」「發電機」。最後告訴我改了哪些欄位，主控台有沒有錯誤。` },
    { name: '歷史課：城牆外的投石機', prompt: `請把這個資料夾裡的物理遊戲改成投石機版，主題是「工匠怎麼用試射紀錄找出射程」。

先讀 data.js 最上面的說明，裡面寫了畫面上有什麼。畫面仍然是山谷、斷橋、箱子和對岸亮燈的村子，故事要說得通：一座虛構的小鎮被切斷了補給，工匠用投石機把物資拋過去。

只改 data.js，其他檔案不要動。
1. title（最多六個字）、seal（兩個字）、picture、intro（三句，每句不超過 20 個字）、free、ends 三個結局的 title 和 text。
2. talk 整塊、fails 整塊，改成工匠的口吻，句子要短。why 整塊是結局以後的比較，也可以改口吻，但 shots、ok、more 和數字不要動，pick 的順序也不要換。
3. levels 每一關的 name、goods、say、sub、hints、win、next；第二項另外有 freeze、freezeSub，最後一項另外有 finale。goods 換成當時會有的東西，不要出現電池、罐頭、發電機。
4. 藥品可以留著，不想要十字就把 cross 改成 false；engine 改成 false。
5. formula 改成一句話，說明工匠的紀錄和今天的公式指向同一條曲線。
6. 不要動 runs、planets，也不要動 levels 裡的 site、angle、start、speed、goal、half、height、limit、fog、once、test、dusk、rain。大括號的字要原樣保留。關卡不要增減。

不要用真實戰役的名字，也不要寫沒有查證過的史實。標題字型只收了原本用到的字，沒收的字會自動換成電腦裡的字型，不用處理。「給老師」面板的內容在 teacher.js，這次不用改。

改完請從頭玩到結局，中間每一種失敗都故意試一次，看文字通不通順。再搜尋 data.js（註解不算），確認沒有剩下「電池」「罐頭」「檜木」「發電機」「上嵐村」。最後列出：哪些是史實（附來源網址）、哪些是虛構。` },
    { name: '數學課：二次函數的頂點', prompt: `請把這個資料夾裡的物理遊戲改成數學課用的版本，主題是「二次函數圖形的對稱軸與頂點」。

只改 data.js，其他檔案不要動。故事和畫面都維持原樣，還是山谷、箱子和村子，只換掉下面這幾句，讓學生注意到對稱。
1. levels[1]（第一箱）的 freeze、freezeSub、hints：引導學生找對稱軸。前半段走了幾格，後半段就再走幾格。
2. levels[3]（第三箱）的 hints、win：引導學生從「一樣高的兩個點」推出中間那條對稱軸在 45 度。
3. fails 的 miss 和 river：保留原本的意思，各加一句短的提醒，請學生回頭看殘影的最高點在哪裡。fails 其他幾句不用改。
4. formula 改成「頂點在正中間，兩邊對稱」這個意思的一句話。
5. 其他文字、所有數值和大括號的字都不要動。

注意：第三箱的對稱軸在「角度」的圖上（45 度），第一箱的對稱軸在「飛行路線」上（最高點），是兩張不同的圖，文字不要混在一起。

改完請玩到第三箱過關，中間故意失敗兩次，確認紀錄表對摺的時候，文字和畫面講的是同一件事，再告訴我改了哪些欄位。` },
  ],
  facts: [
    { claim: '拋體運動可以拆成水平等速和垂直加速兩個獨立的運動。伽利略在《兩種新科學》（1638）第四天的定理一，就用這個方法證明軌跡是半條拋物線。', source: '維吉尼亞大學，Two New Sciences 英譯', url: 'https://galileoandeinstein.phys.virginia.edu/tns244.htm' },
    { claim: '不計空氣阻力、落點等高時，45 度最遠；兩個相加等於 90 度的角度，落在同一個距離。有空氣阻力時，最遠的角度會比 45 度小一些。', source: 'OpenStax，University Physics Volume 1，4.3 Projectile Motion', url: 'https://openstax.org/books/university-physics-volume-1/pages/4-3-projectile-motion' },
    { claim: '月球表面重力 1.62、地球 9.80（公尺／平方秒）。', source: 'NASA，Moon Fact Sheet', url: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html' },
    { claim: '火星表面重力約 3.73 公尺／平方秒，地表空氣密度約 0.016 公斤／立方公尺，大約是地球的百分之一多。', source: 'NASA，Mars Fact Sheet', url: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html' },
    { claim: '真的有人這樣送：2026 年 7 月苗栗南庄石壁橋受損，部落沒有拋繩槍，青年用傳統弓箭綁細線射到對岸，再把物資拉過去。受訪的人說，只有弓箭射得到 30 公尺以上。', source: '公視新聞網，2026/7/13', url: 'https://news.pts.org.tw/article/817346' },
    { claim: '溪水暴漲、人過不去的時候，消防隊會用拋繩槍把繩索射到對岸。', source: '聯合新聞網，2026/5/15', url: 'https://udn.com/news/story/7320/9504803' },
    { claim: '山區部落對外交通中斷時，會用直升機空投物資。', source: '公視新聞網，2024/11/3', url: 'https://news.pts.org.tw/article/722471' },
    { claim: '也有地方規劃架設流籠運補。', source: '公視新聞網，2021/8/16', url: 'https://news.pts.org.tw/article/540293' },
    { claim: '等時間間隔閃光、把一個動作拍成一串殘影的照片，不是遊戲發明的。艾傑頓（Harold Edgerton）1951 年拍高爾夫球彈跳，用的是每秒 60 次的閃光。', source: 'Science Museum Group', url: 'https://collection.sciencemuseumgroup.org.uk/objects/co16859/forty-six-black-and-white-high-speed-photographs-by-harold-edgerton' },
  ],
  simplified: '上嵐村、嵐溪和整段故事都是虛構的，沒有對應任何一場真實災害。拋投器是為了遊戲設計的機器：真的要把 40 公斤的箱子用每秒 20 公尺拋出去非常危險，現實中會先射一條細繩，或用流籠、直升機。主線沒有計算空氣阻力，自由試射場可以打開（邊長 0.9 公尺的箱子、阻力係數 1.05，是概算）。結局以後「把空氣放回來」用的是同一組概算，所以近了幾公尺只能當成示意。飛行時把箱子當成一個圓點判定落地，碰到地面才開始翻滾。',
};
