// ─────────────────────────────────────────────────────────────
// 《木馬進城之前》的全部內容。老師想改的字都在這個檔案，改完存檔、重新整理網頁就會生效。
//   story  ：故事本文，用 Ink 寫成。=== 名稱 === 是一段，+ 和 * 是選項，# 是給畫面的指示。
//   cast   ：人名。story 和 council 裡的 who 寫代號，畫面上顯示這裡的名字。
//   cards  ：線索。src 是真正的來源：see 親眼／hear 聽說／guess 推測。
//   council：天黑以後在城門口議事，每個人說的話，以及那句話真正的來源。
//   endings：每個結局的名字與說明。
//   compare：結局後的「再問一次」。同一件事一次只換一個條件，看願意相信的人差多少。
//   title、ui、lines、tips、chat：封面、按鈕、提示、紀錄頁和路人的話。
// 畫面上和故事有關的字全部在這裡，不必改別的檔案。
// { } 裡的英文是程式會填進去的東西（例如 {who} 是說話的人），位置可以搬，名稱不要改。
// ─────────────────────────────────────────────────────────────
window.TROY = {
  title: { // 封面。name 會出現在瀏覽器分頁，big 是封面兩行大字
    name: '木馬進城之前', big: ['木馬', '進城之前'],
    intro: ['希臘人攻打特洛伊十年，今天早上全部不見了，', '只在沙灘上留下一匹比城門還高的木馬。', '你是特洛伊的守城官。國王問你：'], question: '城門能不能開？', start: '開始調查',
    from: '改編自特洛伊木馬的傳說，出自維吉爾《埃涅阿斯紀》第二卷。',
  },
  slots: ['清晨', '上午', '午後', '黃昏'],
  cast: {
    king: '國王普里阿摩斯', patrol: '巡邏兵', sinon: '西農', lao: '祭司拉奧孔', son: '拉奧孔的小兒子', cas: '公主卡珊卓', look: '守夜的老兵',
    old: '老婦人', boy: '小男孩', fisher: '漁夫', woman: '婦人', man: '年輕人', elder: '老爺爺', crowd: '群眾', me: '你',
  },
  seals: { // 三枚印
    see: { name: '親眼', short: '親', full: '我自己看到、聽到的', say: '我親自查過，' },
    hear: { name: '聽說', short: '聽', full: '別人告訴我的', say: '有人告訴我，' },
    guess: { name: '推測', short: '推', full: '我自己想的', say: '我猜，' },
  },
  places: { // 地圖上的六個地方
    horse: { name: '木馬', note: '在沙灘上' }, sinon: { name: '被抓的希臘人', note: '在路邊的木樁旁' }, camp: { name: '希臘人的營地', note: '在南邊海灘' },
    cape: { name: '海岬', note: '看得到對面的島' }, temple: { name: '海邊祭壇', note: '祭司拉奧孔在那裡' }, palace: { name: '小神殿', note: '公主卡珊卓在那裡' },
  },

  story: String.raw`
VAR slot = 0        // 0 清晨、1 上午、2 午後、3 黃昏
VAR kept = false    // 早上有沒有先關城門
VAR threw = false   // 拉奧孔有沒有在你面前擲矛
VAR saw = ""        // 打量西農的時候看了哪裡
VAR ending = ""

-> opening

=== opening ===
# shot: sea # sound: sea # music: lyre
希臘人攻打特洛伊，一打就是十年。他們的船一直停在這片海灣，沒有離開過。
# shot: empty # sfx: bell
今天清晨，船全部不見了，營地也是空的。沙灘上多了一匹木馬。
# shot: king # who: king
「我有好幾個兒子死在那片沙灘上。守城官，你說他們真的走了嗎？城門能不能開？」
* [「給我一天，天黑以前我去查清楚。」]
  # who: king
  「去吧。太陽下山以後，大家在這裡決定。」
* [「先關城門，誰都不准靠近木馬。」]
  ~ kept = true
  # shot: shut # sfx: stone # trust: -1
  城門關上了，沒有人會去踩沙灘。可是大家等這天等了十年，已經有人在門後面罵你。
- # shot: patrol # who: patrol # card: patrol
「長官！我剛才從木馬旁邊走過，裡面鏘的一聲，好像盾牌碰到盾牌。我不敢停下來聽。」
-> hub

=== hub ===
{slot > 3: -> dusk}
# map
+ [horse] -> horse
+ [sinon] -> sinon
+ [camp] -> camp
+ [cape] -> cape
+ [temple] -> temple
+ [palace] -> palace

=== back ===
~ slot = slot + 1
-> hub

=== horse ===
# shot: horse # sound: sea
{slot == 0 or kept: 沙灘上沒有別人。木馬比城門還高，影子整片蓋過來。|消息傳開了。有人替木馬掛花環，有人把小孩扛在肩膀上看，沙地早就踩亂了。}
+ [鑽到馬腹底下，看看木板 # at: belly]
  {slot < 3: -> under|-> feel}
+ [蹲下來，看木馬旁邊的沙地 # at: sand]
  {slot == 0 or (kept and slot < 3): -> prints|-> trampled}
+ {slot == 0 or kept} [把耳朵貼在馬腿上聽 # at: leg]
  -> clank
+ [先去別的地方 # free]
  -> hub
= under
# do: seam # card: seam
木板中間有一條直直的縫，顏色比旁邊新。手指摸過去黏黏的，是還沒乾的油。
-> back
= feel
# do: feel # card: feel
天色太暗，什麼都看不到。你摸到一條很直的縫，心裡想，這應該是一扇門。
-> back
= prints
# do: track # card: prints
腳印走到輪子旁邊就沒了。你繞著木馬走一圈，找不到走回去的腳印。
-> back
= trampled
# shot: boy # who: boy # card: printsHear
「早上有腳印喔，好多個！走到馬下面就不見了。後來大家都跑來看，就踩掉了。」
-> back
= clank
# do: listen # card: clank
你憋住氣，等了好久。鏘。很小聲，可是真的有。
-> back

=== sinon ===
# shot: sinon # sound: crowd
{slot < 2: 士兵抓到一個沒上船的希臘人，叫西農。他雙手被綁著，一直發抖。|西農的繩子已經解開，身上披著別人送的披風，一群人圍著聽他說話。}
+ [「這匹馬是做什麼用的？」 # at: sinon]
  # shot: sinonface # who: sinon # card: sinonword
  「是送給女神雅典娜的。先知說要做得比城門還高，就怕你們搬進去。搬進去，女神就改保佑你們了。」
  -> back
+ [「你昨晚躲在哪裡？」 # at: sinon]
  # shot: sinonface # who: sinon
  「他們想殺我祭神。我掙脫繩子逃走，在沼澤的爛泥裡趴了一整夜。」
  # do: inspect
  ……
  {saw == "eyes": -> eyes}
  {slot < 2: -> ankles|-> washed}
+ [先去別的地方 # free]
  -> hub
= ankles
# card: ankles
他說在爛泥裡趴了一整夜。可是他的腳踝很乾淨，一點泥都沒有。
-> back
= washed
# card: liar
你來晚了。居民替他洗過腳，原本有沒有泥，現在看不出來。你越想越覺得他在騙人。
-> back
= eyes
# card: liar
他說話的時候，眼睛一直往木馬那邊飄。你心裡想，這個人在騙我。
-> back

=== camp ===
# shot: camp # sound: wind
{slot < 2: 帳篷還在，人都不見了。營火只剩一堆灰，旁邊排著好幾個水甕。|城裡的人來搬東西，帳篷拆了一半，水甕也倒空了好幾個。}
+ [伸手摸摸營火的灰 # at: pit]
  {slot < 2: -> hot|-> cold}
+ {slot < 2} [推推看那些水甕 # at: jars]
  -> water
+ {slot >= 2} [問搬水甕的老婦人 # at: old]
  -> looted
+ [先去別的地方 # free]
  -> hub
= hot
# do: dig # card: hot
上面一層是冷的，撥開以後，底下還燙手。
-> back
= cold
# do: dig # card: cold
從上面到底下全都涼了。是昨晚熄的，還是前幾天就熄了？你摸不出來。
-> back
= water
# do: jars # card: water
推倒一個，水流了滿地。再推一個，也是滿的。要坐船渡海的人，怎麼沒把水帶走？
-> back
= looted
# shot: old # who: old # card: waterHear
「這個我搬的，重死了！剛找到的時候水裝得滿滿的，我先倒掉才抬得動。」
-> back

=== cape ===
# shot: cape # sound: sea
{slot == 0: 海上起了大霧，對面的忒涅多斯島只剩一團灰影。}
{slot == 1 or slot == 2: 太陽照在海上，亮得眼睛張不開。對面那座島叫忒涅多斯。}
{slot == 3: 太陽正好落到忒涅多斯島後面。}
-> again
= again
+ {slot > 0 or not fog} [用手遮住光，看對面的島 # at: isle]
  {slot == 0: -> fog}
  {slot < 3: -> specks|-> masts}
+ [問守夜的老兵，昨晚看到什麼 # at: look]
  -> lookout
+ {slot < 3} [坐下來等太陽下山 # at: sit]
  -> sunset
+ [先去別的地方 # free]
  -> hub
= fog
# do: look
霧太濃了，連島的邊都看不清楚。
# shot: look # who: look
「早上都這樣。等太陽下山，整座島會變成黑的，旁邊有什麼都看得到。」
-> again
= specks
# do: look
島旁邊有幾個黑點。是礁石，還是船？你看了很久，還是分不出來。
+ [記下來：島旁邊有船]
  # card: specks
  你把那幾個黑點記成了船。
  -> back
+ [看不清楚，先不要寫 # free]
  -> again
= sunset
~ slot = 3
# do: sunset
你在石頭上一直坐到傍晚。太陽落到島後面，海面總算不刺眼了。
-> masts
= masts
# do: count # card: masts
整座島變成黑的，後面露出一根一根船桅。你數了兩次，都是九根。
-> back
= lookout
# shot: look # who: look # card: lookout
「半夜的時候，島後面有火光，亮了三下就沒了。我那時候有點睏，可是沒有看錯。」
-> back

=== temple ===
# shot: altar # sound: fire
祭司拉奧孔在準備祭品，兩個兒子在旁邊幫忙。他每隔一下就抬頭看那匹木馬。
# who: lao
「希臘人來打仗，我怕。希臘人送禮，我更怕。」
+ [「你說木馬有問題，證明給我看。」 # at: lao]
  ~ threw = true
  # do: spear # card: echo
  馬腿是實心的，咚一聲就停了。矛插進馬腹，裡面嗡嗡響了好久。旁邊有人罵他對神不敬。
  -> back
+ [「昨天半夜，你們有誰醒著？」 # at: son]
  # shot: son # who: son # card: ladder
  「我。我睡不著，看到有人扛著梯子，往大馬那邊走。」
  -> back
+ [先去別的地方 # free]
  -> hub

=== palace ===
# shot: shrine # sound: wind
公主卡珊卓坐在神殿的臺階上。守衛對你搖搖頭，意思是別理她。
+ [「我聽你說。你看見了什麼？」 # at: cas]
  # shot: cas # who: cas # card: oracle
  「馬肚子裡有人。今天晚上，城會燒起來。你可以笑了，大家聽到這裡都會笑。」
  -> back
+ [「你是親眼看到，還是夢到的？」 # at: cas]
  # shot: cas # who: cas
  「夢到的。你是第一個問我這個的人。想親眼看，就等太陽下山，去海岬看那座島的後面。」
  # card: tremble
  她說完以後，手還在抖。你覺得她沒有騙人。
  -> back
+ [先去別的地方 # free]
  -> hub

=== dusk ===
# shot: council # night # sound: fire # music: war # sfx: gong
天黑了。全城的人舉著火把，擠到城門口。
# who: king
「守城官，把你查到的說給大家聽。聽完，我們就決定。」
# council
……
{ending:
- "legend": -> legend
- "unbelieved": -> unbelieved
- "year11": -> year11
- "opened": -> opened
- "cliff": -> cliff
- "trap": -> trap
- else: -> prisoner
}

=== legend ===
# shot: e_pull # sound: crowd # music: bright
城門不夠高，大家就動手拆牆。小孩搶著去摸拖木馬的繩子。
# shot: e_stuck
木馬在門口卡住四次，裡面鏘鏘響了四次。沒有人停下來聽。
# shot: e_night # sound: night # music: tense
半夜，馬腹打開了。希臘士兵沿著繩子爬下來，走去開城門。
# shot: e_fleet # sound: fire # music: war
島後面的船全部開了回來。天還沒亮，特洛伊已經燒起來了。
-> END

=== unbelieved ===
# shot: e_pull # sound: crowd # music: sad
你說不能開。大家聽完，還是動手拆牆，把木馬拖了進去。
# shot: e_cas # who: cas
「講完了？我講了好幾年，他們每次也是這樣聽的。」
# shot: e_night # sound: night # music: tense
半夜，馬腹打開了。你聽到喊聲跑出去，城門早就被人打開了。
-> END

=== year11 ===
# shot: e_dawn # day # sound: sea # music: mystery
城門關了一整夜。天亮時，馬腹開著，裡面沒有人了。
# shot: e_steps
沙灘上多了一排腳印，一直走到海邊。裡面躲過幾個人、船在哪裡接他們，你都沒查到。
# shot: e_wall
城還在。過了三天，希臘人的船又停回海灣，戰爭進入第十一年。
-> END

=== opened ===
# shot: e_axe # sound: fire # music: tense
銅斧砍下去，木板裂了。
# shot: e_open # sfx: metal
火把往裡面一照，一排頭盔擠在一起，有人還舉著盾牌擋住臉。
# shot: e_quiet # music: calm
剛才喊著要開門的人都不說話了。漁夫看了看手上的花環，把它放到地上。
-> END

=== cliff ===
# shot: e_push # sound: crowd # music: tense
幾十個人推著木馬，花了大半夜才推上海岬。
# shot: e_fall # sound: sea
它翻過懸崖，摔在礁石上。盾牌、頭盔和木板散了一地。
# shot: e_rocks # music: sad
裡面真的有人。你想問船隊躲在哪裡，可是已經沒有人能回答了。
-> END

=== trap ===
# shot: e_court # sound: crowd # music: bright
你照樣打開城門，把木馬拉進廣場。大家唱歌、喝酒，再假裝睡著。
# shot: e_ring # sound: night # music: tense
半夜，馬腹打開了。他們爬下來才發現，四周都是長矛。
# shot: e_beacon # sound: fire # music: war
你在海岬點起火。島後面的船以為是信號，一艘接一艘靠岸，岸上的人已經等了一整夜。
-> END

=== prisoner ===
# shot: e_cell # sound: crowd # music: sad
「他說親眼看到，結果都是聽來的。」沒有人想再聽你說話，士兵把你關進牢房。
# shot: e_window
木馬從窗外經過，裡面鏘的一聲。你大喊，沒有人回頭。
-> END
`,

  // 線索。fact 是寫在陶片上的字（不寫來源，讓學生自己判斷）；src 真正的來源；lean 1＝支持小心、-1＝支持開門；
  // topic 和哪個話題有關：belly 馬腹、fleet 船隊、sinon 西農；from 紀錄頁說明；bust 蓋錯印時被誰拆穿、怎麼說
  cards: {
    patrol: { fact: '木馬裡有金屬碰撞聲', src: 'hear', lean: 1, topic: 'belly', from: '巡邏兵告訴你的，你自己沒有聽到。', bust: '「你親耳聽到的？早上從木馬旁邊走過去的，不是那個巡邏兵嗎？」' },
    clank: { fact: '木馬裡有金屬碰撞聲', src: 'see', lean: 1, topic: 'belly', from: '你把耳朵貼在馬腿上，自己聽到的。' },
    seam: { fact: '馬腹有一道新接縫，油還沒乾', src: 'see', lean: 1, topic: 'belly', from: '你鑽到馬腹底下，自己看到、摸到的。' },
    feel: { fact: '馬腹上有一扇門', src: 'guess', lean: 1, topic: 'belly', from: '你摸到的是一條縫。「是一扇門」是你自己想的。', bust: '「你看到門了？那扇門多大？門閂在哪一邊？」你答不出來。' },
    prints: { fact: '腳印走到木馬旁邊就不見了', src: 'see', lean: 1, topic: 'belly', from: '沙地還沒被踩亂，你一路跟著走到輪子旁邊。' },
    printsHear: { fact: '腳印走到木馬旁邊就不見了', src: 'hear', lean: 1, topic: 'belly', from: '小男孩告訴你的。你到的時候，沙地已經踩亂了。', bust: '「沙灘早就踩爛了，你去哪裡看腳印？」' },
    sinonword: { fact: '木馬是獻給雅典娜的禮物', src: 'hear', lean: -1, topic: 'sinon', from: '西農說的，沒有第二個人能證明。', bust: '拉奧孔搖頭：「這是西農說的吧。你什麼時候見過女神？」' },
    ankles: { fact: '西農的腳踝沒有一點泥', src: 'see', lean: 1, topic: 'sinon', from: '他說躲在爛泥裡，你低頭一看，腳是乾淨的。' },
    liar: { fact: '西農在說謊', src: 'guess', lean: 1, topic: 'sinon', from: '你覺得他怪怪的，可是「他在說謊」是你自己的判斷。', bust: '「我說謊？你看到什麼了？拿出來給大家看啊！」你拿不出來。' },
    hot: { fact: '營火的灰底下還燙手', src: 'see', lean: 1, topic: 'fleet', from: '你自己把手伸進去摸的。' },
    cold: { fact: '營火的灰已經涼透了', src: 'see', lean: -1, topic: 'fleet', from: '你真的摸到了。只是到了下午，再熱的灰也會涼，看不出他們什麼時候走的。' },
    water: { fact: '希臘人留下一整排裝滿水的甕', src: 'see', lean: 1, topic: 'fleet', from: '你一個一個推倒，自己看到的。' },
    waterHear: { fact: '希臘人留下的水甕是滿的', src: 'hear', lean: 1, topic: 'fleet', from: '老婦人告訴你的。你看到時，水已經倒掉了。', bust: '老婦人先開口了：「甕是我倒的耶，你來的時候早就空了，你看到什麼？」' },
    specks: { fact: '忒涅多斯島旁邊有船', src: 'guess', lean: 1, topic: 'fleet', from: '你看到的是黑點。「那是船」是你自己想的。', bust: '「你看清楚了？幾艘？什麼顏色的帆？」你只想得起幾個刺眼的黑點。' },
    masts: { fact: '忒涅多斯島後面有九根船桅', src: 'see', lean: 1, topic: 'fleet', from: '太陽下山的時候，你自己一根一根數的。' },
    lookout: { fact: '昨天半夜，島後面有火光', src: 'hear', lean: 1, topic: 'fleet', from: '守夜的老兵告訴你的。', bust: '「昨晚你不是在睡覺嗎？守夜的又不是你！」' },
    echo: { fact: '長矛插進馬腹，裡面嗡嗡響', src: 'see', lean: 1, topic: 'belly', from: '拉奧孔擲矛的時候，你就站在旁邊聽。' },
    ladder: { fact: '昨夜有人扛梯子走向木馬', src: 'hear', lean: 1, topic: 'belly', from: '拉奧孔的小兒子告訴你的。', bust: '「你看到的？那孩子剛剛才跟大家講過，是他半夜睡不著看到的。」' },
    oracle: { fact: '馬腹裡有人，今晚城會燒起來', src: 'hear', lean: 1, topic: 'belly', weak: 1, from: '卡珊卓告訴你的。她說的全都是真的，可是她拿不出證據。', bust: '「今天晚上都還沒過完，你怎麼親眼看到？又是那個公主說的吧！」' },
    tremble: { fact: '卡珊卓沒有說謊', src: 'guess', lean: 1, topic: 'belly', weak: 1, from: '你看到的是她的手在抖，「她沒有說謊」是你的感覺。', bust: '「手會抖就是說真話？西農也在抖啊！」' },
  },

  // 議事：每一輪從 variants 挑一句。src 是那句話真正的來源；yes 蓋對印時他的反應；no 蓋錯時他的反應；
  // crit 是能當場問倒他（或替他撐腰）的線索；reply 是那時候說的話。side -1 主張開門、1 主張小心。
  council: [
    { id: 'crowd', topic: 'fleet', side: -1, variants: [
      { who: 'fisher', say: '「我天一亮就划船出去看過，海灣裡一艘船都沒有！」', src: 'see', yes: '「對，我自己看的。不過島的後面……我沒有繞過去。」', no: '「我人就在船上，用這雙眼睛看的！你憑什麼說不是？」', crit: ['masts'], reply: '「島後面有船？那裡我真的沒去。」' },
      { who: 'woman', say: '「希臘人昨晚就全部開船回家了，大家都這樣講！」', src: 'hear', yes: '「嗯……隔壁跟我說的。她好像也是聽別人說的。」', no: '「大家都在講，你沒聽到嗎？」', crit: ['masts', 'water'], reply: '「那最早說他們回家的，到底是誰？」' },
      { who: 'man', say: '「打了十年，他們一定是撐不下去，認輸回家了！」', src: 'guess', yes: '「沒有人跟我說。我是想，換成我也會回家。」', no: '「哪需要誰告訴我，用想的就知道了啊！」', crit: ['masts', 'water', 'hot'], reply: '「所以……他們沒有走遠？」' },
    ] },
    { id: 'sinon', topic: 'sinon', side: -1, variants: [
      { who: 'sinon', if: 'ankles', say: '「我不肯當祭品，在爛泥裡趴了一整夜。我比你們更恨希臘人，騙你們做什麼？」', src: 'see', yes: '「對，這是我自己碰到的事，沒有別人在場。」', no: '「躲在爛泥裡的是我，不是別人！」', crit: ['ankles'], reply: '「我……我後來洗過腳。」國王看著他：「你一直被綁著，怎麼洗？」' },
      { who: 'sinon', say: '「先知卡爾卡斯說，這匹馬是獻給雅典娜的。搬進城，女神就會保佑你們！」', src: 'hear', yes: '「是先知說的，我只是照著講。他人不在這裡，你們問不到。」', no: '「我說了是先知講的，你有沒有在聽？」', crit: ['seam', 'prints', 'clank'], reply: '「他們在馬肚子裡放了什麼，我、我不知道。」' },
    ] },
    { id: 'lao', topic: 'belly', side: 1, variants: [
      { who: 'lao', if: 'threw', say: '「我的矛插進馬腹，裡面嗡嗡響了好久，在場的人都聽到了！」', src: 'see', yes: '「矛是我丟的，聲音是我聽到的。」', no: '「我親手丟的矛，還需要別人告訴我？」', crit: ['seam', 'prints', 'clank'], reply: '「聽到沒有？不是只有我這樣說！」' },
      { who: 'lao', say: '「希臘人來打仗，我怕。希臘人送禮，我更怕。馬肚子裡一定藏了人！」', src: 'guess', yes: '「……我是沒看過裡面。那你們有誰看過？」', no: '「不用誰告訴我，也不用看，我就是知道！」', crit: ['seam', 'prints', 'clank'], reply: '「聽到沒有？守城官是真的去查過！」' },
    ] },
    { id: 'omen', topic: 'any', side: -1, snakes: true, variants: [ // snakes：要不要出現兩條大蛇，故事裡沒有蛇就改成 false
      { who: 'crowd', say: '「大家都看到了，神在懲罰他！木馬是神聖的，快開門！」', src: 'guess', yes: '「我們看到的是蛇。神在懲罰他……這是我們自己想的。」', no: '「連守城官都說看到了！真的是神的意思！」', no2: '「誰跟我們說的？我們就站在這裡，都看到蛇了！」', crit: ['seam', 'prints', 'masts', 'echo', 'clank'], reply: '「蛇是蛇，木馬是木馬。好像真的是兩件事。」' },
    ] },
  ],
  lines: {
    askStamp: '這件事，你是怎麼知道的？', askSeal: '他是怎麼知道的？', askCard: '拿一條線索出來',
    weaker: '「他是自己看到的，你是聽來的。這樣要聽誰的？」', guessOnly: '「你自己都說是猜的了。」', offTopic: '「可是他剛剛說的不是這件事啊。」',
    confused: '「你自己查到的，怎麼說成是聽來的？」', cassandra: '「又是那個公主說的。」有人笑了出來。',
    agree: ['有幾個人互看一眼，往你這邊走過來。', '「這樣講好像有道理。」', '有人把手上的繩子放到地上。'], toOpen: '「連守城官都這樣說！」大家歡呼起來。',
    snakes: '拉奧孔帶著兒子去海邊獻祭。兩條大蛇從海裡竄出來，纏住他們，沒有人敢靠近。', laoFall: '拉奧孔沒有回來。剛才因為他站到你這邊的人，又走了回去。',
    final: '「我都聽到了。守城官，這匹木馬怎麼處理？」',
  },
  tips: { // 動手查的時候，畫面上方的提示
    walk: ['按 W A S D 走路，拖曳畫面轉頭。點地上或點地名，也會自己走過去。', '左下角的圓盤控制走路，在畫面上滑動可以轉頭。點地名會自己走過去。'],
    seam: '拿著火把，沿著木板縫滑過去', feel: '太暗了，用手沿著木板縫摸過去', track: '跟著腳印走', listen: '按住不放，把耳朵貼上去',
    dig: '來回撥開上面的灰', jars: '點水甕，把它推倒', look: '按住不放，瞇起眼睛看', count: '點一下船桅，一根一根數', spear: '矛要丟哪裡？兩個地方都試試看',
    inspect: '你要看他身上哪裡？',
  },
  parts: { eyes: '眼睛', hands: '手', feet: '腳', leg: '馬腿', belly: '馬腹', mast: '{n} 根', handsText: '繩子綁得很緊，手腕都磨紅了。看不出他昨晚躲在哪裡。', solid: '咚。實心的。', hollow: '嗡嗡嗡……' },
  chat: { // 路人的話，走近就聽得到，不花時間。依序是清晨、上午、午後、黃昏，空白就是不說話
    fisher: ['', '「我划出去看過了，海灣裡一艘船都沒有。」', '「以後可以放心捕魚了。」', '「收網了，晚上城門口見。」'],
    woman: ['', '「聽說他們昨晚就開船回家了。」', '「隔壁說今晚要辦宴會。」', '「大家都說國王會開門。」'],
    man: ['', '「換成我，打了十年也想回家。」', '「繩子我都準備好了，等國王點頭。」', '「再不開門，天就黑了。」'],
    boy: ['', '「牠的眼睛好大喔！」', '「我摸到馬腿了！」', '「我想坐在馬背上。」'],
    elder: ['「我看著他們的船開進來，那年我頭髮還是黑的。」', '「十年了，說走就走？」', '「我兒子要是還在，一定第一個跑來看。」', '「天黑以後記得帶火把。」'],
  },
  ui: { // 按鈕、提示、紀錄頁
    left: ['天黑前還能查 4 件事', '天黑前還能查 3 件事', '天黑前還能查 2 件事', '天黑前只能再查 1 件事'], goal: '走去想查的地方', goto: '走到{name}', look: '看看{name}', key: '空白鍵', meter: '{n} 公尺',
    clues: '線索', book: '線索簿', bookNote: '覺得印蓋錯了，點別的印就能換。', none: '還沒有', done: '查過了', numbers: '一二三四五六', comma: '、', quote: '{who}：{text}', claim: '「{say}{fact}。」',
    skipAsk: '先聽就好', keepCard: '先不拿', next: '繼續', sideOpen: '現在就開門', sideWait: '先別開', trust: '大家對你的信任', people: '{n} 人',
    sealsAsk: { see: '他自己看到、聽到的', hear: '別人告訴他的', guess: '他自己想的' },
    trapNote: '要先拿出兩條親眼查到的線索：一條說馬腹，一條說島後面的船',
    notes: { // 紀錄頁上，每條線索後來怎麼了
      unused: '你沒有拿出來。', bust: '當場被拆穿，信任你的人變少了。', crit: '問倒了{who}。', back: '替拉奧孔的話補上證據。',
      weaker: '對方是自己看到的，你壓不過他。', offTopic: '跟他說的不是同一件事，沒什麼用。', cassandra: '沒有人相信卡珊卓。',
      honest: '你老實說是猜的，大家聽聽就算了。', under: '你說得沒什麼把握，願意聽的人變少了。', careful: '有人因此站到你這邊。', open: '讓更多人想開門。',
    },
    legend: '傳說裡', now: '這一次', record: '守城官的紀錄', yours: '你蓋的', truth: '其實是', endings: '七種結局', unseen: '還沒遇到',
    missed: '這次沒去：{places}。同一個地方，早上去和傍晚去，看到的不一樣。',
    sum: '你帶回 {n} 條線索，{ok} 條蓋對了印{crit}{bust}。', sumCrit: '，問倒對方 {n} 次', sumBust: '，被拆穿 {n} 次',
    again: '再守一次', sheet: '看這款遊戲的準備單', close: '關閉', sheetTitle: '這張準備單，變成了這款遊戲',
    sheetLead: '每一列先放老師寫的，或是 AI 補的。橘底那格是它在遊戲裡的樣子。', sheetHead: ['準備單', '寫了什麼', '在遊戲裡'], sheetMine: '老師寫的三句話', sheetRest: '請 AI 補的四項',
  },
  choices: [ // 最後的決定
    { id: 'open', text: '打開城門，把木馬拉進來。' }, { id: 'shut', text: '關緊城門，誰也別碰它。' },
    { id: 'chop', text: '拿斧頭來，當眾劈開。' }, { id: 'cliff', text: '拖到海岬，推下去。' },
    { id: 'trap', text: '照樣開門，不過要照我的安排。' }, // 需要「馬腹」和「船隊」各一條親眼查到、蓋對印、又拿出來的線索
  ],
  endings: {
    legend: { name: '傳說的那一夜', you: '城門是你叫人打開的。', why: '西農說的話，沒有第二個人能證明。全城的人還是照著做了。', now: '你開了門，後來發生的事和傳說一模一樣。' },
    unbelieved: { name: '沒有人信的真話', you: '你說不能開，他們還是開了。', why: '你說對了，可是手上的線索不夠，或是有幾句說得太滿。大家等了十年，很想相信仗已經打完了。', now: '你反對開門，可是沒有勸住大家，特洛伊一樣被攻破。' },
    year11: { name: '第十一年', you: '城守住了，馬腹裡的人也跑了。', why: '門關了一整夜，沒有人去看馬腹裡有什麼，也沒有人知道船在哪裡。', now: '你沒有開門。特洛伊沒有被攻破，仗還要繼續打。' },
    opened: { name: '馬腹裡的頭盔', you: '全城的人都看到了，馬腹裡藏著希臘士兵。', why: '你拿得出查到的東西，大家才敢提著斧頭靠過去。', now: '你當眾劈開木馬，希臘人的計畫失敗了。' },
    cliff: { name: '崖下的青銅', you: '木馬碎了，城保住了。', why: '只是裡面的人都死了，沒有人可以問船隊在哪裡、打算什麼時候回來。', now: '你把木馬推下海岬，特洛伊沒有被攻破。船隊還躲在島後面。' },
    trap: { name: '將計就計', you: '這次換希臘人上當。', why: '馬腹和船隊你都親自查過，才敢把城門打開。', now: '你照樣開了門，讓自己的人等在裡面。' },
    prisoner: { name: '牢房的窗', you: '你被關起來，看著木馬進城。', why: '你好幾次把聽來的說成親眼看到，當場被人問倒。後來你說真話，也沒有人要聽了。', now: '你最早發現不對勁，卻沒有人信你。特洛伊還是被攻破了。' },
  },
  // 結局後的「再問一次」：三組比較，每組三種情形，一次只換一個條件。
  // 願意相信的人數照議事的規則：親眼 3 人、聽說 2 人、推測 1 人，說得比來源重就會被拆穿，一個人都不信。
  //   you 是另一邊是誰；rows 是三種情形，text 是換好以後出現的話；why 是三種都看過以後的說明。
  compare: {
    lead: '同一條線索，有時候大家都信，有時候一問就穿幫。每次只換一個條件，看看差在哪裡。', open: '再問一次', back: '回到紀錄', home: '回到開頭',
    guess: '先猜，再點下去看', guessed: '你猜', more: '再看另外兩種，比一比人數。', last: '還有一種沒看過。', whyAsk: '為什麼會這樣？', score: '信你 {me} 人，信{you} {other} 人', none: '沒看到什麼可以說的',
    sets: [
      { id: 'time', name: '換時候看', you: '漁夫', // 用 cards 裡的線索；slot 0 清晨、2 午後、3 黃昏
        ask: '漁夫自己看過，說海灣裡一艘船都沒有。你去看同一座島，什麼時候看到的，大家會改成信你？',
        rows: [
          { name: '清晨去看', slot: 0, text: '霧把島整個蓋住了。你看了半天，回去什麼也說不出來。' },
          { name: '午後去看', slot: 2, card: 'specks', text: '太亮了，島邊只有幾個黑點。「那是船」是你猜的，大家聽聽就算了。' },
          { name: '黃昏去看', slot: 3, card: 'masts', win: true, text: '島變成黑的，船桅一根一根露出來。漁夫說：「島後面……我真的沒去看。」' },
        ],
        why: '這次只換了時間。早上起霧，下午反光，到了黃昏船桅才看得出來。遇到看不清楚的東西，先不要急著寫，換個時間再去看一次。' },
      { id: 'say', name: '換說法', you: '年輕人', card: 'lookout', // 三種情形就是三枚印；other 是另一邊那句話的來源
        other: 'guess', ask: '守夜的老兵告訴你，昨天半夜島後面有火光。同一條線索，你怎麼說，信的人最多？',
        rows: [
          { name: '說是親眼看到', seal: 'see', text: '「昨晚你不是在睡覺嗎？守夜的又不是你！」沒有人信了，連火把也熄了一支。' },
          { name: '說是聽來的', seal: 'hear', text: '大家轉頭看守夜的老兵，他點點頭。這句話站得住。' },
          { name: '說是自己猜的', seal: 'guess', text: '「守城官也是用猜的。」明明有人看到火光，你卻說是猜的，只有一個人願意聽。' },
        ],
        why: '老兵看到的是同一件事。你硬說自己看到，一問就穿幫，後面再講什麼都沒有人信。說成是猜的，大家又覺得不用理它。老實講「守夜的老兵告訴我的」，反而有兩個人願意走過來。' },
      { id: 'many', name: '換幾個人說', you: '他們', card: 'water', // folk 是站出來說話的人；from 相同就是同一個來源
        say: '「希臘人昨晚就全部開船回家了！」', ask: '你親眼看到，希臘人留下一整排裝滿水的甕。哪一種情形，信他們的人會比信你的多？',
        rows: [
          { name: '一個人這樣說', folk: ['woman'], from: ['鄰居'], text: '婦人說，是隔壁鄰居告訴她的。' },
          { name: '三個人，都聽同一個人說的', folk: ['woman', 'man', 'elder'], from: ['鄰居', '鄰居', '鄰居'], text: '你問他們聽誰說的，三個人都指著同一個鄰居。追到最後，只有鄰居一個人在講。' },
          { name: '三個人，各自聽來的', folk: ['woman', 'man', 'elder'], from: ['鄰居', '碼頭工人', '守門的'], text: '一個聽鄰居說，一個聽碼頭工人說，一個聽守門的說。這樣就是三則消息。' },
        ],
        why: '三個人都是聽那個鄰居說的，所以只能算一則消息。各自從不同地方聽來，才算三則，而且三則也可能都錯。下次聽到「大家都這樣講」，先問一句：最早是誰說的？' },
    ],
  },
  legend: '特洛伊人相信西農，自己拆了一段城牆，把木馬拉進城。半夜，躲在馬腹裡的希臘士兵爬出來打開城門，船隊從忒涅多斯島開回來，特洛伊就這樣被攻破。',

  // 這款遊戲就是照著課前準備單做出來的
  sheet: { mine: [
    ['要教的單元', '國中七年級國文，分辨事實和意見。', '三枚印。每拿到一條線索，都要想一次自己是怎麼知道的。'],
    ['學生常搞錯的地方', '「大家都這樣講，應該是真的吧。」', '城門口的婦人、漁夫和年輕人。他們說得都很肯定，來源卻差很多。'],
    ['想用的故事', '特洛伊木馬', '整張地圖，還有陶瓶風格的封面和紀錄頁。'],
  ], rest: [
    ['故事', '希臘人打了十年，留下一匹木馬就不見了。特洛伊人聽了西農的話，把木馬拉進城。取材自維吉爾《埃涅阿斯紀》第二卷。', '開場三個鏡頭，還有西農、拉奧孔、卡珊卓說的話。'],
    ['教學重點', '玩完以後，學生分得出親眼看到、聽別人說和自己推測，也知道不能把聽來的說成親眼看到。', '天黑以後的議事。說得太滿會被當場拆穿，信任你的火把就熄一支。'],
    ['場景', '戰爭第十年的一天，從清晨到黃昏。沙灘上的木馬、希臘人的營地、看得到島的海岬。', '走得到的六個地方。同一個地方，早上和黃昏看到的不一樣。'],
    ['任務', '學生是守城官。國王要在天黑後決定開不開城門，查不清楚，城可能會被攻破。', '天黑前只能查四件事，最後有七種結局。'],
  ] },
};
