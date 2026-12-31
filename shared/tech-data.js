// 技術套件總表。查詢頁、六款遊戲的「給老師」、兩個工坊和首頁的指令都讀這一份，改文字只要改這裡。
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
    T('mediapipe', 'MediaPipe', '手勢、臉部、姿勢辨識', 'ai', 'dbl', '國文 英語 數學 自然 藝能', { what: '從鏡頭畫面找出手的 21 個關節，也能找臉和身體。', teach: '水下手勢、手語字母、用手臂比角度、指揮節拍。', watch: '影像留在電腦裡，但原版套件會傳送使用統計給 Google。遊樂場的《潛伴》已經關掉，改作時沿用它的檔案最安全。', ver: '1.5.0', lic: APA, url: 'https://developers.google.com/edge/mediapipe/solutions/guide', ask: '用 MediaPipe 的 Gesture Recognizer（@mediapipe/tasks-vision@1.5.0）辨識手勢。請沿用 games/dive 裡的 camera.js 和 assets，它們可以雙擊開啟，也不會對外連線。沒有鏡頭時要能用按鈕玩完。' }),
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
    T('chartjs', 'Chart.js', '簡單的統計圖', 'math', 'dbl', '數學 社會 自然', { what: '幾行就能做出長條圖、折線圖、圓餅圖。', teach: '全班投票結果、氣溫變化、誤導人的圖表。', watch: '載入時要用 chart.umd.js，用錯檔案會沒有畫面。', ver: '4.6.4', lic: MIT, url: 'https://www.chartjs.org/', ask: '統計圖用 Chart.js（chart.js@4.6.4），把 dist/chart.umd.min.js 放進 lib 資料夾，資料直接寫在程式裡。' }),
    T('echarts', 'Apache ECharts', '功能多的互動圖表', 'math', 'dbl', '數學 社會 自然', { what: '圖表種類很多，可以拖時間軸、縮放、連動。', teach: '人口金字塔的變化、各國碳排放、關係圖。', watch: '不附地圖資料，要畫臺灣縣市得另外準備。', ver: '6.1.0', lic: APA, url: 'https://echarts.apache.org/zh/index.html', ask: '用 Apache ECharts（echarts@6.1.0）做可以拖時間軸的圖表，把 dist/echarts.min.js 放進 lib 資料夾。' }),
    T('d3', 'D3.js', '自己設計的資料圖', 'math', 'dbl', '數學 社會 資訊', { what: '每一條線都自己決定，做出一般圖表軟體沒有的樣子。', teach: '人物關係網、遷徙流向、班級資料故事。', watch: '比較難。一般的長條圖和折線圖用 Chart.js 就好。', ver: '7.9.2', lic: 'ISC，免費', url: 'https://d3js.org/', ask: '用 D3.js（d3@7.9.2）做人物關係圖，把 dist/d3.min.js 放進 lib 資料夾，資料寫在 data.js，不要用 d3.csv 讀檔。' }),
    T('jsxgraph', 'JSXGraph', '可以拖的幾何圖', 'math', 'dbl', '數學 自然', { what: '拖動一個點，整個圖形和數字跟著變。', teach: '三角形的心、函數圖形、光的折射。', watch: '要請 AI 寫程式，沒有現成的操作介面。', ver: '1.14.4', lic: 'MIT 或 LGPL，免費', url: 'https://jsxgraph.org/', ask: '用 JSXGraph（jsxgraph@1.14.4）做可以拖動的幾何圖，把 distrib/jsxgraphcore.js 和 jsxgraph.css 放進 lib 資料夾，旁邊即時顯示長度和角度。' }),
    T('geogebra', 'GeoGebra', '數學教學軟體', 'math', 'net', '數學 自然', { what: '不寫程式就能做幾何、函數和 3D 圖形，也有很多現成教材。', teach: '尺規作圖、函數變換、立體圖形的截面。', watch: '課堂教學免費。做成收費教材或付費研習，要另外取得授權。', lic: '非商業使用免費', url: 'https://www.geogebra.org/', ask: '請替我寫出在 GeoGebra 做這個圖形的步驟和指令，每一步說明要點哪個工具。' }),
    T('katex', 'KaTeX', '顯示數學算式', 'math', 'dbl', '數學 自然', { what: '讓分數、根號、化學式在網頁上排得漂亮。', teach: '逐步顯示的解題過程、公式卡。', watch: '要連同 css 和字型資料夾一起放。', ver: '0.19.6', lic: MIT, url: 'https://katex.org/', ask: '算式用 KaTeX（katex@0.19.6）顯示，把 dist 裡的 katex.min.js、katex.min.css 和 fonts 放進 lib 資料夾。' }),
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
  const KW = {"three": "影子 陽光 建築 古蹟 展覽 模型 太空 城堡 立體 參觀", "glsl": "水 火 光線 海浪 霧 夜晚", "raycaster": "視線 遮擋 點選 射程 觀察", "instanced": "森林 人群 磚塊 大量", "babylon": "立體 實驗室 展覽", "aframe": "立體 展覽 學生作品", "modelviewer": "立體 文物 標本 旋轉", "blender": "立體 雕塑 建模", "webxr": "虛擬實境 擴增實境 眼鏡", "canvas": "畫畫 繪圖 塗色 圖片 蓋章", "svg": "圖示 器官 電路 族譜 心智圖 句型 配對", "cssanim": "翻牌 翻卡 單字 閃卡", "phaser": "闖關 分數 平台 角色 單字 遊戲", "p5": "學生寫程式 藝術 圖案", "pixi": "特效 大量", "gsap": "時間軸 步驟 流程 歷史事件", "rough": "手繪 塗鴉 筆記", "matter": "力學 拋體 槓桿 重力 摩擦 橋 籃球 碰撞 掉落", "planck": "力學 齒輪 機械", "rapier": "力學 地震 立體", "lbm": "風 水流 空氣 氣流 流體 颱風 飛機 建築", "spring": "地震 共振 單擺 波 彈簧 建築", "agent": "傳染病 疫情 謠言 人口 生態 疏散 交通 社會", "particle": "雨 沙 擴散 氣體 污染 水 土石流", "leaflet": "路線 航線 定位 經緯度 校園 旅行 尋寶", "maplibre": "地形 都市 路線", "cesium": "地球 颱風 板塊 航線", "naturalearth": "海岸線 國家 航線", "nlsc": "臺灣 社區 鄉土 老街", "osm": "街道 旅行 城市", "mediapipe": "體感 手語 運動 姿勢 角度 表情 體育 鏡頭", "teachable": "分類 圖片辨識 訓練 鏡頭", "smallnn": "偏見 準確率 分類 訓練", "tfjs": "分類 圖片辨識 訓練", "ml5": "體感 姿勢 訓練", "transformers": "作文 語意 情緒 翻譯 句子", "ink": "對話 抉擇 選擇 劇本 角色扮演 小說 歷史人物", "twine": "寫作 創作 對話 選擇 劇本", "webaudio": "音效 音高 頻率 聲波", "tone": "音樂 節奏 作曲", "howler": "朗讀 聽力 錄音 音檔", "speak": "朗讀 發音 聽寫 單字 聽力", "listen": "口說 發音 會話 錄音", "chartjs": "統計 問卷 投票 機率 成績 圖表", "echarts": "統計 人口 時間軸 圖表", "d3": "統計 人物 關係 圖表", "jsxgraph": "幾何 函數 三角形 角度 作圖", "geogebra": "幾何 函數 三角形 作圖 立體", "katex": "公式 分數 化學式 方程式", "mathlive": "填答 分數 方程式 練習", "camera": "拍照 錄音 分貝 攝影機", "tilt": "仰角 角度 平衡 體感", "vibrate": "體感 節奏", "fullscreen": "投影 專心", "localstorage": "進度 成績 存檔 紀錄", "esbuild": "空白 打不開 雙擊 離線", "vite": "空白 打不開 雙擊", "playwright": "測試 檢查 除錯", "pages": "網址 分享 作品展 手機", "qrcode": "分享 掃描 尋寶 手機", "firebase": "投票 全班 搶答 多人 問卷 合作", "supabase": "表單 問卷 多人 成績 收集"};
  for (const x of ITEMS) x.kw = KW[x.id] || '';
  const by = Object.fromEntries(ITEMS.map(x => [x.id, x]));

  // 每款作品用到的技術：[編號, 在這裡做什麼]。how 是從零做一款時要交代給 AI 的做法。
  const COMMON3D = ['重複的東西用 InstancedMesh，天空和霧用 GLSL 著色器，場景裡有水才做水面，影子只由主要光源產生。', '貼圖和招牌文字用 Canvas 2D 畫好，再轉成 CanvasTexture，不要讀外部圖檔。'];
  const TOP = { noon: ['three', 'glsl', 'raycaster'], troy: ['ink', 'canvas'], dive: ['mediapipe', 'three'], trainer: ['smallnn', 'canvas'], strait: ['leaflet', 'naturalearth'], airdrop: ['matter', 'canvas'], hoop: ['matter', 'canvas'], scene: ['three', 'glsl', 'lbm'], rpg: ['ink', 'canvas'] };
  const WORKS = {
    noon: { type: '3D 沉浸探索', name: '沒有影子的正午', href: 'games/noon/index.html', img: 'img/noon.jpg', uses: [['three', '蓋出兩座古城，照緯度和時刻算出太陽的位置，影子跟著改變'], ['glsl', '天空、海面和遠方的霧，還有把地球表面攤平或彎得更多'], ['raycaster', '判斷學生對準哪一根石柱'], ['instanced', '一次畫出大量的石塊、樹和人'], ['canvas', '石頭紋理、地圖和招牌'], ['svg', '畫面角落的小圖'], ['naturalearth', '地圖上真的海岸線'], ['webaudio', '風聲和腳步聲'], ['vibrate', '手機對準時震一下'], ['localstorage', '記住玩到哪裡'], ['esbuild', '把程式包成一個檔，雙擊就能開']],
      lib: ['three', 'canvas', 'webaudio'], how: ['第一人稱走動：電腦用 WASD 或方向鍵移動、拖曳轉頭，手機用左下角搖桿和右半邊拖曳。', '用 Raycaster 判斷學生對準什麼，中間被擋住就不算。對準可以觀察的東西時，才出現提示。', ...COMMON3D, '學生至少要在三個位置各取得一個證據，把證據合起來才能回答問題。'],
      ex: { subject: '社會，國中七年級', topic: '清代的府城：城牆和城門', task: '走上城牆、城門和港邊，找出城為什麼蓋在這裡', goal: '用地形、水路和防守三種證據，解釋選址的理由' } },
    troy: { type: '角色扮演', name: '木馬進城之前', href: 'games/troy/index.html', img: 'img/troy.jpg', uses: [['ink', '寫分支故事，記住學生查過什麼、相信了誰'], ['canvas', '用程式畫出希臘陶瓶風格的人物和場景，還有秤說法的天平'], ['webgl', '讓陶瓶畫面有立體的光影'], ['glsl', '陶土的光澤'], ['svg', '印章和小圖示'], ['localstorage', '記住玩到哪裡']],
      lib: ['ink', 'canvas'], how: ['故事用 Ink 寫，用 inkjs 的 Compiler 在瀏覽器裡直接編譯，不要讀外部的 JSON 檔。', '選項要兩邊都有道理。至少兩個變數會記住學生的選擇，並真的改變後面的劇情和結局。', '線索分成「看到的、聽說的、推測」三種，學生要用線索當理由。', '畫面用 Canvas 2D 分前景、人物、背景三層來畫，換地點就換場景。', '寫一支程式隨機玩 500 次，列出每個結局出現的比例，確認沒有走不出去的段落。'],
      ex: { subject: '國文，高中一年級', topic: '鴻門宴，學生扮演張良', task: '從項羽、項伯、范增的言行判斷誰可以說服，決定每一步怎麼做', goal: '引用原文說明人物性格怎麼影響結果' } },
    dive: { type: '體感互動', name: '潛伴', href: 'games/dive/index.html', img: 'img/dive.jpg', uses: [['mediapipe', '從鏡頭畫面找出手的 21 個關節，判斷比了什麼手勢'], ['camera', '經過同意後使用鏡頭，影像不離開電腦'], ['three', '畫出海底、潛伴和學生的手，同一個手勢換到不同地方再演一次'], ['glsl', '水光、海水顏色和氣泡'], ['instanced', '魚群和珊瑚'], ['canvas', '寫字板和小圖'], ['webaudio', '呼吸和氣泡聲'], ['localstorage', '記住玩到哪裡']],
      lib: ['mediapipe', 'three', 'webaudio'], how: ['手勢要保持約一秒才算數，畫面上顯示目前認出的手勢和還要多久，避免誤判。', '辨識放在 Web Worker 裡執行，畫面才不會卡住。', '沒有鏡頭、學生不想開鏡頭或辨識失敗時，都能改用按鈕玩完。', '畫面要清楚寫出：影像只在這台電腦處理，不存檔、不上傳。', '比錯時不要只說錯，要讓學生看到對方把手勢讀成什麼意思。'],
      ex: { subject: '數學，國中七年級', topic: '用雙手比出角度', task: '張開雙手比出 30、60、90、120 度', goal: '估計角度的大小，並說出自己都往哪一邊估錯' } },
    trainer: { type: 'AI 辨識訓練', name: '誰教壞了AI', href: 'games/trainer/index.html', img: 'img/trainer.jpg', uses: [['smallnn', '在瀏覽器裡從零開始訓練，學生換照片，結果就真的不一樣。結局再當場重練九次，比較拍法、張數和標籤'], ['canvas', '畫出照片、路口和判斷的熱區圖'], ['svg', '圖示和指針'], ['webaudio', '快門和提示音'], ['localstorage', '記住玩到哪裡'], ['teachable', '課後延伸：換成自己的照片再訓練一次']],
      lib: ['smallnn', 'canvas', 'webaudio'], how: ['模型用邏輯迴歸在瀏覽器裡從零訓練，不要預先寫好答案。學生換一張照片就重新訓練，並顯示學習的過程。', '第一批資料要故意有偏差，讓準確率看起來很高，換到新的情境才出錯。', '讓學生遮住照片的一部分，看模型的信心怎麼變，找出它到底在看什麼。', '最後的成績要拆成小組來看，不要只給一個平均分數。', '照片都用 Canvas 2D 畫成插圖，不要用真人或學生的照片。'],
      ex: { subject: '自然，國中九年級', topic: '火成岩和沉積岩', task: '挑照片教 AI 分辨兩種岩石，再找出它為什麼認錯', goal: '說出 AI 看的是岩石的構造，還是照片的顏色和背景' } },
    strait: { type: '地圖冒險', name: '黑水溝', href: 'games/strait/index.html', img: 'img/strait.jpg', uses: [['leaflet', '把手繪海圖對到真的經緯度，方位和距離都量得準'], ['naturalearth', '臺灣海峽真的海岸線'], ['canvas', '古海圖、船，還有風和水各推多少的箭頭'], ['svg', '羅盤和小圖示'], ['webaudio', '海浪和風聲'], ['localstorage', '記住玩到哪裡']],
      lib: ['leaflet', 'naturalearth', 'canvas'], how: ['Leaflet 只負責座標和縮放，地圖的樣子用 Canvas 2D 自己畫，配合主題的年代。', '海岸線用 Natural Earth 的資料，只取需要的範圍，簡化後寫進 .js 檔，不要連線抓圖磚。', '距離、方位和花費的時間都用真的經緯度計算，不要憑感覺寫數字。', '路線由學生自己決定，走完以後把「預計的路線」和「真的走到的路線」疊在一起比較。', '每一站的事件都要和地理條件有關，例如風向、洋流、地形。'],
      ex: { subject: '國文，國中八年級', topic: '蘇軾的貶謫路：黃州、惠州、儋州', task: '在地圖上走過三個地方，選出最符合當時處境的作品', goal: '從地點、距離和氣候說明作品心境的變化' } },
    airdrop: { type: '物理模擬', name: '斷橋之後', href: 'games/airdrop/index.html', img: 'img/airdrop.jpg', uses: [['matter', '算出重力、碰撞和翻滾，每秒算 120 次'], ['canvas', '畫出山谷、箱子和飛行的殘影，並排比較兩箱怎麼飛'], ['svg', '小圖示'], ['webaudio', '風聲、落地聲和歡呼'], ['vibrate', '手機在箱子落地時震一下'], ['localstorage', '記住玩到哪裡']],
      lib: ['matter', 'canvas', 'webaudio'], how: ['單位用公尺、公斤和秒，寫清楚一公尺等於幾個像素。固定每秒算 120 次，同樣的設定每次結果都一樣。', '學生要先預測結果並做記號，才能開始。達成目標才過關，預測準不準另外計分；重複同樣的設定不計分。', '物體移動時留下等時間間隔的殘影，讓學生看出規律。拆成水平和鉛直兩個方向的畫面做成開關，學生自己打開。', '每次的設定和結果自動記在表格裡，後面的關卡要靠自己的紀錄才過得了。紀錄不夠時，提供不計分的練習場。', '能用公式算的部分，另外用公式算一次，和物理引擎的結果比對。誤差超過 3% 要先修好，再把最後的誤差告訴我。'],
      ex: { subject: '自然，國中九年級', topic: '槓桿和投石機', task: '調整配重、施力臂和抗力臂，先預測再發射，打中城牆', goal: '說明配重、施力臂和抗力臂各怎麼影響射程，抗力臂為什麼不是越長越好' } },
    hoop: { type: '物理模擬', name: '拋物線籃球', href: 'games/hoop/index.html', img: 'img/hoop.jpg', sub: 1, uses: [['matter', '照係數換算出手的速度和角度，算出飛行和碰撞'], ['canvas', '畫出球場、曲線和座標格線'], ['svg', '小圖示'], ['webaudio', '運球、進網和歡呼'], ['vibrate', '手機在進球時震一下'], ['localstorage', '記住玩到哪裡']], from: 'airdrop' },
    scene: { type: '3D 場景工坊', name: '3D 場景工坊', href: 'make/scene/index.html', img: 'img/make-scene.jpg', make: 1, uses: [['three', '把 AI 寫的場景設定變成可以走動的 3D 世界'], ['glsl', '水面、天空和細胞膜'], ['raycaster', '判斷照片有沒有拍到證據'], ['instanced', '大量的樹、磚和人'], ['canvas', '招牌、地面紋理和照片'], ['lbm', '101 的風場'], ['spring', '高樓的搖晃和阻尼球'], ['agent', '桃花源的消息傳播'], ['particle', '梯田的雨水'], ['webaudio', '環境音'], ['localstorage', '自動存檔'], ['esbuild', '存成一個雙擊就能開的網頁檔']],
      lib: ['three', 'canvas'], how: ['學生先看全景，再走到觀察點，用相機拍下證據，最後選一個推論並附上照片當理由。', '用 Raycaster 判斷有沒有拍到目標，太遠或被擋住都不算。多遠算太遠，寫在 data.js，讓我可以改。', ...COMMON3D, '答對以後，播放一段可以切換條件的 3D 演示，讓學生親眼看到原因。'], ex: {} },
    rpg: { type: 'RPG 故事工坊', name: 'RPG 故事工坊', href: 'make/rpg/index.html', img: 'img/make-rpg.jpg', make: 1, uses: [['ink', '執行 AI 寫的分支故事，記住選擇和線索'], ['canvas', '紙偶人物和會換景的舞台'], ['webaudio', '環境音和提示音'], ['localstorage', '自動存檔']],
      lib: ['ink', 'canvas', 'webaudio'], how: ['故事用 Ink 寫，用 inkjs 的 Compiler 在瀏覽器裡直接編譯，故事文字放在 story.js。', '每一行只寫一句，按一下出現下一句。得到線索時，收進線索夾，隨時可以翻看。', '人物用 Canvas 2D 畫成紙偶，說話的人往前站，心情不同，光線和背景跟著改變。', '結局要說明學生的哪些選擇帶來這個結果，並可以回到關鍵的那一步重選。', '寫一支程式隨機玩 500 次，列出每個結局出現的比例，確認沒有走不出去的段落。'], ex: {} },
  };
  WORKS.hoop.lib = WORKS.airdrop.lib; WORKS.hoop.how = WORKS.airdrop.how; WORKS.hoop.ex = { subject: '數學，國中九年級', topic: '二次函數的圖形', task: '調整 a、b、c 三個係數，讓球沿著拋物線進籃框', goal: '說出每個係數讓曲線怎麼變' };

  // 場景範例的結尾演示：各用什麼技術算出來
  const DEMOS = {
    wind: { name: '風場', more: '橋墩為什麼做成圓的或尖的、機翼和車子的外形、季風繞過高山', uses: [['lbm', '算出風繞過大樓的渦流和推力'], ['spring', '算出大樓搖晃和阻尼球的作用'], ['three', '把煙線和箭頭畫在 3D 大樓上']], how: '在大樓的橫切面上，用格子波茲曼法（LBM，D2Q9，加上 Smagorinsky 亂流模型）即時計算風場，網格約 176×108，出口加緩衝區，避免反射讓計算爆掉。左右兩側的煙線用不同顏色，看得出渦流輪流從兩邊脫落。用紅色箭頭表示側向推力，大樓的搖晃用彈簧、質量、阻尼模型計算，並畫出位移曲線。可以切換直角、鋸齒角、降低風速、加上調諧質量阻尼器，另外開一個從正上方看轉角的小視窗。', num: '可以從這組數值開始調：大樓寬 20 到 26 格，每一階缺口約是樓寬的十分之一，風速 0.12，黏滯係數 0.008，Smagorinsky 係數 0.14，出口緩衝區 24 格。一開始在大樓後方給一點不對稱的擾動，渦流才會早點出現。大樓搖晃的週期，調到和直角的渦流節奏一樣；大樓的阻尼比約 0.03 到 0.05，阻尼球占大樓等效質量約 0.05，都比真的大，要在畫面上註明。換條件以後先等渦流穩定，再量最大晃幅來比較。鋸齒角已經讓大樓晃得小，阻尼球的效果會不明顯，可以另外加一點平滑的亂數陣風。這組數值是為了看清楚差別挑的，換數值，差距就會變，畫面上要註明是示意，不能當成真實數據。' },
    flood: { name: '河水漲退', more: '三角洲的稻作、水庫洩洪、潮汐和潮間帶', uses: [['three', '照地形高低算出水淹到哪裡'], ['glsl', '水面的波紋和泥土的顏色']], how: '用高度圖做出河谷地形，水位隨月份升降，比水位低的地方才會淹。水退以後，淹過的地面留下一層顏色較深的泥，作物的生長速度依有沒有新泥決定。可以拖時間軸，並切換有淹水和沒淹水的年份。' },
    seep: { name: '雨水滲透', more: '柏油路和草地下雨後的差別、水土保持、濾水器的分層', uses: [['particle', '每顆水滴照土層的孔隙往下走'], ['three', '切開梯田，看到每一層']], how: '把梯田切開，由上到下顯示每一層土石。每顆雨滴是一個粒子，在不同土層有不同的下滲速度。土裡積的水超過上限時，牆會往外傾倒。可以切換分層填土和全部填黏土。' },
    sight: { name: '視線與射程', more: '烽火台和燈塔的位置、監視器的死角、無線電收不收得到', uses: [['raycaster', '判斷船有沒有進入射程、有沒有被擋住'], ['three', '從高處看水道和城堡的位置']], how: '船沿著航線移動，每走一段就從城堡用 Raycaster 射一條線過去。在射程內而且沒有被擋住，航線就變成紅色，並統計全程有多少在射程內。可以切換城堡的位置和船的航線。' },
    spread: { name: '消息傳播', more: '謠言和闢謠、傳染病和隔離、方言和流行語怎麼散開', uses: [['agent', '每個小人各自走動，靠近就交換消息'], ['instanced', '同時畫出兩群人'], ['three', '山壁、村莊和溪邊']], how: '用代理人模擬：村裡和外面各有一群小人隨意走動，靠近時會交換消息，消息用顏色表示。外面每隔一段時間換一次朝代。可以切換入口有人進出和沒有人進出，並即時統計兩邊各有多少人知道新消息。' },
    grow: { name: '森林更新', more: '間伐和造林、農作物的間距、珊瑚礁的恢復', uses: [['three', '大樹倒下和小樹長高'], ['instanced', '大量的樹'], ['agent', '每棵小樹照自己得到的光生長']], how: '每棵小樹分別計算有多少光沒有被樹冠擋住，光多就長得快，太久沒有光就枯死。可以拖動 40 年的時間軸，切換大樹倒下和沒倒，並畫出地面光照的變化曲線。' },
    orbit: { name: '月球繞行', more: '四季的成因、日食和月食、人造衛星', uses: [['three', '從太空看太陽、地球和月球的位置'], ['glsl', '月球的明暗交界']], how: '主畫面從太空看月球繞地球，太陽光從固定的方向照過來。角落另外開一個小視窗，用放在地球上的第二台攝影機看月球，兩邊同步。明暗由同一個光源算出來，不要用八張月相圖片。可以拖日期，切換新月、上弦、滿月和下弦。' },
    compare: { name: '構造比較', more: '古今建築的差別、少一個零件會怎樣、句子拿掉一個詞', uses: [['three', '同一個位置換上不同的細胞'], ['glsl', '細胞膜邊緣透光的效果']], how: '同一個畫面切換植物、動物、真菌和細菌的細胞，沒有的構造會消失，不同的外形會換上。細胞膜用 GLSL 做出邊緣較亮的透明效果。切換時同步填寫有和沒有的對照表。' },
    route: { name: '路線與時間', more: '防災逃生路線、送貨和物流、絲路上的補給', uses: [['three', '人物在 3D 機場裡走路'], ['canvas', '看板上的班機資訊']], how: '人物沿著選好的路線走，時鐘依走路的距離和停留時間往前跑。超過登機時間，結果就不同。可以切換三種選擇，並列出各自抵達的時間。' },
  };
  const DEFAULT = [['three', '蓋出可以走動的 3D 場景'], ['glsl', '天空、霧和特殊材質，有水的場景再加水面'], ['raycaster', '判斷照片有沒有拍到證據'], ['instanced', '重複的樹、磚和人'], ['canvas', '招牌文字和地面紋理'], ['webaudio', '環境音']];
  const demoUses = kind => { const d = DEMOS[kind], u = d ? d.uses : [], ids = new Set(u.map(x => x[0])); return [...u, ...DEFAULT.filter(x => !ids.has(x[0]))] };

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
7. 份量以一節課玩得完為準，分成 3 到 5 個小段落。`;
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
    const w = WORKS[id], g = f || w.ex; return `請幫我做一款課堂用的網頁遊戲，類型是「${w.make ? { scene: '3D 場景探究', rpg: '角色扮演故事' }[id] : w.type}」。

