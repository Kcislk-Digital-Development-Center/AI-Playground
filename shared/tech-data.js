// 技術套件總表。查詢頁、六款遊戲的「給老師」、工坊和首頁的指令都讀這一份，改文字只要改這裡。
// 版本與授權查證於 2026-12-31，之後可能更新，正式使用前請點官網再看一次。
window.TECH = (() => {
  const CATS = [['3d', '做出立體世界'], ['2d', '畫圖和動畫'], ['sim', '模擬真實現象'], ['map', '放進地圖'], ['ai', '看懂手勢、照片、文字'], ['story', '寫會分支的故事'], ['sound', '聲音和說話'], ['math', '圖表和數學'], ['device', '鏡頭和手機感應'], ['pub', '存檔、打包、發布']];
  // open：dbl 雙擊就能玩、pack 要先打包、web 要放上網址、net 需要網路、tool 製作時才用
  const OPEN = { dbl: ['雙擊就能玩', '檔案放進資料夾，學生沒有網路也能用。'], pack: ['要先打包', '請 AI 用 esbuild 打包，打包後就能雙擊開啟。'], web: ['要放上網址', '雙擊會被瀏覽器擋住，放上 GitHub Pages 才能用。'], net: ['需要網路', '使用時會連到外部服務。'], tool: ['製作時才用', '老師或 AI 做作品時用，學生不用安裝。'] };
  const SUBS = ['國文', '英語', '數學', '社會', '自然', '藝能', '資訊'];
  const T = (id, name, zh, cat, open, subs, o) => ({ id, name, zh, cat, open, subs: subs.split(' '), ...o });
  const MIT = 'MIT，免費', APA = 'Apache-2.0，免費', STD = '瀏覽器內建，免費';
  const ITEMS = [
    /* ---- 立體世界 ---- */
    T('three', 'Three.js', '網頁 3D 引擎', '3d', 'dbl', '國文 英語 數學 社會 自然 藝能', { what: '在網頁裡蓋出可以走動、可以轉著看的 3D 世界。', teach: '走進古城、細胞或星空，換個位置就看到不同的證據。', watch: '最後一個能直接雙擊使用的版本是 r160，遊樂場的 lib 資料夾裡就有。更新的版本要請 AI 用 esbuild 打包。', ver: '最新 0.188.0，遊樂場用 0.160 和 0.180', lic: MIT, url: 'https://threejs.org/', ask: '用 Three.js 做 3D 畫面。請用 lib/three.min.js（r160，可以雙擊開啟的最後一版）；要用更新的版本，就用 esbuild 打包成一般的 script，不要用 type="module"。' }),
    T('glsl', 'GLSL', '著色器', '3d', 'dbl', '自然 藝能', { what: '寫給顯示卡的小程式，做出水波、火光、霧和透光的薄膜。', teach: '海水越深越藍、細胞膜邊緣發亮、月球明暗交界。', watch: '要搭配 Three.js 或 WebGL。程式裡只能用英文，中文只能寫在註解。', lic: STD, url: 'https://thebookofshaders.com/?lan=ch', ask: '水面、天空和霧用 GLSL 著色器寫，放在 Three.js 的 ShaderMaterial 裡，不要用圖片貼圖。' }),
    T('raycaster', 'Raycaster', '射線判斷', '3d', 'dbl', '數學 社會 自然', { what: '從眼睛射出一條線，知道你點到什麼、中間有沒有被擋住。', teach: '站在這裡看不看得到敵船？燈塔的光照不照得到港口？', watch: '是 Three.js 裡的功能，不用另外下載。', lic: MIT, url: 'https://threejs.org/docs/#api/en/core/Raycaster', ask: '用 Three.js 的 Raycaster 判斷學生看到或點到哪個物件，中間被擋住就不算。' }),
    T('instanced', 'InstancedMesh', '大量複製', '3d', 'dbl', '數學 社會 自然', { what: '一次畫出幾千棵樹、幾萬塊磚，畫面還是很順。', teach: '一片森林、一座城、一群遷徙的鳥。', watch: '是 Three.js 裡的功能。適合外形相同的東西，每一個還是可以有不同的大小、位置和顏色。', lic: MIT, url: 'https://threejs.org/docs/#api/en/objects/InstancedMesh', ask: '重複出現的東西（磚塊、樹、人群）用 Three.js 的 InstancedMesh 畫，讓學校的舊電腦也跑得順。' }),
    T('babylon', 'Babylon.js', '另一套 3D 引擎', '3d', 'dbl', '數學 社會 自然 藝能', { what: '和 Three.js 做的事很像，鏡頭、碰撞和操作介面內建得比較多。', teach: '虛擬實驗室、博物館展間、機械構造拆解。', watch: '檔案約 9 MB，第一次打開比較慢。和 Three.js 選一套就好，不要混用。', ver: '9.40.0', lic: APA, url: 'https://www.babylonjs.com/', ask: '用 Babylon.js（babylonjs@9.40.0）做 3D 畫面，把 babylon.js 放進 lib 資料夾，用一般的 <script src> 載入。' }),
    T('aframe', 'A-Frame', '用標籤擺 3D 場景', '3d', 'dbl', '英語 社會 藝能 資訊', { what: '像寫網頁一樣用標籤擺 3D 物件，學生也改得動。', teach: '學生自己布置展覽館，或做一個可以戴 VR 眼鏡看的房間。', watch: '雙擊時讀不到旁邊的模型和圖片，要放上網址，或只用內建的基本形狀。', ver: '1.8.0', lic: MIT, url: 'https://aframe.io/', ask: '用 A-Frame（aframe@1.8.0）做 3D 場景，只用內建的基本形狀和顏色，把 aframe 放進 lib 資料夾。' }),
    T('modelviewer', 'model-viewer', '3D 模型展示', '3d', 'web', '社會 自然 藝能', { what: '在網頁放一個可以旋轉放大的 3D 模型。', teach: '轉著看一件文物、一顆頭骨、學生自己捏的作品。', watch: '模型檔的授權要另外確認。雙擊時讀不到模型檔，放上網址就正常。', ver: '4.4.0', lic: APA, url: 'https://modelviewer.dev/', ask: '用 <model-viewer>（@google/model-viewer@4.4.0）展示我提供的 .glb 模型，可以旋轉和放大，點選標記會出現說明。' }),
    T('blender', 'Blender', '3D 建模軟體', '3d', 'tool', '藝能 資訊', { what: '免費的 3D 建模軟體，做好的模型可以放進網頁。', teach: '藝術課自己建一件文物，再放進 3D 展間。', watch: '要安裝，也要花時間學。匯出時選 .glb，貼圖用 PNG 或 JPEG。', ver: '5.3.1', lic: 'GPL，免費', url: 'https://www.blender.org/', ask: '我會用 Blender 做模型並匯出成 .glb。請告訴我尺寸、原點和面數要怎麼設定，再把它放進 Three.js 場景。' }),
    T('webgl', 'WebGL', '顯示卡繪圖', '3d', 'dbl', '資訊', { what: '讓網頁直接使用顯示卡畫圖，Three.js 就是建在它上面。', teach: '通常不用直接碰。知道名稱，看到「不支援 WebGL」就知道是顯示卡或瀏覽器的問題。', watch: '雙擊開啟時，旁邊的圖片不能當貼圖，要把圖片寫進程式裡。', lic: STD, url: 'https://developer.mozilla.org/zh-TW/docs/Web/API/WebGL_API', ask: '瀏覽器不支援 WebGL 時，顯示一句看得懂的中文說明，並改用 2D 畫面讓學生繼續。' }),
    T('webxr', 'WebXR', 'VR 與 AR', '3d', 'web', '社會 自然 藝能', { what: '讓網頁場景用 VR 眼鏡或手機 AR 觀看。', teach: '站在金字塔前面抬頭看，感覺真正的大小。', watch: 'iPhone、iPad 的 Safari 不支援。上課前一定要用學生的裝置試過。', lic: STD, url: 'https://immersiveweb.dev/', ask: '在 Three.js 場景加上 WebXR 的 VR 模式，沒有 VR 裝置時照樣可以用滑鼠和觸控操作。' }),
    /* ---- 平面 ---- */
    T('canvas', 'Canvas 2D', '網頁畫布', '2d', 'dbl', '國文 英語 數學 社會 自然 藝能', { what: '在網頁上用程式畫圖，每秒重畫幾十次就變成動畫。', teach: '拋物線的軌跡、手繪地圖、皮影戲、蓋章和塗色。', watch: '圖片要寫進程式裡，才能再讀取像素或存檔。', lic: STD, url: 'https://developer.mozilla.org/zh-TW/docs/Web/API/Canvas_API', ask: '畫面用瀏覽器內建的 Canvas 2D 畫，人物和背景都用程式畫，不要用外部圖片。' }),
    T('svg', 'SVG', '向量圖', '2d', 'dbl', '國文 數學 社會 自然 藝能', { what: '放大也不會糊的圖，圖上的每個部分都可以點。', teach: '點選人體器官、電路圖、族譜和句子結構圖。', watch: '要能點選，SVG 必須直接寫在網頁裡，不能當成圖片插入。', lic: STD, url: 'https://developer.mozilla.org/zh-TW/docs/Web/SVG', ask: '示意圖用 SVG 直接寫在 HTML 裡，每個部分都能點選，點了會變色並出現說明。' }),
    T('cssanim', 'CSS 動畫', '介面動畫', '2d', 'dbl', '國文 英語 藝能', { what: '讓文字和卡片淡入、翻面、移動，不用另外裝東西。', teach: '翻面單字卡、詩句一行一行出現。', watch: '大幅晃動會讓部分學生頭暈，請 AI 加上「減少動態」的判斷。', lic: STD, url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Animations', ask: '翻卡和換場用 CSS 動畫，並加上 prefers-reduced-motion：學生電腦設定減少動態時，就不要播動畫。' }),
    T('phaser', 'Phaser', '2D 遊戲引擎', '2d', 'dbl', '國文 英語 數學 社會 自然 資訊', { what: '做平面遊戲用的引擎，角色、關卡、碰撞和分數都有現成功能。', teach: '跳平台收集單字、經營一座城市、躲開障礙的闖關遊戲。', watch: '網路上的教學多半是 3.x，和 4.x 不完全相同，指令要寫清楚版本。圖片和音檔要寫進程式，才能雙擊開啟。', ver: '4.3.0', lic: MIT, url: 'https://docs.phaser.io/', ask: '用 Phaser 4（phaser@4.3.0）做 2D 遊戲，把 dist/phaser.min.js 放進 lib 資料夾。圖案用程式畫，不要讀外部圖片和音檔。' }),
    T('p5', 'p5.js', '給初學者的創作程式', '2d', 'dbl', '數學 藝能 資訊', { what: '幾行程式就能畫出會動的圖，學生看得懂也改得動。', teach: '碎形、對稱圖案、會跟著音量變化的畫。', watch: '2.x 和舊教學的寫法不同。照舊書或舊影片學，要指定 1.11.13。', ver: '2.4.0，舊版 1.11.13', lic: 'LGPL-2.1，免費', url: 'https://p5js.org/', ask: '用 p5.js（p5@1.11.13）寫，把 lib/p5.min.js 放進資料夾。程式要短，每一段加上中文註解，讓學生可以自己改數字。' }),
    T('pixi', 'PixiJS', '快速 2D 繪圖', '2d', 'dbl', '自然 藝能', { what: '同時畫出很多圖案和特效，速度比 Canvas 2D 快。', teach: '上千隻魚的洄游、煙火、會散開的墨水。', watch: '只負責畫，沒有關卡和物理。8.x 的啟動寫法和舊教學不同。', ver: '8.24.0', lic: MIT, url: 'https://pixijs.com/', ask: '用 PixiJS 8（pixi.js@8.24.0）畫大量移動的圖案，把 dist/pixi.min.js 放進 lib 資料夾，記得先 await app.init()。' }),
    T('gsap', 'GSAP', '動畫時間軸', '2d', 'dbl', '國文 社會 藝能', { what: '把很多動畫排成一條時間軸，可以暫停、倒轉、慢放。', teach: '一步一步播放戰役經過、機械運作、書法筆順。', watch: '免費，但不是開源授權，不能移除版權聲明。', ver: '3.15.1', lic: 'GSAP 專用授權，免費', url: 'https://gsap.com/', ask: '用 GSAP（gsap@3.15.1）的 timeline 排動畫，加上播放、暫停和可以拖的進度條，把 dist/gsap.min.js 放進 lib 資料夾。' }),
    T('rough', 'Rough.js', '手繪風線條', '2d', 'dbl', '國文 數學 藝能', { what: '讓線條和圖形看起來像手畫的。', teach: '手繪風的概念圖、地圖和數學圖形。', watch: '只管線條的樣子，動畫和互動要另外寫。', ver: '4.6.6', lic: MIT, url: 'https://roughjs.com/', ask: '圖形用 Rough.js（roughjs@4.6.6）畫成手繪風，把 bundled/rough.js 放進 lib 資料夾。' }),
    /* ---- 模擬 ---- */
    T('matter', 'Matter.js', '2D 物理引擎', 'sim', 'dbl', '數學 自然 藝能', { what: '算出重力、碰撞、摩擦和翻滾，東西會自己掉、自己滾。', teach: '拋體運動、槓桿、蓋一座撐得住的橋、骨牌。', watch: '只有平面，沒有水和風。數字要和真實單位對得上，請 AI 說明一公尺等於幾個像素。', ver: '0.20.0', lic: MIT, url: 'https://brm.io/matter-js/', ask: '用 Matter.js（matter-js@0.20.0）算重力和碰撞，檔案用 lib/matter.min.js。單位用公尺和秒，固定每秒算 120 次，同樣的設定每次結果都一樣。' }),
    T('planck', 'Planck.js', '另一套 2D 物理引擎', 'sim', 'dbl', '數學 自然', { what: 'Box2D 的網頁版，做關節、馬達和連桿比較穩。', teach: '齒輪、曲柄、吊車和機械手臂。', watch: '單純的拋和撞用 Matter.js 就夠。要裝的套件名稱是 planck，不是 planck-js。', ver: '1.5.1', lic: MIT, url: 'https://piqnt.com/planck.js/', ask: '用 Planck.js（planck@1.5.1）做有關節和馬達的機構，把 dist/planck.min.js 放進 lib 資料夾，單位用公尺和公斤。' }),
    T('rapier', 'Rapier', '3D 物理引擎', 'sim', 'pack', '數學 自然', { what: '算立體的碰撞和堆疊，搭配 Three.js 使用。', teach: '立體的骨牌、撞球、地震時的積木房子。', watch: '要請 AI 用 esbuild 打包，才能雙擊開啟。', ver: '0.21.0', lic: APA, url: 'https://rapier.rs/', ask: '用 Rapier（@dimforge/rapier3d-compat@0.21.0）算立體碰撞，用 Three.js 畫出來，一起用 esbuild 打包成一般的 script。先 await RAPIER.init() 再開始。' }),
    T('lbm', '格子波茲曼法', '流體模擬，簡稱 LBM', 'sim', 'dbl', '數學 社會 自然', { what: '把空間切成很多小格，算出風或水怎麼繞過東西、捲成渦流。', teach: '101 的轉角為什麼做成鋸齒？橋墩、機翼和球為什麼是那個形狀？', watch: '是一種計算方法，不是套件，請 AI 直接寫。課堂用的是簡化的平面模型，適合比較，不能當成工程數據。', lic: '計算方法，免費', url: 'https://en.wikipedia.org/wiki/Lattice_Boltzmann_methods', ask: '用格子波茲曼法（LBM，D2Q9，加上 Smagorinsky 亂流模型）即時計算風場，網格約 176×108，出口加緩衝區，避免反射讓計算爆掉。用兩種顏色的煙線顯示渦流，用箭頭顯示推力，可以切換物體的形狀來比較。' }),
    T('stock', '存量與流量模擬', '系統動力學，stock and flow', 'sim', 'dbl', '數學 公民 自然', { what: '記住一樣東西現在有多少，每過一天加上進來的、減掉出去的，一直往下算，畫成折線圖。', teach: '存款、人口、血糖、水庫、疫情，哪一天會用完或爆滿？早一點改和晚一點改差多少？', watch: '是一種計算方法，不是套件，請 AI 直接寫。規則是人訂的，結果只跟規則一樣準，要告訴學生省略了什麼。一步跨太大會算過頭，一天至少算一次。', lic: '計算方法，免費', url: 'https://en.wikipedia.org/wiki/Stock_and_flow', ask: '用存量與流量（stock and flow）寫模擬：一個變數存「現在有多少」，每一步用固定的時間間隔加上流入、減掉流出，畫面更新快慢不能影響結果。學生可以隨時改流出的大小，折線圖馬上畫出照現在這樣下去哪一天會歸零。亂數事件用固定的日期表，全班看到的結果才會一樣。', kw: '經營 資源 預算 存款 人口 疫情 糧食 庫存 缺水 變化率 一次函數' }),
    T('pipes', '格子水流', '淺水模擬，虛擬水管法', 'sim', 'dbl', '地理 歷史 自然', { what: '把地形切成小格，每一格記住地有多高、水有多深，一直算水往旁邊哪一格流。', teach: '這裡挖一個口，水會跑去哪裡？颱風天社區哪一條路先淹？', watch: '是一種計算方法，不是套件，請 AI 直接寫。適合比較「改了地形會怎樣」，不能拿來預測真的淹水。', lic: '計算方法，免費', url: 'https://en.wikipedia.org/wiki/Shallow_water_equations', ask: '用虛擬水管法（virtual pipes）做淺水模擬：地形高度和水深各存一張約 150×120 的格子，每一格和上下左右四格之間有流量，流量依水面高低差更新，再限制流出的量不能超過這一格的水。讓學生按住地面就能挖低或填高，水要立刻跟著改道。水深不到 1 公分就當成乾的。' }),
    T('darcy', '土裡的水流', '滲流模擬，達西定律', 'sim', 'dbl', '自然 地理', { what: '算水在泥土和石頭的縫裡怎麼走。縫大的走得快，縫小的走得慢，走不掉的就積起來。', teach: '擋土牆為什麼要留孔？哪一種土下雨後最容易積水？', watch: '是計算方法，不是套件，請 AI 直接寫。水在石頭裡和在土裡的速度可以差上百倍，步伐沒設好會算爆，要請 AI 用隱式解法。只適合拿來比大小，不能用來設計真的邊坡。', lic: '計算方法，免費', url: 'https://en.wikipedia.org/wiki/Darcy%27s_law', ask: '把土切成一條一條直的柱子，每一條記住水面多高。每一種土給一個透水係數，相鄰的柱子之間依水面高低差流動（達西定律），水面用三對角矩陣一次解出來，步伐大也不會算爆。學生換一種土，水面要馬上跟著升降。' }),
    T('viewshed', '看得到和看不到的地方', '可視範圍計算', 'sim', 'dbl', '歷史 數學 地理', { what: '從一個點往四周看，算出哪些地方會被牆或山擋住，再把看不到的塗上顏色。', teach: '城牆的角落為什麼要蓋成尖的？監視器裝在哪裡才沒有死角？', watch: '是計算方法，不是套件，請 AI 直接寫。格子切太細會慢，先用半公尺一格試，對稱的圖形只算四分之一就好。學生拖動的時候，把算過的結果記起來。', lic: '計算方法，免費', url: 'https://en.wikipedia.org/wiki/Visibility_polygon', ask: '平面圖用多邊形表示，地面切成半公尺一格。每一格和每一個觀察點連一條線，線段碰到牆就算看不到，再加上最遠距離和可以轉動的角度。所有觀察點都看不到的格子塗成紅色，並且算出總面積。學生拖動牆角時，紅色要馬上更新。' }),
    T('gapmodel', '搶光的小樹', '林窗模型（gap model）', 'sim', 'dbl', '自然 生物 數學', { what: '一小塊地上有很多棵樹，每年算一次：誰比較高、照到多少光、能長多少，再決定哪幾棵活得下來。', teach: '大樹倒了以後誰會長上去？種太密的菜為什麼長不大？', watch: '是計算方法，不是套件，請 AI 直接寫。規則一定是簡化過的，要在說明頁寫清楚少算了什麼。每一種玩法先用程式跑幾千次，確認沒有一招必勝，也沒有人一定會輸。', lic: '計算方法，免費', url: 'https://emf.creaf.cat/external_models/jabowa', ask: '每棵樹記三個數字：高度、葉子的量、存起來的養分。每年先算照到的光，比它高又靠得近的樹會擋掉一部分，再用光和葉子算出今年有幾份養分，讓學生分給長高、長葉子和存起來。鄰居用同一套規則自己長，結果不要寫死。' }),
    T('ephem', '太陽和月亮在哪裡', '天文位置計算（星曆）', 'sim', 'dbl', '地球科學 地理 數學 歷史', { what: '輸入日期、時間和緯度、經度，算出太陽和月亮在哪個方向、多高、亮多少、幾點升起。', teach: '今天晚上的月亮在哪裡？古代的人怎麼用月亮算日子？南半球看到的月亮為什麼轉了方向？', watch: '公式很長，讓 AI 寫完一定要拿幾天的真資料來對，中央氣象署網站查得到日月出沒時間。特別注意時區，差八小時是最常見的錯。不想自己寫公式，可以用 SunCalc 這個小套件。', lic: 'BSD 2-Clause，免費', url: 'https://github.com/mourner/suncalc', ask: '用台灣時間、緯度 23.7、經度 119.6，算出太陽和月亮的方位、高度和亮的比例。先印出三天的月出時間讓我跟氣象署的表核對，差五分鐘以內再接到畫面上。' }),
    T('walk', '到處亂走的粒子', '隨機漫步（random walk）', 'sim', 'dbl', '化學 生物 數學 自然', { what: '每一顆粒子每一步都隨便選方向走。一顆看起來沒有目的，幾百顆放在一起，就會從多的地方散到少的地方。', teach: '墨水為什麼會自己散開？氣味怎麼傳到教室後面？細胞膜開一個洞，東西會往哪一邊跑？', watch: '是做法，不是套件，請 AI 直接寫。粒子撞到牆要彈回來，不然會跑出畫面。每次結果都不一樣，要學生比較的時候請 AI 固定隨機種子，也多跑幾次再下結論。', lic: '計算方法，免費', url: 'https://natureofcode.com/random/', ask: '放三百顆粒子，每一步隨機往任一方向走一小段（random walk），碰到牆就彈回來。中間放一道牆，學生可以在牆上開洞，兩邊即時顯示各有幾顆。用固定的隨機種子，按重來會得到一樣的結果。' }),
    T('inkwash', '水墨畫面', '後製著色器（post-processing）', '3d', 'dbl', '國文 美術 歷史 英語', { what: '3D 畫面算好以後，再整張處理一次：把輪廓描成墨線、把顏色抽掉，想留顏色的地方再慢慢還回來。', teach: '念到哪一句，畫面就從水墨變成彩色。也可以做成鉛筆稿、版畫或老照片，讓學生分辨「還沒讀懂」和「讀懂了」。', watch: '要搭配 Three.js。整張畫面會多算一次，手機上請 AI 把解析度降一點。墨線太粗會像漫畫，先請 AI 給你一根拉桿自己調。', lic: '自己寫的程式，免費', url: 'https://threejs.org/manual/#en/post-processing', ask: '用 Three.js 的後製（post-processing）做水墨效果：用深度和法線找出輪廓，描成粗細不一的墨線，再把顏色抽成灰階，底色用宣紙白。加一個 0 到 1 的參數，0 是彩色，1 是全水墨，換場景時慢慢變過去。' }),
    T('mirror', '地板倒影', '平面反射（planar reflection）', '3d', 'dbl', '英語 美術 地理 自然', { what: '把鏡頭翻到地板下面再拍一次，貼回地板上，地面就會映出人和燈。', teach: '機場、美術館、下過雨的街道、平靜的湖面。場地看起來比較像真的，學生比較願意在裡面走。', watch: '要搭配 Three.js。整個場景會多畫一次，是最容易讓畫面變卡的效果之一。請 AI 把倒影的解析度降到一半以下，手機上可以關掉。', lic: '自己寫的程式，免費', url: 'https://threejs.org/docs/#examples/en/objects/Reflector', ask: '用 Three.js 做會反光的磨石子地板：用平面反射把場景從地板下方再畫一次，解析度用畫面的四成，倒影模糊一點、淡一點，離人越遠越淡。加一個開關，電腦跑不動的時候可以關掉倒影。' }),
    T('spring', '彈簧與阻尼模型', '搖晃模擬', 'sim', 'dbl', '數學 自然', { what: '把物體看成彈簧接著重物，算出搖晃怎麼變大、怎麼停下來。', teach: '高樓的阻尼球、吊橋共振、避震器、單擺。', watch: '是計算方法，請 AI 直接寫。要說清楚畫面放大了幾倍。', lic: '計算方法，免費', url: 'https://en.wikipedia.org/wiki/Tuned_mass_damper', ask: '用彈簧、質量、阻尼模型計算搖晃，每一步的時間固定。旁邊畫出位移隨時間變化的曲線，讓學生打開和關掉阻尼器來比較。' }),
    T('agent', '代理人模擬', '一群小人各自行動', 'sim', 'dbl', '國文 社會 自然', { what: '讓很多小人照簡單的規則走動，看整體會變成什麼樣子。', teach: '消息怎麼傳開、傳染病怎麼擴散、人群怎麼疏散。', watch: '是做法，不是套件。結果有隨機成分，要多跑幾次再下結論，也要說明規則是簡化過的。', lic: '計算方法，免費', url: 'https://en.wikipedia.org/wiki/Agent-based_model', ask: '用代理人模擬（agent-based）：每個小人照簡單規則走動，靠近時會互相影響。用固定的隨機種子，並即時畫出各種狀態的人數。' }),
    T('particle', '粒子系統', '水滴、沙、煙、星', 'sim', 'dbl', '自然 藝能', { what: '同時移動幾百到幾萬個小點，表現水、沙、雨和煙。', teach: '雨水怎麼滲進土裡、氣體怎麼擴散、河沙怎麼沉積。', watch: '是做法，不是套件，搭配 Canvas 2D 或 Three.js 使用。', lic: '計算方法，免費', url: 'https://en.wikipedia.org/wiki/Particle_system', ask: '用粒子系統表現水滴，每顆水滴碰到不同的土層會有不同的速度，並統計積在每一層的數量。' }),
    /* ---- 地圖 ---- */
    T('leaflet', 'Leaflet', '網頁地圖', 'map', 'dbl', '國文 英語 數學 社會 自然', { what: '可以拖曳、縮放、放標記的地圖，位置都對得上真的經緯度。', teach: '蘇軾的貶謫路、渡海來臺的航線、水質採樣點。', watch: '它只負責顯示，底圖要另外準備，見下面三項。', ver: '1.9.4', lic: 'BSD-2-Clause，免費', url: 'https://leafletjs.com/', ask: '用 Leaflet 1.9.4 做地圖，檔案用 lib/leaflet.js 和 lib/leaflet.css。底圖用 Natural Earth 的海岸線資料寫進程式，不要連線抓圖磚。' }),
    T('maplibre', 'MapLibre GL JS', '可傾斜的地圖', 'map', 'dbl', '社會 自然', { what: '可以旋轉、傾斜，還能把建築和地形立起來。', teach: '從空中看流域和山脈、比較都市的高樓分布。', watch: '6.x 不能雙擊開啟，請指定 5.24.2。底圖要另外準備，多半需要網路。', ver: '6.23.1，雙擊版用 5.24.2', lic: 'BSD-3-Clause，免費', url: 'https://maplibre.org/', ask: '用 MapLibre GL JS（maplibre-gl@5.24.2）做可以傾斜的地圖，把 dist/maplibre-gl.js 和 css 放進 lib 資料夾。' }),
    T('cesium', 'CesiumJS', '3D 地球', 'map', 'net', '社會 自然', { what: '一顆可以轉、可以飛進去看地形的地球。', teach: '颱風路徑、板塊邊界、大航海時代的航線。', watch: '衛星影像和地形要註冊 Cesium ion，免費方案限個人使用。全校使用前要先確認條款。', ver: '1.148.1', lic: '程式 Apache-2.0；影像服務另有條款', url: 'https://cesium.com/platform/cesiumjs/', ask: '用 CesiumJS（cesium@1.148.1）做 3D 地球，先用套件內附的 Natural Earth 底圖，不要用需要 token 的影像。' }),
    T('naturalearth', 'Natural Earth', '世界地圖資料', 'map', 'dbl', '社會', { what: '免費的海岸線、國界、河流資料，可以寫進程式離線使用。', teach: '自己畫一張古海圖、比較不同時代的交通路線。', watch: '國界照實際管轄繪製，用到國家代碼時請先檢查臺灣的欄位。', ver: '5.1.2', lic: '公有領域，免費', url: 'https://www.naturalearthdata.com/', ask: '海岸線用 Natural Earth 1:10m 的資料，只取我需要的範圍，簡化後寫進 .js 檔。' }),
    T('nlsc', '國土測繪中心圖資', '臺灣電子地圖', 'map', 'net', '社會 自然', { what: '內政部的臺灣地圖和正射影像，免申請就能用。', teach: '找學校附近的水圳、老街和土地利用變化。', watch: '需要網路，並標示「內政部國土測繪中心」。', lic: '政府網路服務，免申請', url: 'https://maps.nlsc.gov.tw/', ask: '底圖用國土測繪中心的臺灣通用電子地圖，網址是 https://wmts.nlsc.gov.tw/wmts/EMAP/default/GoogleMapsCompatible/{z}/{y}/{x} ，注意先 y 後 x，並標示來源。' }),
    T('osm', 'OpenStreetMap', '開放街道地圖', 'map', 'web', '英語 社會', { what: '大家一起畫的世界地圖，街道和店家很詳細。', teach: '規劃倫敦一日遊、比較兩座城市的街道。', watch: '雙擊開啟時會被拒絕，放上網址才能用。必須標示出處，也不能預先大量下載。', lic: '資料 ODbL，免費', url: 'https://www.openstreetmap.org/copyright', ask: '底圖用 OpenStreetMap 圖磚，右下角標示「© OpenStreetMap contributors」。這個作品會放上 GitHub Pages，不用支援雙擊開啟。' }),
    /* ---- AI ---- */
    T('mediapipe', 'MediaPipe', '手勢、臉部、姿勢辨識', 'ai', 'dbl', '國文 英語 數學 自然 藝能', { what: '從鏡頭畫面找出手的 21 個關節，也能找臉和身體。', teach: '水下手勢、手語字母、用手臂比角度、指揮節拍。', watch: '影像不會傳出去，但原版套件會傳送使用統計給 Google。遊樂場的《潛伴》已經關掉，改作時沿用它的檔案最安全。', ver: '1.5.0', lic: APA, url: 'https://developers.google.com/edge/mediapipe/solutions/guide', ask: '用 MediaPipe 的 Gesture Recognizer（@mediapipe/tasks-vision@1.5.0）辨識手勢。請沿用 games/dive 裡的 camera.js 和 assets，它們可以雙擊開啟，也不會對外連線，iPhone 的 Safari、Chrome 和 LINE 也能用。如果要自己寫，建立辨識器時 canvas 一定要自己給，不然 iPhone 的 Chrome 和 LINE 會啟動失敗。沒有鏡頭時要能用按鈕玩完。' }),
    T('teachable', 'Teachable Machine', '自己訓練分類器', 'ai', 'net', '國文 數學 社會 自然 藝能 資訊', { what: '用鏡頭拍幾十張照片，就能教電腦分辨兩樣東西。', teach: '分辨岩石、樹葉、垃圾種類，再找出它為什麼會認錯。', watch: '免費、不用帳號，照片在瀏覽器裡訓練。不要拿學生的臉當題材。', lic: 'Google 免費服務', url: 'https://teachablemachine.withgoogle.com/', ask: '我會用 Teachable Machine 訓練一個分辨〔甲〕和〔乙〕的模型。請替我設計拍照計畫：每類拍幾張、背景怎麼換、怎麼找出模型學錯的地方。' }),
    T('smallnn', '小型機器學習', '從零開始練的 AI', 'ai', 'dbl', '數學 自然 資訊', { what: '在瀏覽器裡當場訓練一個小模型，學生看得到它怎麼學。', teach: '資料偏差、過度相信準確率、AI 到底看了什麼。', watch: '常用的做法有邏輯迴歸和小型類神經網路，不用套件。能力有限，適合示範道理。', lic: '計算方法，免費', url: 'https://zh.wikipedia.org/wiki/邏輯迴歸', ask: '用邏輯迴歸在瀏覽器裡從零訓練，不要用套件，也不要預先寫好答案。學生換資料就重新訓練，並用顏色標出模型看重圖片的哪些地方。' }),
    T('tfjs', 'TensorFlow.js', '瀏覽器裡的深度學習', 'ai', 'web', '自然 資訊', { what: '在網頁裡訓練或使用較大的 AI 模型。', teach: '手寫數字辨識、把 Teachable Machine 的模型放進自己的網頁。', watch: '雙擊時讀不到模型檔，要放上網址。', ver: '4.22.0', lic: APA, url: 'https://www.tensorflow.org/js', ask: '用 TensorFlow.js（@tensorflow/tfjs@4.22.0）載入我從 Teachable Machine 匯出的模型，模型檔放在同一個網站裡。' }),
    T('ml5', 'ml5.js', '給初學者的 AI 套件', 'ai', 'net', '藝能 資訊', { what: '把手勢、姿勢、聲音辨識包成幾行就能用的功能，常和 p5.js 一起教。', teach: '用鼻子畫畫、聲音控制的小遊戲。', watch: '模型會從網路下載。使用時要遵守它的行為準則，不是單純的 MIT 授權。', ver: '1.5.1', lic: 'ml5.js License，免費', url: 'https://ml5js.org/', ask: '用 p5.js 和 ml5.js（ml5@1.5.1）做，程式要短，每一段加中文註解，讓學生看得懂。' }),
    T('transformers', 'Transformers.js', '瀏覽器裡的語言模型', 'ai', 'net', '國文 英語 資訊', { what: '在瀏覽器裡判斷語氣、比較句子的意思、辨識語音。', teach: '比較兩句話像不像、找出評論是稱讚還是批評。', watch: '第一次會下載模型，檔案可能很大。每個模型的授權不同，中文效果要先試。', ver: '4.4.0', lic: '程式 Apache-2.0；模型各有授權', url: 'https://huggingface.co/docs/transformers.js/index', ask: '用 Transformers.js（@huggingface/transformers@4.4.0）在瀏覽器裡比較兩句中文的意思有多接近。請先列出適合中文的模型、大小和授權給我選。' }),
    /* ---- 故事 ---- */
    T('ink', 'Ink', '互動故事語言', 'story', 'dbl', '國文 英語 社會 藝能', { what: '用接近一般文章的寫法寫分支故事，記得住學生做過什麼選擇。', teach: '扮演歷史人物、做兩難的決定、練習英文對話。', watch: '在網頁裡用的套件叫 inkjs。故事直接寫進程式，才能雙擊開啟。', ver: 'inkjs 2.4.1', lic: MIT, url: 'https://www.inklestudios.com/ink/', ask: '故事用 Ink 寫，用 inkjs 2.4.1 在網頁裡執行，檔案用 lib/ink-full.js。故事文字放在一個 .js 檔裡，讓我可以直接改。' }),
    T('twine', 'Twine', '不寫程式的故事編輯器', 'story', 'tool', '國文 英語 社會 藝能', { what: '用拖拉方塊的方式寫分支故事，學生可以自己做。', teach: '改寫課文結局、多重視角的歷史故事。', watch: '線上版只存在那台電腦的瀏覽器，要記得匯出檔案。', ver: '2.12.1', lic: 'GPL-3.0，作品可自由使用', url: 'https://twinery.org/', ask: '請把這個故事寫成 Twine 可以匯入的 Twee 3 格式，故事格式用 Harlowe，每一段不超過 80 字。' }),
    /* ---- 聲音 ---- */
    T('webaudio', 'Web Audio API', '用程式做聲音', 'sound', 'dbl', '自然 藝能', { what: '不用音檔，直接合成風聲、浪聲、音階和提示音。', teach: '聲波的頻率和音高、海浪和風的音效。', watch: '學生要先點一下畫面，聲音才會出來。教室要準備耳機，或先關掉聲音。', lic: STD, url: 'https://developer.mozilla.org/zh-TW/docs/Web/API/Web_Audio_API', ask: '音效用瀏覽器內建的 Web Audio API 即時合成，不要用音檔。學生按下開始以後才發聲，並提供靜音按鈕。' }),
    T('tone', 'Tone.js', '音樂創作套件', 'sound', 'dbl', '藝能 自然', { what: '有節拍、和弦和樂器，可以做出會演奏的網頁。', teach: '節奏機、和弦進行、用圖形作曲。', watch: '要在按鈕裡先啟動聲音，否則不會響。', ver: '15.1.22', lic: MIT, url: 'https://tonejs.github.io/', ask: '用 Tone.js（tone@15.1.22）做節奏機，把 build/Tone.js 放進 lib 資料夾，按下播放鍵時先呼叫 Tone.start()。' }),
    T('howler', 'Howler.js', '播放音檔', 'sound', 'dbl', '國文 英語 藝能', { what: '播放錄好的音檔，可以同時播很多個。', teach: '課文朗讀、英聽情境、樂器音色比較。', watch: '音檔本身的授權要另外確認。', ver: '2.2.4', lic: MIT, url: 'https://howlerjs.com/', ask: '用 Howler.js（howler@2.2.4）播放我錄的音檔，把 dist/howler.min.js 放進 lib 資料夾。音檔放在同一個資料夾。' }),
    T('speak', '語音合成', '讓電腦唸出來', 'sound', 'dbl', '國文 英語', { what: '讓瀏覽器把文字唸出來，可以調快慢。', teach: '英文情境對話、聽寫、給閱讀困難學生的輔助。', watch: '有哪些聲音要看電腦。有些聲音由網路提供，文字會送出去。', lic: STD, url: 'https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis', ask: '用瀏覽器內建的 speechSynthesis 唸出英文句子，優先選 localService 為 true 的聲音，可以調整速度。找不到聲音時顯示文字。' }),
    T('listen', '語音辨識', '聽懂學生說的話', 'sound', 'web', '國文 英語', { what: '把學生說的話變成文字。', teach: '口說練習、用英文指揮角色。', watch: '聲音可能會送到雲端，使用前要告訴學生和家長。上課前要在教室電腦試過。', lic: STD, url: 'https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition', ask: '用瀏覽器內建的 SpeechRecognition 做英文口說練習。畫面要說明聲音可能送到雲端，也要能改用打字完成。' }),
    /* ---- 數學 ---- */
    T('chartjs', 'Chart.js', '簡單的統計圖', 'math', 'dbl', '數學 社會 自然', { what: '幾行就能做出長條圖、折線圖、圓餅圖。', teach: '全班投票結果、氣溫變化、誤導人的圖表。', watch: '載入時要用 chart.umd.js，用錯檔案會沒有畫面。', ver: '4.6.5', lic: MIT, url: 'https://www.chartjs.org/', ask: '統計圖用 Chart.js（chart.js@4.6.5），把 dist/chart.umd.min.js 放進 lib 資料夾，資料直接寫在程式裡。' }),
    T('echarts', 'Apache ECharts', '功能多的互動圖表', 'math', 'dbl', '數學 社會 自然', { what: '圖表種類很多，可以拖時間軸、縮放、連動。', teach: '人口金字塔的變化、各國碳排放、關係圖。', watch: '不附地圖資料，要畫臺灣縣市得另外準備。', ver: '6.1.0', lic: APA, url: 'https://echarts.apache.org/zh/index.html', ask: '用 Apache ECharts（echarts@6.1.0）做可以拖時間軸的圖表，把 dist/echarts.min.js 放進 lib 資料夾。' }),
    T('d3', 'D3.js', '自己設計的資料圖', 'math', 'dbl', '數學 社會 資訊', { what: '每一條線都自己決定，做出一般圖表軟體沒有的樣子。', teach: '人物關係網、遷徙流向、班級資料故事。', watch: '比較難。一般的長條圖和折線圖用 Chart.js 就好。', ver: '7.9.2', lic: 'ISC，免費', url: 'https://d3js.org/', ask: '用 D3.js（d3@7.9.2）做人物關係圖，把 dist/d3.min.js 放進 lib 資料夾，資料寫在 data.js，不要用 d3.csv 讀檔。' }),
    T('jsxgraph', 'JSXGraph', '可以拖的幾何圖', 'math', 'dbl', '數學 自然', { what: '拖動一個點，整個圖形和數字跟著變。', teach: '三角形的心、函數圖形、光的折射。', watch: '要請 AI 寫程式，沒有現成的操作介面。', ver: '1.14.4', lic: 'MIT 或 LGPL，免費', url: 'https://jsxgraph.org/', ask: '用 JSXGraph（jsxgraph@1.14.4）做可以拖動的幾何圖，把 distrib/jsxgraphcore.js 和 jsxgraph.css 放進 lib 資料夾，旁邊即時顯示長度和角度。' }),
    T('geogebra', 'GeoGebra', '數學教學軟體', 'math', 'net', '數學 自然', { what: '不寫程式就能做幾何、函數和 3D 圖形，也有很多現成教材。', teach: '尺規作圖、函數變換、立體圖形的截面。', watch: '課堂教學免費。做成收費教材或付費研習，要另外取得授權。', lic: '非商業使用免費', url: 'https://www.geogebra.org/', ask: '請替我寫出在 GeoGebra 做這個圖形的步驟和指令，每一步說明要點哪個工具。' }),
    T('katex', 'KaTeX', '顯示數學算式', 'math', 'dbl', '數學 自然', { what: '讓分數、根號、化學式在網頁上排得漂亮。', teach: '逐步顯示的解題過程、公式卡。', watch: '要連同 css 和字型資料夾一起放。', ver: '0.19.8', lic: MIT, url: 'https://katex.org/', ask: '算式用 KaTeX（katex@0.19.8）顯示，把 dist 裡的 katex.min.js、katex.min.css 和 fonts 放進 lib 資料夾。' }),
    T('mathlive', 'MathLive', '輸入數學算式', 'math', 'dbl', '數學 自然', { what: '學生可以像寫紙本一樣輸入分數和次方。', teach: '填算式的練習、即時檢查化簡結果。', watch: '只管輸入和顯示，對錯要另外寫程式判斷。', ver: '0.112.1', lic: MIT, url: 'https://mathlive.io/', ask: '用 MathLive（mathlive@0.112.1）讓學生輸入算式，檔案和字型放進 lib 資料夾。判斷對錯時，等值的寫法都要算對。' }),
    /* ---- 裝置 ---- */
    T('camera', 'getUserMedia', '使用鏡頭和麥克風', 'device', 'dbl', '英語 自然 藝能', { what: '經過學生同意後，讓網頁看到鏡頭畫面或聽到聲音。', teach: '手勢遊戲、量分貝、拍下實驗過程。', watch: '一定會先問學生要不要允許。畫面不要存檔、不要上傳，也要提供不用鏡頭的玩法。', lic: STD, url: 'https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia', ask: '用 getUserMedia 取得鏡頭畫面，只在這台電腦處理，不存檔、不上傳。學生不允許或沒有鏡頭時，改用滑鼠和按鈕玩。' }),
    T('tilt', 'DeviceOrientation', '手機傾斜', 'device', 'web', '數學 自然 藝能', { what: '用手機的傾斜角度操作遊戲。', teach: '用手機量仰角、平衡球、走迷宮。', watch: 'iPhone 要先按按鈕同意，而且作品要放上網址。電腦沒有這個功能。', lic: STD, url: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/deviceorientation_event', ask: '用手機的 DeviceOrientation 控制傾斜，iPhone 要先按按鈕呼叫 requestPermission()。用電腦打開時，改用方向鍵。' }),
    T('vibrate', '震動 API', '手機震動', 'device', 'dbl', '自然 藝能', { what: '讓手機在碰撞或答對時震一下。', teach: '摩斯密碼、心跳節奏、落地的感覺。', watch: 'iPhone 不支援，只能當成加分效果。', lic: STD, url: 'https://developer.mozilla.org/en-US/docs/Web/API/Vibration_API', ask: '碰撞時用 navigator.vibrate 讓手機震一下，不支援的裝置就略過，不要影響遊戲。' }),
    T('fullscreen', 'Fullscreen API', '全螢幕', 'device', 'dbl', '資訊', { what: '讓遊戲占滿整個螢幕，學生比較專心。', teach: '投影示範、闖關活動。', watch: '要學生自己按按鈕才能進入。iPhone 不支援。', lic: STD, url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fullscreen_API', ask: '加上全螢幕按鈕，不支援的裝置就不要顯示這個按鈕。' }),
    /* ---- 發布 ---- */
    T('localstorage', 'localStorage', '存在這台電腦', 'pub', 'dbl', '資訊', { what: '記住玩到哪一關，下次打開可以繼續。', teach: '分兩節課玩完、累積自己的紀錄。', watch: '只存在那台電腦的那個瀏覽器，老師收不到。共用電腦不要存姓名和學號。', lic: STD, url: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage', ask: '用 localStorage 記住進度，名稱前面加上這個作品的英文代號。只存進度，不存姓名和學號，並提供清除按鈕。' }),
    T('esbuild', 'esbuild', '把程式包成一個檔', 'pub', 'tool', '資訊', { what: '把很多程式和套件包成一個檔案，讓作品雙擊就能開。', teach: '不用教給學生。看到「雙擊是空白畫面」，就請 AI 用它打包。', watch: '輸出格式要選 iife。', ver: '0.28.2', lic: MIT, url: 'https://esbuild.github.io/', ask: '用 esbuild 把程式和套件打包成一個 game.js（--bundle --format=iife --minify），用一般的 <script src="game.js"> 載入，不要用 type="module"。' }),
    T('vite', 'Vite', '網頁開發工具', 'pub', 'tool', '資訊', { what: 'AI 常會自動選用的開發工具，適合大型網站。', teach: '不用教給學生。', watch: '做出來的網頁雙擊會打不開。要給學生雙擊的作品，請 AI 改用 esbuild。', ver: '8.4.6', lic: MIT, url: 'https://vite.dev/', ask: '這個作品要能雙擊開啟，請不要用 Vite，改用 esbuild 打包成一般的 script。' }),
    T('playwright', 'Playwright', '讓 AI 自己試玩', 'pub', 'tool', '資訊', { what: '讓 AI 自己打開網頁、點按鈕、截圖，把作品檢查一遍。', teach: '不用教給學生。在指令最後加上它，AI 交出來的東西比較不會壞。', watch: '第一次用要下載瀏覽器，需要網路。', ver: '1.66.1', lic: APA, url: 'https://playwright.dev/', ask: '做好以後，用 Playwright 打開 index.html，從頭玩到結局並截圖檢查。每一關先故意失敗一次，確認主控台沒有錯誤。' }),
    T('pages', 'GitHub Pages', '免費的作品網址', 'pub', 'net', '資訊', { what: '把做好的網頁放上網址，學生用手機掃 QR 就能玩。', teach: '展示學生作品、回家繼續玩。', watch: '任何人都看得到，不能放學生個資。帳號要滿 13 歲才能註冊。', lic: '免費', url: 'https://docs.github.com/en/pages', ask: '請把這個資料夾整理成可以放上 GitHub Pages 的樣子：index.html 在最外層，路徑都用相對路徑，裡面沒有個資和密碼。' }),
    T('qrcode', 'qrcode-generator', '產生 QR Code', 'pub', 'dbl', '資訊', { what: '在網頁上直接畫出 QR Code。', teach: '校園尋寶、作品展的說明牌。', watch: '放中文要另外設定編碼，只放網址就沒有問題。', ver: '2.0.4', lic: MIT, url: 'https://github.com/kazuhikoarase/qrcode-generator', ask: '用 qrcode-generator（檔案在 lib/qrcode.js）把網址畫成 QR Code，用 SVG 顯示，可以放大列印。' }),
    T('firebase', 'Firebase', '多人連線與雲端資料', 'pub', 'net', '資訊', { what: '讓全班的答案即時出現在同一個畫面。', teach: '即時投票、全班共同編一份資料。', watch: '資料放在 Google 雲端。只用代號，不存姓名學號。開放前要請懂的人檢查權限。', ver: '13.5.1', lic: '程式 Apache-2.0；雲端依 Google 條款', url: 'https://firebase.google.com/', ask: '用 Firebase（firebase@13.5.1）做全班即時投票，只存代號和選項。請寫好安全規則，並說明誰能讀、誰能寫。' }),
    T('supabase', 'Supabase', '雲端資料庫', 'pub', 'net', '資訊', { what: '和 Firebase 類似，資料用表格的方式存放。', teach: '收集實驗數據、全班閱讀紀錄。', watch: '一週沒用專案會被暫停。沒開列級安全，別人就可能讀到全部資料。', ver: '2.121.0', lic: '程式 MIT；雲端依 Supabase 條款', url: 'https://supabase.com/', ask: '用 Supabase（@supabase/supabase-js@2.121.0）收集全班的實驗數據，只存代號。請開啟 RLS，並說明誰能讀、誰能寫。' }),
  ];
  // 搜尋時的其他說法，畫面上看不到
  const KW = {"three": "影子 陽光 建築 古蹟 展覽 模型 太空 城堡 立體 參觀", "glsl": "水 火 光線 海浪 霧 夜晚", "raycaster": "視線 遮擋 點選 射程 觀察", "instanced": "森林 人群 磚塊 大量", "babylon": "立體 實驗室 展覽", "aframe": "立體 展覽 學生作品", "modelviewer": "立體 文物 標本 旋轉", "blender": "立體 雕塑 建模", "webxr": "虛擬實境 擴增實境 眼鏡", "canvas": "畫畫 繪圖 塗色 圖片 蓋章", "svg": "圖示 器官 電路 族譜 心智圖 句型 配對", "cssanim": "翻牌 翻卡 單字 閃卡", "phaser": "闖關 分數 平台 角色 單字 遊戲", "p5": "學生寫程式 藝術 圖案", "pixi": "特效 大量", "gsap": "時間軸 步驟 流程 歷史事件", "rough": "手繪 塗鴉 筆記", "matter": "力學 拋體 槓桿 重力 摩擦 橋 籃球 碰撞 掉落", "planck": "力學 齒輪 機械", "rapier": "力學 地震 立體", "lbm": "風 水流 空氣 氣流 流體 颱風 飛機 建築", "pipes": "淹水 洪水 水流 地形 水庫 灌溉 河 颱風", "darcy": "滲透 排水 地下水 擋土牆 邊坡 土石流 濾水 水土保持", "viewshed": "死角 視線 監視器 城堡 稜堡 視野 遮住 射程 燈塔", "gapmodel": "森林 雨林 樹 植物 演替 競爭 光合作用 生態 養分 分配", "ephem": "月亮 太陽 月相 月食 日食 星星 天文 潮汐 曆法 農曆 季節 方位 緯度", "walk": "擴散 滲透 細胞 分子 離子 粒子 溶解 氣味 墨水 化學 濃度 血液 呼吸 腸子 神經", "inkwash": "水墨 國畫 古文 古詩 唐詩 宋詞 山水 書法 毛筆 素描 版畫", "mirror": "反光 倒影 鏡子 地板 湖面 機場 美術館 下雨", "spring": "地震 共振 單擺 波 彈簧 建築", "agent": "傳染病 疫情 謠言 人口 生態 疏散 交通 社會", "particle": "雨 沙 擴散 氣體 污染 水 土石流", "leaflet": "路線 航線 定位 經緯度 校園 旅行 尋寶", "maplibre": "地形 都市 路線", "cesium": "地球 颱風 板塊 航線", "naturalearth": "海岸線 國家 航線", "nlsc": "臺灣 社區 鄉土 老街", "osm": "街道 旅行 城市", "mediapipe": "體感 手語 運動 姿勢 角度 表情 體育 鏡頭", "teachable": "分類 圖片辨識 訓練 鏡頭", "smallnn": "偏見 準確率 分類 訓練", "tfjs": "分類 圖片辨識 訓練", "ml5": "體感 姿勢 訓練", "transformers": "作文 語意 情緒 翻譯 句子", "ink": "對話 抉擇 選擇 劇本 角色扮演 小說 歷史人物", "twine": "寫作 創作 對話 選擇 劇本", "webaudio": "音效 音高 頻率 聲波", "tone": "音樂 節奏 作曲", "howler": "朗讀 聽力 錄音 音檔", "speak": "朗讀 發音 聽寫 單字 聽力", "listen": "口說 發音 會話 錄音", "chartjs": "統計 問卷 投票 機率 成績 圖表", "echarts": "統計 人口 時間軸 圖表", "d3": "統計 人物 關係 圖表", "jsxgraph": "幾何 函數 三角形 角度 作圖", "geogebra": "幾何 函數 三角形 作圖 立體", "katex": "公式 分數 化學式 方程式", "mathlive": "填答 分數 方程式 練習", "camera": "拍照 錄音 分貝 攝影機", "tilt": "仰角 角度 平衡 體感", "vibrate": "體感 節奏", "fullscreen": "投影 專心", "localstorage": "進度 成績 存檔 紀錄", "esbuild": "空白 打不開 雙擊 離線", "vite": "空白 打不開 雙擊", "playwright": "測試 檢查 除錯", "pages": "網址 分享 作品展 手機", "qrcode": "分享 掃描 尋寶 手機", "firebase": "投票 全班 搶答 多人 問卷 合作", "supabase": "表單 問卷 多人 成績 收集"};
  for (const x of ITEMS) x.kw = KW[x.id] || '';
  const by = Object.fromEntries(ITEMS.map(x => [x.id, x]));

  // 六種類型：技術總表最上面那一段。tech 是 [編號, 在這一類遊戲裡負責什麼]
  const TYPES = [
    { id: 'troy', cares: ['c-three', 'c-ink'], act: '在地圖上走動，自己決定先去哪裡、找誰說話。查到的事帶回城門口，說服全城的人。', tech: [['three', '蓋出地圖、房子和人物'], ['ink', '記住學生問過誰、選過什麼，再決定故事怎麼走']], fit: '歷史事件、課文情境，或是要先查清楚再下判斷的題目。', care: '地方和人一多，手機會變慢，分支也很難再改。兩三個地方、兩三個人就夠上一堂課。', make: 'make/story/index.html' },
    { id: 'reservoir', cares: ['c-stock', 'c-three'], act: '三個閥門管農田、鎮上和工廠，每隔一段時間調一次。前面的決定會累積，過一陣子才看到後果。', tech: [['stock', '每過一天，照規則把剩下的水重算一次'], ['three', '水庫、農田和小鎮'], ['canvas', '折線圖']], fit: '預算、資源分配、族群數量，還有數學的變化率。', care: '規則是人訂的，一定比真的簡單。省略了什麼，要跟學生講。' },
    { id: 'dive', cares: ['c-mediapipe', 'c-three'], act: '用手勢跟潛伴溝通，去找一隻受過傷的海龜。比錯了，潛伴會照他看懂的意思去做。', tech: [['mediapipe', '從鏡頭畫面找出手的 21 個關節'], ['three', '海底、海龜和潛伴']], fit: '指揮節拍、手語字母、用手臂比角度。', care: '先問過學生再開鏡頭。不想開的，要能用按鈕玩完。' },
    { id: 'trainer', cares: ['c-smallnn', 'c-three'], act: '拍石虎和家貓的照片，貼上標籤教 AI，再裝到路口，看它認得對不對。', tech: [['smallnn', '在瀏覽器裡當場訓練，換一張照片結果就不一樣'], ['teachable', '老師自己做用這個最快，開網頁就能教']], fit: '分類、比較特徵，還有看懂「準確率」這個數字。', care: '題材挑葉子、垃圾分類或筆跡，不要用學生的臉。' },
    { id: 'strait', cares: ['c-leaflet', 'c-three'], act: '跟著郁永河的船隊過黑水溝，用針、香和木片推算船在哪裡，再爬上桅杆核對。', tech: [['leaflet', '讓位置對得上真的經緯度'], ['naturalearth', '真的海岸線，沒有網路也能用'], ['three', '甲板、海和島']], fit: '航線、遷徙、地形和氣候，也可以跟著作家走一趟。', care: '底圖要看授權。地名和國界可能跟課本不一樣，自己先看過一遍。' },
    { id: 'airdrop', cares: ['c-matter', 'c-three'], act: '用弓箭把細線射過溪。箭還在半空中，就要先說出它會落在哪裡。', tech: [['matter', '算重力、碰撞和摩擦'], ['three', '山谷和斷橋'], ['canvas', '格線、數字和紀錄表']], fit: '拋體、斜面、單擺、槓桿、橋的結構。', care: '看起來很像真的，還是有省略的地方。這款沒有算空氣阻力，上課要說清楚。' }
  ];

  // 請 AI 做的時候容易出錯的地方，照技術分。items 是 [看到什麼, 為什麼, 先跟 AI 怎麼說]。簡報第 6～11 頁各挑三件，講師手冊也讀這一份
  const CARES = [
    { id: 'c-three', tech: ['three'], name: 'Three.js', on: '有 3D 畫面的都用得到', items: [
      ['雙擊打開，一片空白', '程式拆成好幾個 module 檔，瀏覽器不讓它從資料夾讀。全部寫在一個檔、套件從網路抓，又要有網路才開得了。', 'Three.js 用 lib/three.min.js（r160），用一般的 <script src> 載入。不要用 type="module"，套件也不要從網路抓。'],
      ['貼圖沒有出現，資料讀不到', '圖片、資料和 3D 模型另外存成檔案，雙擊打開時瀏覽器會擋住。', '貼圖用 Canvas 2D 畫好，再轉成 CanvasTexture。房子和人物用程式做低多邊形模型，資料寫進 .js 檔。'],
      ['畫面太亮、太暗，顏色怪怪的', 'Three.js 在 r152 改過顏色，r155 改過燈光。AI 把舊版的寫法混進來，同一盞燈看起來就不一樣。', '全部照 r160 的寫法。顏色用 outputColorSpace，不要用舊的 outputEncoding，燈光的強度也照新版的算法調。'],
      ['手機和舊筆電會卡', '同一棵樹畫了幾百次，解析度又開到最高。剛打開會頓一下，是因為材質第一次用到才準備。', '重複的樹和石頭用 InstancedMesh 一次畫。解析度倍率最高 1.5，只留一盞燈投影子。載入時先用 renderer.compile 準備好材質，太慢就自動降低畫質。'],
      ['人浮在半空中，或站在水裡', '工坊就遇過。故事裡有河，AI 把見面的地點放在河中央，人只好泡在水裡。', '人物的高度照腳下的地面算。地點不要放在水裡，要過河就先搭橋。碰到牆和樹要停下來，不能穿過去。'],
      ['影子和東西對不起來', '《沒有影子的正午》改過一次。石碑的頂端太鈍，地上最前面的影子其實是碑身肩膀的。', '要量影子的東西，頂端做成細長的尖。影子的長度另外用角度算一次，跟畫面比對，差多少告訴我。']] },
    { id: 'c-ink', tech: ['ink'], name: 'Ink', on: '3D 故事冒險', items: [
      ['AI 用錯套件', '有兩個工具都叫 Ink。一個拿來寫故事，另一個是做終端機畫面的。', '故事用 inkle 的 Ink 寫，在網頁裡用 inkjs 2.4.1 執行，檔案用 lib/ink-full.js。'],
      ['玩到一半，沒有選項可以按', '分支一多，常有一條路忘了寫完。', '寫一支程式把每個選項都走過一遍，列出每種結局怎麼走到。不能有走不下去的地方。'],
      ['選哪一個，後面都一樣', '對話有分開寫，可是沒有把學生的選擇記下來。', '至少用兩個變數記住學生選過什麼，後面的對話和結局要真的跟著改。'],
      ['雙擊打開，故事是空的', '故事另外存成 .ink 或 .json，瀏覽器不讓它讀。', '故事直接寫在 .js 檔裡，用 inkjs 的 Compiler 在瀏覽器裡編譯。']] },
    { id: 'c-stock', tech: ['stock'], name: '存量與流量模擬', on: '模擬經營', items: [
      ['快轉以後，結果變了', '一次跳好幾天，中間該扣的沒扣到。', '時間一天一天算。快轉就多算幾次，不要一次跳好幾天。'],
      ['怎麼選都過關，或怎麼選都失敗', '規則是 AI 寫的，它不會主動告訴你哪幾種選法過得了。', '把所有選法都用程式跑一遍，告訴我過關的有幾種，是哪幾種。'],
      ['改一條規則，畫面就壞了', '規則和畫面寫在一起，動一個就牽動另一個。', '規則自己一個檔，裡面不要有畫面的程式。'],
      ['每個學生遇到的狀況不一樣，沒辦法一起討論', '下雨、漏水這些事，每次打開都重新抽籤。', '下雨、漏水用固定的日期表，全班玩到的都一樣。']] },
    { id: 'c-mediapipe', tech: ['mediapipe'], name: 'MediaPipe', on: '體感互動', items: [
      ['電腦可以玩，手機開不了', '手機要用 https 的網址，才能開鏡頭。《潛伴》還在 iPhone 的 Chrome 啟動不了過，後來才修好。', '放上網路要用 https 的網址。建立辨識器時 canvas 要自己給，iPhone 的 Safari、Chrome 和 LINE 都要能用。'],
      ['手晃一下就算數', '鏡頭每秒拍很多張，只要有一張認錯就觸發了。', '手勢停住大約一秒才算。畫面要顯示現在認到哪個手勢，還要停多久。'],
      ['沒有鏡頭，就玩不下去', '有的電腦沒有鏡頭，也有學生不想開。', '每個手勢都要有按鈕可以代替，不開鏡頭也能玩完。'],
      ['辨識的時候，畫面一頓一頓', '認手勢和畫 3D 搶同一份工作。', '辨識放到 Web Worker 裡做。'],
      ['套件會連到外面', '原版會把使用統計傳給 Google，模型檔也要從網路下載。', '沿用 games/dive 的 camera.js 和 assets，那一份已經不會連到外面。']] },
    { id: 'c-smallnn', tech: ['smallnn', 'teachable'], name: '小型機器學習', on: 'AI 辨識訓練', items: [
      ['照片全部答對，換個地方就認錯', '石虎都在林子裡拍，家貓都在倉庫拍，AI 記住的是地面。', '成績照拍攝的地點分開列，每個地方錯幾張都要看得到，不要只給一個平均。'],
      ['成績高得不像真的', '考它的照片，跟教它的是同一批。', '考試用的照片另外準備，不能拿去訓練。'],
      ['換了照片，結果沒有變', '答案可能先寫在程式裡，根本沒有在學。', '每換一張照片、改一個標籤，都要重新訓練。答案不要先寫在程式裡。'],
      ['每台電腦學出來的不一樣', '訓練的時候會用到亂數。', '亂數用固定的種子，全班看到的結果才會一樣。']] },
    { id: 'c-leaflet', tech: ['leaflet', 'naturalearth'], name: 'Leaflet 和 Natural Earth', on: '地圖冒險', items: [
      ['地點跑到別的地方去', 'Leaflet 先寫緯度再寫經度，GeoJSON 的順序剛好相反，很容易寫反。', 'Leaflet 的座標是 [緯度, 經度]，GeoJSON 是 [經度, 緯度]，轉換寫在同一個地方。放好以後，把每個地點的經緯度列出來讓我核對。'],
      ['沒有網路，地圖一片灰', '底圖是一格一格從網路抓下來的，那些底圖也有使用規定。', '海岸線用 Natural Earth 的資料，只取需要的範圍，寫進 .js 檔。不要連線抓底圖。'],
      ['國界和地名跟課本不一樣', '每一份地圖資料的標法都不同。', '用到國界和地名時，先把臺灣怎麼標列出來給我看。'],
      ['距離和方位是猜的', 'AI 會憑印象寫一個看起來合理的數字。', '距離和方位用經緯度算，把算式寫在程式旁邊。']] },
    { id: 'c-matter', tech: ['matter'], name: 'Matter.js', on: '物理模擬', items: [
      ['落點跟公式對不起來', 'Matter.js 預設會加一點空氣阻力（frictionAir 是 0.01），它不會提醒你。', '題目沒有要算空氣阻力，就把 frictionAir 設成 0，並在說明裡寫清楚。'],
      ['數字大得離譜，或小得離譜', '它的長度單位是畫面上的點，不是公尺。', '先訂好一公尺等於幾個像素，寫在同一個地方。再用公式算一次落點，誤差超過 1% 先修好，最後的誤差告訴我。'],
      ['同一個角度，每台電腦落點不同', '電腦快就多算幾次，慢就少算幾次。', '固定每秒算 120 次，跟畫面更新的快慢無關。'],
      ['飛得快的東西穿過牆', '它每走一步才檢查一次有沒有撞到，走太快就跳過去了。', '牆做厚一點，飛得快的物體把每一步切得更細。']] }
  ];

  // 可以裝的 Skill。星數和安裝次數在 2027-01-02 從 GitHub 和 skills.sh 查到；只看過說明，這裡的遊戲不是用它們做的。care 是用它的時候要一起貼給 AI 的那一段
  const SKILLS = [
    { id: 's-three', name: 'threejs-skills', by: 'CloudAI-X', url: 'https://github.com/CloudAI-X/threejs-skills', pick: ['threejs-fundamentals', 'threejs-lighting', 'threejs-performance'], on: '有 3D 畫面的都可以', what: 'Three.js 的做法，從打燈、材質到怎麼跑得順，一共 18 個。先裝基礎、燈光和效能這三個就夠。', know: '它教的是新版 r188，套件從網路抓。要雙擊就能開，記得叫 AI 改用 r160。', star: '約 6 千顆星，基礎那一個裝過約 5 萬 5 千次', lic: 'MIT', care: 'c-three' },
    { id: 's-director', name: 'threejs-game-skills', by: 'majidmanzarpour', url: 'https://github.com/majidmanzarpour/threejs-game-skills', pick: ['全部 10 個，從 threejs-game-director 開始'], use: 'threejs-game-director', on: '想做整款 3D 遊戲', what: '從企劃、畫面、操作到試玩，由一個帶著其他九個，把整款遊戲做完。', know: '做完要請 AI 打包成一個檔，才能雙擊打開。用 AI 生 3D 模型和聲音要付費金鑰，沒有也做得下去。', star: '約 4 千顆星', lic: 'MIT', care: 'c-three' },
    { id: 's-gamedev', name: 'awesome-gamedev-agent-skills', by: 'gamedev-skills', url: 'https://github.com/gamedev-skills/awesome-gamedev-agent-skills', pick: ['dialogue-systems', 'physics-tuning', 'web-game-playtest'], on: '3D 故事冒險、物理模擬', what: '遊戲的做法大全，一共 82 個。用得到的有三個：dialogue-systems 寫分支劇情，physics-tuning 讓物體不會亂抖、穿牆，web-game-playtest 請 AI 自己玩一遍找問題。', know: '不用全裝，很多是給 Unity、Godot 這些遊戲軟體用的。', star: '約 2 萬顆星，這三個各裝過 1 萬 5 千到 4 萬次', lic: 'Apache-2.0', care: 'c-ink' },
    { id: 's-matter', name: 'matterjs', by: 'MengTo', url: 'https://github.com/MengTo/Skills', pick: ['matterjs'], on: '物理模擬', what: 'Matter.js 的基本寫法：放東西、綁繩子、用滑鼠拖。', know: '內容很短，沒有講單位和空氣阻力，要把 Matter.js 容易出錯的那幾點一起貼。', star: '整套約 1 萬 5 千顆星，這一個裝過約 2 千 8 百次', lic: 'MIT', care: 'c-matter' },
    { id: 's-machine', name: 'machine-skill', by: 'AirsupHQ', url: 'https://github.com/AirsupHQ/machine-skill', pick: ['machine'], on: '理化、生活科技', what: '說出一台機器的名字，它會做出可以轉動、可以剖開看的 3D 模型，裡面的數字用公式算。', know: '作者是給 Claude Code 用的，打開成品要有網路。尺寸和數字自己查過再給學生。', star: '將近 1 千顆星', lic: 'MIT', care: '' },
    { id: 's-sprite', name: 'agent-sprite-forge', by: '0x0funky', url: 'https://github.com/0x0funky/agent-sprite-forge', pick: ['generate2dsprite', 'generate2dmap'], on: '想用 2D 角色的遊戲', what: '畫 2D 角色、走路和跳躍的連續動作，還有地圖。', know: '要有會畫圖的 AI。Codex 自己就可以，只有 Claude 不行。', star: '約 1 萬 7 千顆星', lic: 'MIT', care: '' },
    { id: 's-transformers', name: 'transformers-js', by: 'Hugging Face', url: 'https://github.com/huggingface/skills', pick: ['transformers-js'], on: 'AI 辨識', what: '在瀏覽器裡跑別人訓練好的 AI，例如認圖片、看出一句話是高興還是生氣。', know: '它是拿現成的來用，學生沒辦法自己教。第一次打開要下載模型，學校的網路先試過。', star: '整套約 1 萬 2 千顆星，這一個裝過約 2 千 6 百次', lic: 'Apache-2.0', care: '' }
  ];

  // 每款作品用到的技術：[編號, 在這裡做什麼]。how 是從零做一款時要交代給 AI 的做法。
  const COMMON3D = ['重複的東西用 InstancedMesh，天空和霧用 GLSL 著色器，場景裡有水才做水面，影子只由主要光源產生。', '貼圖和招牌文字用 Canvas 2D 畫好，再轉成 CanvasTexture，不要讀外部圖檔。'];
  const TOP = { reservoir: ['stock', 'three', 'canvas'], noon: ['three', 'glsl', 'raycaster'], troy: ['three', 'ink'], dive: ['mediapipe', 'three'], trainer: ['smallnn', 'three'], strait: ['leaflet', 'naturalearth', 'three'], airdrop: ['matter', 'three', 'canvas'], tower: ['three', 'lbm', 'spring'], nile: ['three', 'pipes', 'glsl'], terrace: ['three', 'darcy', 'pipes'], fort: ['three', 'viewshed', 'naturalearth'], gap: ['three', 'gapmodel', 'instanced'], moon: ['three', 'ephem', 'agent'], cell: ['three', 'instanced', 'walk'], peach: ['three', 'inkwash', 'instanced'], gate: ['three', 'speak', 'mirror'], canal: ['three', 'pipes', 'canvas'], pump: ['three', 'canvas', 'instanced'], train: ['three', 'canvas', 'speak'], hoop: ['three', 'canvas', 'instanced'] };
  const WORKS = {
    troy: { type: '3D 故事冒險', name: '木馬進城之前', href: 'games/troy/index.html', img: 'img/troy.jpg', uses: [['three', '蓋出城門、沙灘、營地和海岬，人物和木馬都是用程式做的低多邊形模型'], ['ink', '寫分支故事，記住學生去過哪裡、問過誰，決定走到哪個結局'], ['glsl', '海面、天空、夜裡的火光，還有封面陶瓶的光澤'], ['raycaster', '判斷學生點了哪裡，描木板縫、撥開灰都靠它'], ['instanced', '一次畫出大片的草、石頭和船'], ['canvas', '線索圖和陶瓶上的希臘人物'], ['svg', '三枚印章和小圖示'], ['webaudio', '海浪、火堆和腳步聲'], ['localstorage', '記住遇過哪些結局'], ['esbuild', '把程式包成一個檔，雙擊就能開']],
      lib: ['three', 'ink', 'canvas', 'webaudio'], how: ['3D 地圖用 Three.js，房子、樹和人物用程式做低多邊形模型，不下載模型檔。電腦用 WASD 或點地面走路，手機用左下角的圓盤。', '故事用 Ink 寫，用 inkjs 的 Compiler 在瀏覽器裡直接編譯，不要讀外部的 JSON 檔。劇本裡用 # 開頭的標籤告訴 3D 畫面：現在是誰在說話、鏡頭放哪裡、要做什麼動作。', ...COMMON3D, '每個地點至少有一個要動手做的動作，做完才拿到線索。', '選項要兩邊都有道理。至少兩個變數會記住學生的選擇，後面的劇情和結局要真的跟著改變。', '寫一支程式把每個選項都走過一遍，確認每種結局都到得了，也沒有走不出去的段落。'],
      ex: { subject: '國文，高中一年級', topic: '鴻門宴，學生扮演張良', task: '在楚軍大營走動，從項羽、項伯、范增的言行判斷誰可以說服，決定每一步怎麼做', goal: '引用原文說明人物性格怎麼影響結果' } },
    reservoir: { type: '模擬經營', name: '水庫見底之前', href: 'games/reservoir/index.html', img: 'img/reservoir.jpg', uses: [['stock', '水庫的水每天加上流進來的、減掉流出去的。三邊願不願意配合，也用同一種算法'], ['three', '水庫、水壩、農田、小鎮和工廠，還有乾掉的湖底和四個人物'], ['canvas', '桌上的折線圖、湖邊的標示和水尺上的刻度'], ['glsl', '湖水、裂開的田、水管裡往前跑的箭頭'], ['instanced', '滿山的樹、鎮上的房子和工廠'], ['particle', '雨雲下面的雨，還有工廠的蒸氣'], ['raycaster', '拖雨雲的時候，算出它停在哪一座山上面'], ['svg', '閥門的手輪和小圖示'], ['webaudio', '雨聲、轉閥門和通知的聲音'], ['localstorage', '記住玩過沒有，還有這台電腦適合的畫質'], ['esbuild', '把程式包成一個檔，雙擊就能開']],
      lib: ['three', 'canvas', 'webaudio'], how: ['先把規則寫成一支獨立的程式：現在有多少、每天進來多少、出去多少。這支程式不碰畫面，才能一口氣算幾百種情況。', '時間用固定的步伐往前走，快轉時多走幾步就好，不要把步伐放大，同樣的決定每次結果都要一樣。', '每一個開關後面都有一個人。學生關得太緊，或只關某一邊，那個人的心情會慢慢下降，降到底就不配合了。', '折線圖除了畫出已經發生的，還要用虛線畫出「照現在這樣下去，哪一天會歸零」。學生一調開關，虛線馬上跟著動。', '每次讓日子往前走之前，先請學生猜哪一天會出事，把猜的日子留在圖上比對。', '所有開關的組合都先用程式跑過一遍，把過得了關的列給我看。太多或只剩一種，都要再調規則。', ...COMMON3D],
      ex: { subject: '公民，國中九年級', topic: '班級基金要撐到畢業旅行', task: '每週決定活動、飲料和清潔用品各花多少，先猜錢哪一週會用完', goal: '用每週的收入和支出算出還能撐幾週，並說明為什麼大家願意少花' } },
    dive: { type: '體感互動', name: '潛伴', href: 'games/dive/index.html', img: 'img/dive.jpg', uses: [['mediapipe', '從鏡頭畫面找出手的 21 個關節，判斷比了什麼手勢'], ['camera', '經過同意後使用鏡頭，影像不會離開手機或電腦'], ['three', '畫出海底、海龜、潛伴和學生的手，同一個手勢換到不同地方再演一次'], ['glsl', '水光、海水顏色和氣泡'], ['instanced', '魚群和珊瑚'], ['canvas', '海龜臉上的鱗片，還有左上角教學生怎麼做的示意圖'], ['svg', '潛水電腦錶和結尾的潛水日誌'], ['webaudio', '呼吸、氣泡和船的聲音'], ['localstorage', '記住玩過幾次、約好的手勢和幫海龜取的名字']],
      lib: ['mediapipe', 'three', 'webaudio'], how: ['手勢要保持約一秒才算數，畫面上顯示目前認出的手勢和還要多久，避免誤判。', '辨識放在 Web Worker 裡執行，畫面才不會卡住。', '沒有鏡頭、學生不想開鏡頭或辨識失敗時，都能改用按鈕玩完。', '畫面要清楚寫出：影像只在這台電腦處理，不存檔、不上傳。', '比錯時不要只說錯，要讓學生看到對方把手勢讀成什麼意思。', '走動、點選、按住這些動作用滑鼠或手指做，不要全部靠鏡頭。每一步都寫出現在要做什麼，還有為什麼要這樣做。'],
      ex: { subject: '數學，國中七年級', topic: '用雙手比出角度', task: '張開雙手比出 30、60、90、120 度', goal: '估計角度的大小，並說出自己都往哪一邊估錯' } },
    trainer: { type: 'AI 辨識訓練', name: '誰教壞了AI', href: 'games/trainer/index.html', img: 'img/trainer.jpg', uses: [['smallnn', '在瀏覽器裡從零開始訓練，學生換照片、貼標籤，結果就真的不一樣。結局再當場重練九次，比較拍法、張數和標籤'], ['three', '蓋出林子、公路和倉庫，石虎和家貓會走動。照片就是在這個場景裡拍的'], ['glsl', '動物的毛和花紋、夜裡的車燈，還有自動相機的紅外線黑白照片'], ['instanced', '一次畫出大量的草、竹子和落葉'], ['canvas', '照片上的灰紙，還有標出 AI 在看哪裡的線條'], ['svg', '指針和小圖示'], ['webaudio', '蟲鳴、引擎和快門聲'], ['localstorage', '記住玩過沒有，還有這台電腦適合的畫質'], ['esbuild', '把程式包成一個檔，雙擊就能開'], ['teachable', '課後延伸：換成自己的照片再訓練一次']],
      lib: ['smallnn', 'three', 'canvas', 'webaudio'], how: ['模型用邏輯迴歸在瀏覽器裡從零訓練，不要預先寫好答案。學生換一張照片或改一個標籤就重新訓練，並顯示學習的過程。', '第一批資料要故意有偏差，讓準確率看起來很高，換到新的情境才出錯。', '讓學生遮住照片的一部分，看模型的信心怎麼變，再一次只換一樣條件，找出它到底在看什麼。', '考試用的照片另外準備，不能拿去訓練。最後的成績要拆成小組來看，不要只給一個平均分數。', '照片直接從 Three.js 的場景拍下來，不要用真人或學生的照片。每一格拍到的照片要固定，全班才會看到一樣的結果。', '寫一支程式把每一種補照片的選法都訓練一遍，確認對的選法一定過關，碰巧過關的很少。', ...COMMON3D],
      ex: { subject: '自然，國中九年級', topic: '火成岩和沉積岩', task: '挑照片教 AI 分辨兩種岩石，再找出它為什麼認錯', goal: '說出 AI 看的是岩石的構造，還是照片的顏色和背景' } },
    strait: { type: '地圖冒險', name: '黑水溝', href: 'games/strait/index.html', img: 'img/strait.jpg', uses: [['leaflet', '把手繪海圖對到真的經緯度，方位和距離都量得準'], ['naturalearth', '臺灣海峽真的海岸線'], ['three', '船、海、沙洲和船上的人。人可以在甲板上走，也爬得上桅杆'], ['glsl', '起伏的海浪、碧色和黑色的水、打了會亮的水面'], ['raycaster', '點海面的時候，算出點到的是哪一塊水'], ['canvas', '古海圖、二十四向的針盤，還有鉛錘和水尺'], ['svg', '結局的十二艘船'], ['webaudio', '海浪、鼓點和繩子的聲音'], ['localstorage', '記住玩過沒有，還有這台電腦適合的畫質'], ['esbuild', '把程式包成一個檔，雙擊就能開']],
      lib: ['leaflet', 'naturalearth', 'canvas', 'three'], how: ['Leaflet 只負責座標和縮放，地圖的樣子用 Canvas 2D 自己畫，配合主題的年代。', '會動手的地方用 Three.js 做 3D 場景，例如甲板、港口、山路；要算位置和距離的地方切回地圖。兩邊用同一組經緯度。', '海岸線用 Natural Earth 的資料，只取需要的範圍，簡化後寫進 .js 檔，不要連線抓圖磚。', 'Leaflet 的座標是 [緯度, 經度]，GeoJSON 是 [經度, 緯度]，轉換寫在同一個地方。做好以後把每個地點的經緯度列給我核對。', '距離、方位和花費的時間都用真的經緯度計算，不要憑感覺寫數字。', '路線由學生自己決定，走完以後把「預計的路線」和「真的走到的路線」疊在一起比較。', '每一站的事件都要和地理條件有關，例如風向、洋流、地形。', '先讓學生自己算出一個位置，再用另一種方法檢查。兩個對不起來的時候，給三個可能的原因讓他一個一個查。'],
      ex: { subject: '國文，國中八年級', topic: '蘇軾的貶謫路：黃州、惠州、儋州', task: '在地圖上走過三個地方，選出最符合當時處境的作品', goal: '從地點、距離和氣候說明作品心境的變化' } },
    airdrop: { type: '物理模擬', name: '斷橋之後', href: 'games/airdrop/index.html', img: 'img/airdrop.jpg', uses: [['matter', '算箭的飛行、撞到大樹，還有藥箱在滑輪下面怎麼晃，每秒算 120 次'], ['three', '颱風過後的山谷、斷橋、部落和對岸的消防隊'], ['glsl', '混濁的溪水、天色和掛在山腰的霧'], ['instanced', '一次畫出滿山的樹和草，遠的樹自動換成簡單的'], ['canvas', '畫面上的格線、數字、量角器和紀錄表'], ['raycaster', '把手指拖的位置換成山谷裡的公尺數'], ['svg', '小圖示'], ['webaudio', '溪水、弓弦和無線電的聲音'], ['localstorage', '記住玩過沒有，還有這台電腦適合的畫質'], ['esbuild', '把程式包成一個檔，雙擊就能開']],
      lib: ['matter', 'three', 'canvas', 'webaudio'], how: ['單位用公尺、公斤和秒。Matter.js 只負責算，畫面用 Three.js 畫，兩邊的座標固定換算，寫在同一個檔案裡。', 'Matter.js 預設會加一點空氣阻力。這款不算空氣阻力，frictionAir 一律設成 0。', '固定每秒算 120 次，同樣的設定每次結果都一樣。能用公式算的部分另外算一次來比對，誤差超過 1% 要先修好，再把最後的誤差告訴我。', '學生要先說出判斷，才看得到結果。飛到一半讓時間停住，請他把下一格的位置拖出來。', '等時間間隔留下殘影，往前和往上各用一種顏色，數字直接標在格子上。', '每次的設定和結果自動記在紀錄表，後面的關卡要靠自己的紀錄才過得了。', '每一段都要有明顯的失敗，例如線斷了、箭落水，並說出差在哪裡，馬上可以再試。', '10 到 80 度每一個角度都用程式跑一次，確認不會有卡住不動的情況。'],
      ex: { subject: '自然，國中九年級', topic: '槓桿和投石機', task: '調整配重、施力臂和抗力臂，先預測再發射，打中城牆', goal: '說明配重、施力臂和抗力臂各怎麼影響射程，抗力臂為什麼不是越長越好' } },
    noon: { type: '3D 故事冒險', subj: '數學、地理', name: '沒有影子的正午', href: 'games/noon/index.html', img: 'img/noon.jpg', sub: 1, uses: [['three', '蓋出兩座古城，照緯度和時刻算出太陽的位置，影子跟著改變'], ['glsl', '天空、海面和遠方的霧，還有把地球表面攤平或彎得更多'], ['raycaster', '判斷學生對準哪一根石柱'], ['instanced', '一次畫出大量的石塊、樹和人'], ['canvas', '石頭紋理、埃及地圖，還有左上角跟著學生動作變的說明圖'], ['svg', '畫面角落的小圖'], ['naturalearth', '地圖和地球上真的海岸線'], ['webaudio', '風聲和腳步聲'], ['vibrate', '手機對準時震一下'], ['localstorage', '記住玩到哪裡'], ['esbuild', '把程式包成一個檔，雙擊就能開']],
      lib: ['three', 'canvas', 'webaudio'], how: ['第一人稱走動：電腦用 WASD 或方向鍵移動、拖曳轉頭，手機用左下角搖桿和右半邊拖曳。', '用 Raycaster 判斷學生對準什麼，中間被擋住就不算。對準可以觀察的東西時，才出現提示。', ...COMMON3D, '學生至少要在三個位置各取得一個證據，把證據合起來才能回答問題。'],
      ex: { subject: '社會，國中七年級', topic: '清代的府城：城牆和城門', task: '走上城牆、城門和港邊，找出城為什麼蓋在這裡', goal: '用地形、水路和防守三種證據，解釋選址的理由' } },
    peach: { type: '3D 故事冒險', subj: '國文', name: '忽逢桃花林', href: 'games/peach/index.html', img: 'img/peach.jpg', sub: 1, uses: [['three', '溪、桃林、石縫、村子和郡裡的院子'], ['inkwash', '還沒念到的地方是水墨，念到了才有顏色'], ['glsl', '水面、花瓣飄落和被太陽照白的畫面'], ['instanced', '幾千簇桃花、整片田的秧苗和岸邊的野花'], ['canvas', '桃花的圖樣、撒出去的網和點選的圈'], ['raycaster', '點魚、點雞和畫阡陌'], ['svg', '畫面上的小圖示'], ['webaudio', '水聲、風聲、雞叫和狗叫'], ['localstorage', '記住玩過沒有，還有這台電腦適合的畫質'], ['esbuild', '把程式包成一個檔，雙擊就能開']],
      lib: ['three', 'canvas', 'webaudio'], how: ['先把原文切成一句一句，每一句只配一個畫面上的變化，再決定學生要做什麼動作。', '從學生最常讀錯的字下手。每個選項都要有畫面，選錯的那幾個做得好笑一點，學生反而記得住。', '原文直接放在畫面上，正在講的字標紅色。白話說明另外放一張小卡，不要混在一起。', '原文沒寫的東西，例如路線和人名，要在說明頁講清楚是自己加的。', '注釋用你們課本的版本。請 AI 只用你貼的內容，不要讓它自己補原文。', '最後留一題沒有標準答案的問題，讓學生回原文挑一句話當證據。'], ex: { subject: '國文，國中八年級', topic: '〈記承天夜遊〉：月光照進屋子，蘇軾去找張懷民', task: '照著句子把院子一樣一樣變出來，竹柏的影子要擺得像水草', goal: '說出「積水空明」寫的是什麼，以及「閑人」的閑可以怎麼讀' } },
    train: { type: '3D 故事冒險', subj: '英語', name: 'Ten Minutes to the Train', href: 'games/train/index.html', img: 'img/train.jpg', sub: 1, uses: [['three', '英國的老車站、失物招領處和火車車廂'], ['glsl', '今天早上的人是半透明的，問得越清楚，樣子越清楚'], ['speak', '每個人的英文都會唸出來'], ['canvas', '莉莉的畫、橡皮擦、車站招牌和時刻表'], ['raycaster', '在畫上擦、在月台上點人'], ['instanced', '天橋、鐵軌和屋頂的鐵架'], ['localstorage', '記住玩過沒有，還有這台電腦適合的畫質'], ['esbuild', '把程式包成一個檔，雙擊就能開']],
      lib: ['three', 'canvas', 'speak'], how: ['過去發生的事寫成一張時間表：幾點幾分，誰在哪裡、做什麼。拉桿改的是時間，人的位置照表算出來，往前往後都行。', '英文和中文寫在同一行，學生按「看中文」才出現。', '朗讀用瀏覽器內建的語音（speechSynthesis），不用另外準備聲音檔。每個角色調一點音高，就聽得出是誰在說話。', '莉莉的畫有兩層，自己看到的在下面，被問出來的在上面，橡皮擦只擦得到上面那層。', '每一句說錯的英文都要想好對方會怎麼誤會，再把誤會演出來。'], ex: { subject: '英語，國中八年級', topic: '寄宿家庭的狗跑出去了', task: '用過去式問三個鄰居，把狗走過的路拼起來，再到公園裡找到牠', goal: '會用 did 問已經發生的事，也說得出狗的特徵' } },
    gate: { type: '3D 故事冒險', subj: '英語', name: 'Where Is My Gate?', href: 'games/gate/index.html', img: 'img/gate.jpg', sub: 1, uses: [['three', '報到大廳、安檢、商店街、登機門和機艙'], ['speak', '機場的人講的每一句英文'], ['mirror', '磨石子地板上的人影和燈'], ['instanced', '天花板的木條、行李車和書架上的書'], ['glsl', '地板的光澤、玻璃和監視器畫面的橫線'], ['canvas', '班機表、指標、登機門牌和 X 光下的行李'], ['raycaster', '點行李、點人和點監視器裡的阿嬤'], ['svg', '畫面上的小圖示'], ['webaudio', '廣播的叮咚聲、輸送帶和行李落地'], ['localstorage', '記住玩過沒有，還有這台電腦適合的畫質'], ['esbuild', '把程式包成一個檔，雙擊就能開']],
      lib: ['three', 'speak', 'canvas'], how: ['先想學生會在哪裡真的用到這句話，再決定場景。有了場景，句子自己就出來了。', '每一題準備三句：一句講得清楚，另外兩句是學生常講錯的。講錯的那句，請 AI 把對方聽到之後會做的事演出來。', '同一個句型至少用在兩個地方，換人、換東西。', '對話用電腦內建的聲音念，畫面上一定要有英文字，中文翻譯做成按了才出現。', '路線題要讓學生站在走路的人後面看，左右才不會弄反。', '英文句子請 AI 寫完，自己念一遍，問自己真的會有人這樣講嗎。'], ex: { subject: '英語，國中八年級', topic: '在夜市幫外國遊客點餐', task: '聽客人說不吃什麼，再用英文跟老闆確認，東西做錯了要能改', goal: '會用 without、instead of，還有 Could you…？' } },
    canal: { type: '3D 故事冒險', subj: '社會、自然', name: '圳頭的陌生人', href: 'games/canal/index.html', img: 'img/canal.jpg', sub: 1, uses: [['three', '濁水溪邊的圳頭、石笱、水圳和三個庄的田'], ['pipes', '溪水怎麼繞過石笱、水面升多高，都是當場算的'], ['glsl', '溪水順著流向跑的紋路、白沫和混濁的顏色'], ['instanced', '石笱、竹林、稻子和岸邊的石頭'], ['raycaster', '點溪面放石笱、點岸上的沙和石頭'], ['canvas', '尺的刻度、視線、水位小圖和圈出來的記號'], ['svg', '林先生那張石笱圖'], ['webaudio', '溪水聲、雨聲、木頭和石頭的聲音'], ['localstorage', '記住玩過沒有，還有這台電腦適合的畫質'], ['esbuild', '把程式包成一個檔，雙擊就能開']],
      lib: ['three', 'pipes', 'canvas'], how: ['先把水的計算單獨寫成一個檔，用幾組數字試過再開始畫。石笱放越多水越高、放錯邊沒有用，這兩件事要先成立。', '計算的格子不用很細，這款一格 50 公分，一共七千多格，手機也跑得動。', '玩家放東西之後，水面要過幾秒才升上來。等水穩了再記數字，不然會記到太低的。', '把每次的數字畫成小圖，再畫一條學生自己推的線，兩條線分開的地方就是可以討論的地方。', '選錯的路要演完再倒回來，例如讓木板牆真的在大水裡倒一次。'], ex: { subject: '地球科學，國中九年級', topic: '海邊要不要放消波塊', task: '先放三個，看沙灘變多還是變少，再決定要不要繼續放', goal: '知道擋住一個地方的沙，另一個地方就會變少' } },
    pump: { type: '3D 故事冒險', subj: '歷史、健康', name: '寬街的水泵', href: 'games/pump/index.html', img: 'img/pump.jpg', sub: 1, uses: [['three', '1854 年的寬街、啤酒廠院子、會議室，還有桌上的立體地圖'], ['glsl', '街上的霧，還有把「臭氣」變成看得見的綠色'], ['instanced', '地圖上 578 塊黑木條、牆磚和石塊'], ['raycaster', '在地圖上點位置、沿著街拖小人'], ['canvas', '招牌、門牌、步數和圈出來的記號'], ['webaudio', '敲門聲、水聲和木條放下的聲音'], ['localstorage', '記住玩過沒有，還有這台電腦適合的畫質'], ['esbuild', '把程式包成一個檔，雙擊就能開']],
      lib: ['three', 'canvas', 'instanced'], how: ['地圖先寫成資料：每個路口的座標、哪兩個路口相通、水泵在哪條街。三十五個路口就夠用，不用載入整張地圖。', '「走去哪一台最近」用最短路徑演算法（Dijkstra）算，直接請 AI 寫，再用另一種算法驗算一次。', '黑木條用同一個模型重複畫五百多次（InstancedMesh），手機也不會卡。', '史料有的數字照著放，沒有的用估的，估了什麼要寫在給老師的說明裡。', '每一種選錯都要看得到後果，例如石灰撒滿整條街，排隊打水的人還是一樣多。'], ex: { subject: '公民，國中八年級', topic: '里長說巷口要多裝一支監視器，裝在哪裡才有用', task: '把最近三個月的車禍一件一件放上地圖，再找出走路最遠、沒有人看得到的地方', goal: '知道要先看資料放在哪裡，再決定怎麼做' } },
    fort: { type: '3D 故事冒險', subj: '歷史', name: '沙洲上的城', href: 'games/fort/index.html', img: 'img/fort.jpg', sub: 1, uses: [['three', '臺江的地圖、沙灘的剖面、整座紅磚城和海圖桌'], ['viewshed', '牆角有多少地方砲看不到，拖一下就重新塗色'], ['glsl', '深淺不同的海水、浪花和漲潮退潮'], ['naturalearth', '海圖桌上的海岸線'], ['particle', '倒下來的沙、砲彈濺起的水花'], ['raycaster', '拖著城走、點地面叫人跑過去、帶船隊轉彎'], ['instanced', '草地上的鹿、外海的船隊和牆上的磚'], ['canvas', '角度、尺寸和水深的標示'], ['svg', '六種材料的小圖'], ['webaudio', '海浪、砲聲和牆倒下來的聲音'], ['localstorage', '記住玩過沒有，還有這台電腦適合的畫質'], ['esbuild', '把程式包成一個檔，雙擊就能開']],
      lib: ['three', 'canvas', 'webaudio'], how: ['地圖用一張高度表做成。水面只有一片，漲潮就是把水面往上抬，淺的地方自己會露出來或淹掉，不用另外畫兩張圖。', '城的平面圖切成半公尺左右的小格，四個角長得一樣，只算一角再轉三次，拖動的時候才跟得上。', '牆會不會倒，用一個數字判斷：總重除以牆腳寬。超過沙地撐得住的重量就一直陷，陷的時候慢慢歪。', '第一段量到的水深，最後一段要用同一份地形再算一次，不能另外編一個數字。', '玩家做錯的時候讓事情真的發生：船開過去、城淹水、灰漿掉下來。看完再用一句話說明原因，不要只跳出「答錯了」。', '每一種選法都先用程式跑一遍，確認三年做生意一定湊得到錢，不會有人卡在中間。'], ex: { subject: '歷史，國中八年級', topic: '清朝的臺北府城，為什麼蓋在艋舺和大稻埕中間的水田裡', task: '把城拖到地圖上，看兩邊的人走過去要多久、地基會不會陷、河港近不近', goal: '說出城的位置是誰和誰商量出來的，並舉出一個選在那裡的壞處' } },
    nile: { type: '3D 故事冒險', subj: '歷史、數學', name: '洪水退去之後', href: 'games/nile/index.html', img: 'img/nile.jpg', sub: 1, uses: [['three', '尼羅河谷、村子、水尺和桔槔'], ['pipes', '挖開堤防以後，水自己找低的地方流；填回去就停住'], ['glsl', '混濁變清的河水、裂開的乾土、沉下來的黑泥和長出來的麥苗'], ['raycaster', '在堤上挖土、拖房子和木樁'], ['instanced', '棗椰樹、紙莎草和麥田'], ['canvas', '長度、面積和對角線的標示'], ['svg', '小圖示'], ['webaudio', '水聲、挖土和石頭落地的聲音'], ['localstorage', '記住玩過沒有，還有這台電腦適合的畫質'], ['esbuild', '把程式包成一個檔，雙擊就能開']],
      lib: ['three', 'canvas', 'webaudio'], how: ['水用虛擬水管法（virtual pipes）算，地形和水深各一張約 157×123 的格子。每一格和旁邊四格之間有流量，流出去的總量不能超過那一格的水。每次只前進一小步，一格畫面裡多算幾次，不要把步伐拉大，水會爆掉。', '地形高度、水深、沉下的泥和作物高度，各存一張表。每一格畫面把水面高度寫進貼圖，水面網格在顯示卡裡移動頂點。', '學生按住地面就能挖低或填高。能挖的地方先標好，挖不動的地方游標要變淡。', '水裡的泥照時間慢慢沉，水色跟著從混濁變清，學生不用看數字也知道差不多了。', '面積、對角線和稅都用真的座標算，畫面上的數字和學生拉出來的形狀要對得起來。', '每一種水位、每一種挖法都先用程式跑過，確認過關條件做得到，也確認挖錯會有看得懂的後果。'], ex: { subject: '地理，國中七年級', topic: '颱風天，社區哪裡會先淹水', task: '先圈出會淹水的地方，再挖一座滯洪池，看水改往哪裡跑', goal: '說明地勢高低和排水溝怎麼決定水的去向' } },
    terrace: { type: '3D 故事冒險', subj: '地理', name: '雨水去了哪裡', href: 'games/terrace/index.html', img: 'img/terrace.jpg', sub: 1, uses: [['three', '馬丘比丘的山、梯田、石牆和城裡的院子'], ['darcy', '牆後面的水怎麼往下滲、積多深，換一種土馬上重算'], ['pipes', '院子裡和巷子裡的水往哪裡跑。開一個孔、挖一條溝，水就改道'], ['glsl', '淋濕的泥土、髒水、雲霧和夜裡的火光'], ['particle', '從排水孔噴出來的水、倒進去的石頭和沙'], ['raycaster', '點牆開孔、在地上拖出一條溝'], ['instanced', '玉米、房子和上千塊石頭'], ['canvas', '水壓的箭頭、尺寸和水深的標示'], ['svg', '小圖示'], ['webaudio', '雨聲、雷聲和石頭倒下來的聲音'], ['localstorage', '記住玩過沒有，還有這台電腦適合的畫質'], ['esbuild', '把程式包成一個檔，雙擊就能開']],
      lib: ['three', 'canvas', 'webaudio'], how: ['水分成兩種算。地面上的水用虛擬水管法，格子約 40 公分一格；土裡的水用達西定律，把田切成約 39 條直的柱子。兩邊都固定每秒算 60 次，同樣的設定每次結果都一樣。', '土裡的水面用三對角矩陣一次解完（隱式解法）。大石頭和表土的透水係數差四百倍，用一般的寫法會算爆。', '牆會不會倒，比兩個力矩：土和水往外推，石頭的重量往回壓。小於 1 就倒，1 到 1.5 會鼓起來，1.5 以上才算穩。', '把山切開來給學生看，剖面上直接畫出水面和推力的箭頭。水面升高，箭頭要跟著變長。', '填土的順序讓學生自己排，256 種排法都要算得出結果。排錯不要跳出「答錯」，讓田陷下去、水變濁，學生看了就知道哪裡有問題。', '每一種高度、斜度和排法都先用程式跑過，確認過關條件做得到，再把過得了關的範圍列給我看。'], ex: { subject: '自然，國中七年級', topic: '自己做濾水器：棉花、活性碳、沙、小石頭', task: '排出四種濾材的順序，倒進一杯泥水，看流出來的水有多清、要等多久', goal: '說出顆粒大小和水流快慢的關係，並解釋哪一層不能放在最下面' } },
    moon: { type: '3D 故事冒險', subj: '地球科學', name: '同一顆月亮', href: 'games/moon/index.html', img: 'img/moon.jpg', sub: 1, uses: [['three', '沙灘、石滬、夜裡的院子、魷釣船和從太空看的地球'], ['ephem', '月亮和太陽的位置、月出月落、亮的部分'], ['glsl', '月亮表面的花紋、海水和月光的倒影'], ['agent', '二十四條魚沿著石牆找出路，水淺了往深處擠'], ['instanced', '疊成石滬的幾千顆石頭和魚群'], ['raycaster', '拖牆尾、撒網、抓著地球轉'], ['canvas', '粉筆畫的月亮、潮汐表和小畫面'], ['svg', '畫面上的小圖示'], ['webaudio', '海浪、風聲和撈網的水聲'], ['localstorage', '記住玩過沒有，還有這台電腦適合的畫質'], ['esbuild', '把程式包成一個檔，雙擊就能開']],
      lib: ['three', 'canvas', 'webaudio'], how: ['先把月亮和太陽的位置算對，再做畫面。拿三、四天的月出月落跟氣象署的表核對，差太多通常是時區弄錯。', '月亮表面的花紋用一張自己畫的圖或公式，兩個地方看到的一定要是同一張，學生才能靠花紋認出是同一顆。', '浮球那一段只用一盞燈當太陽，其他光都關暗，明暗的邊界才會清楚。', '潮汐用真的預報表，兩個潮時中間用餘弦曲線連起來，就有每一分鐘的水位。', '畫月亮的判定不要太嚴，亮的塗到七、八成就算過，塗到暗的地方才請他重畫。', '從太空看的那幾幕，地球和月亮的距離一定得縮短，要在畫面上先說明，也安排一段讓學生看真的比例。'], ex: { subject: '自然，國中七年級', topic: '中秋節晚上，在學校操場和在紐西蘭的筆友看到的月亮', task: '先畫下自己看到的月亮，再轉動地球，看筆友那邊什麼時候看得到、方向差多少', goal: '說出月亮亮的那一邊朝著太陽，以及兩個地方看到的方向為什麼不一樣' } },
    cell: { type: '3D 故事冒險', subj: '生物', name: '走進一顆細胞', href: 'games/cell/index.html', img: 'img/cell.jpg', sub: 1, uses: [['three', '難民營、腸子裡的絨毛、細胞膜和粒線體'], ['glsl', '軟組織透光的邊緣、絨毛的擺動、細胞膜的起伏'], ['instanced', '幾千根微絨毛和上萬個膜上的脂質，同一個形狀畫很多次'], ['walk', '鈉、葡萄糖和水分子在細胞裡外亂走'], ['raycaster', '捏手背、撥弧菌、把鹽和糖拖進門'], ['canvas', '水量的桶子、面積圖和比例尺'], ['svg', '畫面上的小圖示'], ['webaudio', '雨聲、水聲和門轉動的聲音'], ['localstorage', '記住玩過沒有，還有這台電腦適合的畫質'], ['esbuild', '把程式包成一個檔，雙擊就能開']],
      lib: ['three', 'canvas', 'webaudio'], how: ['先決定要縮小幾層，每一層只做一個場景，也只問一個問題。層數多了，學生會忘記自己在哪裡。', '每一層都放比例尺。換場景時讓鏡頭往前衝進去，比直接切畫面容易懂。', '絨毛、微絨毛、脂質這種重複的東西，用 InstancedMesh 一次畫完，不然一般筆電會很慢。', '門怎麼轉照真的比例：兩個鈉、一個葡萄糖。湊不齊就不要轉，讓學生自己發現少了什麼。', '畫面上一顆粒子代表很多很多顆，要在說明頁寫清楚。顏色是為了分辨才上的，也要講。', '最後讓學生自己調配方，結果用幾條簡單的算式就好，再跟世界衛生組織的配方對一次。'], ex: { subject: '生物，高中一年級', topic: '一片葉子：從操場的樹走進氣孔，再走進葉綠體', task: '一路縮小三層，親手打開氣孔讓二氧化碳進來，再把水和光送進葉綠體', goal: '說出光合作用的原料各從哪裡進來，以及氣孔一直開著要付出什麼代價' } },
    gap: { type: '3D 故事冒險', subj: '生物', name: '倒下的大樹', href: 'games/gap/index.html', img: 'img/gap.jpg', sub: 1, uses: [['three', '整座雨林、倒下的大樹和三十四年後的林子'], ['gapmodel', '七棵小樹互相擋光，每年算一次誰長得多'], ['glsl', '葉子透光、風吹的搖晃和樹皮的紋路'], ['instanced', '四百多棵樹和一千多株林下的植物'], ['particle', '落葉、灰塵、暴雨和蝙蝠撒下來的種子'], ['raycaster', '拖光度計、敲板根、搬帳篷、點出舊的洞'], ['canvas', '葉子的圖是程式畫的，還有高度和光的曲線'], ['svg', '畫面上的小圖示'], ['webaudio', '雨聲、木頭裂開和大樹倒下的聲音'], ['localstorage', '記住玩過沒有，還有這台電腦適合的畫質'], ['esbuild', '把程式包成一個檔，雙擊就能開']],
      lib: ['three', 'canvas', 'webaudio'], how: ['葉子不要一片一片做成立體的，先用程式畫一張有透明背景的葉子圖，再貼在小平面上，幾張交叉擺在一起就很像一叢。樹冠近看才不會像塑膠球。', '洞的形狀用一個公式表示，量面積、判斷種子有沒有掉進去、太陽幾點曬得到，全部問同一個公式。', '大樹倒下的那幾秒，鏡頭先看樹根裂開，再換到樹冠上面看它倒。旁邊的樹晚一點點才跟著倒，看起來才有重量。', '分糖的規則先寫成一支可以單獨跑的程式，把「全部長高」「全部長葉子」「平均分」各跑一次，再隨機跑幾千次，確認過關率合理才接到畫面上。', '擋住鏡頭的樹先暫時收起來，換下一個場景再放回去，不要一直改鏡頭的位置。', '玩家猜錯方向，就讓帳篷真的被壓到，看完再把時間倒回去重來。'], ex: { subject: '自然，國中七年級', topic: '校園裡的大樹被颱風吹倒以後，樹下的草地會變成什麼樣子', task: '每個月分配一次水和養分，看草、灌木和小樹誰先佔滿那塊地', goal: '說出光變多以後，哪一種植物先長起來，以及一年後為什麼換成別種' } },
    tower: { type: '3D 故事冒險', subj: '理化、生活科技', name: '風吹不倒的 101', href: 'games/tower/index.html', img: 'img/tower.jpg', sub: 1, uses: [['three', '風洞實驗室、88 樓的阻尼球室、颱風夜的台北'], ['lbm', '算出風繞過大樓捲出的漩渦和側推力，切掉一個角馬上重算'], ['spring', '大樓怎麼晃、球怎麼拉住它，都跟風一起算'], ['glsl', '雷射照亮的煙、會彎的高樓、雨和颱風雲'], ['instanced', '信義區的上千棟房子'], ['canvas', '紀錄表、箭頭和刻度'], ['svg', '小圖示'], ['webaudio', '風聲、鋼索和插銷的聲音'], ['localstorage', '記住玩過沒有，還有這台電腦適合的畫質'], ['esbuild', '把程式包成一個檔，雙擊就能開']],
      lib: ['three', 'canvas', 'webaudio'], how: ['風用格子波茲曼法（LBM，D2Q9，加上 Smagorinsky 亂流模型）算一片水平切面，網格約 176×108，放在 Web Worker 裡跑，畫面才不會卡。Worker 用 Blob 建立，雙擊開啟也能用；建不起來就改在主程式裡算。', '大樓的搖晃用彈簧、質量、阻尼模型，跟風場同一個時間步長一起算，單位換成公分和秒，再用查得到的風洞數字校正。', '煙用兩種顏色從大樓兩個角放出來，學生才看得出漩渦是輪流捲的。畫面上的晃動要放大，並寫出放大幾倍。', '每一段先請學生猜，再動手改一個條件。結果自動記在紀錄表，讓規律自己長出來。', '算好的數字在不同電腦上要一樣。風的速度照秒數走，不要照螢幕更新的次數走。', '每一種風速和切角都先用程式跑過一遍，把側推力、週期和晃幅列成表給我，確認過關條件真的做得到。'], ex: { subject: '自然，國中八年級', topic: '橋墩要做成什麼形狀', task: '先猜哪一種橋墩後面的水最亂，再改形狀，看漩渦和推力怎麼變', goal: '說明水流繞過橋墩時，形狀怎麼影響後面的漩渦' } },
    hoop: { type: '3D 故事冒險', subj: '數學', name: '拋物線籃球', href: 'games/hoop/index.html', img: 'img/hoop.jpg', sub: 1, uses: [['three', '學校體育館、投籃機、籃網和會移動的燈'], ['canvas', '座標格線、球的路線、箭頭和布條上的字'], ['raycaster', '拖旗子、拖燈、拖影子'], ['instanced', '看台上的學生、球架上的球和空中的殘影'], ['glsl', '木地板、布旗和光線的顏色'], ['svg', '小圖示'], ['webaudio', '投球、進網和看台的歡呼'], ['localstorage', '記住玩過沒有，還有這台電腦適合的畫質'], ['esbuild', '把程式包成一個檔，雙擊就能開']], from: 'airdrop' },
    story: { type: '3D 故事工坊', name: '3D 故事工坊', href: 'make/story/index.html', img: 'img/make-story.jpg', make: 1, uses: [['three', '把 AI 寫的場景設定搭成可以走進去的 3D 世界'], ['glsl', '天空、水面、霧和火光'], ['ink', '記住學生問過什麼、拿到哪些線索，再決定故事往哪裡走'], ['raycaster', '點地面走路、點東西查看，還有把人物拖到別的位置'], ['instanced', '大量的樹、牆磚和柵欄'], ['canvas', '招牌、地面紋理，還有把圖片的白底去掉'], ['webaudio', '風聲、雨聲、腳步和提示音'], ['localstorage', '自動存檔，關掉再開還在'], ['esbuild', '存成一個雙擊就能開的網頁檔']],
      lib: ['three', 'ink', 'canvas', 'webaudio'], how: ['場景和故事分成兩份資料：scene.js 寫有哪些地方、每樣東西放在哪裡，story.js 寫人物、線索和決定。改內容只要改這兩個檔。', '電腦用 WASD 或點地面走路，手機用左下角的圓盤。靠近人或線索會出現提示，按空白鍵或點一下就開始。', '每條線索用不同的方式查，例如數一數、量長度、排順序、聽完找出不對的那一句。學生要用到這個單元的觀念才做得出來。', '至少有一樣東西，要換到另一個時間才看得到，例如白天和半夜的同一座營地。', '最後向一個人說出決定，並拿線索當理由。選錯的時候先把後果演出來，再回到選擇的地方。', ...COMMON3D], ex: {} },
  };
  WORKS.hoop.lib = ['three', 'canvas', 'webaudio']; WORKS.hoop.how = ['東西怎麼動直接用公式算，不用物理引擎。寫清楚一格等於幾公尺，再用一小步一小步往前推的算法算一次，兩邊的落點差超過 1% 就先修好，再把誤差告訴我。', '一個係數做成一顆旋鈕，一次只放開一顆，其他鎖住。每一顆都先用原本的設定試一次，學生才有東西可以比。', '改之前和改之後的線疊在同一張圖上，中間畫箭頭。前三支箭頭標好長度，第四支留給學生自己拉。', '沒達成目標時，要說差多少，也要說可以動哪一顆、往哪個方向。每次的設定和結果自動記在表格裡。', '先用程式把每一關所有的設定跑過一遍，確認過得了，也確認一開始的設定不會直接過關。把每一關有幾組答案列成表給我。']; WORKS.hoop.ex = { subject: '數學，國中九年級', topic: '二次函數的圖形', task: '調整 a、b、c 三個係數，讓球沿著拋物線進籃框', goal: '說出每個係數讓曲線怎麼變' };


  // 這個網站放在哪裡：雙擊開啟時是資料夾，放在網路上時是網址
  const ROOT = (() => { try { const u = new URL('..', document.currentScript.src); return u.protocol === 'file:' ? decodeURIComponent((u.host ? '//' + u.host : '') + u.pathname).replace(/^\/(?=[A-Za-z]:)/, '').replace(/\/$/, '').replace(/\//g, '\\') : u.href } catch (e) { return '' } })();
  const WHERE = `【套件從哪裡來】先從「遊樂場網站」複製，找不到再問我。再不行，才從 npm 下載同一個版本。
遊樂場網站的位置：${ROOT || '（請填資料夾位置）'}`;
  const REST = '- 清單裡的其他項目是瀏覽器內建的功能，或是直接寫程式，不用下載。\n- 套件的授權原文在遊樂場網站的 lib/授權 資料夾。';

  // 從零製作時要寫清楚的檔案位置
  const LIB = {
    three: 'Three.js r160（MIT）：遊樂場網站的 lib/three.min.js，可以直接用 <script src> 載入。主控台會印一行黃色提醒，說這種載入方式以後會取消，可以不用理它。要用更新的版本，請用 esbuild 打包成 iife 格式。', leaflet: 'Leaflet 1.9.4（BSD-2-Clause）：遊樂場網站的 lib/leaflet.js 和 lib/leaflet.css。', matter: 'Matter.js 0.20.0（MIT）：遊樂場網站的 lib/matter.min.js。', ink: 'inkjs 2.4.1（MIT）：遊樂場網站的 lib/ink-full.js，已經包含編譯器。', mediapipe: 'MediaPipe tasks-vision 1.5.0（Apache-2.0）：遊樂場網站的 games/dive/camera.js 和 games/dive/assets。這一份可以雙擊開啟，也已經關掉對外連線，請沿用，不要從 CDN 重新下載。',
    canvas: 'Canvas 2D：瀏覽器內建，不用下載。', webaudio: 'Web Audio API：瀏覽器內建，不用下載。', naturalearth: 'Natural Earth（公有領域）：從 naturalearthdata.com 取得需要的範圍，簡化後寫進 .js 檔。', smallnn: '邏輯迴歸：直接寫程式，不用套件。' };
  const libOf = (id, x = by[id]) => LIB[id] || (x ? `${x.name}${x.ver ? ' ' + x.ver.split('，')[0].replace(/^最新 /, '') : ''}（${x.lic.split('，')[0]}）：${x.ask}` : '');

  // 從零做新題目時，用途改成通用說法，不帶原本遊戲的場景
  const GEN = { three: '做出可以走動、可以轉著看的 3D 場景', glsl: '天空、霧和特殊材質，有水的場景再加水面', raycaster: '判斷學生看到、點到什麼，中間有沒有被擋住', instanced: '一次畫出大量重複的東西', canvas: '畫場景、人物、文字和動畫', svg: '小圖示和介面圖', naturalearth: '真的海岸線和地形範圍', webaudio: '即時合成音效', vibrate: '重要的時刻讓手機震一下，不支援就略過', localstorage: '記住玩到哪裡，可以清除', esbuild: '用新版 Three.js 時，把程式包成一個檔', ink: '寫分支故事，記住學生的選擇和線索', webgl: '需要光影效果時使用，不支援就改用 Canvas 2D', mediapipe: '從鏡頭畫面找出手的 21 個關節，判斷手勢', camera: '經過同意後使用鏡頭，影像不離開電腦', smallnn: '在瀏覽器裡從零開始訓練，換資料就重新學', leaflet: '把地圖對到真的經緯度，處理縮放和標記', matter: '算出重力、碰撞、摩擦和翻滾' };
  const gen = uses => uses.map(([id, d]) => [id, GEN[id] || d]);
  const bullets = uses => uses.map(([id, d]) => `- ${by[id].name}（${by[id].zh}）：${d}`).join('\n');
  // 改作：附在原本的指令後面
  const keep = (id, note) => `【這款遊戲用到的技術與套件】檔案都在資料夾裡，請沿用，不要換成別的，也不要改成從網路載入。\n${bullets(WORKS[id].uses.filter(u => u[0] !== 'teachable'))}${note ? '\n' + note : ''}`;
  const withTech = (id, prompt) => WORKS[id] ? `${prompt.trim()}\n\n${keep(id)}` : prompt;

  const FILES = `【檔案要求】
1. 做成一個資料夾，最外層是 index.html，雙擊就能玩，不用架伺服器，也不用網路。
2. 套件放進 lib 資料夾，用一般的 <script src> 載入。不要用 CDN、type="module" 或 fetch 讀檔。
3. 圖案和音效用程式產生，資料寫進 .js 檔。雙擊開啟時，瀏覽器會擋住旁邊的圖片和資料檔。
4. 故事文字、題目和數字集中在 data.js，每一段加上中文註解，讓我可以自己改。
5. 附一份「技術與授權.txt」，寫出用到的技術、版本、授權和來源網址。套件的授權原文也要一起附上。`;
  const CONTENT = lang => `【內容要求】
1. 概念要變成玩法。學生必須用到這個概念才能過關，不要玩完再考選擇題。最後要學生下判斷時，請他附上在遊戲裡找到的證據。
2. 答錯時讓學生看到後果，再給一個線索，不要直接公布答案。
3. 結尾要有一段「看它怎麼發生」：先讓學生猜，再切換條件，一次只換一種，讓學生親眼比較原因，不要只用文字說明。
4. 內容要正確，查得到出處。沒把握的年代、數字和人名不要寫，簡化或虛構的地方要說明。出處的網址用文字列出，網頁不要自動連過去。
5. ${lang}電腦用鍵盤和滑鼠，手機用觸控，都要能玩。
6. 不要蒐集姓名、學號、照片或聲音。
7. 學生 5 到 10 分鐘玩得完，分成 3 到 5 個小段落。`;
  const CHECK = `【做好以後自己檢查】
1. 用 Playwright 打開 index.html，從頭玩到結局，每一關先故意失敗一次。
2. 用 1366×768 和手機 390×844 各截圖檢查，文字沒有被切掉，按鈕沒有互相蓋住。
3. 確認主控台沒有紅色的錯誤，也沒有連到外部網站。
4. 告訴我怎麼玩、用了哪些技術和版本、哪些地方是簡化或虛構。`;
  const START = '先用十行以內告訴我：遊戲怎麼玩、學生在哪一步會用到這個概念、每項技術用在哪裡。等我說可以，再開始做。';
  const blank = (v, t) => (v || '').trim() || t;
  const topicOf = f => `【我的課】
科目與年級：${blank(f.subject, '（請填科目和年級）')}
主題：${blank(f.topic, '（請填主題）')}
學生要做的事：${blank(f.task, '（請填學生在遊戲裡要做什麼）')}
玩完要能解釋：${blank(f.goal, '（請填學習目標）')}`;
  const langOf = f => /英[語文]/.test(f.subject || '') ? '遊戲內容用英文，操作說明用臺灣的繁體中文。' : '使用臺灣的繁體中文，句子短，中學生看得懂。';
  // 從零做一款同類型的遊戲
  function build(id, f) {
    const w = WORKS[id], g = f || w.ex; return `請幫我做一款課堂用的網頁遊戲，類型是「${w.make ? '3D 故事冒險' : w.type}」。

${topicOf(g)}

【使用的技術與套件】請照這份清單做，不要換成別的
${bullets(gen(w.uses.filter(u => !['teachable', 'lbm', 'pipes', 'spring', 'agent', 'particle'].includes(u[0]))))}

${WHERE}
${w.lib.filter(x => !['canvas', 'webaudio'].includes(x)).map(x => '- ' + libOf(x)).join('\n')}
${REST}

【做法】
${w.how.map((x, i) => `${i + 1}. ${x}`).join('\n')}

${FILES}

${CONTENT(langOf(g))}

${CHECK}

${START}`;
  }
  // 總表勾選後組合
  function combine(ids, f) {
    const list = ids.map(i => by[i]).filter(Boolean), dbl = !list.some(x => x.open === 'net' || x.open === 'web');
    return `請幫我做一個課堂用的互動網頁。

${topicOf(f)}

【使用的技術與套件】請用這幾項。有更適合的，先告訴我名稱、用途和授權，不要自己換
${list.map(x => `- ${x.name}（${x.zh}）：${x.ask}`).join('\n') || '- （請先在總表勾選技術）'}

${dbl ? FILES : FILES.replace('雙擊就能玩，不用架伺服器，也不用網路。', '路徑都用相對路徑，之後會放上 GitHub Pages。').replace('不要用 CDN、type="module" 或 fetch 讀檔。', '套件不要從 CDN 載入；要連線的服務只限上面列出的。').replace('雙擊開啟時，瀏覽器會擋住旁邊的圖片和資料檔。', '')}

${CONTENT(langOf(f))}

${dbl ? CHECK : CHECK.replace('也沒有連到外部網站', '並列出連到哪些外部網站、傳送什麼資料')}

${START}`;
  }
  // 容易出錯的那幾點，整段貼給 AI
  const careLines = c => c.items.map(i => '- ' + i[2]).join('\n');
  const care = id => { const c = CARES.find(x => x.id === id); return `這次會用到 ${c.name}，請照下面幾點做：\n${careLines(c)}\n${/(lib|games)\//.test(careLines(c)) ? 'lib 和 games 是「遊樂場網站」裡的資料夾，找不到就問我放在哪裡。\n' : ''}做好以後，一點一點告訴我你怎麼做的。有哪一點做不到，先跟我說。` };
  const install = id => { const k = SKILLS.find(x => x.id === id); return `請幫我看一個 Skill，確認安全再安裝。

網址：${k.url}
要裝的是：${k.pick.join('、')}

1. 先把說明和裡面的程式讀過，用中文告訴我它會做什麼、會不會連到外面、要不要付費或填金鑰。
2. 有疑慮就停下來問我。沒有問題，再裝到這台電腦，讓每個資料夾都能用。
3. 裝好以後，告訴我裝在哪裡，還有要怎麼叫它出來用。` };
  const useSkill = id => { const k = SKILLS.find(x => x.id === id), c = CARES.find(x => x.id === k.care); return `請用 ${k.use || k.pick.join('、')} 這${k.use || k.pick.length < 2 ? '個' : '幾個'} Skill，幫我做〔你的主題〕。

學生是〔年級和科目〕，玩完要能解釋〔學習目標〕。${c ? `

下面幾點跟 Skill 寫的不一樣時，以這裡為準：
${careLines(c)}${/(lib|games)\//.test(careLines(c)) ? '\nlib 是「遊樂場網站」裡的資料夾，找不到就問我放在哪裡。' : ''}` : ''}

先告訴我你打算怎麼做，我看過再開始。` };
  const seen = id => Object.entries(WORKS).filter(([, w]) => w.uses.some(u => u[0] === id)).map(([k]) => k);
  const top = id => (TOP[id] || []).map(i => by[i].name);
  return { top, CATS, OPEN, SUBS, ITEMS, by, TYPES, CARES, SKILLS, WORKS, care, install, useSkill, bullets, keep, withTech, build, combine, seen };
})();
