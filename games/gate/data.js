// 《Where Is My Gate?》畫面上的字都在這裡：封面、說明卡、對話、選項、結局、比較。改這個檔就能換文字，不用碰 game.js。
// 大括號的字（{n}、{v}、{t}…）是遊戲會填進去的，要原樣保留。ask 裡選項的順序不要動，遊戲看位置判斷結果。
// 內嵌字型只收了用到的字。換了新字以後畫面粗細不齊，就到 製作來源/遊戲原始碼/lab 執行 node build.cjs gate --font。
window.GAME = {
  title: {
    name: 'Where Is My Gate?', alt: '機場的報到大廳：班機看板、五個櫃台，玻璃外面停著飛機',
    intro: ['你跟阿嬤到加拿大看阿姨，今天要回家，先搭 KC 128 飛東京。阿姨把你們放在機場門口，就趕去上班了。', '阿嬤會講三句英文：Hello、Thank you、No。剩下的都靠你。'],
    question: '你說什麼，對方就照字面做什麼。要怎麼講，他才幫得上忙？',
    start: '帶阿嬤進去', why: '換一句話，比比看',
    from: '故事是自己編的，Alder Bay 機場和 Kestrel Air 都不存在。液體、行動電源和過安檢的規定，參考加拿大機場安檢單位 CATSA 公布的說明。'
  },
  parts: [
    { name: '報到', sub: '找櫃台，秤行李' }, { name: '過安檢', sub: '聽英文，做動作' }, { name: '找登機門', sub: '問路，自己走' },
    { name: '阿嬤不見了', sub: '講清楚才找得到' }, { name: '最後廣播', sub: '換你幫別人指路' }
  ],
  cast: { me: '你', gran: '阿嬤', amy: 'Amy', reed: 'Officer Reed', singh: 'Officer Singh', ben: 'Ben', grace: 'Grace', leo: 'Leo', nina: 'Nina', park: 'Mr. Park', air: '廣播', rush: '趕飛機的人', tour: '遊客', kid: '小朋友', nap: '睡覺的人', way: '旅客' },

  // 左上角的說明卡。do：現在做什麼；why：為什麼要這樣做
  guide: {
    board: { do: '在看板上點我們要搭的班機。', why: '你們搭 KC 128，10:40 飛東京。看板上飛東京的有兩班，班號要對。' },
    board_to: { do: '這班也飛東京，可是班號是 KT 218。', why: '同一個城市一天有好幾班。班號像飛機的名字，只看地名會排錯隊。' },
    board_no: { do: '這班飛 {to}，不是東京。', why: '先看 TO 那一欄找東京，再看 FLIGHT 那一欄對班號。' },
    desk: { do: '看板寫 KC 128 在 DESK 3。點 3 號櫃台。', why: '每個櫃台只收自己那班的行李，排錯要重排。' },
    desk_no: { do: '這裡是 {n} 號，只辦 {to}。', why: '櫃台上面的牌子有號碼、班號和城市，三樣都要對。' },
    fly: { do: 'Amy 問你們要飛去哪裡。選一句回答。', why: '你說什麼，她就照什麼做。選錯也沒關係，看完再選一次。' },
    fly1: { do: '她以為你們剛從東京飛來。', why: 'come from 是「從那裡來」。你們要去東京，用 fly to 或 go to。' },
    fly2: { do: '她聽完了，可是還不知道你們要去哪裡。', why: '她問 Where，就要回一個地方。東京很大是真的，只是沒回答到。' },
    seat: { do: '座位被分開了。請 Amy 換到一起。', why: '前面加 Could，最後加 please，聽起來是在拜託人。' },
    seat1: { do: '她坐過來了。', why: 'you sit with us 是「你來跟我們坐」。要說「我們」坐在一起，主詞用 we。' },
    seat2: { do: '她幫你換了，可是臉色不太好。', why: '意思她懂。只丟兩個字，聽起來像在命令人。下次加上 Could we 和 please。' },
    bag: { do: '拿東西出來，讓箱子剩 23 公斤以下。', why: '點箱子裡的東西，就會移到阿嬤的黃袋子。行動電源一定要拿出來，放在貨艙裡起火沒人看得到。' },
    bag_heavy: { do: '箱子還有 {v} 公斤，再拿一點。', why: '上限是 23 公斤。搬行李的人一天要搬幾百件，太重會受傷。' },
    bag_power: { do: '重量可以了。行動電源還在箱子裡。', why: '它英文叫 power bank，有鋰電池，只能帶在身上。' },
    bag_full: { do: '黃袋子塞了 {v} 公斤，拉不起來了。', why: '袋子最多再裝 3.5 公斤。點下面的名字，放幾樣回箱子。' },
    pass1: { do: '阿嬤問：幾點要到登機門？點登機證上的答案。', why: '登機證上有四個時間和號碼，長得都很像。' },
    pass2: { do: '她又問：那要去哪個門？', why: '找 GATE 那一格。' },
    pass_dep: { do: '10:40 是 DEPARTS，飛機離開地面的時間。', why: '那時候門早就關了。要找的是 BOARDING，開始上飛機。' },
    pass_close: { do: '10:30 是 GATE CLOSES，門關起來的時間。', why: '10:30 才到就進不去了。BOARDING 是開始排隊上飛機的時間。' },
    pass_seat: { do: '23A 是 SEAT，飛機上的座位。', why: '登機門是英文字母加號碼，座位是號碼加字母，順序剛好相反。' },
    pass_fl: { do: '這格是 {v}，還不是阿嬤要的。', why: '她問的是時間的話，找 BOARDING；問哪個門，找 GATE。' },

    order: { do: '聽 Officer Reed 說什麼，就做什麼。', why: '點橘色圈圈照做。如果他叫你別動，就按「不用動」。' },
    order_bad: { do: '他說的不是這個。再聽一次。', why: '抓動詞：take off 是脫掉，keep on 是繼續穿著，take out 是拿出來。' },
    order_shoe: { do: '你把鞋子脫了，他愣住了。', why: 'Keep your shoes on 是「鞋子穿著」。聽到 shoes 就急著脫，剛好相反。' },
    order_keep: { do: '護照要拿在手上，不用放進盤子。', why: 'hold on to 是「拿好、別放手」。護照放進盤子，很容易忘了拿。' },
    gate: { do: '走到掃描機前面。照指令做動作。', why: '阿嬤跟在你後面，你做什麼她就做什麼。' },
    gate_bad: { do: '動作不對，機器嗶了一聲。', why: '{w} 是「{z}」。' },
    xray: { do: '{t}', why: '這是 X 光看到的樣子。聽位置找東西，點那一個。' },
    xr_yarn: { do: '那個不在雨傘下面。', why: 'under 是「在下面」。圓的東西有三個，先找雨傘，再往下看。' },
    xr_scr: { do: '長長的有兩個，看誰在書旁邊。', why: 'next to 是「緊靠在旁邊」。' },
    xr_bot: { do: '瓶子有兩個，看誰夾在中間。', why: 'between A and B：A 和 B 各在一邊，東西在正中間。' },
    syrup: { do: '楓糖漿有一公升，不能帶上飛機。選一句話。', why: '液體一瓶最多 100 毫升。楓糖漿、果醬也算液體。' },
    syrup_go: { do: '回去託運，花了 {n} 分鐘。', why: '早知道就留在箱子裡。下次整理行李，液體先放託運。' },
    syrup_bye: { do: '楓糖漿留在這裡了。', why: '你省下時間，少了一瓶糖漿。兩種選法都有人選。' },
    syrup_no: { do: '他不准阿嬤喝。換一句。', why: '一公升的糖漿一口氣喝完，會很不舒服。' },
    tea: { do: '保溫瓶裡還有半瓶茶。選一句話。', why: '超過 100 毫升的飲料過不去。瓶子倒空了就可以。' },
    tea_you: { do: '你叫他喝，他婉拒了。', why: 'Can you drink it 是「你可以喝嗎」。要問自己可不可以，用 Can I。' },
    tea_bye: { do: '他以為你們不要了，整瓶收走。', why: 'I can\'t drink it 聽起來像「我不喝了」。' },

    who: { do: '指標在換新，只能問人。點一個人問路。', why: '先看看誰比較可能知道路，誰現在有空。' },
    who_no: { do: '問錯人了。再找一個。', why: '機場的服務員通常穿背心，或掛著名牌。' },
    how: { do: '要怎麼問 Ben？', why: '開口先說 Excuse me，再說你要去哪裡。' },
    how1: { do: '他手一揮，指了一個方向。', why: '你只問 Where，他就只指一下。問 how to get to，他才會一步一步講。' },
    how2: { do: '他說知道，然後就沒了。', why: 'Do you know Gate B6 是在問「你認得 B6 嗎」。他真的認得，也真的回答了。' },
    listen: { do: '記住 Ben 講的路線。等一下要自己走。', why: '抓住地點和方向：過了什麼、在哪裡轉、轉哪邊。' },
    walk: { do: '走到路口了。往哪邊？', why: '想不起來就按「Say that again?」。再問一次會花一分鐘。' },
    lift: { do: '到盡頭了。坐電扶梯還是電梯？', why: 'escalator 和 lift 都會上下樓，他說的是哪一個？' },
    b6: { do: '到樓下了。B6 在哪一邊？', why: '他說 on your right，是照你走路的方向算。' },
    lost: { do: '走錯了，花了 {n} 分鐘。回到剛才的路口。', why: '{w}' },

    air: { do: '廣播在講我們的班機。改到哪個門？', why: '機場常常臨時換登機門。聽不清楚可以再聽一次。' },
    air0: { do: '五號門？他說的比較長。', why: '他念了兩個數字 one, five，所以是兩位數。' },
    air2: { do: 'fifty 重音在前面，這次重音在後面。', why: 'fifTEEN 是 15，FIFty 是 50。廣播怕人聽錯，後面又拆開念 one, five。' },
    help: { do: '阿嬤不見了！跟 Grace 說發生什麼事。', why: '你在找誰，誰不見了，順序要講對。' },
    help1: { do: '她聽成阿嬤在想你。', why: 'miss 後面放人，是「想念」。主詞和受詞一換，意思就不一樣。' },
    help2: { do: '她開始講她自己的阿嬤。', why: 'Where grandmother 少了 is 和 my，她不知道你在講誰的阿嬤。' },
    look: { do: '畫面上有 {n} 個人。說一句阿嬤的樣子。', why: '說得越具體，剩下的人越少。' },
    look_nice: { do: '還是 {n} 個人，一個也沒少。', why: '「人很好」從監視器看不出來。說看得到的東西：衣服、頭髮、包包。' },
    look_bad: { do: '她找到別人了。', why: '{w}' },
    look_ok: { do: '從 {a} 個人剩下 {n} 個。', why: '{w}' },
    spot: { do: '就是她！點阿嬤。', why: '紫外套、灰短髮、黃袋子、草帽，四樣都對。' },
    page: { do: '阿嬤聽到廣播，對著天花板揮手。', why: 'Grace 用英文叫她來服務台，她只聽得懂 Hello。' },
    mic: { do: '跟 Grace 借麥克風。', why: '要借別人的東西，用 May I 或 Could I 開頭。' },
    mic1: { do: '她把麥克風交給你，往後退了一步。', why: '她知道你很急。可是 Give me 是在下命令，平常對人不這樣說。' },
    mic2: { do: '她很認真回答：喜歡啊。', why: 'Do you like 是問喜不喜歡。你想拿來用，要問 May I use。' },
    call: { do: '按住按鈕，用中文喊阿嬤。', why: '全機場只有她聽得懂，這樣最快。' },

    park: { do: 'Mr. Park 要去 A2。看地圖，選一句告訴他。', why: '左和右照他走路的方向算。他現在要往畫面上方走。' },
    parkp: { do: 'Mr. Park 要去 A2。看地圖，選一句告訴他。', why: '左和右照他走路的方向算。他現在要往畫面右邊走。' },
    park1: { do: '他到咖啡店了，面向書店。再來呢？', why: '想像你站在他的位置，面向同一邊。' },
    park2: { do: '快到了。最後一句怎麼說？', why: '他要知道門在哪裡，還有多遠。' },
    park_bad: { do: '他照你說的走，走到{p}。', why: '{w}' },
    belt: { do: '前面有人擋住。快靠近時喊 Excuse me!', why: '太遠他聽不到，太近會撞上。圈圈變綠色再喊。' },
    belt_far: { do: '太遠了，他沒聽到。', why: '等圈圈變綠色。' },
    belt_hit: { do: '撞到人了。', why: '說 Sorry，等他站穩再走。' },
    chat2: { do: '兩個人聊得很開心，整條路都擋住了。', why: '你們趕時間，可是話還是要好好說。' },
    chat2b: { do: '他們讓開了，讓得很慢。', why: 'Move 是叫人走開，聽起來很兇。Could we get past 是「可以讓我們過嗎」。' },
    show: { do: 'Leo 要看兩樣東西，點給他。', why: 'boarding pass 和 passport。' },
    show_no: { do: '這是 {v}，他不需要。', why: 'boarding pass 是登機證，passport 是護照。' },
    bye: { do: 'Leo 祝你們旅途愉快。回他一句。', why: '別人說 Enjoy，想一下他自己要不要上飛機。' },
    tray: { do: '阿嬤想喝茶。這次她要自己講。', why: '她一路都在聽你怎麼跟人說話。' },
    teach: { do: '小聲教阿嬤，要怎麼說才好？', why: '她學你講話。現在你可以換一句給她學。' }
  },

  // 中文台詞
  say: {
    g1: '哇，這裡比我們鎮上的市場還大。我們去哪裡報到？', m1: '先看那塊黑色的大看板。', g2: '你看就好，我負責顧行李。',
    g_out: '他指那邊耶。我們走吧！', m_no: '阿嬤，等一下！還沒辦好啦。', g_seat: '不行啦，我要跟你坐一起。', g_sit: '她人真好，還來陪我們。', g_bag: '裡面都是要帶回去送人的，哪一樣不重要？', g_syr: '楓糖漿最貴，我自己抱著比較放心。', g_ok: '好了，走吧走吧。',
    g_q1: '我們幾點要到門口等？', g_q2: '好，十點十分。那要去哪個門？', g_q3: 'B6。我記住了。',
    g_arm: '做體操喔？這個我會。', g_yarn: '那是我的毛線，要打一件背心給你。', g_scr: '不求人啦！這裡抓不到，他要不要試試看？', g_tea: '那是我早上泡的烏龍茶。', g_syr2: '那是楓糖漿！要給隔壁阿月的。', g_gulp: '好，我喝。咕嚕、咕嚕、咕嚕……', g_cry: '阿月會唸我一年。', g_keep: '好啦，等一下再喝。',
    g_wh: '牌子上面全部都是斑馬線，要怎麼看？', g_wh2: '他們都跑好快，你去問。', g_lost: '你剛才有聽懂嗎？', g_quiet: '這裡好安靜喔！椅子也很好坐！', g_view: '飛機好漂亮！可是這裡沒有門耶。', g_wc: '剛好，我去一下。', g_a2: '他說什麼首爾，我們要去東京啦。', g_lounge: '上面有蛋糕！可是那個人一直搖頭。', g_win: '這邊只有窗戶。', g_far: '愈走愈遠了，前面寫 B10。', g_b6: '到了！咦，怎麼一個人都沒有？',
    m_g: '阿嬤，我們要去 B15……阿嬤？', m_g2: '剛才還在這裡的。', g_hi: 'Hello！Hello！', g_shout: '阿嬤！我在服務台，你趕快過來！', g_back: '我看你走得滿頭汗，想說買冰給你吃。', g_back2: '都融了，快吃。',
    g_park: '這個阿伯在問你什麼？', g_run: '你走前面，我跟得上！', g_sorry: 'Sorry、Sorry！', g_final: '他在叫我們嗎？快一點！',
    g_tea2: '我要喝茶。你不要幫我講，我自己來。', g_learn: '你一路都這樣講，我聽久就會了。', g_blunt: '怎麼了？我學你的啊。', g_nice: '喔，原來要這樣。她笑了耶。', g_end: '回去我要講給阿月聽。'
  },

  // 英文台詞：[英文, 中文]。按「中文」才看得到翻譯
  en: {
    a_hi: ['Good morning! Where are you flying today?', '早安！今天要飛去哪裡？'], a_wel: ['Oh, you just arrived? Welcome to Canada! The exit is that way.', '喔，你們剛到啊？歡迎來加拿大！出口在那邊。'], a_big: ['Yes, it is. I love Tokyo. So… where are you flying today?', '是啊，我很喜歡東京。那……你們今天要飛去哪裡？'], a_tok: ['Tokyo, great. May I see your passports?', '東京，好的。可以看一下護照嗎？'],
    a_seat: ['I have two seats: 23A and 41F.', '有兩個位子：23A 和 41F。'], a_sit: ['Me? Well… I have five minutes.', '我嗎？嗯……我有五分鐘。'], a_seat2: ['…Fine. 23A and 23B.', '……好。23A 和 23B。'], a_seat0: ['Of course! 23A and 23B. You have a window.', '當然可以！23A 和 23B，有靠窗。'],
    a_bag: ['Please put your bag on the scale. Oh. It\'s 25.4 kilos. The limit is 23.', '請把行李放到秤上。喔，25.4 公斤。上限是 23。'], a_pow: ['And is there a power bank in the bag? Please take it out.', '箱子裡有行動電源嗎？請拿出來。'], a_hvy: ['I\'m sorry. It\'s still too heavy.', '不好意思，還是太重。'], a_pow2: ['There\'s still a power bank in there.', '裡面還有行動電源喔。'], a_ok: ['{v} kilos. Perfect! Here are your boarding passes.', '{v} 公斤，很好！這是你們的登機證。'], a_wrong: ['I\'m sorry, this is desk {n}. We only do {to} here.', '不好意思，這裡是 {n} 號櫃台，只辦 {to}。'],

    r_1: ['Please take your laptop out of your bag.', '請把筆電從背包拿出來。'], r_2: ['Take off your jacket, please.', '請脫掉外套。'], r_3: ['Empty your pockets, please.', '請把口袋裡的東西拿出來。'], r_4: ['Keep your shoes on, and hold on to your passport.', '鞋子穿著就好，護照拿在手上。'],
    r_no: ['No, no. Listen again, please.', '不是喔，請再聽一次。'], r_shoe: ['Your shoes? No, keep them ON, please!', '鞋子？不用，請穿著！'], r_pp: ['No, keep your passport in your hand.', '不用，護照拿在手上就好。'], r_ok: ['Good. Now walk to my friend, please.', '好。請走到我同事那邊。'],
    s_1: ['Step forward, please.', '請往前一步。'], s_2: ['Raise your arms.', '手舉起來。'], s_3: ['Turn around, please.', '請轉身。'], s_ok: ['All good. Thank you. Now… whose yellow bag is this?', '沒問題，謝謝。那……這個黃袋子是誰的？'], s_see: ['I need to check three things.', '我要檢查三樣東西。'],
    x_1: ['Take out the round thing under the umbrella.', '把雨傘下面那個圓圓的東西拿出來。'], x_2: ['Take out the long thing next to the book.', '把書旁邊那個長長的東西拿出來。'], x_3: ['Take out the bottle between the shoes and the headphones.', '把鞋子和耳機中間的瓶子拿出來。'],
    x_1b: ['Yarn! OK, no problem.', '毛線！可以，沒問題。'], x_2b: ['What is it? Oh… oh, that\'s nice.', '這是什麼？喔……喔，好舒服。'], x_3s: ['Maple syrup, one liter. I\'m sorry. It\'s too big.', '楓糖漿，一公升。不好意思，太大瓶了。'], x_3t: ['There\'s tea in here. I\'m sorry. That\'s too much liquid.', '裡面有茶。不好意思，液體太多了。'],
    y_go: ['Yes, you can. Go back to the check-in desk.', '可以，請回到報到櫃台。'], y_bye: ['OK. I\'ll take it. Have a good flight.', '好，我收走。祝旅途愉快。'], y_no: ['All of it? Now? No, no, no. Please don\'t.', '全部？現在？不不不，拜託不要。'], t_ok: ['Yes, of course. An empty bottle is fine.', '當然可以。空瓶子就能帶。'], t_me: ['Me? Er… no, thank you.', '我？呃……不用，謝謝。'], t_bye: ['OK, then I\'ll take it.', '好，那我收走。'],

    w_rush: ['Sorry! I\'m late! I\'m really late!', '抱歉！我要遲到了！真的要遲到了！'], w_tour: ['Sorry, I\'m lost, too. Is this the city center?', '不好意思，我也迷路了。這裡是市中心嗎？'], w_kid: ['Mom says, "Don\'t talk to strangers."', '媽媽說：「不可以跟陌生人講話。」'],
    b_hi: ['Hi there! How can I help?', '嗨！要幫什麼忙嗎？'], b_1: ['That way.', '那邊。'], b_2: ['Yes, I do! It\'s a nice gate.', '知道啊！那個門很不錯。'], b_w1: ['Sure! Go straight past the bookshop. Turn left at the café.', '好！直走，經過書店。到咖啡店左轉。'], b_w2: ['Take the escalator down. Gate B6 is on your right, next to the toy shop.', '坐電扶梯下去。B6 在你的右手邊，玩具店旁邊。'], b_ask: ['Do you want to hear it again?', '要再聽一次嗎？'], b_bye: ['You\'re welcome. Have a good trip!', '不客氣，旅途愉快！'],
    d_q: ['Shhh! Please be quiet.', '噓！請安靜。'], d_a2: ['This is Gate A2. This flight goes to Seoul.', '這裡是 A2，這班飛首爾。'], d_l: ['I\'m sorry. The lounge is for business class only.', '不好意思，貴賓室只有商務艙可以進。'],

    c_air: ['Attention, please. Flight KC 128 to Tokyo has a new gate. Please go to Gate B15. That\'s one, five. Thank you.', '各位旅客請注意，飛往東京的 KC 128 更換登機門，請到 B15，一、五。謝謝。'],
    i_hi: ['Hello. Can I help you?', '你好，需要幫忙嗎？'], i_1: ['Aw, that\'s so sweet. Call her tonight!', '喔，好貼心。今晚打電話給她吧！'], i_2: ['My grandmother? She\'s in Ottawa. She has three cats.', '我阿嬤嗎？她在渥太華，養了三隻貓。'], i_0: ['Oh no! Don\'t worry. Let\'s look at the cameras. What does she look like?', '糟糕！別擔心，我們看監視器。她長什麼樣子？'],
    i_w1: ['I\'m sure she is. But everyone here looks nice.', '我相信。可是這裡每個人看起來都很好。'], i_w2: ['A purple hat… Is this her?', '紫色的帽子……是這位嗎？'], i_w3: ['Long grey hair… Is this her?', '灰色長髮……是這位嗎？'], i_w4: ['A yellow hat… Is this her?', '黃色的帽子……是這位嗎？'], i_n1: ['OK, a purple jacket. What about her hair?', '好，紫色外套。頭髮呢？'], i_n2: ['Good. Is she carrying anything?', '好。她有帶什麼東西嗎？'], i_n3: ['Two people now. Is she wearing a hat?', '剩兩個人了。她有戴帽子嗎？'], i_n4: ['There she is! She\'s near Gate A2.', '找到了！她在 A2 附近。'], i_gr: ['Yes, she does? Hmm… does what?', '是，她做？嗯……做什麼？'], i_gr2: ['No hat? Then… is this her?', '沒戴帽子？那……是這位嗎？'],
    i_pg: ['Mrs. Lin, Mrs. Lin. Please come to the information desk.', '林太太，林太太，請到服務台。'], i_m0: ['Of course. Here you are.', '當然，請用。'], i_m1: ['Oh! …OK. Here.', '喔！……好，給你。'], i_m2: ['The microphone? Yes, I do. It\'s new.', '麥克風？喜歡啊，這支是新的。'], i_bye: ['You\'re welcome. Hurry! Your flight!', '不客氣。快去，你們的飛機！'], g_ty: ['Thank you! Thank you!', '謝謝！謝謝！'],

    p_0: ['Excuse me. I\'m lost. How do I get to Gate A2?', '不好意思，我迷路了。A2 怎麼走？'], p_ok: ['Right at the café. Got it!', '咖啡店右轉，知道了！'], p_ok2: ['Left, before the bookshop. OK!', '書店前面左轉，好！'], p_ok3: ['I see it! Thank you so much. You speak very clearly.', '我看到了！太謝謝你了，你講得很清楚。'],
    p_w1: ['Hmm. I can see planes. But where is the gate?', '嗯，看得到飛機，可是門在哪裡？'], p_w2: ['Oh! This is the men\'s room.', '喔！這裡是男廁。'], p_w3: ['Ouch! That\'s a wall.', '噢！這是牆。'], p_w4: ['Shhh? Sorry, sorry.', '噓？抱歉抱歉。'], p_w5: ['Behind me? But I was just there.', '後面？我剛從那邊來的啊。'], p_w6: ['Ice cream! Nice. But… my flight?', '冰淇淋！不錯。可是……我的飛機呢？'],
    v_1: ['Oh! Sorry. Go ahead.', '喔！不好意思，你們先過。'], v_hit: ['Hey! Be careful!', '欸！小心一點！'], v_p: ['Oh, sure! Sorry about that.', '喔，當然！不好意思。'], v_m: ['Well… that\'s not very nice.', '嗯……這樣講不太好聽吧。'],
    f_air: ['This is the final call for Flight KC 128 to Tokyo. Please go to Gate B15 now.', '飛往東京的 KC 128 最後登機廣播，請立刻到 B15。'], l_0: ['You made it! Your boarding passes and passports, please.', '趕上了！請出示登機證和護照。'], l_no: ['Er… I need your {v}, please.', '呃……我要看的是{v}。'], l_ok: ['Thank you. Enjoy your flight!', '謝謝，祝你們飛行愉快！'], l_1: ['I wish! I\'m working all day.', '我也想啊！我今天整天上班。'], l_2: ['Um… OK?', '呃……好喔？'], l_3: ['My pleasure. Bye!', '不客氣，再見！'],
    n_0: ['Something to drink?', '要喝點什麼嗎？'], n_1: ['Of course! Here you are. Your English is very good.', '當然！請用。您的英文很好。'], n_2: ['Oh! Er… OK.', '喔！呃……好。'], g_t0: ['Could I have some tea, please?', '可以給我一杯茶嗎？'], g_t1: ['Tea! Give me!', '茶！給我！'],
    m_s0: ['We\'re flying to Tokyo.', '我們要飛東京。']
  },

  // 選一句說。選項的順序不要動
  ask: {
    fly: { q: 'Where are you flying today?', pick: ['We come from Tokyo.', 'We\'re flying to Tokyo.', 'Tokyo is very big.'], zh: ['我們從東京來。', '我們要飛東京。', '東京很大。'] },
    seat: { q: 'I have 23A and 41F.', pick: ['Could you sit with us, please?', 'Could we sit together, please?', 'Sit together!'], zh: ['你可以跟我們坐嗎？', '我們可以坐在一起嗎？', '坐一起！'] },
    syrup: { q: 'It\'s too big.', pick: ['Can my grandma drink it now?', 'Can I go back and check it in?', 'OK. You can take it.'], zh: ['我阿嬤可以現在喝掉嗎？', '我可以回去託運嗎？', '好，你收走吧。'] },
    tea: { q: 'That\'s too much liquid.', pick: ['Can you drink it now?', 'Can we drink it now?', 'We can\'t drink it.'], zh: ['你可以現在喝掉嗎？', '我們可以現在喝掉嗎？', '我們不能喝。'] },
    how: { q: 'How can I help?', pick: ['Gate B6! Where?', 'Excuse me. Could you tell me how to get to Gate B6?', 'Do you know Gate B6?'], zh: ['B6！在哪？', '不好意思，可以告訴我 B6 怎麼走嗎？', '你知道 B6 這個門嗎？'] },
    again: { q: 'Do you want to hear it again?', pick: ['Yes. Could you say that again, please?', 'No, thank you. I\'ve got it.'] },
    air: { q: 'Which gate?', pick: ['B5', 'B15', 'B50'] },
    help: { q: 'Can I help you?', pick: ['My grandmother is missing me!', 'I can\'t find my grandmother!', 'Where grandmother?'], zh: ['我阿嬤在想我！', '我找不到我阿嬤！', '哪裡阿嬤？'] },
    look1: { q: 'What does she look like?', pick: ['She\'s a very nice person.', 'She\'s wearing a purple jacket.', 'She\'s wearing a purple hat.'] },
    look2: { q: 'What about her hair?', pick: ['She has long grey hair.', 'She has short grey hair.'] },
    look3: { q: 'Is she carrying anything?', pick: ['She\'s wearing a yellow hat.', 'She\'s carrying a yellow bag.'] },
    look4: { q: 'Is she wearing a hat?', pick: ['Yes, she does.', 'Yes, she is. A straw hat.', 'No, she isn\'t.'] },
    mic: { q: 'She doesn\'t understand English.', pick: ['Do you like the microphone?', 'May I use the microphone, please?', 'Give me the microphone!'], zh: ['你喜歡麥克風嗎？', '我可以用麥克風嗎？', '麥克風給我！'] },
    park1: { q: 'How do I get to Gate A2?', pick: ['Go straight. Turn left at the café.', 'Go straight. Turn right at the café.', 'Go straight past the café.'] },
    park2: { q: 'And then?', pick: ['Turn left just after the bookshop.', 'Turn left just before the bookshop.', 'Turn right just before the bookshop.'] },
    park3: { q: 'Where is Gate A2?', pick: ['It\'s behind you.', 'It\'s at the end of the hall.', 'It\'s next to the ice cream shop.'] },
    past: { q: '他們沒發現你們。', pick: ['Move! Move!', 'Excuse me. Could we get past, please?'], zh: ['走開！走開！', '不好意思，可以讓我們過嗎？'] },
    bye: { q: 'Enjoy your flight!', pick: ['You too!', 'Thank you!', 'You\'re welcome!'] },
    teach: { q: '教阿嬤說哪一句？', pick: ['I want tea. Now.', 'Could I have some tea, please?'] },
    d0: { q: '', pick: ['Turn left', 'Go straight', 'Turn right'] },
    d1: { q: '', pick: ['Take the lift', 'Take the escalator'] }
  },

  // 走錯路的時候，說明卡上的那句「為什麼」
  lost: { quiet: '這裡還是書店那個路口。Ben 說 past the bookshop，是要走過去，不是轉彎。', a2: '這裡是 A2，飛首爾。A 開頭和 B 開頭的門不在同一區。', view: '走到底是觀景窗。Ben 說 at the café 就要轉。', wc: '右邊是洗手間。Ben 說的是 left，左邊。', lounge: 'lift 是電梯。Ben 說 escalator，是電扶梯。', win: '左邊只有窗戶。on your right 是右手邊。', far: '再往前是 B10 以後的門。B6 在玩具店旁邊，經過就要停。' },
  lookw: { look1: '紫色外套從監視器就看得到，一下子少了很多人。', look2: '有人也穿紫外套，可是頭髮是黑的，不然就是棕色。', look3: '剩兩位都提黃袋子。再問一樣就分得出來。', look4: '她問 Is she，就用 she is 回答。', hat1: '紫色的是外套，英文是 jacket。你說成 hat，她就去找戴紫帽子的人。', hair: '阿嬤的頭髮很短。long 是長，short 是短。', hat3: '黃色的是包包，bag。拿著用 carrying，戴在頭上才用 wearing。', does: '問句是 Is she wearing，回答要用 is。用 does，她等著聽你說下去。', nohat: '阿嬤戴著草帽。你說沒有，她就把戴帽子的人刪掉了。' },
  parkw: { view: ['最裡面的觀景窗', '他往右邊走過來，左轉就往北走了。咖啡店要右轉。'], wc: ['男廁門口', 'past 是走過去。他走過咖啡店，就一直往前。'], wall: ['牆壁前面', 'after 是「過了之後」。書店後面沒有路，轉彎的路口在書店前面，before。'], quiet: ['安靜室', '方向對了一半。他面向書店的時候，A2 在他的左手邊。'], back: ['剛才的路口', 'behind 是後面。門在他前面，走到底。'], ice: ['冰淇淋店', '冰淇淋店在半路上。A2 還要再往前走到底。'] },

  tag: { boots: 'boots 1.6', syrup: 'maple syrup 1.3', teapot: 'teapot 1.1', album: 'photo album 1.0', sweater: 'sweater 0.8', power: 'power bank 0.4', dryer: 'hair dryer 0.4', slippers: 'slippers 0.3', laptop: '筆電', jacket: '外套', pocket: '口袋', shoe: '鞋子', passport: '護照', cafe: 'CAFÉ', book: 'BOOKSHOP', a2: 'GATE A2', clock: 'CLOCK', quiet: 'QUIET ROOM', wc: 'WASHROOMS', view: 'WINDOW', ice: 'ICE CREAM', info: 'INFORMATION', pharm: 'PHARMACY', me: '你在這裡', ok: '可以喊了' },
  zhtag: { yarn: 'yarn　毛線球', scratcher: 'back scratcher　不求人', syrup: 'maple syrup　楓糖漿', tea: 'tea　茶', pass: 'boarding pass', passport: 'passport', candy: 'candy', phone: 'phone', keys: 'keys' },
  need: { pass: ['boarding pass', '登機證'], passport: ['passport', '護照'] },
  arms: { s_1: ['step forward', '往前一步'], s_2: ['raise your arms', '舉起雙手'], s_3: ['turn around', '轉身'] },
  pass: { fl: ['FLIGHT', 'KC 128'], to: ['TO', 'TOKYO'], seat: ['SEAT', '23A'], gate: ['GATE', 'B6'], board: ['BOARDING', '10:10'], close: ['GATE CLOSES', '10:30'], dep: ['DEPARTS', '10:40'], head: 'BOARDING PASS', name: 'LIN / GRANDMA' },
  board: { title: '秤行李', box: '箱子', bag: '黃袋子', kg: '{v} / {m} 公斤' },
  btn: { zh: '中文', stay: '不用動', acts: ['坐下', '舉起雙手', '往前一步', '轉身'], weigh: '放上去秤', back: '{v}　放回箱子', bagq: '黃袋子裡有：', none: '黃袋子還是空的', again: 'Say that again?', listen: '再聽一次', go: '走吧', mic: '按住，喊阿嬤', ex: 'Excuse me!', done: '好了', late: '＋{n} 分', now: '現在 {t}', cam: 'CAM 07　GATE A2', which: '往哪邊？', lift: '怎麼下樓？', side: 'B6 在哪？', order: '他說：「{t}」', order2: '他說什麼？照做。' },

  endings: {
    learn: { name: '阿嬤學會了一句英文', text: '「Could I have some tea, please?」這句沒有人教她。她跟在你後面聽了一路，自己學起來的。你們 {t} 走進機門，離關門還有 {m} 分鐘。' },
    tea: { name: 'Tea! Give me!', text: '阿嬤學你講話，學得很像，Nina 愣了一下。好在你又教了她一句。你們 {t} 走進機門，離關門還有 {m} 分鐘。' },
    last: { name: '最後兩個上飛機', text: '門快關了你們才跑到，整架飛機的人都在等。坐下來以後，阿嬤從口袋摸出一顆糖給你。' }
  },
  sum: {
    time: ['走進機門', '{v}'], late: ['多花的時間', '{v} 分鐘'], pol: ['好好拜託人', '4 次裡有 {v} 次'], first: ['第一次就說對', '{v} 句'], zh: ['按了「中文」', '{v} 次'],
    s_seat: ['Could we sit together, please?', '我們可以坐在一起嗎？'], s_how: ['Could you tell me how to get to Gate B6?', '可以告訴我 B6 怎麼走嗎？'], s_help: ['I can\'t find my grandmother!', '我找不到我阿嬤！'], s_mic: ['May I use the microphone, please?', '我可以用麥克風嗎？'], s_past: ['Could we get past, please?', '可以讓我們過嗎？']
  },

  compare: {
    title: '再比比看', lead: '一次只換一句話。先猜，再看大家怎麼做。', running: '正在看：{n}', same: '差不多', again: '再看一次', next: '下一組', free: '',
    fmt: ['{v} 人', '{v} 人', '{v} 秒'],
    pairs: [
      { name: '怎麼形容阿嬤', q: '監視器裡有十四個人。說哪一句，剩下要找的人比較少？', a: 'She\'s wearing a purple jacket.', b: 'She\'s wearing a purple jacket and a straw hat.', less: true, why: '光說紫外套，還有五個人。再加一頂草帽，就只剩阿嬤。紫外套和草帽分開來都不稀奇，兩樣都有的只有她。' },
      { name: '指路要不要講地點', q: '十四個人照著你的話去找電扶梯。哪一句讓比較多人走到？', a: 'Turn left.', b: 'Turn left at the café.', why: '路上有兩個路口可以左轉。沒說在哪裡轉，每個人就自己挑一個，有人轉進了安靜室。加上 at the café，大家都在同一個路口轉。' },
      { name: '電動步道上要不要走', q: '步道長 64 公尺。哪一個比較快到？', a: '站著不動', b: '在上面繼續走', less: true, why: '步道一秒送你 0.75 公尺，自己走一秒 1.3 公尺。兩個加起來，時間不到一半。所以趕時間的人會說 Excuse me，請站著的人讓一邊。' }
    ]
  },

  real: {
    title: '故事是真的嗎',
    rows: [
      ['哪些是編的', 'Alder Bay 機場、Kestrel Air、KC 128 和每一個人物都是虛構的。機場的樣子參考北美常見的航廈，沒有照著哪一座蓋。'],
      ['100 毫升', '加拿大機場安檢單位 CATSA 規定，隨身的液體每瓶最多 100 毫升，全部裝進一個 1 公升的透明夾鏈袋。他們的液體清單真的寫了 maple syrup，楓糖漿。https://www.catsa-acsta.gc.ca/en/liquids-non-solid-food-personal-items'],
      ['行動電源', 'CATSA 說備用電池和行動電源要放在隨身行李，不能託運。https://www.catsa-acsta.gc.ca/en/what-can-bring/guidelines-batteries'],
      ['過安檢的動作', '筆電拿出來、外套先脫掉，是照 CATSA 給長輩的旅行說明寫的。有些機場換了新機器，筆電可以留在包包裡；也有機場要脫鞋。到現場聽人員怎麼說就好。https://www.catsa-acsta.gc.ca/en/winter-travel-guide-seniors'],
      ['為什麼說 Could you tell me how…', '前面加上 Could you tell me，後面的問句就改成一般的順序，例如 where it is，不說 where is it。這叫間接問句，問陌生人比較有禮貌。https://learningenglish.voanews.com/a/do-you-know-what-an-indirect-question-is/4439120.html'],
      ['Do you know where…? 可以說嗎', '可以，而且很常用。遊戲裡出糗的是 Do you know Gate B6?，後面少了 where 或 how to get to。文法說明可以看這一頁。https://www.perfect-english-grammar.com/indirect-questions.html'],
      ['登機門幾點關', '每家航空公司不一樣，很多是起飛前 10 到 15 分鐘。以登機證上印的為準。遊戲設定提早 10 分鐘關。'],
      ['他們真的會照字面做嗎', '不會這麼誇張。多數人會猜你的意思，再問一次。遊戲故意演得很笨，讓你看到一句話的字面是什麼。']
    ]
  },

  make: {
    title: '換成自己的主題',
    lead: '這個遊戲只有一條規則：你說什麼，對方就照字面做什麼。學生看到結果好笑，就會回頭想自己剛才哪個字用錯了。',
    swaps: [
      { subject: '英語', topic: '在餐廳點餐', say: 'I\'m a hamburger.', bad: '服務生拿出紙筆，問你要不要加番茄醬', hand: '把盤子放到正確的客人面前', talk: 'I\'d like…, please.', test: '給一張沒看過的菜單，請學生替過敏的同學點一餐' },
      { subject: '國文', topic: '寫一張看得懂的便條', say: '老師叫他去找他', bad: '三個人同時站起來，不知道是誰找誰', hand: '照便條把人帶到正確的教室', talk: '把代名詞換成名字', test: '給一張寫得很亂的公告，請學生改到低年級也看得懂' },
      { subject: '自然', topic: '寫實驗步驟', say: '加一點水，加熱一下', bad: '有人加了一滴，有人加了一桶，燒杯滿出來', hand: '照步驟操作燒杯和酒精燈', talk: '寫上數量、單位和時間', test: '請學生寫泡一杯茶的步驟，交給隔壁組照做' },
      { subject: '資訊', topic: '叫 AI 幫忙做海報', say: '幫我做漂亮一點', bad: '海報上開滿亮粉紅色的花，標題不見了', hand: '改一句指令，看海報跟著變', talk: '寫清楚給誰看、要有什麼、不要什麼', test: '兩組拿同一張圖，比誰寫的指令做出來最像' }
    ],
    steps: ['想一個學生真的會遇到的情境，這次是「{topic}」。', '寫下最常聽到的那句不清楚的話，例如「{say}」。', '想像有人照字面做，會發生什麼事：{bad}。要讓學生看得到，也笑得出來。', '每一題準備三句：一句說得清楚，兩句聽起來很像但意思不同。', '給學生一個動手的動作：{hand}。', '把重要的說法反覆用在不同地方：{talk}。', '最後換學生去幫別人，這樣才知道他會不會用。', '檢查學生學會沒有：{test}。英文句子請 AI 寫完，自己再念一遍，確定人真的會這樣講。']
  }
};
