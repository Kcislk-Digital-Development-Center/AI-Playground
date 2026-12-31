(()=>{var{KIT:G,SKY:nt,GROUND:st}=window.SCENE,ot=[["建築","wall gate tower arch arcade column colonnade temple pyramid ziggurat stairs terrace house hut hall pavilion pagoda building tower101 ironTower dome lighthouse fort bridge obelisk statue stele well fence mudhouse ruin tent ferris brokenbridge"],["地形與道路","road plaza river pond field mountain hill island rock cliff cave volcano crater cloud beam"],["植物","tree pine palm bamboo bush flowers peach fallen coral seaweed"],["生活物品","table chair counter shelf screen sign banner lamp lantern torch campfire crate barrel sack jar cart suitcase bed door book compass trojan airdrop"],["交通","boat ship cannon car bus plane rocket satellite"],["人與動物","person crowd horse ox camel cat bird fish turtle diver camtrap"],["宇宙","planet earth moon sun orbit"],["微觀","cell cellwall nucleus mitochondria chloroplast er golgi ribosome vacuole vessel redcell whitecell bacteria virus dna molecule crystal"],["基本形狀","box cylinder cone ball ring glassbox arrow"]],z=[["name","場景名稱","例：沙洲上的城",1],["subject","教學科目與適用年級","例：歷史，國中一年級",1],["bg","場景背景","地點、年代、環境與特色",2,1],["goal","學習目標","希望學生能解釋什麼？",2,1],["p1","觀察點一","在哪裡？要看什麼？",1,1],["p2","觀察點二","換個位置能發現什麼？",1,1],["p3","觀察點三（選填）","",1],["task","探索任務","學生要找出什麼證據？",2,1],["style","視覺風格（選填）","例：黃昏、晨霧、海底、室內",1],["ref","參考資料（選填）","課本單元、書名或網址",1]],A=t=>+(+t).toFixed(1),H=()=>ot.map(([t,e])=>`〔${t}〕`+e.split(" ").filter(a=>G[a]).map(a=>{let n=G[a],s=n.def;return`${a} ${n.zh} ${A(s.w)}×${A(s.h)}×${A(s.d)}${n.note?"（"+n.note+"）":""}`}).join("；")).join(`
`),T=t=>z.filter(e=>e[4]&&!String(t[e[0]]||"").trim()).map(e=>e[1]),it=`{
  "title": "洪水退去之後", "place": "古埃及　尼羅河谷",
  "intro": "河水淹了好幾個月，這幾天終於退了。村裡的人反而忙著下田。",
  "question": "尼羅河每年都淹水，古埃及人為什麼不搬走？",
  "sky": "sunset", "ground": "sand",
  "objects": [
    {"k":"river","id":"尼羅河","x":-17,"z":0,"w":14,"d":120},
    {"k":"field","id":"黑土田","x":-3,"z":5,"w":10,"d":14,"c":"#6f9440"},
    {"k":"hill","id":"高地","x":18,"z":-2,"w":28,"h":3.2,"d":26,"c":"#d8b77e"},
    {"k":"mudhouse","id":"村屋","x":19,"z":2,"on":"高地","r":-8},
    {"k":"palm","x":-9,"z":13,"row":[3,1,-11]},
    {"k":"stele","x":8,"z":6,"text":"水位","r":-40}
  ],
  "points": [
    {"name":"河邊的田","x":3,"z":15,"look":"黑土田","find":"拍下剛退水的田","clue":"田裡鋪了一層又黑又軟的泥，是河水從上游帶來的。隔壁沒淹到水的地方，只有黃沙。","type":"看到的"},
    {"name":"村口","x":9,"z":12,"look":"村屋","find":"拍下村子蓋在哪裡","clue":"房子全都蓋在高起來的地方，牆腳是乾的。路旁立著刻度，記錄每年水淹到多高。","type":"看到的"}
  ],
  "claims": [
    {"text":"氾濫會帶來肥沃的泥土，他們把田留在低處、把家搬到高處。","right":true},
    {"text":"他們不知道河水會淹，所以每年都嚇一跳。","why":"再看村口的照片：房子都蓋在哪裡？"},
    {"text":"因為整條河只有這裡沒有淹水。","why":"看看河邊那張照片，田裡的泥是從哪裡來的？"}
  ],
  "needs": [1, 2],
  "explain": "退水後留下的淤泥等於替田施一次肥。古埃及人把低處留給農作物，把家蓋在高地，還記錄水位來預估收成。",
  "source": "國中歷史課本「古埃及文明」單元",
  "demo": {
    "kind": "flood", "river": "尼羅河", "low": "低處的田", "high": "高地的村子",
    "ask": "如果有一年，尼羅河沒有淹水，會怎樣？",
    "guess": ["收成會更多", "收成變差，可能鬧飢荒", "沒有差別"], "answer": 2,
    "cases": [
      {"name":"水漲上來，又退了","flood":true,"say":"河水漫過低處的田，過了一段時間才退。田裡多了一層從上游帶來的黑泥，種子就種在上面。"},
      {"name":"那一年，水沒有來","flood":false,"say":"田沒有被淹，也就沒有新的黑泥。種子落在貧瘠的沙土裡，長得又矮又疏。"}
    ]
  }
}`,J=`【學生怎麼玩】
學生先看全景，走到觀察點，用相機拍下證據（照片背面會出現 clue），最後選一個推論，附上照片當作理由。每個觀察點要看到不同的東西，至少兩張照片合起來才能回答問題。

【內容】
1. question 是學生要回答的問題，看照片、想一想才答得出來，不要考背誦。
2. points 寫 2 到 4 個觀察點。find 告訴學生要拍什麼，不要洩漏答案。clue 用 40 到 70 字寫出在那裡看到什麼、代表什麼。type 填「看到的」「資料」或「推測」。
3. claims 寫 3 個推論：1 個最合理，標 "right": true；另外 2 個是學生常有的誤解，why 用一句話請學生回去看哪一張照片，不要直接說答案。
4. needs 是證明推論必須用到的照片編號，從 1 開始，至少兩張。
5. explain 用 2 到 3 句話說明這些照片怎麼合起來支持推論。
6. 只寫課本或可查證的內容。沒把握的年代、數字、人名不要寫。source 寫資料來源；準備單沒寫參考資料，就填「請老師補上資料來源」，不要編書名或網址。示意的地方要說明。
7. 使用臺灣的繁體中文，句子短，中學生看得懂。英語課的內容可以寫英文，英文的 clue 用 20 到 40 個單字。
8. 準備單沒寫到、但回答問題一定要看的東西，可以自己加物件或觀察點。

【擺放】
1. 單位是公尺。x 往右，z 往鏡頭（學生）的方向，y 往上，每種積木都可以加 y 表示底部的高度。河水和風都往 +z 的方向流。物件的正面朝 +z，r 是水平旋轉角度。
2. 主要物件放在 x −25 到 25、z −25 到 15 之間；山和遠方的建築可以放到 z −60。物件之間要留走道，不要重疊；疊在上面的、站在水裡的不算。
3. 觀察點的 x、z 是學生站的位置，離要看的東西 7 到 15 公尺，中間不要有東西擋住。look 只填一個最重要的物件 id，那個 id 一定要出現在 objects 裡；距離和遮擋都只看這個物件，山、月亮、遠方的建築可以更遠。要站在高處時，加上 "on":"物件id"；要抬高眼睛，用 "eye"（預設 1.7）。
4. 放 15 到 30 個物件，讓場景看起來完整：主角要大，旁邊有人、樹、器物當比例尺，遠處有背景。
5. w、h、d 是寬、高、深，不寫就用預設大小。c 是主要顏色（#rrggbb）。
6. 重複的東西用 "row":[數量,x間距,z間距]，從 x、z 開始往後排；"around":[數量,半徑] 和 "scatter":[數量,寬,深] 以 x、z 為中心。要放在別的東西上面，用 "on":"物件id"。
7. 積木裡沒有的東西，用最接近的積木代替，並加上 "label":"名稱"，名稱會浮在物件上方。label 最多用 5 個，不要用它洩漏答案。
8. 沒有下雨的天空；雨水只會出現在結尾演示的 seep。`,I=`【結尾演示 demo】
學生答對以後，先看一段可以切換條件的 3D 演示，親眼看到「為什麼會這樣」，再看 explain。從下面九種挑最能說明原因的一種。都不合適就不要寫 demo，不要硬湊。
共同欄位：kind 種類；ask 看之前先猜的問題，例如「如果少了它，會怎樣？」；guess 2 到 3 個猜測；answer 第幾個猜測正確，從 1 開始；cases 2 到 4 種情況，每種有 name 和 say。say 用 40 到 80 字，說明學生這時會看到什麼、為什麼。每種情況還可以加 objects（只在這個情況出現的積木）和 hide（要藏起來的物件 id；放在它上面的東西要另外列）。
- wind：風或水流繞過大樓、柱子，即時算出渦流和推力。加 "target":"物件id"；cases 加 "shape"：square 直角、notch 鋸齒角、chamfer 切角、round 圓柱、wing 流線型，可再加 "wind":0.5 到 1.4 的風速倍數、"damper":true 阻尼器。加 "read":"drag" 改成比較阻力大小，適合橋墩、機翼、車子。場景有河或海，會自動當成水流。
- flood：河水漲退、留下泥土、作物收成。場景要有 river 和 field。加 "river":"河的id"、"low":"低處的名稱"、"high":"高處的名稱"；cases 加 "flood":true 或 false。
- seep：雨水往土裡滲。加 "at":[x,z]，選一塊空地；cases 加 "layers":[{"grain":"soil","h":0.8,"name":"表土"}]，由上往下排。grain 由不透水到透水：asphalt 柏油、clay 黏土、soil 土、sand 沙、paver 透水磚、gravel 砂礫、stone 石塊。預設比較有多少雨水從表面流走；加 "wall":true 改成旁邊有擋土牆，土裡積太多水會把牆推倒。
- sight：從某個位置看不看得到、管不管得到移動的東西。地形和建築會擋住視線。加 "mover":"積木k"、"range":看得到或打得到的距離（不寫就只看有沒有被擋住）、"yes" 和 "no" 是範圍內外的文字；cases 加 "eye":"物件id" 或 [x,高度,z]、"path":[[x,z],[x,z]]。
- spread：消息或疾病在兩群人之間傳開。加 "news":["原本的","新的"]、"groups":[{"name":"","area":[x最小,z最小,x最大,z最大],"n":16}] 寫兩群、"door":[[x,z],[x,z]] 是中間的通道；cases 加 "open":true 或 false。
- grow：森林裡大樹倒下後，光照和小樹的變化。加 "years":40；cases 加 "fall":true 或 false。
- orbit：天體繞行和看到的形狀。場景要有 sun、earth 或 planet、moon。加 "light"、"center"、"body" 三個物件 id 和 "period":繞一圈幾天；cases 加 "at":第幾天。
- compare：拿掉或換上某個構造來比較。cases 用 hide 和 objects，再加 "marks":{"細胞壁":true,"葉綠體":false}，會變成對照表。
- route：走一趟，比較不同選擇的時間和後果。加 "start":"10:05"、"deadline":"10:40"、"pace":每公尺花幾分鐘；cases 加 "path":[[x,z],[x,z]]、"stops":[{"at":第幾個轉折點,"min":停幾分鐘,"say":""}]、"end":準時的結果、"late":遲到的結果。`,rt=`【畫面怎麼做出來的】讓你知道能做什麼、不能做什麼，不用寫程式
場景工坊會讀你的 JSON，用下面這些技術做成網頁：
- Three.js 0.180（WebGL 的 3D 引擎）：畫出場景、光線和影子
- GLSL 著色器：水面、天空和細胞膜
- InstancedMesh：row、around、scatter 重複出現的物件
- Raycaster：判斷拍照時有沒有拍到目標、有沒有被擋住
- Canvas 2D：label、招牌文字和地面紋理
- 格子波茲曼法（LBM）、彈簧阻尼模型、代理人模擬、粒子系統：結尾演示
- esbuild：存成一個雙擊就能開的 HTML
所有模型都是程式做的積木，所以不能指定外部的模型檔或圖片網址。`;function O(t){return`請依照我的「3D 場景準備單」，設計一個讓學生走進去觀察、找證據的 3D 場景。

只要輸出一段 JSON，放在程式碼區塊裡。不要寫網頁程式，不要建立檔案，也不要加其他說明。我會把這段 JSON 貼回場景工坊。

【我的 3D 場景準備單】
${z.map(([a,n])=>t[a]?.trim()&&`${n.replace("（選填）","")}：${t[a].trim()}`).filter(Boolean).join(`
`)||"（請自行設計一個適合中學課堂的場景）"}

${rt}

${J}

${I}

【積木 k】只能用下面這些名稱，後面是預設的寬×高×深
${H()}

【天空 sky】${Object.entries(nt).map(([a,n])=>`${a} ${n.zh}`).join("、")}
【地面 ground】${Object.entries(st).map(([a,n])=>`${a} ${n[0]}`).join("、")}
太空和細胞場景請用 "ground":"none"，並用 y 決定高低。

【格式範例】只參考格式，內容請換成我的場景
${it}`}var U=(t,e)=>`你給我的場景 JSON 沒辦法讀取。

問題：${t}

請修正後，重新輸出一次完整的 JSON，放在程式碼區塊裡，不要省略任何一段，也不要加其他說明。${e&&e.length<9e3?`

這是剛才的內容：
${e}`:""}`,R=(t,e,a)=>`這個 3D 場景還缺一些內容，請補上後輸出完整的 JSON，放在程式碼區塊裡，不要加其他說明。

需要補上或修正：
${[...t.map(n=>"- 缺少："+n),...e.map(n=>"- "+n)].join(`
`)}

目前的場景：
${JSON.stringify(a)}`,F=t=>`請替我的 3D 場景加上「結尾演示」，讓學生答對以後親眼看到原因。

其他內容請保留。完成後輸出完整的 JSON，放在程式碼區塊裡，不要省略，也不要加其他說明。

${I}

【積木 k】只能用下面這些名稱
${H()}

【目前的場景】
${JSON.stringify(t)}`,B=(t,e)=>`請修改我的 3D 場景。

我想改的地方：
${t.trim()}

其他內容請保留。修改後輸出完整的 JSON，放在程式碼區塊裡，不要省略，也不要加其他說明。

${J.slice(J.indexOf("【擺放】"))}

${I}

【積木 k】只能用下面這些名稱
${H()}

【目前的場景】
${JSON.stringify(e)}`;var{normalize:C,parseSpec:W,mount:lt,KIT:E,SKY:ct,GROUND:dt,DEMOS:X}=window.SCENE,L=window.SCENE_SAMPLES.SAMPLES,i=(t,e=document)=>e.querySelector(t),w=(t,e=document)=>[...e.querySelectorAll(t)],p=t=>String(t??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),V="pg.scene.v1",r={step:1,form:{},reply:"",raw:null,done:{}},d=null,y="text",h=null,Q=null,v=[];try{r={...r,...JSON.parse(localStorage.getItem(V)||"{}")}}catch{}var b=()=>{try{localStorage.setItem(V,JSON.stringify(r))}catch{}},j=(t,e)=>PG.copy(t,e),$=t=>{r.step=t,b(),w(".st").forEach(e=>{let a=+e.dataset.n;e.setAttribute("aria-current",a===t?"step":"false"),e.classList.toggle("ok",!!{1:!T(r.form).length,2:r.done.copied,3:r.raw,4:r.done.saved}[a])}),w(".pane").forEach(e=>e.hidden=+e.dataset.n!==t),d?.pause(t!==4),document.body.dataset.step=t,{1:D,2:ut,3:mt,4:ft}[t](),scrollTo(0,0)};w(".st").forEach(t=>t.onclick=()=>$(+t.dataset.n));function D(){i("#fields").innerHTML=z.map(([t,e,a,n,s])=>`<label class="f"><span>${p(e)}</span>${n>1?`<textarea data-k="${t}" rows="${n}" placeholder="${p(a)}">${p(r.form[t])}</textarea>`:`<input data-k="${t}" value="${p(r.form[t])}" placeholder="${p(a)}">`}</label>`).join(""),w("#fields [data-k]").forEach(t=>t.oninput=()=>{r.form[t.dataset.k]=t.value,b()}),i("#gal").innerHTML=L.map((t,e)=>`<button class="sm" data-i="${e}"><img src="thumb/${e}.jpg" alt=""><b>${p(t.cat)}</b><span>${p(t.spec.title)}</span></button>`).join(""),w("#gal .sm").forEach(t=>t.onclick=()=>pt(+t.dataset.i))}function pt(t){let e=L[t],a=i("#dlg");a.innerHTML=`<div class="hd"><img src="thumb/${t}.jpg" alt=""><div><p class="cat">${p(e.cat)}　${p(e.subject)}</p><h2>${p(e.spec.title)}</h2><p>${p(e.spec.question)}</p></div></div><div class="in"><div class="row"><button class="go" data-x="play">打開來玩</button><button class="sub" data-x="demo">直接看結尾演示</button><button class="txt" data-x="fill">填入這份準備單</button><button class="txt" data-x="no">關閉</button></div><h3>用到的技術</h3><ul class="tk">${TECH.demoUses(e.spec.demo.kind).map(([s,l])=>`<li><a href="../../tech/index.html#${s}" target="_blank">${p(TECH.by[s].name)}</a>${p(l)}</li>`).join("")}</ul><h3>複製指令</h3><div class="cps"><div><button class="sub" data-x="p1">貼回工坊的指令</button><p>AI 回覆一段設定，貼回來就能玩。最快，也最不容易出錯。</p></div><div><button class="sub" data-x="p2">從零製作的指令</button><p>請 Codex 或 Claude 自己寫整個網頁。能做工坊沒有的功能，也要花更多時間修改。</p></div></div></div>`;let n={name:e.brief.name,subject:e.subject,bg:e.brief.bg,goal:e.brief.goal,p1:e.brief.p1,p2:e.brief.p2,p3:e.brief.p3,task:e.brief.task,style:e.brief.style,ref:e.spec.source};a.showModal(),a.onclick=s=>{let l=s.target.dataset?.x;if(s.target===a||l==="no")return a.close();if(l==="p1")return j(O(n)+`

這個主題適合的結尾演示是「${e.spec.demo.kind}」：${e.spec.demo.ask}`,s.target);if(l==="p2")return j(TECH.buildScene(e.spec,e.brief,e.subject),s.target);if(l==="demo")return S(structuredClone(e.spec)),a.close(),$(4),void setTimeout(()=>d.demo(),60);l==="fill"&&(r.form=n,b(),a.close(),D(),f("已填入範例，改成你的題目就可以用了。")),l==="play"&&(S(structuredClone(e.spec)),a.close(),$(4))}}var f=(t,e)=>{let a=i("#say");a.textContent=t,a.className="on"+(e?" bad":""),clearTimeout(f.t),f.t=setTimeout(()=>a.className="",4200)};async function Z(t){try{let e=await PGDocx.rows(t),a=l=>PGDocx.get(e,l),n={name:a("場景名稱"),subject:a("教學科目"),bg:a("場景背景"),goal:a("學習目標"),p1:a("觀察點一"),p2:a("觀察點二"),p3:a("觀察點三"),task:a("探索任務"),style:a("視覺風格"),ref:a("參考圖")},s=Object.values(n).filter(Boolean).length;if(!s)return f("這份檔案的準備單還是空的。請直接在下面填寫。",1);for(let l in n)n[l]&&(r.form[l]=n[l]);b(),D(),f(`已從 Word 準備單填入 ${s} 個欄位。`)}catch(e){f(e.message+"。請改用手動填寫。",1)}}i("#doc").onchange=t=>{t.target.files[0]&&Z(t.target.files[0]),t.target.value=""};var q=i("#drop");addEventListener("dragover",t=>{t.preventDefault(),q.classList.add("on")});addEventListener("dragleave",t=>{t.relatedTarget||q.classList.remove("on")});addEventListener("drop",t=>{t.preventDefault(),q.classList.remove("on");let e=t.dataTransfer.files[0];e&&(/\.html?$/i.test(e.name)?et(e):Z(e))});i("#to2").onclick=()=>{let t=T(r.form);if(t.length){let e=z.find(a=>a[1]===t[0]);f("還沒填："+t.join("、"),1),i(`[data-k="${e[0]}"]`).focus();return}$(2)};i("#clear").onclick=()=>{confirm("清空這張準備單？")&&(r.form={},b(),D())};function ut(){let t=T(r.form),e=O(r.form);i("#pv").textContent=e,i("#pm").innerHTML=t.length?`還沒填：${p(t.join("、"))}。<button class="txt" id="bk">回去填</button>`:"",t.length&&(i("#bk").onclick=()=>$(1)),i("#cp").onclick=async a=>{await j(e,a.currentTarget),r.done.copied=1,b(),i('.st[data-n="2"]').classList.add("ok")}}i("#to3").onclick=()=>$(3);function mt(){let t=i("#rep");t.value=r.reply,t.oninput=()=>{r.reply=t.value,b(),clearTimeout(t.t),t.t=setTimeout(K,250)},K()}function K(){let t=i("#res"),e=i("#rep").value.trim();if(t.className="",i("#to4").disabled=!0,!e){t.innerHTML="";return}let a;try{a=W(e)}catch(c){t.className="bad",t.innerHTML=`<h3>還不能用</h3><p>${p(c.message)}</p><button class="go" id="fx">複製修正指令</button><p class="n">貼給同一個 AI 對話，再把新的回覆整段貼回來。</p>`,i("#fx").onclick=x=>j(U(c.message,e),x.currentTarget);return}let n=C(a),s=n.notes.filter(c=>c.k==="warn").map(c=>c.t),l=n.notes.filter(c=>c.k==="fix").map(c=>c.t);Q=a;let o=n.spec;i("#to4").disabled=!o.objects.length||!o.points.length;let u=n.miss.length||s.length;t.className=i("#to4").disabled?"bad":u?"mid":"good",t.innerHTML=`<h3>${i("#to4").disabled?"內容不完整":"可以玩了"}</h3><p class="t">${p(o.title)}</p><p>${o.objects.length} 個物件、${o.points.length} 個觀察點、${o.claims.length} 個推論${o.demo?`、結尾演示「${X[o.demo.kind][0]}」`:""}</p>${u?`<ul>${[...n.miss.map(c=>"缺少"+c),...s].map(c=>`<li>${p(c)}</li>`).join("")}</ul><button class="sub" id="ms">複製補充指令</button>`:""}${l.length?`<ul class="n">${l.map(c=>`<li>${p(c)}</li>`).join("")}</ul>`:""}`,u&&(i("#ms").onclick=c=>j(R(n.miss,s,a),c.currentTarget))}i("#to4").onclick=()=>{S(Q),$(4)};function S(t){r.raw&&v.push(JSON.stringify(r.raw)),v=v.slice(-20),r.raw=t,r.loaded=0,h=null,b(),d&&(d._raw=null)}function ft(){r.raw||(S(structuredClone(L[0].spec)),f("還沒有自己的場景，先打開一個範例。")),!(!d&&(d=lt(i("#stage"),{onState:t=>{t==="win"&&PG.stamp("make-scene"),(t==="fp"||t==="over")&&g()}}),!d))&&(d.pause(!1),d._raw!==r.raw&&k(),g())}function k(t){let e=d.load(r.raw,t);d._raw=r.raw,d._n=e,e.notes.length&&!t&&f(e.notes[0].t),h&&d.select(h),b()}var P=()=>{v.push(JSON.stringify(r.raw)),v=v.slice(-20)},ht=(t,e)=>{P();let a=r.raw,n=t.split(".");for(let s of n.slice(0,-1))a=a[s]??(a[s]={});a[n.at(-1)]=e,k(!0)},m=(t,e,a,n=1)=>`<label class="f"><span>${t}</span>${n>1?`<textarea rows="${n}" data-p="${e}">${p(a)}</textarea>`:`<input data-p="${e}" value="${p(a)}">`}</label>`,Y=(t,e,a)=>Object.entries(t).map(([n,s])=>`<option value="${n}" ${n===e?"selected":""}>${a(s)}</option>`).join("");w(".tabs button").forEach(t=>t.onclick=()=>{y=t.dataset.t,g()});function g(){let t=i("#body");if(!r.raw||!d?.spec)return;w(".tabs button").forEach(n=>n.setAttribute("aria-selected",n.dataset.t===y));let e=r.raw,a=d.spec;if(e.points||(e.points=[]),e.claims||(e.claims=[]),i("#un").disabled=!v.length,y==="text"&&(t.innerHTML=m("標題","title",e.title)+m("地點","place",e.place)+m("開場情境","intro",e.intro,2)+m("要回答的問題","question",e.question,2)+e.points.map((n,s)=>`<h4>觀察點 ${s+1}</h4>`+m("名稱",`points.${s}.name`,n.name)+m("請學生拍什麼",`points.${s}.find`,n.find)+m("照片背面的線索",`points.${s}.clue`,n.clue,3)).join("")+e.claims.map((n,s)=>`<h4>推論 ${s+1}${n.right?"（最合理）":""}</h4>`+m("說法",`claims.${s}.text`,n.text,2)+(n.right?"":m("選錯時的提示",`claims.${s}.why`,n.why,2))).join("")+"<h4>最後</h4>"+m("解釋","explain",e.explain,4)+m("資料來源","source",e.source,2)+m("製作者（選填）","author",e.author)+(a.demo?`<h4>結尾演示：${X[a.demo.kind][0]}</h4><button class="sub" id="pd">現在就看</button>`+m("先猜的問題","demo.ask",e.demo.ask,2)+(e.demo.guess||[]).map((n,s)=>m(`猜測 ${s+1}${s+1===+e.demo.answer?"（正確）":""}`,`demo.guess.${s}`,n)).join("")+e.demo.cases.map((n,s)=>m(`情況 ${s+1}`,`demo.cases.${s}.name`,n.name)+m("說明",`demo.cases.${s}.say`,n.say,4)).join(""):'<h4>結尾演示</h4><p>還沒有。可以請 AI 加一段，讓學生答對後親眼看到原因。</p><button class="sub" id="ad">複製加上演示的指令</button><p class="n">把 AI 的回覆貼到「請 AI 改」。</p>'),i("#pd")&&(i("#pd").onclick=()=>d.demo()),i("#ad")&&(i("#ad").onclick=n=>j(F(r.raw),n.currentTarget))),y==="scene"){let n=d.mode==="fp",s=d.at(),l=a.objects.find(o=>o.id===h);t.innerHTML=`<label class="f"><span>天空</span><select data-p="sky">${Y(ct,a.sky,o=>o.zh)}</select></label><label class="f"><span>地面</span><select data-p="ground">${Y(dt,a.ground,o=>o[0])}</select></label><h4>觀察點的位置</h4>${n?`<p>用 W A S D 或方向鍵走到想要的位置，再按按鈕。</p><div class="row">${a.points.map((o,u)=>`<button class="sub" data-st="${u}">設為觀察點 ${u+1}</button>`).join("")}</div>`:"<p>先點場景裡的編號走進去，走到想要的位置，再回來設定。</p>"}
<h4>物件</h4><label class="f"><span>點場景裡的物件，或從這裡選</span><select id="os"><option value="">選一個物件</option>${a.objects.map(o=>`<option ${o.id===h?"selected":""} value="${p(o.id)}">${p(o.id===o.k||/^[a-z0-9]+$/i.test(o.id)?E[o.k].zh.split(/[（、]/)[0]+" "+o.id:o.id)}</option>`).join("")}</select></label>${l?`<div class="mv"><button data-m="x-">← 左</button><button data-m="x+">右 →</button><button data-m="z-">往後</button><button data-m="z+">往前</button><button data-m="r-">左轉</button><button data-m="r+">右轉</button><button data-m="s+">放大</button><button data-m="s-">縮小</button><button data-m="y+">升高</button><button data-m="y-">降低</button><label>顏色<input type="color" id="oc" value="${/^#[0-9a-f]{6}$/i.test(l.c||"")?l.c:/^#[0-9a-f]{6}$/i.test(E[l.k].def.c)?E[l.k].def.c:"#cccccc"}"></label><button data-m="del" class="del">刪除</button></div>`:""}<label class="f"><span>加一個積木</span><select id="ad"><option value="">選積木</option>${Object.entries(E).map(([o,u])=>`<option value="${o}">${u.zh}</option>`).join("")}</select></label>`,w("[data-st]",t).forEach(o=>o.onclick=()=>{let u=+o.dataset.st,c=d.stand(),x={...e.points[u],...c};a.points[s]?.on?x.on=a.points[s].on:delete x.on,P(),e.points[u]=x,k(!0),f(`觀察點 ${u+1} 已經移到這裡。`),g()}),i("#os").onchange=o=>{h=o.target.value||null,d.select(h),g()},i("#ad").onchange=o=>{if(!o.target.value)return;P();let u=d.spec.objects,c="新的"+E[o.target.value].zh.split(/[（、]/)[0]+(u.length+1);e.objects.push({k:o.target.value,id:c,x:0,z:10}),h=c,k(!0),g(),f("已放在場景前方，用按鈕移到想要的位置。")},w("[data-m]",t).forEach(o=>o.onclick=()=>_(u=>{let c=o.dataset.m;if(c==="del")return!1;let x=c[1]==="+"?1:-1,at=E[u.k].def;if(c[0]==="s")for(let M of["w","h","d"])u[M]=+((+u[M]||at[M])*(x>0?1.15:.87)).toFixed(2);else c[0]==="r"?u.r=((+u.r||0)-x*15+360)%360:u[c[0]]=+((+u[c[0]]||0)+x*(c[0]==="y"?.5:1)).toFixed(1)})),l&&(i("#oc").onchange=o=>_(u=>{u.c=o.target.value}))}y==="ai"&&(t.innerHTML=`<label class="f"><span>想改什麼？直接用說的</span><textarea id="want" rows="5" placeholder="例：把時間改成晚上，城門前多一隊士兵，第二個觀察點改到城牆上往下看。">${p(r.want)}</textarea></label><button class="go wide" id="ec">複製修改指令</button><p>貼給 Codex 或 Claude，再把回覆整段貼到這裡：</p><textarea id="er" rows="6" placeholder="貼上 AI 的回覆"></textarea><p id="em" role="status"></p>`,i("#want").oninput=n=>{r.want=n.target.value,b()},i("#ec").onclick=n=>{if(!r.want?.trim())return i("#want").focus(),f("先寫想改什麼。",1);j(B(r.want,r.raw),n.currentTarget)},i("#er").oninput=n=>{let s=n.target.value.trim();if(s)try{let l=W(s),o=C(l);if(!o.spec.objects.length||!o.spec.points.length)throw new Error("回覆裡沒有完整的場景，請 AI 重新輸出整份 JSON。");S(l),k(),n.target.value="",f("已換成新的場景。不滿意可以按「復原」。"),g()}catch(l){i("#em").textContent=l.message}}),w("[data-p]",t).forEach(n=>n.onchange=()=>ht(n.dataset.p,n.value))}function _(t){let e=d.spec.objects.findIndex(n=>n.id===h),a=r.raw.objects.filter(n=>n&&typeof n=="object")[e];a&&(P(),a.id=h,t(a)===!1&&(r.raw.objects.splice(r.raw.objects.indexOf(a),1),h=null),k(!0),g())}{let t,e=i("#stage");e.addEventListener("pointerdown",a=>t=[a.clientX,a.clientY],!0),e.addEventListener("click",a=>{if(y!=="scene"||a.target.tagName!=="CANVAS"||!t||Math.hypot(a.clientX-t[0],a.clientY-t[1])>5)return;let n=d.pickAt(a.clientX,a.clientY);h=n,d.select(n),g()})}i("#un").onclick=()=>{let t=v.pop();t&&(r.raw=JSON.parse(t),h=null,k(!0),g())};i("#re").onclick=()=>d.restart();i("#dm").onclick=()=>{d.demo()||(y="text",g(),f("這個場景還沒有結尾演示。可以請 AI 加一段。",1))};i("#hide").onclick=()=>{document.body.classList.toggle("wide"),i("#hide").textContent=document.body.classList.contains("wide")?"打開修改欄":"收起修改欄"};function tt(t){let e=C(t).spec,a=JSON.stringify(t).replace(/</g,"\\u003c");return`<!DOCTYPE html>
<html lang="zh-Hant-TW">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${p(e.title)}</title>
<meta name="description" content="${p(e.question)}">
<style>html,body{margin:0;height:100%;background:#1d2b30;overflow:hidden}#app{position:fixed;inset:0;height:100dvh}</style>
</head>
<body>
<div id="app"></div>
<!-- 場景內容：文字和擺設都在這一段，可以請 AI 修改 -->
<script type="application/json" id="scene">${a}<\/script>
<script>
${window.scenePlayer.toString()}
scenePlayer().mount(document.getElementById('app')).load(JSON.parse(document.getElementById('scene').textContent));
<\/script>
</body>
</html>
`}i("#sv").onclick=async()=>{document.activeElement?.dataset?.p&&document.activeElement.blur();let t=C(r.raw);if(t.miss.length&&!confirm("還缺少："+t.miss.join("、")+`。
要先存檔嗎？`))return;let e=tt(r.raw),a=new Blob([e],{type:"text/html"}),n="index.html";try{if(window.showSaveFilePicker){let l=await showSaveFilePicker({suggestedName:"index.html",types:[{description:"網頁",accept:{"text/html":[".html"]}}]}),o=await l.createWritable();await o.write(a),await o.close(),n=l.name}else throw 0}catch(l){if(l?.name==="AbortError")return;let o=document.createElement("a");o.href=URL.createObjectURL(a),o.download="index.html",o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),4e3),n="「下載」資料夾的 index.html"}r.done.saved=1,b(),PG.stamp("make-scene"),i('.st[data-n="4"]').classList.add("ok");let s=i("#dlg");s.innerHTML=`<div class="in"><h2>存好了</h2><p>檔案：${p(n)}</p><p>雙擊就能玩，不需要網路。要讓學生用網址打開，請接著發布到 GitHub Pages。上傳時檔名一定要是 index.html。</p><div class="row"><a class="go" href="../../publish/index.html">發布成網址</a><button class="txt" data-x="no">繼續修改</button></div></div>`,s.showModal(),s.onclick=l=>{(l.target===s||l.target.dataset?.x==="no")&&s.close()}};async function et(t){try{let e=await t.text(),a=e.match(/<script type="application\/json" id="scene">([\s\S]*?)<\/script>/);if(!a)throw 0;S(JSON.parse(a[1])),$(4),f("已打開「"+(r.raw.title||t.name)+"」，可以繼續修改。")}catch{f("這個檔案不是場景工坊存的網頁。",1)}}i("#op").onchange=t=>{t.target.files[0]&&et(t.target.files[0]),t.target.value=""};addEventListener("beforeunload",b);var N=new URLSearchParams(location.search);N.get("sample")!=null&&L[N.get("sample")]?(S(structuredClone(L[N.get("sample")].spec)),$(4),N.has("demo")&&(document.body.classList.add("wide"),i("#hide").textContent="打開修改欄",setTimeout(()=>d.demo(),60))):$(r.step||1);window.SCENE_APP={page:tt,go:$,makePrompt:()=>O(r.form),get D(){return r},get P(){return d}};})();
