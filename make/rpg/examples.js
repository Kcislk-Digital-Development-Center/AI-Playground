// 範例故事。原稿在 製作來源/遊戲原始碼/rpg/範例/。
window.EXAMPLES = [
 {
  "cat": "歷史、國文",
  "learn": "分辨消息是怎麼來的，再用它做決定",
  "sheet": {
   "name": "天黑以前的木馬（歷史推理）",
   "subject": "歷史、國文／國中",
   "goal": "學生能分辨「自己看到的」「別人說的」和「自己猜的」，並用可靠的證據說服別人。",
   "scene": "特洛伊城外，希臘人圍城的第十年。一天清晨，敵人的營帳不見了，沙灘上只剩一匹巨大的木馬。",
   "plot": "國王要守城官在天黑前查清楚木馬能不能進城。守城官只來得及去兩個地方：木馬底下、漁夫的船邊，或去審問被丟下的希臘人西農。傍晚，群眾已經把繩子套上馬頸，守城官要在大家面前說出自己查到的事。",
   "roles": [
    {
     "n": "守城官，年輕的守城軍官",
     "p": "謹慎，不輕易相信別人",
     "g": "保護城裡的人"
    },
    {
     "n": "國王，特洛伊的國王",
     "p": "重視民意，打了十年仗很疲倦",
     "g": "早點結束戰爭"
    },
    {
     "n": "西農，自稱被丟下的希臘士兵",
     "p": "很會說話，會掉眼淚",
     "g": "讓木馬進城"
    },
    {
     "n": "漁夫，老漁夫",
     "p": "老實，有什麼說什麼",
     "g": "平安出海捕魚"
    }
   ],
   "event": "群眾要把木馬拉進城，國王要守城官當場說明查到了什麼。",
   "a": "拿出自己親眼看到的證據，要求當眾檢查木馬。",
   "b": "證據不足，只好關上城門，或順著大家的意思開門。",
   "end": "傳說裡，特洛伊人把木馬拉進城，夜裡馬腹打開，城就陷落了。",
   "keep": "木馬、西農、忒涅多斯島後面的船隊，出自維吉爾《埃涅阿斯紀》第二卷。守城官和漁夫是為了上課虛構的。",
   "ref": "維吉爾《埃涅阿斯紀》第二卷；荷馬《奧德賽》第八卷"
  },
  "ink": "# title: 天黑以前的木馬\n# subtitle: 國王只給你一天。能信的，不一定是說得最好聽的。\n# cast: 守城官：年輕的守城軍官（玩家）\n# cast: 國王：特洛伊的國王，想早點結束戰爭\n# cast: 西農：自稱被希臘人丟下的士兵\n# cast: 漁夫：早上才從海上回來的老漁夫\n# mood: 神祕\n\nVAR looked = 0\nVAR trust = 0\n\n-> gate\n\n=== gate ===\n# bg: 城門 清晨\n希臘人的營帳一夜之間不見了。沙灘上只剩一匹比城牆還高的木馬。\n國王：「十年了。天黑以前告訴我，該不該開門讓它進來。」\n守城官：「我去查。」\n太陽下山以前，你只來得及去兩個地方。\n-> places\n\n=== places ===\n# bg: 城門 白天\n{looked == 0: 先去哪裡？|還來得及再去一個地方。}\n+ {not horse} [走到木馬底下，自己看] -> horse\n+ {not fisher} [找早上出海的漁夫問話] -> fisher\n+ {not sinon} [審問被丟下的希臘人] -> sinon\n\n=== horse ===\n# bg: 海邊 白天\n~ looked += 1\n木馬肚子中間有一道縫，抹在上面的松脂還會黏手。 # clue: 看到的／馬腹有一道新接縫，松脂還沒乾\n士兵說這是獻給女神的東西，叫你別亂碰。\n* [用矛柄敲敲馬腹] -> knock\n* [怕惹神生氣，先退開] -> after\n\n=== knock ===\n咚。裡面是空的。\n你把耳朵貼上去，聽見有東西輕輕碰了一下。 # clue: 看到的／馬腹是空的，裡面有東西在動\n-> after\n\n=== fisher ===\n# bg: 海邊 白天 風\n~ looked += 1\n漁夫：「我表哥昨晚看見一排船，躲在忒涅多斯島後面。」 # clue: 聽說的／漁夫的表哥說，船躲在島後面\n* [「你自己看見了嗎？」] -> fisher_ask\n* [謝過他，趕去下一個地方] -> after\n\n=== fisher_ask ===\n漁夫：「我沒看見船。不過今早我在那邊撈到這個。」\n他攤開手，是一截船纜。切口又白又新。 # clue: 看到的／漁夫撈到的船纜，切口還是新的\n-> after\n\n=== sinon ===\n# bg: 田野 白天\n~ looked += 1\n西農：「他們要拿我獻祭！我在泥沼裡躲了一整夜。」 # clue: 聽說的／西農說他在泥沼裡躲了一夜\n他說得眼眶都紅了，旁邊的婦人跟著掉淚。\n* [低頭看他的腳] -> sinon_feet\n* [問他木馬是做什麼的] -> sinon_horse\n\n=== sinon_feet ===\n腳踝很乾淨，連指甲縫裡都沒有泥。 # clue: 看到的／西農的腳踝沒有一點泥\n-> after\n\n=== sinon_horse ===\n西農：「那是獻給雅典娜的。拉進城，女神就會保佑你們。」 # clue: 聽說的／西農說木馬會保佑這座城\n-> after\n\n=== after ===\n{looked < 2: -> places}\n-> council\n\n=== council ===\n# bg: 城門 黃昏\n# mood: 緊張\n群眾已經把繩子套上馬頸，就等國王點頭。\n西農：「今晚不拉進去，女神會生氣的。」\n國王：「守城官，你查到什麼？」\n* {sinon_feet} [「你躲在泥沼一夜，腳上怎麼沒有泥？」] -> expose\n* {knock} [「馬腹是空的。我親手敲過，裡面有東西在動。」] -> proof\n* {fisher} [「有一排船躲在島後面。」] -> ship_talk\n* [「我總覺得希臘人不會就這樣認輸。」] -> hunch\n* [「既然是獻給女神的，就開門吧。」] -> legend\n\n=== expose ===\n~ trust += 2\n西農張開嘴，一句話也說不出來。\n拉著繩子的人，手慢慢鬆開了。\n-> decide\n\n=== proof ===\n~ trust += 2\n國王走下台階，把手放在馬腹上，很久沒有說話。\n-> decide\n\n=== ship_talk ===\n西農：「誰看見的？叫他出來說。」\n{fisher_ask: -> ship_rope}\n你只能說，是漁夫的表哥說的。人群裡有人笑了出來。\n-> decide\n\n=== ship_rope ===\n~ trust += 2\n你舉起那截船纜。切口在火光下還是白的。\n國王：「船昨晚才開走，不會走遠。」\n-> decide\n\n=== hunch ===\n西農：「你覺得？守城是靠感覺的嗎？」\n大家笑了。國王沒有笑，也沒有再問。\n-> decide\n\n=== decide ===\n# bg: 城門 夜晚\n國王：「天黑了。最後問你一次，怎麼做？」\n* [「拿斧頭來，當著大家劈開馬腹。」] -> chop\n* [「關緊城門，誰都別碰它。」] -> shut\n* [「我拿不出更多東西，聽大家的。」] -> legend\n\n=== chop ===\n{trust >= 2: -> opened}\n-> unbelieved\n\n=== shut ===\n{trust >= 2: -> long_war}\n-> unbelieved\n\n=== opened ===\n# mood: 歡樂\n斧頭劈下去，木板裂開，火光照見一排青銅頭盔。\n# ending: 馬腹裡的頭盔\n# why: 你拿出自己看到、摸到的東西，大家才願意靠近木馬看個清楚。\n-> END\n\n=== long_war ===\n木馬在城外站了一整夜。天亮時，馬腹開了一個洞，裡面空空的。\n# ending: 沒有打開的門\n# why: 你的證據夠讓人關上門，卻沒有當場查清楚。特洛伊還在，敵人也還在。\n-> END\n\n=== unbelieved ===\n# mood: 悲傷\n群眾推開你，木馬慢慢滑進城門。\n那天夜裡，馬腹打開了。\n# ending: 沒有人信的真話\n# why: 你的懷疑是對的，手上卻只有感覺和別人的話。真話也需要拿得出來的證據。\n-> END\n\n=== legend ===\n# bg: 街道 夜晚\n# mood: 悲傷\n城裡唱歌喝酒到半夜。沒有人聽見木馬裡的腳步聲。\n# ending: 傳說的那一夜\n# why: 古老的史詩也是這樣說的。最好聽的那句話，沒有人問它是從哪裡來的。\n-> END\n"
 },
 {
  "cat": "臺灣史、自然",
  "learn": "先小小試一次，再決定要不要照做",
  "sheet": {
   "name": "圳頭的陌生人（臺灣史）",
   "subject": "臺灣史、自然／國中",
   "goal": "學生能說明為什麼要先小規模試驗、量出結果，再決定要不要相信一個方法。",
   "scene": "清朝的彰化，濁水溪邊。圳已經挖了好幾年，溪水還是流不進來。",
   "plot": "墾戶施世榜花光家產開圳，一直引不到水。這時來了一位自稱姓林的老先生，帶著一張畫著石籠的圖，卻不肯說自己是誰。工頭阿土要替老爺決定，這個人的辦法能不能信。",
   "roles": [
    {
     "n": "阿土，年輕的工頭",
     "p": "肯做事，喜歡動手試",
     "g": "把水引進田裡"
    },
    {
     "n": "施世榜，出錢開圳的墾戶",
     "p": "著急，但願意聽人說話",
     "g": "讓圳通水"
    },
    {
     "n": "林先生，來路不明的老先生",
     "p": "話少，有自信",
     "g": "把方法教給別人"
    },
    {
     "n": "添伯，老農夫",
     "p": "熟悉這條溪",
     "g": "不要再看到大水沖走田"
    }
   ],
   "event": "工人要趕走林先生，施世榜問阿土怎麼看。",
   "a": "先放三個石籠，量量看水面升多少。",
   "b": "全部照圖做，或把來路不明的人趕走。",
   "end": "圳後來通了水。地方上記得一位不留名的林先生。",
   "keep": "施世榜開鑿八堡圳是史實。林先生教人引水是地方傳說，來歷沒有定論。阿土、添伯、三個石籠升兩指都是虛構的。",
   "ref": "八堡圳與二水林先生廟的地方介紹"
  },
  "ink": "# title: 圳頭的陌生人\n# subtitle: 清朝的彰化，圳挖好了，水卻不肯進來。\n# cast: 阿土：年輕的工頭（玩家）\n# cast: 施世榜：出錢開圳的墾戶老爺\n# cast: 林先生：帶著一張圖來的陌生老先生，像個書生\n# cast: 添伯：在溪邊種了一輩子田的老農夫\n# cast: 阿財：急著收工的挑夫\n# mood: 平靜\n\nVAR asked = 0\n\n-> dry_canal\n\n=== dry_canal ===\n# bg: 河邊 清晨\n圳挖了好幾年，濁水溪的水還是不肯進來。\n施世榜：「再引不到水，我的家產就要沉進溪裡了。」\n施世榜：「外頭來了一位姓林的，說他有辦法。你去看看，能不能信。」\n* [先聽林先生怎麼說] -> lin_talk\n* [先去溪邊量水] -> river_look\n\n=== lin_talk ===\n# bg: 廟宇 白天\n林先生：「水不是不來，是溪水太低。先把水面墊高，它自己會走。」 # clue: 聽說的／林先生說，要先把溪水墊高\n他攤開一張圖，畫的是竹籠，籠子裡塞滿石頭。 # clue: 看到的／圖上畫著裝滿石頭的竹籠\n* [「這方法，你在哪裡做成過？」] -> lin_past\n* {not river_look} [「我去溪邊比對看看。」] -> river_look\n* {river_look} [「我帶圖回去跟大家商量。」] -> tian_or_meet\n\n=== lin_past ===\n林先生：「我是誰不重要。信不過我，就去試。」 # clue: 聽說的／林先生不肯說自己的來歷\n{river_look: -> tian_or_meet}\n-> river_look\n\n=== river_look ===\n# bg: 河邊 白天\n你把竹竿插進溪裡，再比一比圳口。\n水面比圳口低了一個手掌。難怪進不來。 # clue: 看到的／溪水比圳口低一個手掌\n{lin_talk: -> tian_or_meet}\n* [回頭去找林先生] -> lin_talk\n* [自己想辦法，先問添伯] -> tian\n\n=== tian_or_meet ===\n太陽偏西了，大家等著你回去開會。\n+ {not tian} [繞去問種田的添伯] -> tian\n+ [直接回去開會] -> meeting\n\n=== tian ===\n# bg: 田野 白天\n添伯：「六月大水一來，木樁全部沖走。」 # clue: 聽說的／添伯說，大水會沖走木樁\n* [「你親眼看過嗎？有什麼沖不走？」] -> tian_more\n* [「知道了，我先回去開會。」] -> meeting\n\n=== tian_more ===\n~ asked = 1\n添伯：「我每年都看。上游那堆大石頭，我小時候就在那裡了。」\n他帶你走到溪邊。石頭上長滿青苔，真的很久沒動過。 # clue: 看到的／溪裡的大石頭長滿青苔，很久沒動\n-> meeting\n\n=== meeting ===\n# bg: 房間 黃昏\n# mood: 緊張\n阿財：「來路不明的人，趕走就好！」\n施世榜：「阿土，你說呢？」\n* {lin_talk && river_look} [「先做三個石籠放進溪裡，看水面會不會升。」] -> small_test\n* {lin_talk} [「他說得有道理，全部照圖做。」] -> all_in\n* [「連名字都不肯說，不要信他。」] -> drive_away\n\n=== small_test ===\n# bg: 河邊 清晨\n三個石籠沉下去。你蹲在岸邊，盯著竹竿上的記號。\n水面慢慢爬上來，升了兩根手指。 # clue: 看到的／放三個石籠，水面升高兩指\n阿財：「才兩根手指，有什麼用？」\n* [「三個升兩指，一個手掌要幾個？」] -> count_up\n* [「有升就好，今天就全部做下去。」] -> all_in\n\n=== count_up ===\n一個手掌大約四指寬。照這樣推，至少要六個，還得多備幾個。 # clue: 推測／至少要六個石籠才夠\n施世榜：「什麼時候動工？」\n* {asked == 1} [「等六月大水過了再放。大石頭放底下，籠子多綁一層藤。」] -> water_in\n* [「明天就放下去。」] -> half_done\n\n=== water_in ===\n# bg: 田野 白天\n# mood: 歡樂\n大水退了，石籠一個接一個沉進溪裡。\n水面漫過圳口，沿著圳溝，一路流進田裡。\n後來的八堡圳灌溉了彰化一大片田。那位林先生是誰，到今天還說不清楚。\n# ending: 水走進田裡\n# why: 你先小小試一次，量出結果，又問了懂這條溪的人，才決定怎麼做。\n-> END\n\n=== half_done ===\n# bg: 河邊 雨\n水進來了，大家放了一整天鞭炮。\n六月，大水把石籠沖走一半。工人又得重新來過。\n# ending: 只撐到六月\n# why: 你有試驗的結果，卻沒有問大水來時會怎樣。一次試驗只能回答一個問題。\n-> END\n\n=== all_in ===\n# bg: 河邊 雨\n幾百個石籠一起放下去，花光了剩下的錢。\n有的籠子歪了，有的地方水又太高。沒有人說得出是哪一步錯了。\n# ending: 照單全收\n# why: 方法也許是對的，你卻沒有先弄清楚要放幾個、放在哪裡。出了錯，也不知道從哪裡改。\n-> END\n\n=== drive_away ===\n# bg: 廟宇 黃昏\n# mood: 悲傷\n林先生收起圖，沒有多說一句話，沿著溪走遠了。\n又過了一年，圳溝裡還是只有乾掉的泥巴。\n# ending: 趕走的辦法\n# why: 你看的是他的來歷，沒有看他的辦法。來路不明的人說的話，也可以拿來試試看。\n-> END\n"
 },
 {
  "cat": "自然、健康",
  "learn": "兩件事一起發生，不代表是誰造成誰",
  "sheet": {
   "name": "寬街的水泵（科學偵探）",
   "subject": "自然、健康教育／國中、高中",
   "goal": "學生能說明「兩件事同時出現」和「一件事造成另一件事」不同，並會找例外來檢驗想法。",
   "scene": "1854 年 9 月，倫敦蘇活區爆發霍亂。大家相信是臭氣傳的，史諾醫師懷疑是水。",
   "plot": "玩家是史諾醫師的助手，把死者畫在地圖上，發現黑點集中在寬街的水泵旁邊。委員說那裡本來就住最多人。玩家要找到住得近卻沒病、住得遠卻病了的人，才能說服委員。",
   "roles": [
    {
     "n": "你，史諾醫師的年輕助手",
     "p": "細心，會追問",
     "g": "找出霍亂的原因"
    },
    {
     "n": "史諾醫師，懷疑水有問題的醫師",
     "p": "冷靜，講究證據",
     "g": "讓大家別再喝髒水"
    },
    {
     "n": "委員，管理教區的大人",
     "p": "固執，但會聽道理",
     "g": "安撫居民"
    }
   ],
   "event": "教區委員開會，問憑什麼說是水的問題。",
   "a": "拿出例外：啤酒廠的工人沒有病，遠方的老太太卻病了。",
   "b": "只拿出地圖，或等所有資料到齊再說。",
   "end": "1854 年 9 月 8 日，寬街水泵的把手被拆下來。當時疫情已經在減弱。",
   "keep": "啤酒廠工人幾乎沒有人生病、漢普斯特德的老太太喝寬街的水，都是史諾記錄的真實例子。助手和屠夫是虛構的。",
   "ref": "John Snow, On the Mode of Communication of Cholera, 1855"
  },
  "ink": "# title: 寬街的水泵\n# subtitle: 1854 年，倫敦。整條街的人都說是臭氣害的。\n# cast: 你：史諾醫師的年輕助手（玩家）\n# cast: 史諾醫師：懷疑水有問題的醫師\n# cast: 委員：教區委員會的委員，相信臭氣會傳病\n# cast: 工人：啤酒廠的工人\n# cast: 老太太的兒子：住在郊外的先生\n# mood: 緊張\n\nVAR score = 0\nVAR said = 0\n\n-> soho\n\n=== soho ===\n# bg: 街道 清晨 霧\n倫敦蘇活區。十天裡，附近幾條街死了五百多人。\n委員：「是臭氣。你聞聞這條街，壞空氣會殺人。」 # clue: 聽說的／委員說，霍亂是臭氣傳的\n史諾醫師：「我猜是水。但猜的不算，去找證據。」 # clue: 推測／史諾醫師猜是水的問題\n* [挨家挨戶問，把死者畫在地圖上] -> doors\n* [先去最臭的那條水溝看看] -> smell\n\n=== smell ===\n# bg: 街道 白天 陰\n水溝臭得讓人睜不開眼。旁邊的屠夫一家卻全都好好的。 # clue: 看到的／最臭的水溝旁，屠夫一家沒人生病\n-> doors\n\n=== doors ===\n# bg: 房間 白天\n每一位死者，你就在地圖上畫一個黑點。\n黑點擠成一團，中間是寬街的水泵。 # clue: 看到的／地圖上的黑點集中在水泵旁\n史諾醫師：「你看出什麼了？」\n* [「離水泵近的都死了，就是水。」] -> rush\n* [「我想找住得近，卻沒生病的人。」] -> brewery\n* [「我想找住得遠，卻生病的人。」] -> widow\n\n=== rush ===\n史諾醫師：「水泵旁邊本來就住最多人。委員一定會這樣問你。」\n+ [再去找幾個例外] -> which\n+ [時間不多了，直接去見委員] -> board\n\n=== which ===\n+ {not brewery} [找住得近，卻沒生病的人] -> brewery\n+ {not widow} [找住得遠，卻生病的人] -> widow\n+ [去見委員] -> board\n\n=== brewery ===\n# bg: 街道 白天 陰\n啤酒廠就在水泵隔壁。七十多個工人，沒有人得重病。\n工人：「我們喝啤酒啊。口渴了，廠裡也有自己的井。」 # clue: 聽說的／啤酒廠的人說，他們不喝水泵的水\n你走進院子，那口井真的在那裡。 # clue: 看到的／啤酒廠裡有自己的井\n-> which\n\n=== widow ===\n# bg: 田野 白天\n漢普斯特德離這裡好幾公里，空氣很乾淨，附近也沒有人染病。\n可是，一位老太太得霍亂過世了。\n老太太的兒子：「母親以前住寬街，愛喝那裡的水，每天叫人送一瓶來。」 # clue: 聽說的／老太太每天喝寬街送來的水\n-> which\n\n=== board ===\n# bg: 會議室 夜晚\n{said == 0: 委員：「水泵旁邊人最多，臭氣也最重。你憑什麼說是水？」|委員：「還有別的嗎？」}\n* {brewery} [「啤酒廠聞的是一樣的空氣，喝的是別的水，沒有人病倒。」] -> arg_beer\n* {widow} [「老太太聞不到這裡的臭氣，只喝了這裡的水。」] -> arg_widow\n* {smell} [「最臭的水溝旁邊，那家人都沒事。」] -> arg_smell\n* [「黑點都在水泵旁邊，還不夠清楚嗎？」] -> arg_map\n+ {said > 0} [「我說完了，請您決定。」] -> decide\n\n=== arg_beer ===\n~ score += 2\n委員轉頭問旁邊的人：「啤酒廠真的有自己的井？」\n-> talked\n\n=== arg_widow ===\n~ score += 2\n委員放下筆，把漢普斯特德這幾個字看了兩遍。\n-> talked\n\n=== arg_smell ===\n~ score += 1\n委員：「一家人沒事，也許只是運氣好。」\n-> talked\n\n=== arg_map ===\n委員：「人多的地方，什麼黑點都多。你畫教堂也一樣。」\n-> talked\n\n=== talked ===\n~ said += 1\n{said >= 2: -> decide}\n-> board\n\n=== decide ===\n# bg: 會議室 夜晚\n委員：「那麼，你要我們怎麼做？」\n* [「把水泵的把手拆掉。」] -> handle\n* [「保險一點，先洗街道、灑石灰。」] -> lime\n* [「等所有資料都到齊再說。」] -> too_late\n\n=== handle ===\n{score >= 3: -> removed}\n-> refused\n\n=== removed ===\n# bg: 街道 清晨\n1854 年 9 月 8 日，寬街水泵的把手拆了下來。\n委員其實還沒完全相信，但你讓他找不到理由拒絕。\n# ending: 拆下把手的那一天\n# why: 你找到兩種例外：近卻沒病、遠卻有病。它們都說得通的解釋只有一個，就是水。\n-> END\n\n=== refused ===\n# bg: 街道 黃昏 陰\n委員：「把手不能拆，居民會抗議。」\n那天傍晚，又有人提著水桶走向水泵。\n# ending: 只有一張地圖\n# why: 黑點集中，只說明兩件事同時出現。要說誰造成誰，還得找出能排除別種解釋的例子。\n-> END\n\n=== lime ===\n# bg: 街道 白天\n街道白得發亮，臭味也淡了。水泵前面，還是排著長長的隊伍。\n# ending: 洗乾淨的街\n# why: 你讓步給最多人相信的說法。它聽起來安全，卻沒有動到真正的原因。\n-> END\n\n=== too_late ===\n# bg: 街道 夜晚 雨\n# mood: 悲傷\n資料還在一封一封寄來。地圖上的黑點，也一個一個增加。\n# ending: 等到最後一筆資料\n# why: 證據永遠不會全部到齊。已經夠做決定的時候還在等，也是一種選擇，也有後果。\n-> END\n"
 },
 {
  "cat": "英語",
  "learn": "問得清楚、說得有禮貌，才得到有用的回答",
  "sheet": {
   "name": "Ten Minutes to the Train（英語情境）",
   "subject": "英語／國中八、九年級",
   "goal": "學生能用過去式問人看到了什麼，並用大小、顏色、特徵清楚描述一件物品。",
   "scene": "英國的火車站，火車再十分鐘就開了。",
   "plot": "臺灣學生 Mei 參加校外教學，發現背包不見了，護照也在裡面。她要問咖啡店店員和一個小女孩，再到失物招領處說明背包的樣子。",
   "roles": [
    {
     "n": "Mei，臺灣女學生",
     "p": "緊張，但有禮貌",
     "g": "找回背包，趕上火車"
    },
    {
     "n": "Tom，咖啡店店員",
     "p": "忙碌，樂意幫忙",
     "g": "招呼客人"
    },
    {
     "n": "Lily，拿紅氣球的小女孩",
     "p": "想像力豐富",
     "g": "說出她看到的事"
    },
    {
     "n": "Mr. Reed，失物招領處的老先生",
     "p": "仔細，照規定做",
     "g": "把東西還給對的人"
    }
   ],
   "event": "失物招領處有三個藍色的包，要說得夠清楚才拿得回來。",
   "a": "清楚描述大小、顏色和熊貓鑰匙圈。",
   "b": "只說「藍色的包」，或直接責怪別人是小偷。",
   "end": "趕上火車、錯過火車，或冤枉了幫忙的人。",
   "keep": "英文用國中程度，每句不超過 20 個字。",
   "ref": ""
  },
  "ink": "# title: Ten Minutes to the Train\n# subtitle: Your bag is gone. Ask the right question, in the right way.\n# cast: Mei: a girl student on a school trip (player)\n# cast: Tom: a café worker at the station\n# cast: Lily: a little girl with a red balloon\n# cast: Mr. Reed: an old station officer at Lost Property\n# cast: Mr. Hall: a tall man in a gray coat\n# mood: tense\n\nVAR minutes = 10\nVAR polite = 0\n\n-> platform\n\n=== platform ===\n# bg: 車站 白天\nThe train to London leaves in ten minutes.\nMei: \"Wait. Where is my backpack? My passport is in it!\"\nIt is small and blue, and it has a panda key ring. # clue: I saw it／My backpack is small and blue, with a panda key ring\nTwo people were near your seat.\n* [Ask the man in the café.] -> cafe\n* [Ask the little girl.] -> lily\n\n=== cafe ===\n# bg: 夜市 白天\n~ minutes -= 2\nTom: \"Hi there. What can I get you?\"\n* [\"Bag! Blue! Where?\"] -> cafe_bad\n* [\"Excuse me. Did you see a small blue backpack on that chair?\"] -> cafe_good\n\n=== cafe_bad ===\n~ minutes -= 1\nTom: \"Sorry, we don't sell bags here.\"\nHe turns to the next customer.\n-> next_step\n\n=== cafe_good ===\n~ polite += 1\nTom: \"Yes, I did. A man in a gray coat found it. He took it to Lost Property.\" # clue: I was told／Tom says a man in a gray coat took my bag to Lost Property\n-> next_step\n\n=== lily ===\n# bg: 車站 白天\n~ minutes -= 2\nLily: \"I saw a man with your bag. He was walking very fast!\" # clue: I was told／Lily says a man was walking fast with my bag\n* [\"What was he wearing?\"] -> lily_coat\n* [\"Is he a thief?\"] -> lily_thief\n\n=== lily_coat ===\n~ polite += 1\nLily: \"A gray coat. He asked my mum where the office is.\" # clue: I was told／Lily says he asked for the office\n-> next_step\n\n=== lily_thief ===\nLily: \"Um... maybe? I think so!\" # clue: I think so／Maybe the man is a thief. Lily is not sure.\n-> next_step\n\n=== next_step ===\n# bg: 車站 白天\nYou have {minutes} minutes left.\n+ {not cafe} [Ask the man in the café.] -> cafe\n+ {not lily} [Ask the little girl.] -> lily\n+ [Go to Lost Property.] -> office\n+ [Look for the man in the gray coat.] -> gray_coat\n\n=== gray_coat ===\nA tall man in a gray coat is standing by the stairs.\n* [\"Stop! You took my bag!\"] -> blame\n* [\"Excuse me, sir. Did you find a blue backpack?\"] -> thank_you\n\n=== blame ===\nMr. Hall: \"I gave it to the office! I was trying to help.\"\nPeople are looking at you. Your face feels hot. By the time you say sorry, the doors are closed.\n# mood: sad\n# ending: Sorry, Sir\n# why: You used a guess as a fact. Lily only said \"maybe\". A question is safer than \"You took it!\"\n-> END\n\n=== thank_you ===\n~ polite += 1\nMr. Hall: \"Oh, is it yours? I took it to Lost Property. It's the door on the left.\" # clue: I was told／Mr. Hall says my bag is at Lost Property\n-> office\n\n=== office ===\n# bg: 會議室 白天\nMr. Reed: \"Good morning. We have three blue bags today. Can you describe yours?\"\n* [\"It's mine! Give it to me now!\"] -> rude\n* [\"It's a bag. It's blue, I think.\"] -> vague\n* [\"It's small and blue, and it has a panda key ring.\"] -> clear\n\n=== rude ===\n~ minutes -= 4\nMr. Reed: \"Please calm down. I need to know which one is yours.\"\n-> second_try\n\n=== vague ===\n~ minutes -= 3\nMr. Reed: \"All three are blue. Can you tell me more?\"\n-> second_try\n\n=== second_try ===\n* [\"I'm sorry. It has a panda key ring on it.\"] -> clear\n* [\"Just show me all the bags!\"] -> missed\n\n=== clear ===\nMr. Reed: \"A panda! Yes, here it is. When did you lose it?\"\n* [\"I lose it at the café tomorrow.\"] -> wrong_time\n* [\"I lost it near the café about ten minutes ago.\"] -> check_time\n\n=== wrong_time ===\n~ minutes -= 3\nMr. Reed: \"Tomorrow? You mean today, right?\"\n-> check_time\n\n=== check_time ===\n{minutes >= 4: -> on_train}\n-> missed\n\n=== on_train ===\n# bg: 車站 白天\n# mood: happy\nYou run. You jump on the train. The doors close behind you.\n{polite >= 2: Mr. Hall is on the same train. He smiles and points at your panda.|You hold your bag with both arms.}\n# ending: On the 10:20 Train\n# why: You gave clear details: size, color, and a panda key ring. Clear English saved you time.\n-> END\n\n=== missed ===\n# bg: 車站 黃昏\nYou have your bag, but the train is gone. The next one leaves in two hours.\n# ending: The Next Train\n# why: Your questions were too short or not clear, so people could not help you quickly.\n-> END\n"
 }
];