${topicOf(g)}

【使用的技術與套件】請照這份清單做，不要換成別的
${bullets(gen(w.uses.filter(u => !['teachable', 'lbm', 'spring', 'agent', 'particle'].includes(u[0]))))}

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
  // 從零做一個 3D 場景範例（不靠工坊）
  function buildScene(spec, brief, subject) {
    const kind = spec.demo && spec.demo.kind, D = DEMOS[kind], line = [['場景背景', brief.bg], ['觀察點一', brief.p1], ['觀察點二', brief.p2], ['觀察點三', brief.p3], ['視覺風格', brief.style]].filter(x => (x[1] || '').trim()).map(x => `${x[0]}：${x[1]}`).join('\n');
    return `請幫我做一個課堂用的 3D 場景探究網頁《${spec.title}》。

${topicOf({ subject, topic: spec.question, task: brief.task, goal: brief.goal })}
${line}${spec.source ? '\n參考資料：' + spec.source : ''}

【使用的技術與套件】請照這份清單做，不要換成別的
${bullets(demoUses(kind))}

${WHERE}
- ${LIB.three}
${REST}

【做法】
${WORKS.scene.how.map((x, i) => `${i + 1}. ${x}`).join('\n')}
${D ? `
【結尾演示：${D.name}】
${spec.demo.ask ? `看之前先讓學生猜：${spec.demo.ask}\n` : ''}${D.how}
${D.num ? D.num + '\n' : ''}可以切換的情況（一次看一種）：${spec.demo.cases.map(c => c.name).join('、')}。
` : ''}
${FILES}

${CONTENT(langOf({ subject }))}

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
  const seen = id => Object.entries(WORKS).filter(([, w]) => w.uses.some(u => u[0] === id)).map(([k]) => k);
  const top = id => (TOP[id] || []).map(i => by[i].name);
  return { top, CATS, OPEN, SUBS, ITEMS, by, WORKS, DEMOS, demoUses, bullets, keep, withTech, build, buildScene, combine, seen };
})();
